// The redesigned **Analytics** screen's drawing maths (docs/redesign-spec.md
// §4.5; `components/today/AnalyticsScreen.tsx`). Every figure on that screen is
// one the libs beside this already compute (`accuracyTrend.ts`,
// `performanceAnalytics.ts`, `analyticsSummary.ts`); this module only turns
// them into heights, widths and positions. Pure and tested.

import { ACCURACY_SPANS, type AccuracySpan, type AccuracyTrend, type AnswerRow, type Tally } from './accuracyTrend'
import { dailyColumns } from './analyticsSummary'
import { linkConceptKey, type PacingResult, type SectionLeak } from './performanceAnalytics'
import { parseSectionWeight } from './readiness'
import type { Question } from './parser'
import type { WikiExamSyllabus } from './wikiParser'
import { localDayKey } from './streak'

// ── The span ────────────────────────────────────────────────────────────────

/** Where the span is remembered: the key the Dashboard's Analytics section has always used. */
export const ANALYTICS_SPAN_KEY = 'actuarial_accuracy_span'
export const DEFAULT_ANALYTICS_SPAN: AccuracySpan = 30

/** The stored span, or the default for anything that isn't one of the three. */
export function spanFromStored(raw: string | null): AccuracySpan {
  const n = Number(raw)
  return raw !== null && (ACCURACY_SPANS as readonly number[]).includes(n) ? (n as AccuracySpan) : DEFAULT_ANALYTICS_SPAN
}

// ── Answers per day ─────────────────────────────────────────────────────────

/** Most columns the accuracy chart draws: past this, days are pooled so a bar stays legible on a phone. */
export const MAX_CHART_COLUMNS = 30

/** One column of a stacked chart, in pixels: green `correct` under red `missed`. */
export interface ChartColumn {
  correct: number
  missed: number
}

/**
 * Pools consecutive days so there are at most `max` columns. Buckets are
 * counted back from the last day, so the newest column always ends today and
 * any short bucket is the oldest one.
 */
export function bucketTallies(days: readonly Tally[], max = MAX_CHART_COLUMNS): Tally[] {
  if (days.length <= max || max <= 0) return days.map(d => ({ answered: d.answered, correct: d.correct }))
  const size = Math.ceil(days.length / max)
  const out: Tally[] = []
  for (let end = days.length; end > 0; end -= size) {
    const t: Tally = { answered: 0, correct: 0 }
    for (const d of days.slice(Math.max(0, end - size), end)) {
      t.answered += d.answered
      t.correct += d.correct
    }
    out.unshift(t)
  }
  return out
}

/** The shortest a segment standing for at least one answer is drawn, in pixels. */
export const MIN_SEGMENT = 2

/**
 * Tallies as stacked columns: the tallest column fills `height`, less the
 * `gap` between its two segments when it has both. A segment with any answers
 * in it is at least `MIN_SEGMENT` tall; an empty one is 0. Whole pixels.
 */
export function scaleColumns(tallies: readonly Tally[], height: number, gap = 2): ChartColumn[] {
  const most = Math.max(0, ...tallies.map(t => t.answered))
  if (most === 0) return tallies.map(() => ({ correct: 0, missed: 0 }))
  return tallies.map(t => {
    const right = Math.max(0, Math.min(t.correct, t.answered))
    const wrong = Math.max(0, t.answered - right)
    const room = height - (right > 0 && wrong > 0 ? gap : 0)
    const seg = (n: number) => (n === 0 ? 0 : Math.max(MIN_SEGMENT, Math.round((room * n) / most)))
    let correct = seg(right)
    let missed = seg(wrong)
    const over = correct + missed - room
    if (over > 0) {
      if (correct >= missed) correct = Math.max(MIN_SEGMENT, correct - over)
      else missed = Math.max(MIN_SEGMENT, missed - over)
    }
    return { correct, missed }
  })
}

/** The accuracy chart: the span day by day (pooled past `max` columns), scaled to `height` pixels. */
export function accuracyColumns(
  trend: Pick<AccuracyTrend, 'span' | 'days'>,
  today: string,
  { height = 72, max = MAX_CHART_COLUMNS, gap = 2 }: { height?: number; max?: number; gap?: number } = {},
): ChartColumn[] {
  return scaleColumns(bucketTallies(dailyColumns(trend, today), max), height, gap)
}

/** One bar of the answers chart: a day, or the few days pooled into it. */
export interface ChartBar extends Tally {
  /** First and last day it covers (YYYY-MM-DD); the same for a single day. */
  from: string
  to: string
}

/**
 * The span's answers as bars, oldest first, the last ending today. Counted
 * from the rows the headline counts, so the bars always add up to it.
 */
export function chartBars(
  rows: readonly Pick<AnswerRow, 'is_correct' | 'answered_at'>[],
  span: AccuracySpan,
  today: string,
  max = MAX_CHART_COLUMNS,
): ChartBar[] {
  const byDay = new Map<string, Tally>()
  for (const r of rows) {
    const day = localDayKey(new Date(r.answered_at))
    const t = byDay.get(day) ?? { answered: 0, correct: 0 }
    t.answered += 1
    if (r.is_correct) t.correct += 1
    byDay.set(day, t)
  }
  const size = Math.max(1, Math.ceil(span / max))
  const bars: ChartBar[] = []
  for (let ago = 0; ago < span; ago += size) {
    const bar: ChartBar = { from: '', to: '', answered: 0, correct: 0 }
    for (let i = ago; i < Math.min(span, ago + size); i++) {
      const d = new Date(`${today}T12:00:00`)
      d.setDate(d.getDate() - i)
      const day = localDayKey(d)
      if (!bar.to) bar.to = day
      bar.from = day
      bar.answered += byDay.get(day)?.answered ?? 0
      bar.correct += byDay.get(day)?.correct ?? 0
    }
    bars.unshift(bar)
  }
  return bars
}

/** The bar with answers nearest to `index`: where a finger between two bars lands. Null with no answers. */
export function nearestBar(bars: readonly Tally[], index: number): number | null {
  let best: number | null = null
  bars.forEach((b, i) => {
    if (b.answered > 0 && (best === null || Math.abs(i - index) < Math.abs(best - index))) best = i
  })
  return best
}

/** Days as the chart names them: "Tue, Nov 24" for one, "Nov 22 – Nov 24" for several. */
export function daysLabel(from: string, to: string): string {
  const at = (day: string, options: Intl.DateTimeFormatOptions) => new Date(`${day}T12:00:00`).toLocaleDateString('en-US', options)
  if (from === to) return at(from, { weekday: 'short', month: 'short', day: 'numeric' })
  return `${at(from, { month: 'short', day: 'numeric' })} – ${at(to, { month: 'short', day: 'numeric' })}`
}

/** A 7-day chart's label under a column: "Today", else the weekday ("Tue"). */
export function chartDayLabel(day: string, today: string): string {
  if (day === today) return 'Today'
  return new Date(`${day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short' })
}

/** A day opened from the chart, as its heading: "Tuesday, Nov 24". */
export function dayHeading(day: string): string {
  return new Date(`${day}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })
}

/** The Today page's Analytics tile: the last `n` days of the trend, scaled to 16 pixels. */
export function tileColumns(
  trend: Pick<AccuracyTrend, 'span' | 'days'>,
  n = 10,
  today: string = localDayKey(new Date()),
): ChartColumn[] {
  return scaleColumns(dailyColumns(trend, today).slice(-n), 16, 1)
}

// ── Pace ────────────────────────────────────────────────────────────────────

/** Where the exam's pace sits on the line, as a percentage of it: the line runs from 0 to allowed / 0.6. */
export const PACE_TICK = 60

export interface PaceLine {
  /** The exam's pace, as a percentage along the line. */
  tick: number
  /** The reader's median, as a percentage along the line, kept inside it. */
  dot: number
}

/** The pace line's two marks, to one scale. Null with no allowance or no time to place. */
export function paceLine(median: number | null, allowed: number): PaceLine | null {
  if (median === null || !(allowed > 0) || !(median >= 0)) return null
  const dot = Math.min(100, Math.max(0, (PACE_TICK * median) / allowed))
  return { tick: PACE_TICK, dot: Math.round(dot * 10) / 10 }
}

/** The reader's pace against the exam's, or null when either is missing: nothing is drawn then. */
export function paceReadout(pace: PacingResult | null): { median: number; allowed: number; per: 'question' | 'point'; line: PaceLine } | null {
  if (!pace || pace.overall.median === null) return null
  const line = paceLine(pace.overall.median, pace.allowed)
  return line ? { median: pace.overall.median, allowed: pace.allowed, per: pace.pace.per, line } : null
}

// ── Marks lost ──────────────────────────────────────────────────────────────

export interface MarksBar {
  name: string
  /** The bar's width, a percentage: the section's share of the exam over the largest section's. */
  width: number
  /** The part of the bar lost, a percentage of the bar. Null for a section with too few answers to judge. */
  lost: number | null
  /** Marks in a hundred lost here; null when not judged. */
  marksLost: number | null
}

/** One bar per section, in the order `sectionLeaks` ranks them. */
export function marksBars(leaks: readonly SectionLeak[]): MarksBar[] {
  const widest = Math.max(0, ...leaks.map(l => l.share))
  return leaks.map(l => ({
    name: l.name,
    width: widest > 0 ? Math.round((100 * l.share) / widest) : 0,
    lost: l.marksLost === null || l.share <= 0
      ? null
      : Math.min(100, Math.max(0, Math.round((100 * l.marksLost) / l.share))),
    marksLost: l.marksLost,
  }))
}

/** Marks in a hundred lost over every judged section; null when none is judged yet. */
export function totalMarksLost(leaks: readonly SectionLeak[]): number | null {
  const judged = leaks.filter(l => l.marksLost !== null)
  return judged.length === 0 ? null : judged.reduce((sum, l) => sum + (l.marksLost ?? 0), 0)
}

// ── What the main view can say ──────────────────────────────────────────────
//
// The main view answers three questions — how am I doing, what to fix next,
// am I fast enough — and says nothing the span's answers can't support. One
// threshold gates the percentage, the sections' verdict and the pace: below
// it the view shows the answers themselves, as a fraction and a dot each.

/** Answers in the span before the view reads a percentage, a section verdict or a pace. */
export const ENOUGH_ANSWERS = 20

/** A section's own answers before it can be the one to start with. */
export const SECTION_JUDGED = 8

/** Most answers drawn as one dot each; past this they are one bar, green over red. */
export const DOT_LIMIT = 40

/** How far the span is towards `ENOUGH_ANSWERS`. */
export function analyticsGate(answered: number): { enough: boolean; more: number; percent: number } {
  const n = Math.max(0, answered)
  return {
    enough: n >= ENOUGH_ANSWERS,
    more: Math.max(0, ENOUGH_ANSWERS - n),
    percent: Math.min(100, Math.round((100 * n) / ENOUGH_ANSWERS)),
  }
}

/** The answers, oldest first, as right (true) or missed (false). */
export function answerMarks(rows: readonly Pick<AnswerRow, 'is_correct' | 'answered_at'>[]): boolean[] {
  return [...rows].sort((a, b) => a.answered_at.localeCompare(b.answered_at)).map(r => r.is_correct)
}

export interface SectionRow extends Tally {
  name: string
  /** The weight as the syllabus prints it ("45–55%"), else the share it works out to. */
  weight: string
  /** The section's answers, oldest first. */
  marks: boolean[]
  /** Enough of its own answers to print a percentage (once the span has `ENOUGH_ANSWERS`). */
  judged: boolean
  /** The weakest section, tagged Start here: only once every section is judged. */
  startHere: boolean
}

/**
 * One row per syllabus section, in the syllabus's order: its answers in the
 * span (a question counts in each section one of its concepts is listed
 * under, as `sectionLeaks` counts it) and the exam's weight beside them. The
 * weakest section is tagged once the span has `ENOUGH_ANSWERS` and every
 * section has `SECTION_JUDGED` of its own, and only when it is weaker.
 */
export function sectionRows(
  rows: readonly AnswerRow[],
  questionsById: ReadonlyMap<string, Pick<Question, 'wiki_link'>>,
  syllabus: Pick<WikiExamSyllabus, 'topics'>,
): SectionRow[] {
  const sectionsOf = new Map<string, number[]>()
  syllabus.topics.forEach((t, i) => {
    for (const c of t.concepts) {
      const key = c.name.toLowerCase()
      const list = sectionsOf.get(key) ?? []
      if (!list.includes(i)) list.push(i)
      sectionsOf.set(key, list)
    }
  })
  const weights = syllabus.topics.map(t => parseSectionWeight(t.weight))
  const totalWeight = weights.reduce((a, b) => a + b, 0)
  const marks: AnswerRow[][] = syllabus.topics.map(() => [])
  for (const row of rows) {
    const q = questionsById.get(row.question_id)
    if (!q) continue
    const hit = new Set<number>()
    for (const link of q.wiki_link) for (const i of sectionsOf.get(linkConceptKey(link)) ?? []) hit.add(i)
    for (const i of hit) marks[i].push(row)
  }
  const out = syllabus.topics.map((t, i): SectionRow => {
    const m = answerMarks(marks[i])
    const correct = m.filter(Boolean).length
    return {
      name: t.name,
      weight: t.weight?.trim() || (totalWeight > 0 ? `${Math.round((100 * weights[i]) / totalWeight)}%` : ''),
      marks: m,
      answered: m.length,
      correct,
      judged: m.length >= SECTION_JUDGED,
      startHere: false,
    }
  })
  const answered = rows.filter(r => questionsById.has(r.question_id)).length
  if (out.length > 1 && answered >= ENOUGH_ANSWERS && out.every(s => s.judged)) {
    const rate = (s: SectionRow) => s.correct / s.answered
    const weakest = [...out].sort((a, b) => rate(a) - rate(b))[0]
    if (out.some(s => rate(s) > rate(weakest))) weakest.startHere = true
  }
  return out
}

/** Pace counts as slow past this much over the exam's allowance. */
export const SLOW_OVER = 1.05

/** One word for the pace line. */
export function paceVerdict(median: number, allowed: number): 'On pace' | 'Slow' {
  return median > allowed * SLOW_OVER ? 'Slow' : 'On pace'
}

export interface PracticeCell {
  /** The cell's last day (YYYY-MM-DD); a pooled cell covers the `days` before it too. */
  day: string
  days: number
  answered: number
  /** 0 for no answers, else 1–4 by the busiest cell. */
  shade: 0 | 1 | 2 | 3 | 4
}

/** Most cells the Days practised calendar draws: a 90-day span pools three days a cell. */
export const MAX_PRACTICE_CELLS = 30

/** The span as a calendar of cells, oldest first, the newest ending today. */
export function practiceCells(
  trend: Pick<AccuracyTrend, 'span' | 'days'>,
  today: string,
  max = MAX_PRACTICE_CELLS,
): PracticeCell[] {
  const daily = dailyColumns(trend, today)
  const size = Math.max(1, Math.ceil(daily.length / max))
  const cells: Omit<PracticeCell, 'shade'>[] = []
  for (let end = daily.length; end > 0; end -= size) {
    const slice = daily.slice(Math.max(0, end - size), end)
    cells.unshift({ day: slice[slice.length - 1].day, days: slice.length, answered: slice.reduce((s, d) => s + d.answered, 0) })
  }
  const most = Math.max(0, ...cells.map(c => c.answered))
  return cells.map(c => ({
    ...c,
    shade: c.answered === 0 || most === 0 ? 0 : (Math.max(1, Math.ceil((4 * c.answered) / most)) as 1 | 2 | 3 | 4),
  }))
}
