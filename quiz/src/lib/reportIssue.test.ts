import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  REPORT_CATEGORIES,
  REPORT_STEPS,
  canContinue,
  isQuestionPath,
  reportCategoriesFor,
  reportCategory,
  REPORT_REVIEW_DAYS,
  reportCreditName,
  reportProgress,
  sentReportFromRow,
  sentReportStatus,
  withSentReport,
  type ReportDraft,
} from './reportIssue'

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')

const values = (options: { value: string }[]) => options.map((o) => o.value)

describe('report categories', () => {
  it('are unique, with something else last', () => {
    const all = values([...REPORT_CATEGORIES])
    expect(new Set(all).size).toBe(all.length)
    expect(all.at(-1)).toBe('other')
  })

  it('offer a question what only a question can have', () => {
    const offered = values(reportCategoriesFor('questions/exam-5/cas5-2013f-009.md'))
    expect(offered).toContain('wrong answer')
    expect(offered).toContain('solution error')
    expect(offered).toContain('mistranscribed')
    expect(offered).not.toContain('incorrect')
    expect(offered).not.toContain('missing')
  })

  it("don't offer a concept page a wrong answer it doesn't have", () => {
    const offered = values(reportCategoriesFor('Concepts/Bayes Theorem.md'))
    expect(offered).not.toContain('wrong answer')
    expect(offered).not.toContain('solution error')
    expect(offered).toContain('incorrect')
    expect(offered).toContain('missing')
  })

  it('offer every page the shared ones, ending in something else', () => {
    for (const p of ['questions/exam-p/q.md', 'Concepts/X.md', 'Resources/Books/Y.md', 'Exam P-1 (SOA).md']) {
      const offered = values(reportCategoriesFor(p))
      for (const shared of ['typo', 'unclear', 'display', 'broken link', 'outdated']) {
        expect(offered).toContain(shared)
      }
      expect(offered.at(-1)).toBe('other')
    }
  })

  it('tell a question path from a page path', () => {
    expect(isQuestionPath('questions/exam-fm/a.md')).toBe(true)
    expect(isQuestionPath('./questions/exam-fm/a.md')).toBe(true)
    expect(isQuestionPath('comprehension-questions/exam-fm/a.md')).toBe(true)
    expect(isQuestionPath('Concepts/questions about x.md')).toBe(false)
  })

  it('look up by value', () => {
    expect(reportCategory('typo')?.label).toBe('Typo')
    expect(reportCategory(null)).toBeUndefined()
  })

  // The values are stored in `content_reports.severity`, whose CHECK
  // constraint rejects anything it doesn't list — a category the database
  // hasn't been told about is a report that fails to send.
  it('are all allowed by the newest content_reports severity constraint', () => {
    const dir = path.join(REPO, 'supabase/migrations')
    const constraint = readdirSync(dir)
      .filter((f) => f.endsWith('.sql'))
      .sort()
      .map((f) => readFileSync(path.join(dir, f), 'utf-8'))
      .map((sql) => sql.match(/CONSTRAINT content_reports_severity CHECK \(([\s\S]*?)\)\s*\)/))
      .filter((m): m is RegExpMatchArray => m !== null)
      .at(-1)
    expect(constraint).toBeDefined()
    const allowed = [...constraint![1].matchAll(/'([^']+)'/g)].map((m) => m[1])
    for (const value of values([...REPORT_CATEGORIES])) expect(allowed).toContain(value)
  })

  // …and `scripts/sync_reports.py` writes a triage hint for each into the log.
  it('each have a triage hint in sync_reports.py', () => {
    const script = readFileSync(path.join(REPO, 'scripts/sync_reports.py'), 'utf-8')
    const block = script.match(/SEVERITY_HINT = \{([\s\S]*?)\n\}/)
    expect(block).not.toBeNull()
    const hinted = [...block![1].matchAll(/^\s*"([^"]+)":/gm)].map((m) => m[1])
    for (const value of values([...REPORT_CATEGORIES])) expect(hinted).toContain(value)
  })
})

describe('reportCreditName', () => {
  it('prefers the display name set in Settings', () => {
    expect(reportCreditName({ display_name: ' Jordan ', full_name: 'Jordan Thiessen' })).toBe('Jordan')
  })

  it("falls back to the sign-in provider's name", () => {
    expect(reportCreditName({ full_name: 'Jordan Thiessen' })).toBe('Jordan Thiessen')
    expect(reportCreditName({ display_name: '   ', full_name: 'Jordan Thiessen' })).toBe('Jordan Thiessen')
  })

  it('never falls back to anything from the email', () => {
    expect(reportCreditName({ email: 'reader@example.com' })).toBeNull()
    expect(reportCreditName(undefined)).toBeNull()
    expect(reportCreditName({ display_name: 42 })).toBeNull()
  })

  it('fits the column', () => {
    expect(reportCreditName({ display_name: 'x'.repeat(200) })).toHaveLength(60)
  })
})

describe('canContinue', () => {
  const empty: ReportDraft = { category: null, body: '' }

  it('runs the three pages in order', () => {
    expect(REPORT_STEPS).toEqual(['category', 'details', 'send'])
  })

  it('needs a category to leave the first page', () => {
    expect(canContinue('category', empty)).toBe(false)
    expect(canContinue('category', { ...empty, category: 'typo' })).toBe(true)
  })

  it('needs words, not whitespace, to leave the second', () => {
    expect(canContinue('details', { ...empty, category: 'typo', body: '  \n ' })).toBe(false)
    expect(canContinue('details', { ...empty, category: 'typo', body: 'teh' })).toBe(true)
  })

  it('sends a whole report, with nothing to agree to: it is private until the reader chooses', () => {
    expect(canContinue('send', { category: 'typo', body: 'teh' })).toBe(true)
  })

  it('never sends a report with a hole in it', () => {
    expect(canContinue('send', empty)).toBe(false)
    expect(canContinue('send', { ...empty, body: 'teh' })).toBe(false)
  })
})

describe('sent reports', () => {
  const row = {
    id: 'r1',
    content_path: 'questions/exam-pa/pa-an-001.md',
    severity: 'wrong answer',
    body: 'C, not B.',
    reporter_name: null,
    created_at: '2026-12-14T07:35:00Z',
    synced_to_log: false,
  }

  it('reads a row back, and says it is being reviewed until it reaches the log', () => {
    const report = sentReportFromRow(row)
    expect(report).toMatchObject({ category: 'wrong answer', inLog: false, reporterName: null })
    expect(sentReportStatus(report)).toEqual({ label: 'Being reviewed', tone: 'amber' })
    expect(sentReportStatus({ inLog: true }).label).toBe('In the record')
  })

  it('reads the reply, and tags a replied report with what was done', () => {
    const report = sentReportFromRow({
      ...row, outcome: 'not a mistake', reply: 'B is right.', replied_at: '2026-12-15T00:00:00Z',
      ask_publish: true, publish_choice: 'anon', reply_seen_at: null,
    })
    expect(report).toMatchObject({ outcome: 'not a mistake', reply: 'B is right.', askPublish: true, publishChoice: 'anon', replySeen: false })
    expect(sentReportStatus(report)).toEqual({ label: 'Not a mistake', tone: 'grey' })
  })

  it('reads a row from a database without the reply columns as unanswered', () => {
    expect(sentReportFromRow(row)).toMatchObject({ outcome: null, reply: null, repliedAt: null, askPublish: false, publishChoice: null })
  })

  it('drops a category the app no longer offers rather than inventing a label', () => {
    expect(sentReportFromRow({ ...row, severity: 'gibberish' }).category).toBeNull()
  })

  it('lists the newest first and never twice', () => {
    const older = sentReportFromRow({ ...row, id: 'r0', created_at: '2026-12-01T00:00:00Z' })
    const a = sentReportFromRow(row)
    const list = withSentReport(withSentReport([older], a), a)
    expect(list.map((r) => r.id)).toEqual(['r1', 'r0'])
  })
})

describe('reportProgress', () => {
  const sent = '2026-12-14T07:00:00Z'
  const after = (days: number) => new Date(Date.parse(sent) + days * 86_400_000)

  it('counts down the estimate from the moment it is sent', () => {
    expect(reportProgress(sent, after(0)).label).toBe(`About ${REPORT_REVIEW_DAYS} days left`)
    expect(reportProgress(sent, after(2)).label).toBe(`About ${REPORT_REVIEW_DAYS - 2} days left`)
    expect(reportProgress(sent, after(REPORT_REVIEW_DAYS - 0.5)).label).toBe('Expected within a day')
  })

  it('never fills the bar while the report waits, and says when it is late', () => {
    const late = reportProgress(sent, after(REPORT_REVIEW_DAYS + 3))
    expect(late).toMatchObject({ late: true, label: 'Taking longer than usual' })
    expect(late.fraction).toBeLessThan(1)
    expect(reportProgress(sent, after(0)).fraction).toBeGreaterThan(0)
  })
})
