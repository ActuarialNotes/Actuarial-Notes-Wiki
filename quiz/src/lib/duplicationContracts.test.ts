// Golden vectors for the two places this app's logic is copied rather than
// imported (roadmap E6):
//
//   • lib/dailyEmail.ts ↔ supabase/functions/daily-plan-email/index.ts — the
//     edge function runs in Deno and can't import from quiz/src, so its helpers
//     are a verbatim mirror. Here the mirror's own source is cut out of that
//     file, transpiled and *run* against the same vectors as the original.
//   • lib/podcast.ts ↔ the same edge function — the episode the email's Listen
//     button times (podcastSlug, podcastClipKey, planEpisode,
//     episodeMinutesLabel), run against the vectors lib/podcast.test.ts uses.
//   • lib/examCountdown.ts ↔ supabase/functions/exam-countdown-email/index.ts —
//     who the exam countdown email goes to, and its subject line.
//   • lib/leagues.ts ↔ league_rollover_if_due() in the leagues migration — the
//     week-end promotion/demotion maths, in SQL. Postgres doesn't run in this
//     suite (supabase/tests/ does, by hand), so the SQL's constants are read
//     off its latest definition and its CASE is evaluated with them here.
//
// Either test failing means the copy drifted: fix the copy, never the vectors
// to match it. The pattern is passRates', whose parser has one implementation
// exercised from both sides.

import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import ts from 'typescript'
import {
  EMAIL_BANK_LABELS,
  MAX_EMAIL_CONCEPTS,
  MAX_QUIZ_LINK_CONCEPTS,
  deriveTodaysConcepts,
  emailConceptLists,
  isVacationDay,
  planQuizPath,
  localDateHour,
  type EmailPlanSnapshot,
} from './dailyEmail'
import { EXAM_ID_TO_LABEL } from './examIds'
import { vacationTester } from './studyVacation'
import { episodeMinutesLabel, planEpisode, podcastClipKey, podcastSlug } from './podcast'
import { EPISODE_CLIPS } from './podcast.fixtures'
import {
  COUNTDOWN_DAYS,
  EARLY_LEAD_DAYS,
  LAST_SEND_DAYS,
  countdownDaysBetween,
  countdownExams,
  countdownKey,
  countdownSubject,
} from './examCountdown'
import { COHORT_CAP, LEAGUE_TIERS, TOP_TIER_INDEX, demoteCount, promoteCount, zoneForRank } from './leagues'

const REPO = resolve(__dirname, '../../..')

/** The source text of `function <name>(…) { … }` in `source`, braces matched. */
function functionSource(source: string, name: string): string {
  const start = source.search(new RegExp(`(^|\\n)(export )?function ${name}\\(`))
  if (start < 0) throw new Error(`function ${name} not found`)
  const open = source.indexOf('{', source.indexOf(')', start))
  // A return-type annotation can be braces too (`): { date: string } {`), so
  // walk balanced groups until one isn't followed straight away by another —
  // that last one is the body.
  let i = open
  for (;;) {
    let depth = 0
    let j = i
    for (; j < source.length; j++) {
      if (source[j] === '{') depth++
      else if (source[j] === '}' && --depth === 0) break
    }
    const after = source.slice(j + 1).match(/^\s*(\S)/)?.[1]
    if (after === '{') { i = source.indexOf('{', j + 1); continue }
    return source.slice(start, j + 1).trim()
  }
}

// ── The daily email ─────────────────────────────────────────────────────────

const EDGE = readFileSync(resolve(REPO, 'supabase/functions/daily-plan-email/index.ts'), 'utf8')

interface EmailMirror {
  deriveTodaysConcepts: typeof deriveTodaysConcepts
  emailConceptLists: typeof emailConceptLists
  isVacationDay: typeof isVacationDay
  localDateHour: typeof localDateHour
  MAX_EMAIL_CONCEPTS: number
}

function loadEmailMirror(): EmailMirror {
  const names = ['deriveTodaysConcepts', 'emailConceptLists', 'isVacationDay', 'localDateHour'] as const
  const max = readFileSync(resolve(REPO, 'supabase/functions/daily-plan-email/email.ts'), 'utf8').match(/const MAX_EMAIL_CONCEPTS = (\d+)/)
  if (!max) throw new Error('MAX_EMAIL_CONCEPTS not found in the daily email')
  const body = names.map(n => functionSource(EDGE, n)).join('\n\n')
  const js = ts.transpileModule(body, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText
  const exported = new Function(`${js}\nreturn { ${names.join(', ')} }`)() as Omit<EmailMirror, 'MAX_EMAIL_CONCEPTS'>
  return { ...exported, MAX_EMAIL_CONCEPTS: Number(max[1]) }
}

describe('daily email: the edge function mirrors lib/dailyEmail.ts', () => {
  const mirror = loadEmailMirror()

  const plan: EmailPlanSnapshot = {
    generatedDate: '2026-10-14',
    todaysConcepts: ['Generated Day Concept'],
    assignments: [
      { conceptName: 'Generated Day Concept', scheduledDate: '2026-10-14' },
      { conceptName: 'Skipped Day', scheduledDate: '2026-10-15' },
      { conceptName: 'Bayes Theorem', scheduledDate: '2026-10-16' },
      { conceptName: 'bayes theorem', scheduledDate: '2026-10-16' },
      { conceptName: 'Tomorrow', scheduledDate: '2026-10-18' },
      { scheduledDate: '2026-10-16' },
      { conceptName: 'No Date' },
    ],
  }
  const derivations: Array<[EmailPlanSnapshot, string, string[]]> = [
    [plan, '2026-10-14', ['Generated Day Concept']],
    [plan, '2026-10-17', ['Skipped Day', 'Bayes Theorem']],
    [plan, '2026-10-13', []],
    [{ ...plan, generatedDate: undefined }, '2026-10-17', []],
    [{ generatedDate: '2026-10-17', todaysConcepts: ['A', 7 as unknown as string, 'B'] }, '2026-10-17', ['A', 'B']],
    [{ generatedDate: '2026-10-10' }, '2026-10-17', []],
  ]

  it('deriveTodaysConcepts: the golden vectors hold for both', () => {
    for (const [p, today, expected] of derivations) {
      expect(deriveTodaysConcepts(p, today)).toEqual(expected)
      expect(mirror.deriveTodaysConcepts(p, today)).toEqual(expected)
    }
  })

  it('emailConceptLists: what is New to learn, the rest to review, as Today divides them', () => {
    const day = '2026-12-25'
    const at = (conceptName: string, initialState: string, scheduledDate = day) => ({ conceptName, initialState, scheduledDate })
    const today: EmailPlanSnapshot = {
      generatedDate: day,
      status: 'on_track',
      todaysConcepts: ['Report Year', 'Frequency', 'Severity', 'Ratemaking'],
      assignments: [at('Severity', 'level1', '2026-12-26'), at('Report Year', 'level1'), at('Frequency', 'forgotten'), at('Severity', 'new'), at('Ratemaking', 'level3')],
      reviewConcepts: ['Line of Business'],
    }
    const vectors: Array<[EmailPlanSnapshot, string, { learn: string[]; review: string[] }]> = [
      [today, day, { learn: ['Severity'], review: ['Report Year', 'Frequency'] }],
      // An earlier day's plan: the sessions since, its own day's left out.
      [{ ...today, generatedDate: '2026-12-24', assignments: [at('Old', 'new', '2026-12-24'), at('Severity', 'new'), at('Loss Ratio', 'level1')] }, day, { learn: ['Severity'], review: ['Loss Ratio'] }],
      // Nothing Today would ask for: the plan's review suggestions.
      [{ ...today, todaysConcepts: ['Ratemaking'] }, day, { learn: [], review: ['Line of Business'] }],
      [{ generatedDate: day, status: 'review_mode', todaysConcepts: ['A', 'B'], reviewConcepts: ['b', 'C'] }, day, { learn: ['A', 'B'], review: ['C'] }],
      [{}, day, { learn: [], review: [] }],
    ]
    for (const [p, on, expected] of vectors) {
      expect(emailConceptLists(p, on)).toEqual(expected)
      expect(mirror.emailConceptLists(p, on)).toEqual(expected)
    }
  })

  it('isVacationDay: the golden vectors hold for both, and agree with the app', () => {
    // 2026-11-29 is a Sunday.
    const vectors: Array<[EmailPlanSnapshot, string, boolean]> = [
      [{}, '2026-11-29', false],
      [{ config: { vacationDays: ['2026-12-24'] } }, '2026-12-24', true],
      [{ config: { vacationDays: ['2026-12-24'] } }, '2026-12-23', false],
      [{ config: { restWeekdays: [0] } }, '2026-11-29', true],
      [{ config: { restWeekdays: [0] } }, '2026-11-30', false],
      [{ config: { restWeekdays: [0, 1, 2, 3, 4, 5, 6] } }, '2026-11-29', false],
      [{ config: { restWeekdays: [0, 1, 2, 3, 4, 5, 6], vacationDays: ['2026-11-29'] } }, '2026-11-29', true],
    ]
    for (const [p, today, expected] of vectors) {
      expect(isVacationDay(p, today)).toBe(expected)
      expect(mirror.isVacationDay(p, today)).toBe(expected)
      expect(vacationTester(p.config)(today)).toBe(expected)
    }
  })

  it('localDateHour: the same local date and hour, bad zones falling back to UTC', () => {
    const vectors: Array<[string, string, { date: string; hour: number }]> = [
      ['UTC', '2026-10-17T00:30:00Z', { date: '2026-10-17', hour: 0 }],
      ['America/Toronto', '2026-10-17T03:30:00Z', { date: '2026-10-16', hour: 23 }],
      ['Asia/Kolkata', '2026-10-17T20:00:00Z', { date: '2026-10-18', hour: 1 }],
      ['Not/AZone', '2026-10-17T13:05:00Z', { date: '2026-10-17', hour: 13 }],
    ]
    for (const [zone, iso, expected] of vectors) {
      expect(localDateHour(zone, new Date(iso))).toEqual(expected)
      expect(mirror.localDateHour(zone, new Date(iso))).toEqual(expected)
    }
  })

  it('MAX_EMAIL_CONCEPTS agrees', () => {
    expect(mirror.MAX_EMAIL_CONCEPTS).toBe(MAX_EMAIL_CONCEPTS)
  })

  it('planQuizPath: the same quiz link for both, over every bank', () => {
    const consts = ['EMAIL_BANK_LABELS', 'MAX_QUIZ_LINK_CONCEPTS'].map(name => {
      const start = EDGE.indexOf(`const ${name}`)
      if (start < 0) throw new Error(`${name} not found in the edge function`)
      const end = EDGE.indexOf(name === 'EMAIL_BANK_LABELS' ? '\n}\n' : '\n', start)
      return EDGE.slice(start, end + (name === 'EMAIL_BANK_LABELS' ? 2 : 0))
    })
    const body = [...consts, functionSource(EDGE, 'planQuizPath')].join('\n\n')
    const js = ts.transpileModule(body, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText
    const mirror = new Function(`${js}\nreturn { planQuizPath, EMAIL_BANK_LABELS, MAX_QUIZ_LINK_CONCEPTS }`)() as {
      planQuizPath: typeof planQuizPath
      EMAIL_BANK_LABELS: Record<string, string>
      MAX_QUIZ_LINK_CONCEPTS: number
    }
    expect(mirror.EMAIL_BANK_LABELS).toEqual(EMAIL_BANK_LABELS)
    expect(mirror.MAX_QUIZ_LINK_CONCEPTS).toBe(MAX_QUIZ_LINK_CONCEPTS)
    const lists = [['Bayes Theorem', 'bayes theorem', 'A, B', ''], [], ['Price']]
    for (const key of [...Object.keys(EMAIL_BANK_LABELS), 'PAF']) {
      for (const list of lists) expect(mirror.planQuizPath(key, list)).toBe(planQuizPath(key, list))
    }
  })

  it("names each exam's bank as the question bank does", () => {
    expect(EMAIL_BANK_LABELS).toEqual(EXAM_ID_TO_LABEL)
  })

  it('mails only the exams being studied, as the Dashboard shows them', () => {
    // A removed or passed exam keeps its cached plan; the status keeps it out.
    const query = EDGE.slice(EDGE.indexOf(".from('exam_progress')"), EDGE.indexOf('.not(\'study_plan_cache\''))
    expect(query).toContain(".eq('status', 'in_progress')")
  })
})

// ── The leagues rollover ────────────────────────────────────────────────────

/** The newest migration's body of league_rollover_if_due(), and the cohort cap it assigns under. */
function latestLeagueSql(): { rollover: string; assign: string } {
  const dir = resolve(REPO, 'supabase/migrations')
  let rollover = ''
  let assign = ''
  for (const file of readdirSync(dir).filter(f => f.endsWith('.sql')).sort()) {
    const sql = readFileSync(resolve(dir, file), 'utf8')
    const r = sql.match(/CREATE OR REPLACE FUNCTION league_rollover_if_due\(\)[\s\S]*?\n\$\$;/)
    if (r) rollover = r[0]
    const a = sql.match(/CREATE OR REPLACE FUNCTION league_assign_member\([\s\S]*?\n\$\$;/)
    if (a) assign = a[0]
  }
  if (!rollover || !assign) throw new Error('league functions not found in supabase/migrations')
  return { rollover, assign }
}

interface SqlRollover {
  demoteCap: number
  demoteDivisor: number
  promoteCap: number
  promoteDivisor: number
  topTier: number
  cohortCap: number
}

function readSqlRollover(): SqlRollover {
  const { rollover, assign } = latestLeagueSql()
  const demote = rollover.match(/rnk > n - LEAST\((\d+), floor\(n \/ ([\d.]+)\)::int\)/)
  const promote = rollover.match(/rnk <= LEAST\((\d+), ceil\(n \/ ([\d.]+)\)::int\)/)
  const top = rollover.match(/LEAST\(tier \+ 1, (\d+)\)/)
  const cap = assign.match(/HAVING count\(m\.user_id\) < (\d+)/)
  if (!demote || !promote || !top || !cap) {
    throw new Error('the rollover SQL changed shape — update readSqlRollover with it')
  }
  return {
    demoteCap: Number(demote[1]),
    demoteDivisor: Number(demote[2]),
    promoteCap: Number(promote[1]),
    promoteDivisor: Number(promote[2]),
    topTier: Number(top[1]),
    cohortCap: Number(cap[1]),
  }
}

/** The SQL CASE, evaluated: the tier a member moves to at week end. */
function sqlNewTier(sql: SqlRollover, rank: number, n: number, tier: number, weeklyXp: number): number {
  if (weeklyXp === 0 || rank > n - Math.min(sql.demoteCap, Math.floor(n / sql.demoteDivisor))) {
    return Math.max(tier - 1, 0)
  }
  if (rank <= Math.min(sql.promoteCap, Math.ceil(n / sql.promoteDivisor))) return Math.min(tier + 1, sql.topTier)
  return tier
}

/** What the board (lib/leagues.ts) tells a member with XP their move will be. */
function libNewTier(rank: number, n: number, tier: number): number {
  const zone = zoneForRank(rank, n, tier)
  return zone === 'promotion' ? tier + 1 : zone === 'demotion' ? tier - 1 : tier
}

// ── The daily podcast's episode ─────────────────────────────────────────────

interface PodcastMirror {
  podcastSlug: typeof podcastSlug
  podcastClipKey: typeof podcastClipKey
  planEpisode: typeof planEpisode
  episodeMinutesLabel: typeof episodeMinutesLabel
}

function loadPodcastMirror(): PodcastMirror {
  const names = ['podcastSlug', 'podcastClipKey', 'planEpisode', 'episodeMinutesLabel'] as const
  const body = names.map(n => functionSource(EDGE, n)).join('\n\n')
  const js = ts.transpileModule(body, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText
  return new Function(`${js}\nreturn { ${names.join(', ')} }`)() as PodcastMirror
}

describe('daily email: the edge function mirrors the podcast episode in lib/podcast.ts', () => {
  const mirror = loadPodcastMirror()
  const long: Record<string, { d: number; h: string }> = { ...EPISODE_CLIPS }
  const names = Array.from({ length: 14 }, (_, i) => `Long ${i}`)
  for (const n of names) long[podcastClipKey('brief', n)] = { d: 200, h: 'x' }

  const vectors: Array<Parameters<typeof planEpisode>> = [
    [['A', 'B', 'Missing'], ['D', 'E', 'A'], 'on_track', EPISODE_CLIPS],
    [['A'], ['D'], 'review_mode', EPISODE_CLIPS],
    [['Missing'], [], 'on_track', EPISODE_CLIPS],
    [names, ['D', 'E'], 'behind', long],
    [["Bayes' Theorem", 'bayes theorem'], [], undefined, { 'brief/bayes-theorem': { d: 50, h: 'b' } }],
  ]

  it.each(vectors.map((v, i) => [i, v] as const))('vector %i plans the same episode', (_i, v) => {
    expect(mirror.planEpisode(...v)).toEqual(planEpisode(...v))
  })

  it('slugs, keys and minutes agree', () => {
    for (const name of ["Bayes' Theorem", 'Loss Ratio (LR)', '  Odd -- Name  ']) {
      expect(mirror.podcastSlug(name)).toBe(podcastSlug(name))
      expect(mirror.podcastClipKey('refresher', name)).toBe(podcastClipKey('refresher', name))
    }
    for (const seconds of [1, 59.9, 60, 61, 899]) expect(mirror.episodeMinutesLabel(seconds)).toBe(episodeMinutesLabel(seconds))
  })
})

describe('exam countdown email: the edge function mirrors lib/examCountdown.ts', () => {
  const source = readFileSync(resolve(REPO, 'supabase/functions/exam-countdown-email/index.ts'), 'utf8')
  const constant = (name: string) => {
    const m = source.match(new RegExp(`const ${name} = (\\d+)`))
    if (!m) throw new Error(`${name} not found in the edge function`)
    return Number(m[1])
  }
  const names = ['countdownDaysBetween', 'countdownKey', 'countdownExams', 'countdownSubject'] as const
  const consts = ['COUNTDOWN_DAYS', 'EARLY_LEAD_DAYS', 'LAST_SEND_DAYS']
    .map(n => `const ${n} = ${constant(n)};`).join('\n')
  const js = ts.transpileModule(names.map(n => functionSource(source, n)).join('\n\n'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022 },
  }).outputText
  const mirror = new Function(`${consts}\n${js}\nreturn { ${names.join(', ')} }`)() as {
    countdownDaysBetween: typeof countdownDaysBetween
    countdownKey: typeof countdownKey
    countdownExams: typeof countdownExams
    countdownSubject: typeof countdownSubject
  }

  it('the windows agree', () => {
    expect(constant('COUNTDOWN_DAYS')).toBe(COUNTDOWN_DAYS)
    expect(constant('EARLY_LEAD_DAYS')).toBe(EARLY_LEAD_DAYS)
    expect(constant('LAST_SEND_DAYS')).toBe(LAST_SEND_DAYS)
  })

  it('countdownExams: the same exams for both, on every day around the window', () => {
    const exams = [
      { examId: 'MAS-II', status: 'in_progress', targetDate: '2027-01-27' },
      { examId: 'MAS-I', status: 'in_progress', targetDate: '2027-01-27' },
      { examId: 'P', status: 'in_progress', targetDate: '2027-01-21' },
      { examId: 'FM', status: 'not_started', targetDate: '2027-01-21' },
      { examId: 'CAS-5', status: 'in_progress', targetDate: '2027-04-13' },
      { examId: 'SRM', status: 'in_progress', targetDate: null },
    ]
    const accounts = [
      { signupDate: '2026-11-11', practicedSince: false, optedOut: false },
      { signupDate: '2026-12-01', practicedSince: false, optedOut: false },
      { signupDate: '2026-11-11', practicedSince: true, optedOut: false },
      { signupDate: '2026-11-11', practicedSince: false, optedOut: true },
    ]
    const sent = [new Set<string>(), new Set([countdownKey('P', '2027-01-21')])]
    for (let d = 0; d < 160; d += 3) {
      const today = new Date(Date.UTC(2026, 10, 1 + d)).toISOString().slice(0, 10)
      for (const a of accounts) {
        for (const s of sent) {
          expect(mirror.countdownExams(a, exams, s, today)).toEqual(countdownExams(a, exams, s, today))
        }
      }
    }
    expect(mirror.countdownDaysBetween('2026-12-14', '2027-02-04')).toBe(52)
    expect(mirror.countdownKey('FM', '2027-02-04')).toBe(countdownKey('FM', '2027-02-04'))
  })

  it('countdownSubject: the same subject line for both', () => {
    const vectors = [
      [],
      [{ label: 'Exam FM', daysLeft: 52 }],
      [{ label: 'Exam FM', daysLeft: 1 }],
      [{ label: 'Exam MAS-I', daysLeft: 44 }, { label: 'Exam MAS-II', daysLeft: 44 }],
      [{ label: 'Exam P', daysLeft: 38 }, { label: 'Exam MAS-I', daysLeft: 44 }],
    ]
    for (const v of vectors) expect(mirror.countdownSubject(v)).toBe(countdownSubject(v))
  })
})

describe('leagues: league_rollover_if_due() mirrors lib/leagues.ts', () => {
  const sql = readSqlRollover()

  it('the ladder and the cohort cap agree', () => {
    expect(sql.topTier).toBe(TOP_TIER_INDEX)
    expect(LEAGUE_TIERS).toHaveLength(TOP_TIER_INDEX + 1)
    expect(sql.cohortCap).toBe(COHORT_CAP)
  })

  it('promotion and demotion counts agree for every cohort size', () => {
    for (let n = 1; n <= COHORT_CAP; n++) {
      expect(Math.min(sql.promoteCap, Math.ceil(n / sql.promoteDivisor))).toBe(promoteCount(n))
      expect(Math.min(sql.demoteCap, Math.floor(n / sql.demoteDivisor))).toBe(demoteCount(n))
    }
  })

  it('golden counts', () => {
    const sizes = [1, 2, 3, 5, 9, 10, 15, 25, 30]
    expect(sizes.map(promoteCount)).toEqual([1, 1, 1, 2, 3, 4, 5, 9, 10])
    expect(sizes.map(demoteCount)).toEqual([0, 0, 0, 1, 1, 2, 3, 5, 5])
  })

  it('every rank, size and tier moves where the board says it will', () => {
    for (let n = 1; n <= COHORT_CAP; n++) {
      for (let rank = 1; rank <= n; rank++) {
        for (let tier = 0; tier <= TOP_TIER_INDEX; tier++) {
          expect([n, rank, tier, sqlNewTier(sql, rank, n, tier, 100)]).toEqual([n, rank, tier, libNewTier(rank, n, tier)])
        }
      }
    }
  })

  it('a member with no XP relegates whatever the rank, as the board footnote says', () => {
    expect(sqlNewTier(sql, 1, 10, 2, 0)).toBe(1)
    expect(sqlNewTier(sql, 1, 10, 0, 0)).toBe(0)
  })
})
