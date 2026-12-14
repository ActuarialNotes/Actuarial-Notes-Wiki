// Practice's home, as data (docs/redesign-spec.md §7a): which exam the page
// opens on, what the quiz card's four setting pills say, each topic's question
// count for the setup sheet, and the past papers as the rows the Papers screen
// draws. What a quiz holds and where it launches is still lib/quizBuilder.ts.

import type { Difficulty } from './parser'
import { difficultySummary, questionsWord } from './quizSetup'
import { linkedConcept } from './quizBuilder'
import type { PastExamRow } from './pastExams'

// ── Where things are ─────────────────────────────────────────────────────────

/**
 * The Quiz screen: what Practice's home held until it opened on its three
 * cards (roadmap X12) — the quiz card, Practice Exam and Past papers.
 */
export const QUIZ_SCREEN = '/practice/quiz'

/** The Quiz screen on one exam's bank (`?topic=`), or on the exam in focus. */
export function quizScreenPath(topic?: string | null): string {
  return topic ? `${QUIZ_SCREEN}?topic=${encodeURIComponent(topic)}` : QUIZ_SCREEN
}

/** What an address on Practice's home asked of the quiz builder before the Quiz screen had its own. */
const QUIZ_PARAMS = ['topic', 'autostart', 'concept', 'mode', 'exams']

/**
 * Where an old address of Practice's home goes now: `/?topic=…`, a
 * dashboard autostart, a `?concept=` link and the exam list all open the Quiz
 * screen with the same query. Null for the home itself.
 */
export function quizScreenRedirect(search: string): string | null {
  const params = new URLSearchParams(search)
  if (!QUIZ_PARAMS.some(name => params.has(name))) return null
  return `${QUIZ_SCREEN}?${params.toString()}`
}

// ── The exam the page opens on ───────────────────────────────────────────────

/** Where the exam a visitor last practised is kept (a reader's is Today's). */
export const PRACTICE_EXAM_KEY = 'actuarial_practice_exam'

/**
 * The exam Practice shows, as a bank label ('' = the exam list).
 *
 * The address wins: `?topic=` is one exam's screen and `?exams=1` the list.
 * With neither, the page opens on the exam in focus — the one Today shows for
 * a reader studying an exam with a question bank, else the one last practised
 * in this browser — and on the list when there is none.
 */
export function practiceTopic(input: {
  urlTopic: string
  showList: boolean
  /** Today's exam, as a bank label; '' when the reader studies none with a bank. */
  focus: string
  /** The exam last opened here, from `PRACTICE_EXAM_KEY`. */
  remembered: string
  /** Whether a label is an exam the builder offers. */
  offered: (label: string) => boolean
}): string {
  const { urlTopic, showList, focus, remembered, offered } = input
  if (urlTopic) return urlTopic
  if (showList) return ''
  if (focus && offered(focus)) return focus
  if (remembered && offered(remembered)) return remembered
  return ''
}

// ── The quiz card's two buttons ─────────────────────────────────────────────

/** Which popup a card button opens: the topics, or the rest of the setup. */
export type PillSection = 'topics' | 'settings'

export interface SettingPill {
  id: 'topics' | 'settings'
  /** What the button says: the topics picked, or "Settings". */
  value: string
  /** What a screen reader hears: "Topics: All topics", "Settings: All levels, untimed, …". */
  name: string
  section: PillSection
  /** How many settings are off their default; 0 for the topics. */
  changed: number
}

/**
 * The card's two buttons (R16, simplified 2026-12-14): **Topics**, saying the
 * topics picked, and **Settings**, for the difficulty, the reader's record,
 * the timer and when the answers show, marked with how many of those are off
 * their default so a changed quiz still says so.
 */
export function settingPills(input: {
  /** `topicPills`' labels and overflow, or one concept's name. */
  topics: { labels: readonly string[]; more: number }
  levels: readonly Difficulty[]
  timed: boolean
  revealDuring: boolean
  /** The All / Not tried / Tried choice; absent for a visitor. */
  tried?: 'all' | 'new' | 'tried'
}): SettingPill[] {
  const { topics, levels, timed, revealDuring, tried = 'all' } = input
  const picked = topics.labels.length + topics.more
  const topicValue = picked === 1 ? topics.labels[0] : `${picked} topics`
  const levelsValue = difficultySummary(levels)
  const changed = [levelsValue !== 'All levels', timed, !revealDuring, tried !== 'all'].filter(Boolean).length
  const summary = [
    levelsValue,
    timed ? 'timed' : 'untimed',
    revealDuring ? 'answers as you go' : 'answers at the end',
  ].join(', ')
  return [
    { id: 'topics', value: topicValue, name: `Topics: ${topicValue}`, section: 'topics', changed: 0 },
    { id: 'settings', value: 'Settings', name: `Settings: ${summary}`, section: 'settings', changed },
  ]
}

/** A time as a row prints it: "3 h", "45 min", "1 h 15 min". No "~": the paper's own length. */
export function rowDuration(seconds: number): string {
  const minutes = Math.max(1, Math.round(seconds / 60))
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

/** The Practice Exam row's facts: "30 questions · 3 h". */
export function practiceExamDetail(count: number, seconds: number | null): string {
  const size = `${count} ${questionsWord(count)}`
  return seconds === null ? size : `${size} · ${rowDuration(seconds)}`
}

// ── The setup sheet's topics ─────────────────────────────────────────────────

/**
 * How many of `pool`'s questions each topic holds: a question counts once in
 * every topic one of its concepts sits under.
 */
export function topicQuestionCounts(
  groups: readonly { name: string; subtopics: readonly string[] }[],
  pool: readonly { wiki_link?: readonly string[] | null }[],
): Map<string, number> {
  const topicOf = new Map<string, string[]>()
  for (const g of groups) {
    for (const s of g.subtopics) {
      const key = s.toLowerCase()
      topicOf.set(key, [...(topicOf.get(key) ?? []), g.name])
    }
  }
  const counts = new Map<string, number>(groups.map(g => [g.name, 0]))
  for (const q of pool) {
    const hit = new Set<string>()
    for (const link of q.wiki_link ?? []) {
      for (const name of topicOf.get(linkedConcept(link).toLowerCase()) ?? []) hit.add(name)
    }
    for (const name of hit) counts.set(name, (counts.get(name) ?? 0) + 1)
  }
  return counts
}

/**
 * A topic's tick: every concept picked, some, or none. An empty selection
 * means every topic is in; `null` means the reader unticked them all.
 */
export function topicTick(
  subtopics: readonly string[],
  selected: readonly string[] | null,
): 'all' | 'some' | 'none' {
  if (selected === null) return 'none'
  if (selected.length === 0) return 'all'
  const picked = subtopics.filter(s => selected.includes(s)).length
  if (picked === 0) return 'none'
  return picked === subtopics.length ? 'all' : 'some'
}

/** Every concept in, or `null` when the reader has unticked them all. */
function startingSet(everything: readonly string[], selected: readonly string[] | null): Set<string> {
  if (selected === null) return new Set()
  return new Set(selected.length === 0 ? everything : selected)
}

/**
 * Tick or untick a whole topic. With nothing picked every topic is in, so
 * unticking one picks all the others; a selection that comes to every topic
 * is stored as nothing picked, and one that comes to none as `null`, so the
 * reader can untick everything and Start has nothing to draw.
 */
export function toggleTopic(
  groups: readonly { name: string; subtopics: readonly string[] }[],
  selected: readonly string[] | null,
  name: string,
): string[] | null {
  const group = groups.find(g => g.name === name)
  if (!group) return selected === null ? null : [...selected]
  const everything = [...new Set(groups.flatMap(g => g.subtopics))]
  const current = startingSet(everything, selected)
  const on = group.subtopics.every(s => current.has(s))
  // A concept two topics share stays while the other topic is still ticked.
  const kept = new Set(
    groups.filter(g => g.name !== name && g.subtopics.every(s => current.has(s))).flatMap(g => g.subtopics),
  )
  for (const s of group.subtopics) {
    if (!on) current.add(s)
    else if (!kept.has(s)) current.delete(s)
  }
  const next = everything.filter(s => current.has(s))
  if (next.length === 0) return null
  return next.length === everything.length ? [] : next
}

/**
 * Tick or untick one concept under a topic, by the same rule: out of nothing
 * picked, unticking one picks all the others, and unticking the last is `null`.
 */
export function toggleTopicConcept(
  groups: readonly { subtopics: readonly string[] }[],
  selected: readonly string[] | null,
  concept: string,
): string[] | null {
  const everything = [...new Set(groups.flatMap(g => g.subtopics))]
  const current = startingSet(everything, selected)
  if (current.has(concept)) current.delete(concept)
  else current.add(concept)
  const next = [...everything.filter(s => current.has(s)), ...(selected ?? []).filter(s => !everything.includes(s) && current.has(s))]
  if (next.length === 0) return null
  return next.length >= everything.length && everything.every(s => current.has(s)) ? [] : next
}

// ── Past papers ──────────────────────────────────────────────────────────────

/** How many sittings the Papers screen lists before folding the older ones. */
export const PAPERS_SHOWN = 8

export interface PaperFold {
  /** The newest sittings, drawn as rows. */
  recent: PastExamRow[]
  /** The older ones, under one row. */
  older: PastExamRow[]
  /** The fold's name: "2011 to 2015", or the one year. */
  olderLabel: string
}

/**
 * The shelf cut for the screen: the newest sittings as rows and the rest under
 * one row named for the years it spans. A year is never split across the cut,
 * and a fold of one or two sittings isn't worth a row, so those stay listed.
 */
export function foldPapers(rows: readonly PastExamRow[], shown = PAPERS_SHOWN): PaperFold {
  if (rows.length <= shown + 2) return { recent: [...rows], older: [], olderLabel: '' }
  let cut = shown
  while (cut < rows.length && rows[cut].year === rows[cut - 1].year) cut++
  const older = rows.slice(cut)
  if (older.length <= 2) return { recent: [...rows], older: [], olderLabel: '' }
  const years = older.map(r => r.year)
  const lo = Math.min(...years)
  const hi = Math.max(...years)
  return { recent: rows.slice(0, cut), older, olderLabel: lo === hi ? String(lo) : `${lo} to ${hi}` }
}

/** The Past papers row's fact on Practice's home: "18 papers". */
export function papersCountDetail(rows: readonly PastExamRow[]): string {
  const added = rows.filter(r => r.available).length
  const n = added > 0 ? added : rows.length
  return `${n} ${n === 1 ? 'paper' : 'papers'}`
}

// ── The home's cards ─────────────────────────────────────────────────────────

/** "Today", "Yesterday", or the date ("Nov 20"), for when something on a card last happened. */
export function dayWord(iso: string, now: Date): string {
  const then = new Date(iso)
  if (Number.isNaN(then.getTime())) return ''
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const days = Math.round((day(now) - day(then)) / 86_400_000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return then.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

/** The Quiz card's count: "274 questions", or none to draw from. */
export function quizCardCount(n: number): string {
  return n > 0 ? `${n.toLocaleString('en-US')} ${questionsWord(n)}` : 'No questions yet'
}
