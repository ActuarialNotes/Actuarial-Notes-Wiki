// **The voice**: when the voice at key moments speaks (docs/sound-design.md,
// "The voice"). Pure: the cues and places it hears, the diary it keeps, and
// the quiet rules that keep it rare. What it says is `guideLines.ts`; playing
// it is `guideVoice.ts`.
//
// The quiet rules are the feature, as they are the Tutor's:
//
// - it speaks only at a moment that matters (a session starting and
//   finishing, a run of five and of ten, a level gained, the plan formed, the
//   streak grown, the first visit of the day to Today and to Learn, coming
//   back after a long rest), never over a question being read, and never for
//   a mistake;
// - a minute apart at least (`GAP_MS`), twenty seconds for the moments that
//   end something, so a quiz that finishes a minute after a run of five still
//   hears its end;
// - each moment only so often a day (`DAILY`), twelve lines a day in all;
// - each moment's lines taken in turn, so no line is heard twice running.

import { guideLines, type GuideLineId, type GuideMoment } from './guideLines'
import { placeOf } from './places'

/** Least time between two lines. */
export const GAP_MS = 60_000
/** Least time between two lines when the second ends something. */
export const ENDING_GAP_MS = 20_000
/** Lines a day, all moments together. */
export const DAILY_TOTAL = 12
/** Away this long before coming back is a moment. */
export const BACK_AFTER_MS = 10 * 60_000

/** How often a day each moment may be spoken. */
export const DAILY: Record<GuideMoment, number> = {
  today: 1, learn: 1, begin: 3, run5: 3, run10: 2, level: 3, finish: 3, plan: 1, streak: 1, back: 2,
}

const ENDINGS = new Set<GuideMoment>(['finish', 'level', 'streak'])

/** How long after its cue a moment is spoken: once the cue has rung out. */
export const DELAY_MS: Record<GuideMoment, number> = {
  today: 1400, learn: 1600, begin: 900, run5: 1100, run10: 1100, level: 1500, finish: 2400, plan: 2200, streak: 1800, back: 1800,
}

export interface GuideDiary {
  /** The local day the counts are for, YYYY-MM-DD. */
  day: string
  counts: Partial<Record<GuideMoment, number>>
  total: number
  /** When the last line was spoken, ms. */
  lastAt: number
  /** How many times each moment has ever been spoken: which line is next. */
  turns: Partial<Record<GuideMoment, number>>
}

export const EMPTY_DIARY: GuideDiary = { day: '', counts: {}, total: 0, lastAt: 0, turns: {} }

/** The local day, YYYY-MM-DD (never toISOString, which is UTC). */
export function localDay(at: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${at.getFullYear()}-${p(at.getMonth() + 1)}-${p(at.getDate())}`
}

/** The diary for `day`: a new day starts its counts again, and keeps the turns. */
export function diaryFor(diary: GuideDiary, day: string): GuideDiary {
  return diary.day === day ? diary : { ...diary, day, counts: {}, total: 0 }
}

/** Whether the voice may speak this moment now. */
export function maySpeak(diary: GuideDiary, moment: GuideMoment, now: number): boolean {
  if (diary.total >= DAILY_TOTAL) return false
  if ((diary.counts[moment] ?? 0) >= DAILY[moment]) return false
  const gap = ENDINGS.has(moment) ? ENDING_GAP_MS : GAP_MS
  return now - diary.lastAt >= gap
}

/** The line to say for a moment: its lines in turn. */
export function lineFor(diary: GuideDiary, moment: GuideMoment): GuideLineId {
  const lines = guideLines(moment)
  return lines[(diary.turns[moment] ?? 0) % lines.length]
}

/** The diary once a moment has been spoken. */
export function spoke(diary: GuideDiary, moment: GuideMoment, now: number): GuideDiary {
  return {
    ...diary,
    counts: { ...diary.counts, [moment]: (diary.counts[moment] ?? 0) + 1 },
    total: diary.total + 1,
    lastAt: now,
    turns: { ...diary.turns, [moment]: (diary.turns[moment] ?? 0) + 1 },
  }
}

/**
 * The moment a cue is, if any. `streak` is the run after the cue (the
 * soundtrack's count of right answers in a row).
 */
export function momentForCue(cue: string, streak: number): GuideMoment | null {
  switch (cue) {
    case 'begin': return 'begin'
    case 'correct':
    case 'fix':
      return streak === 5 ? 'run5' : streak === 10 ? 'run10' : null
    case 'levelUp': return 'level'
    case 'complete': return 'finish'
    case 'planForm': return 'plan'
    case 'streak': return 'streak'
    default: return null
  }
}

/** The moment arriving in a mood is: Today and Learn are greeted, once a day each. */
/** The moment arriving on a page is: Today itself, or anywhere in Learn. */
export function momentForPath(pathname: string): GuideMoment | null {
  if (pathname === '/dashboard') return 'today'
  if (placeOf(pathname) === 'learn') return 'learn'
  return null
}

/** A run of right answers as the cues tell it: a right answer or a fix adds one, a miss or a new quiz clears it. */
export function runAfter(run: number, cue: string, kind: 'play' | 'reset'): number {
  if (cue === 'correct' && kind === 'reset') return 0
  if (kind !== 'play') return run
  if (cue === 'correct' || cue === 'fix') return run + 1
  if (cue === 'begin' || cue === 'complete') return 0
  return run
}

/** Reads a stored diary, or the empty one for anything unreadable. */
export function parseDiary(raw: string | null): GuideDiary {
  if (!raw) return EMPTY_DIARY
  try {
    const d = JSON.parse(raw) as Partial<GuideDiary>
    if (typeof d.day !== 'string' || typeof d.total !== 'number' || typeof d.lastAt !== 'number') return EMPTY_DIARY
    return { day: d.day, total: d.total, lastAt: d.lastAt, counts: d.counts ?? {}, turns: d.turns ?? {} }
  } catch {
    return EMPTY_DIARY
  }
}
