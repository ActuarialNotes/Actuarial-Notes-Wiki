// The sticker book's engine (docs/stickers.md): pure, no I/O. The record is a
// set of running counts and the day each sticker was unlocked; a moment in the
// app adds to a count, and any sticker whose count reached its target is
// unlocked, once, for good. The stickers are data/stickers.ts; persistence and
// the unlock announcement are lib/stickerStore.ts.
//
// Most moments are the ones the app already reports to analytics, so
// `stickerProgressFor` reads an analytics event and says which counts it adds
// to. The few with no event of their own (the quiz's right answers, hard ones,
// cards collected, Level 3, a tool opened, a Gem Shop buy) are noted directly
// where they happen.

import { PEAK_COUNTERS, PERFECT_QUIZ_MIN, STICKERS, type StickerCounter, type StickerDef, type StickerFeature } from '@/data/stickers'

export interface StickerState {
  /** Running counts. */
  counts: Partial<Record<StickerCounter, number>>
  /** Sticker id → the local day ('YYYY-MM-DD') it was unlocked. */
  unlocked: Record<string, string>
}

export function emptyStickers(): StickerState {
  return { counts: {}, unlocked: {} }
}

/** One moment's addition to a count (or, for a peak count, the value reached). */
export interface StickerProgress {
  counter: StickerCounter
  amount: number
}

/** The hour of the day a quiz finished between 10 pm and 4 am, or 4 and 7 am. */
export function timeOfDayCounter(hour: number): 'night' | 'early' | null {
  if (hour >= 22 || hour < 4) return 'night'
  if (hour < 7) return 'early'
  return null
}

/**
 * Which counts an analytics event (lib/analytics.ts) adds to. Events that say
 * nothing about a sticker return none. The quiz's right answers are noted by
 * the quiz store, which knows each one's difficulty, so `quiz_completed` adds
 * only the quiz itself.
 */
export function stickerProgressFor(
  event: string,
  params: Record<string, unknown> | undefined,
  now: Date = new Date(),
): StickerProgress[] {
  const p = params ?? {}
  const num = (k: string) => (typeof p[k] === 'number' ? (p[k] as number) : 0)
  switch (event) {
    case 'sign_up': return [{ counter: 'signup', amount: 1 }]
    case 'quiz_completed': {
      const out: StickerProgress[] = [{ counter: 'quizzes', amount: 1 }]
      const total = num('question_count')
      if (total >= PERFECT_QUIZ_MIN && num('correct_count') >= total) out.push({ counter: 'perfect', amount: 1 })
      if (p.mode === 'mock-exam') out.push({ counter: 'practice_exams', amount: 1 })
      const time = timeOfDayCounter(now.getHours())
      if (time) out.push({ counter: time, amount: 1 })
      return out
    }
    case 'mistake_reviewed': return p.is_correct === true ? [{ counter: 'mistakes', amount: 1 }] : []
    case 'content_view':
      if (p.content_type === 'concept') return [{ counter: 'pages', amount: 1 }]
      if (p.content_type === 'pdf') return [{ counter: 'pdfs', amount: 1 }]
      return []
    case 'search': return [{ counter: 'searches', amount: 1 }]
    case 'streak_extended': return [{ counter: 'streak', amount: num('length') }]
    case 'daily_goal_met': return [{ counter: 'goals', amount: 1 }]
    case 'concept_retention': return p.retained === true ? [{ counter: 'revived', amount: 1 }] : []
    case 'battle_started': return [{ counter: 'battles', amount: 1 }]
    case 'craft_combined': return p.outcome === 'new' ? [{ counter: 'connections', amount: 1 }] : []
    case 'craft_medal_won': return [{ counter: 'medals', amount: 1 }]
    case 'podcast_complete': return [{ counter: 'podcasts', amount: 1 }]
    case 'class_complete': return [{ counter: 'classes', amount: 1 }]
    case 'project_started': return [{ counter: 'projects', amount: 1 }]
    default: return []
  }
}

/**
 * Add a moment's progress to the record and unlock what it reached. Returns
 * the same state, by identity, when nothing changed.
 */
export function applyStickerProgress(
  state: StickerState,
  progress: readonly StickerProgress[],
  dayKey: string,
  defs: readonly StickerDef[] = STICKERS,
): { next: StickerState; unlocked: StickerDef[] } {
  const counts = { ...state.counts }
  let changed = false
  for (const { counter, amount } of progress) {
    if (!(amount > 0)) continue
    const prev = counts[counter] ?? 0
    const value = PEAK_COUNTERS.has(counter) ? Math.max(prev, amount) : prev + amount
    if (value !== prev) {
      counts[counter] = value
      changed = true
    }
  }
  const unlocked = defs.filter(d => !state.unlocked[d.id] && (counts[d.counter] ?? 0) >= d.target)
  if (!changed && unlocked.length === 0) return { next: state, unlocked }
  const marks = { ...state.unlocked }
  for (const d of unlocked) marks[d.id] = dayKey
  return { next: { counts, unlocked: marks }, unlocked }
}

/**
 * Two records of one reader joined (the browser's and the account's): each
 * count at its higher value, each sticker unlocked on its earlier day.
 */
export function mergeStickers(a: StickerState, b: StickerState): StickerState {
  const counts: StickerState['counts'] = { ...a.counts }
  for (const [k, v] of Object.entries(b.counts) as [StickerCounter, number][]) {
    counts[k] = Math.max(counts[k] ?? 0, v ?? 0)
  }
  const unlocked = { ...a.unlocked }
  for (const [id, day] of Object.entries(b.unlocked)) {
    unlocked[id] = unlocked[id] && unlocked[id] <= day ? unlocked[id] : day
  }
  return { counts, unlocked }
}

/** Whether two records hold the same counts and stickers. */
export function sameStickers(a: StickerState, b: StickerState): boolean {
  const keys = (o: object) => Object.keys(o).sort().join(',')
  if (keys(a.counts) !== keys(b.counts) || keys(a.unlocked) !== keys(b.unlocked)) return false
  return (Object.keys(a.counts) as StickerCounter[]).every(k => a.counts[k] === b.counts[k])
    && Object.keys(a.unlocked).every(k => a.unlocked[k] === b.unlocked[k])
}

/** A record read from storage or the account, anything malformed dropped. */
export function parseStickers(raw: unknown): StickerState {
  const out = emptyStickers()
  if (!raw || typeof raw !== 'object') return out
  const r = raw as { counts?: unknown; unlocked?: unknown }
  if (r.counts && typeof r.counts === 'object') {
    for (const [k, v] of Object.entries(r.counts)) {
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) out.counts[k as StickerCounter] = v
    }
  }
  if (r.unlocked && typeof r.unlocked === 'object') {
    for (const [k, v] of Object.entries(r.unlocked)) {
      if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) out.unlocked[k] = v
    }
  }
  return out
}

/**
 * The stickers in this reader's book: every one they could earn, and any they
 * already hold. One earned in a feature that isn't open to them is left out
 * until it is.
 */
export function openStickers(
  state: StickerState,
  open: Readonly<Record<StickerFeature, boolean>>,
  defs: readonly StickerDef[] = STICKERS,
): StickerDef[] {
  return defs.filter(d => !d.needs || open[d.needs] || !!state.unlocked[d.id])
}

export interface StickerView {
  sticker: StickerDef
  /** The count, capped at the target. */
  count: number
  ratio: number
  /** The day it was unlocked, or null. */
  unlockedOn: string | null
}

/** Every sticker with how far the reader is towards it. */
export function stickerBook(state: StickerState, defs: readonly StickerDef[] = STICKERS): StickerView[] {
  return defs.map(sticker => {
    const raw = state.counts[sticker.counter] ?? 0
    const unlockedOn = state.unlocked[sticker.id] ?? null
    const count = unlockedOn ? sticker.target : Math.min(sticker.target, raw)
    return { sticker, count, ratio: sticker.target > 0 ? count / sticker.target : 1, unlockedOn }
  })
}

/** How many of the book's stickers are unlocked. */
export function unlockedCount(state: StickerState, defs: readonly StickerDef[] = STICKERS): number {
  return defs.filter(d => state.unlocked[d.id]).length
}
