// Classes, taught by Ami (docs/classes.md): one learning objective of an exam,
// taught out loud from the podcast's recordings, with a question from the
// exam's bank after each concept, in a room other candidates are in.
//
// A class is a **timeline everyone in the room shares**. Its audio is the
// recorded clips joined end to end (the podcast's `joinClips`), and at each
// check the track stops for `CHECK_SECONDS` of the room's clock. So where a
// class is at any moment is a function of when its sitting started and
// nothing else (`livePosition`): no device leads, and a reader who joins late
// hears what everyone else is hearing. Pure: the page, the player and the room
// are lib/classRoom.ts, stores/classStore.ts and pages/Class.tsx.
//
// Nothing is written by a model: every word is a concept page's, through the
// Listen pipeline, or one of the fixed sentences in `CLASS_BRIDGES`.

import { filterQuestions, type Question } from './parser'
import { isBattleQuestion } from './battle'
import { podcastClipKey, podcastSlug } from './podcast'
import type { EpisodeEntry } from './podcastPlayback'
import type { ExamObjective } from './examPage'
import { toSlug } from './wikiRoutes'

/** How long a check holds the room, in seconds of its clock. */
export const CHECK_SECONDS = 30
/** A class runs about this long; an objective with more is cut into parts. */
export const CLASS_TARGET_SECONDS = 20 * 60

/** A recording, as much of the index as a class needs. */
export interface ClassClip {
  /** Seconds. */
  d: number
  /** Script hash. */
  h: string
}

export type ClipOk = (key: string) => boolean

/** One learning objective's class, before its clips are known. */
export interface ClassRef {
  /** `podcastSlug` of the objective's name: the class's address. */
  id: string
  name: string
  /** The objective's concepts, in the page's order, each once. */
  concepts: string[]
  /** Which objective of the page it is (its index in `objectives`). */
  objective: number
}

/** Every objective of an exam page with at least one concept, as a class. */
export function classesForExam(objectives: readonly ExamObjective[]): ClassRef[] {
  const out: ClassRef[] = []
  const ids = new Set<string>()
  objectives.forEach((o, objective) => {
    const concepts = [...new Set(o.concepts.map(p => p.name))]
    if (concepts.length === 0) return
    let id = podcastSlug(o.name) || 'objective'
    // Two objectives with one name (a CIA page's parts): number the second.
    for (let n = 2; ids.has(id); n++) id = `${podcastSlug(o.name)}-${n}`
    ids.add(id)
    out.push({ id, name: o.name, concepts, objective })
  })
  return out
}

/** The clip kinds a class plays. */
export type ClassClipKind = EpisodeEntry['kind']

/** One stretch of the class's track: a recorded clip. */
export interface ClassStep {
  kind: ClassClipKind
  /** The concept's name, or the bridge's id. */
  name: string
  key: string
  /** The concept the step is teaching; null for the welcome, recap and close. */
  concept: string | null
  /** Where it starts on the joined track, and how long it is (seconds). */
  start: number
  seconds: number
}

/** A check: the track stops here and a question goes on the board. */
export interface ClassStop {
  concept: string
  /** Track time it stops at. */
  at: number
  questionId: string
  /** The step to go back to on Listen again: the concept's example, else its brief. */
  replayStep: number
}

export interface ClassPlan {
  steps: ClassStep[]
  stops: ClassStop[]
  /** The concepts it teaches, in order. */
  concepts: string[]
  /** Concepts of the class with no recording yet: listed, not taught. */
  unread: string[]
  /** The joined track's length. */
  trackSeconds: number
  /** The class's length on the room's clock: the track and every check. */
  liveSeconds: number
}

function okFor(clips: Record<string, ClassClip>, isCurrent?: (key: string, hash: string) => boolean): ClipOk {
  return key => {
    const clip = clips[key]
    return !!clip && clip.d > 0 && (!isCurrent || isCurrent(key, clip.h))
  }
}

/** About how long a concept takes in a class: brief, example and a check, with their bridges. */
function conceptSeconds(name: string, clips: Record<string, ClassClip>, ok: ClipOk): number {
  const brief = podcastClipKey('brief', name)
  if (!ok(brief)) return 0
  const example = podcastClipKey('example', name)
  return clips[brief].d + (ok(example) ? clips[example].d + 2 : 0) + CHECK_SECONDS + 3
}

/**
 * An objective's concepts cut into classes of about `target` seconds, at a
 * concept boundary; a concept with no brief recorded yet is in no part.
 * One concept longer than the target is a class of its own.
 */
export function classParts(
  concepts: readonly string[],
  clips: Record<string, ClassClip>,
  isCurrent?: (key: string, hash: string) => boolean,
  target = CLASS_TARGET_SECONDS,
): { parts: string[][]; unread: string[] } {
  const ok = okFor(clips, isCurrent)
  const parts: string[][] = []
  const unread: string[] = []
  let cur: string[] = []
  let secs = 0
  for (const name of concepts) {
    const s = conceptSeconds(name, clips, ok)
    if (s === 0) { unread.push(name); continue }
    if (cur.length > 0 && secs + s > target) {
      parts.push(cur)
      cur = []
      secs = 0
    }
    cur.push(name)
    secs += s
  }
  if (cur.length) parts.push(cur)
  // A last part much shorter than the rest joins the one before it.
  if (parts.length > 1) {
    const last = parts[parts.length - 1]
    const lastSecs = last.reduce((n, c) => n + conceptSeconds(c, clips, ok), 0)
    if (lastSecs < target * 0.25) parts[parts.length - 2].push(...parts.pop()!)
  }
  return { parts, unread }
}

// ── The check ────────────────────────────────────────────────────────────────

/** A question's concepts, by name: `Concepts/Pure+Premium` → `Pure Premium`. */
export function questionConcepts(q: Pick<Question, 'wiki_link'>): string[] {
  return q.wiki_link.map(l => (l.replace(/\+/g, ' ').split('/').pop() ?? '').trim()).filter(Boolean)
}

function hashString(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

const LEVEL: Record<string, number> = { easy: 0, medium: 1 }

/**
 * The question a class puts after a concept (docs/classes.md §5.1): from the
 * exam's own bank, tagged with the concept, multiple choice marked with a tap,
 * on the syllabus and with no open critical finding (`filterQuestions`'s
 * rules), easy before medium, never hard. Everyone in a sitting gets the same
 * one, so their answers can be counted together: the choice among the easiest
 * is fixed by `seed` (the sitting), not by the reader.
 */
export function pickCheck(concept: string, bank: readonly Question[], seed: string): Question | null {
  const wanted = concept.toLowerCase()
  const candidates = bank.filter(q =>
    isBattleQuestion(q) &&
    q.difficulty in LEVEL &&
    questionConcepts(q).some(c => c.toLowerCase() === wanted),
  )
  if (candidates.length === 0) return null
  const easiest = Math.min(...candidates.map(q => LEVEL[q.difficulty]))
  const pool = candidates.filter(q => LEVEL[q.difficulty] === easiest).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
  return pool[hashString(`${seed}|${concept}`) % pool.length]
}

/** The bank a class draws its checks from: the exam's quiz pool (no withheld, no off-syllabus). */
export function checkBank(all: readonly Question[], examLabel: string): Question[] {
  return filterQuestions([...all], { exam: examLabel })
}

// ── The plan ─────────────────────────────────────────────────────────────────

/**
 * A class's running order (docs/classes.md §4.2): the welcome; for each
 * concept its brief, then "Here's one worked through." and its worked
 * example, then "Your turn." and a check; then, for two concepts or more,
 * the recap and every concept's refresher; then the close. A part not yet
 * recorded is skipped, never filled in: a concept with no brief is not
 * taught (it is `unread`), a missing example or bridge is left out, a concept
 * with no question has no check.
 */
export function planClass(input: {
  concepts: readonly string[]
  clips: Record<string, ClassClip>
  isCurrent?: (key: string, hash: string) => boolean
  /** The check for each concept, by name; absent or null for none. */
  checks: Record<string, string | null | undefined>
}): ClassPlan {
  const { clips } = input
  const ok = okFor(clips, input.isCurrent)
  const steps: ClassStep[] = []
  const stops: ClassStop[] = []
  const unread: string[] = []
  const taught: string[] = []
  let t = 0
  const add = (kind: ClassClipKind, name: string, key: string, concept: string | null) => {
    steps.push({ kind, name, key, concept, start: t, seconds: clips[key].d })
    t += clips[key].d
  }
  const bridge = (id: string, concept: string | null) => {
    const key = podcastClipKey('bridge', id)
    if (ok(key)) add('bridge', id, key, concept)
  }

  const teachable = input.concepts.filter(name => {
    if (ok(podcastClipKey('brief', name))) return true
    unread.push(name)
    return false
  })
  if (teachable.length === 0) return { steps, stops, concepts: [], unread, trackSeconds: 0, liveSeconds: 0 }

  bridge('class-welcome', null)
  for (const name of teachable) {
    taught.push(name)
    add('brief', name, podcastClipKey('brief', name), name)
    let replayStep = steps.length - 1
    const example = podcastClipKey('example', name)
    if (ok(example)) {
      bridge('class-example', name)
      add('example', name, example, name)
      replayStep = steps.length - 1
    }
    const questionId = input.checks[name]
    if (questionId) {
      bridge('class-your-turn', name)
      stops.push({ concept: name, at: t, questionId, replayStep })
    }
  }
  const refreshers = taught.filter(n => ok(podcastClipKey('refresher', n)))
  if (taught.length >= 2 && refreshers.length > 0) {
    bridge('class-recap', null)
    for (const name of refreshers) add('refresher', name, podcastClipKey('refresher', name), name)
  }
  bridge('class-close', null)
  return {
    steps,
    stops,
    concepts: taught,
    unread,
    trackSeconds: t,
    liveSeconds: t + stops.length * CHECK_SECONDS,
  }
}

// ── The room's clock ─────────────────────────────────────────────────────────

/** Where a class is, `elapsed` seconds into its sitting. */
export interface ClassPosition {
  /** Seconds into the joined track (held at a stop during its check). */
  track: number
  /** The check on the board, by index into `plan.stops`; null while the track plays. */
  check: number | null
  /** Seconds left of that check. */
  checkLeft: number
  /** Past the end. */
  over: boolean
}

export function livePosition(plan: Pick<ClassPlan, 'stops' | 'trackSeconds' | 'liveSeconds'>, elapsed: number): ClassPosition {
  const e = Math.max(0, elapsed)
  let shift = 0
  for (let i = 0; i < plan.stops.length; i++) {
    const s = plan.stops[i]
    if (e < s.at + shift) return { track: e - shift, check: null, checkLeft: 0, over: false }
    if (e < s.at + shift + CHECK_SECONDS) {
      return { track: s.at, check: i, checkLeft: s.at + shift + CHECK_SECONDS - e, over: false }
    }
    shift += CHECK_SECONDS
  }
  const track = Math.min(e - shift, plan.trackSeconds)
  return { track, check: null, checkLeft: 0, over: e >= plan.liveSeconds }
}

/**
 * The room's clock at a track time. At a stop's own time it is the start of
 * the check's window, or with `afterCheck` its end — where the step that
 * starts there begins.
 */
export function elapsedAt(plan: Pick<ClassPlan, 'stops'>, track: number, afterCheck = false): number {
  let shift = 0
  for (const s of plan.stops) {
    if (track > s.at || (afterCheck && track === s.at)) shift += CHECK_SECONDS
    else break
  }
  return track + shift
}

/** The room's clock where check `index` ends: where a reader who answered goes on from. */
export function elapsedAfterCheck(plan: Pick<ClassPlan, 'stops'>, index: number): number {
  const s = plan.stops[index]
  return s ? elapsedAt(plan, s.at) + CHECK_SECONDS : 0
}

/** The step playing at a track time (the last one past the end); -1 for an empty plan. */
export function stepAt(steps: readonly ClassStep[], track: number): number {
  for (let i = steps.length - 1; i >= 0; i--) if (track >= steps[i].start) return i
  return steps.length ? 0 : -1
}

/** The concepts' segments for the progress bar: where each starts and ends on the room's clock. */
export function conceptSegments(plan: ClassPlan): Array<{ concept: string; start: number; end: number }> {
  const out: Array<{ concept: string; start: number; end: number }> = []
  for (const c of plan.concepts) {
    const own = plan.steps.filter(s => s.concept === c && s.kind !== 'refresher')
    if (own.length === 0) continue
    const first = own[0]
    const last = own[own.length - 1]
    const stop = plan.stops.find(s => s.concept === c)
    const end = stop ? elapsedAt(plan, stop.at) + CHECK_SECONDS : elapsedAt(plan, last.start + last.seconds)
    out.push({ concept: c, start: elapsedAt(plan, first.start, true), end })
  }
  return out
}

/** "14 min", for a class's row and its header. */
export function classMinutesLabel(seconds: number): string {
  if (seconds < 60) return 'Under a minute'
  return `${Math.round(seconds / 60)} min`
}

/** Where a class is: `/class/<exam page>/<class id>`. */
export function classPath(examFileName: string, classId: string, part = 1): string {
  return `/class/${toSlug(examFileName)}/${encodeURIComponent(classId)}${part > 1 ? `/${part}` : ''}`
}
