// Classes, taught by Ami (docs/classes.md): one class per exam, taught out
// loud from the podcast's recordings, with a question from the exam's bank
// after each concept, in a room other candidates are in. **The room chooses
// where it goes**: after each concept a vote puts the next few concepts on the
// board, and the class teaches the one the room picks.
//
// A class is a **timeline everyone in the room shares**. Its audio is the
// recorded clips joined end to end (the podcast's `joinClips`), and at each
// stop (a check, a vote) the track holds for that stop's seconds of the
// room's clock. So where a class is at any moment is a function of when its
// sitting started and the **path** the room has voted for (`livePosition`
// over `planExamClass`). The path only ever grows, and a longer path plans
// the same timeline up to where the shorter one ended, so a vote decided
// never moves what anyone has already heard. Pure: the page, the player and
// the room are lib/classRoom.ts, stores/classStore.ts and pages/Class.tsx.
//
// Nothing is written by a model: every word is a concept page's, through the
// Listen pipeline, or one of the fixed sentences in `CLASS_BRIDGES`.

import { filterQuestions, type Question } from './parser'
import { isBattleQuestion } from './battle'
import { podcastClipKey } from './podcast'
import type { EpisodeEntry } from './podcastPlayback'
import type { ExamObjective } from './examPage'
import { toSlug } from './wikiRoutes'

/** How long a check holds the room, in seconds of its clock. */
export const CHECK_SECONDS = 30
/** How long a vote stays open at most. It closes as soon as everyone in the sitting has voted. */
export const VOTE_SECONDS = 20
/** A vote offers at most this many concepts (and Finish, once something is taught). */
export const VOTE_CONCEPTS = 3

/** A recording, as much of the index as a class needs. */
export interface ClassClip {
  /** Seconds. */
  d: number
  /** Script hash. */
  h: string
}

export type ClipOk = (key: string) => boolean

/** An objective of the exam page, as a class teaches it: the concepts with a recording. */
export interface ClassObjective {
  name: string
  concepts: string[]
}

function okFor(clips: Record<string, ClassClip>, isCurrent?: (key: string, hash: string) => boolean): ClipOk {
  return key => {
    const clip = clips[key]
    return !!clip && clip.d > 0 && (!isCurrent || isCurrent(key, clip.h))
  }
}

/**
 * The exam's objectives as one class teaches them: each objective's concepts
 * in the page's order, each concept once across the exam (under the first
 * objective that names it), only those whose brief is recorded and current.
 * The rest are `unread`: listed, not taught.
 */
export function classObjectives(
  objectives: readonly ExamObjective[],
  clips: Record<string, ClassClip>,
  isCurrent?: (key: string, hash: string) => boolean,
): { objectives: ClassObjective[]; unread: string[] } {
  const ok = okFor(clips, isCurrent)
  const seen = new Set<string>()
  const out: ClassObjective[] = []
  const unread: string[] = []
  for (const o of objectives) {
    const concepts: string[] = []
    for (const { name } of o.concepts) {
      if (seen.has(name)) continue
      seen.add(name)
      if (ok(podcastClipKey('brief', name))) concepts.push(name)
      else unread.push(name)
    }
    if (concepts.length) out.push({ name: o.name, concepts })
  }
  return { objectives: out, unread }
}

// ── The vote ─────────────────────────────────────────────────────────────────

/** One step the room has chosen: a concept, or the end (`c: null`), and how long its vote was open. */
export interface PathItem {
  c: string | null
  /** Seconds the vote that chose it was open (it closes early once everyone has voted). */
  w: number
}

/** The id a vote for the end is cast under. */
export const FINISH = '__finish'

export interface VoteOption {
  /** What a vote is cast under: the concept's name, or `FINISH`. */
  id: string
  kind: 'next' | 'objective' | 'finish'
  /** The concept it teaches; null for Finish. */
  concept: string | null
  /** The objective the concept is under. */
  objective: string | null
}

/**
 * What a vote offers, after the concepts `taught` (in order): the next concept
 * of the objective the class is in, then the next of each objective after it
 * (around to the first), up to `VOTE_CONCEPTS`; and Finish once something has
 * been taught. The first vote offers where to start: the first concept of
 * each objective. Every device computes the same list from the same path, and
 * the first option is what the room gets when nobody votes.
 */
export function voteOptions(objectives: readonly ClassObjective[], taught: readonly string[]): VoteOption[] {
  const done = new Set(taught)
  const last = taught[taught.length - 1]
  const at = last == null ? -1 : objectives.findIndex(o => o.concepts.includes(last))
  const out: VoteOption[] = []
  const nextOf = (o: ClassObjective) => o.concepts.find(c => !done.has(c)) ?? null
  if (at >= 0) {
    const o = objectives[at]
    const from = o.concepts.indexOf(last!)
    const next = o.concepts.slice(from + 1).find(c => !done.has(c)) ?? nextOf(o)
    if (next) out.push({ id: next, kind: 'next', concept: next, objective: o.name })
  }
  const max = taught.length === 0 ? VOTE_CONCEPTS + 1 : VOTE_CONCEPTS
  for (let k = 1; k <= objectives.length && out.length < max; k++) {
    const i = (Math.max(at, -1) + k) % objectives.length
    if (i === at) continue
    const next = nextOf(objectives[i])
    if (next && !out.some(x => x.concept === next)) out.push({ id: next, kind: 'objective', concept: next, objective: objectives[i].name })
  }
  if (out.length > 0 && taught.length > 0) out.push({ id: FINISH, kind: 'finish', concept: null, objective: null })
  return out
}

/** Votes to one round: the latest of each voter. */
export function tallyVotes(votes: ReadonlyArray<{ from: string; id: string }>): { total: number; byId: Record<string, number> } {
  const latest = new Map<string, string>()
  for (const v of votes) latest.set(v.from, v.id)
  const byId: Record<string, number> = {}
  for (const id of latest.values()) byId[id] = (byId[id] ?? 0) + 1
  return { total: latest.size, byId }
}

/** The option a vote chooses: the most votes, a tie going to the one listed first (and no votes to the first). */
export function voteWinner(options: readonly VoteOption[], byId: Record<string, number>): VoteOption | null {
  let best: VoteOption | null = null
  let most = -1
  for (const o of options) {
    const n = byId[o.id] ?? 0
    if (n > most) { best = o; most = n }
  }
  return best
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
 * is fixed by `seed`, not by the reader.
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

/** The clip kinds a class plays. */
export type ClassClipKind = EpisodeEntry['kind']

/** One stretch of the class's track: a recorded clip. */
export interface ClassStep {
  kind: ClassClipKind
  /** The concept's name, or the bridge's id. */
  name: string
  key: string
  /** The concept the step is teaching; null for the welcome, a vote's bridge, the recap and close. */
  concept: string | null
  /** Where it starts on the joined track, and how long it is (seconds). */
  start: number
  seconds: number
}

/** Where the track holds: a check (a question on the board) or a vote (what next). */
export interface ClassStop {
  kind: 'check' | 'vote'
  /** The check's concept; for a vote, the concept just taught (null at the first). */
  concept: string | null
  /** Track time it holds at. */
  at: number
  /** How long it holds the room's clock. */
  seconds: number
  /** A check's question. */
  questionId: string | null
  /** A check's step to go back to on Listen again: the concept's example, else its brief. */
  replayStep: number
  /** A vote's round (the path's index it decides) and what it offers. */
  round: number
  options: VoteOption[]
}

export interface ClassPlan {
  steps: ClassStep[]
  stops: ClassStop[]
  /** The concepts taught so far, in order. */
  concepts: string[]
  /** The part of the path that planned: what the room chose, in order. */
  path: PathItem[]
  /** The room chose to finish (or nothing was left): the recap and close are on the track. */
  finished: boolean
  /** The joined track's length. */
  trackSeconds: number
  /** The class's length so far on the room's clock: the track and every stop (an open vote's whole window). */
  liveSeconds: number
}

/**
 * A class's running order (docs/classes.md §4.2) for the path the room has
 * chosen: the welcome and the first vote; for each chosen concept its brief,
 * "Here's one worked through." and its worked example, "Your turn." and a
 * check, then "What next?" and a vote; once the room chooses Finish (or
 * nothing is left to choose), the recap with every concept's refresher, and
 * the close. A part not yet recorded is skipped, never filled in. A path item
 * the vote didn't offer ends the path there.
 *
 * Planning a longer path gives the same steps and stops up to the end of the
 * shorter one (the open vote's window aside), which is what lets the room's
 * clock run on while the votes are decided.
 */
export function planExamClass(input: {
  objectives: readonly ClassObjective[]
  path: readonly PathItem[]
  clips: Record<string, ClassClip>
  isCurrent?: (key: string, hash: string) => boolean
  /** The check for each concept, by name; absent or null for none. */
  checks: Record<string, string | null | undefined>
  /** The concepts whose page has a formula box: Ami says it is worth writing down after the brief. */
  formulas?: Record<string, boolean>
}): ClassPlan {
  const { clips } = input
  const ok = okFor(clips, input.isCurrent)
  const steps: ClassStep[] = []
  const stops: ClassStop[] = []
  const taught: string[] = []
  const path: PathItem[] = []
  let t = 0
  const add = (kind: ClassClipKind, name: string, key: string, concept: string | null) => {
    steps.push({ kind, name, key, concept, start: t, seconds: clips[key].d })
    t += clips[key].d
  }
  const bridge = (id: string, concept: string | null) => {
    const key = podcastClipKey('bridge', id)
    if (ok(key)) add('bridge', id, key, concept)
  }
  const empty = { steps, stops, concepts: taught, path, finished: false, trackSeconds: 0, liveSeconds: 0 }
  if (!input.objectives.some(o => o.concepts.some(c => ok(podcastClipKey('brief', c))))) return empty

  bridge('class-welcome', null)
  let finished = false
  for (let round = 0; ; round++) {
    const options = voteOptions(input.objectives, taught).filter(o => !o.concept || ok(podcastClipKey('brief', o.concept)))
    if (!options.some(o => o.concept)) { finished = true; break }
    if (round > 0) bridge('class-vote', null)
    const chosen = input.path[round]
    const option = chosen ? options.find(o => (chosen.c == null ? o.kind === 'finish' : o.concept === chosen.c)) : undefined
    const seconds = option ? Math.max(0, Math.min(VOTE_SECONDS, chosen!.w)) : VOTE_SECONDS
    stops.push({ kind: 'vote', concept: taught[taught.length - 1] ?? null, at: t, seconds, questionId: null, replayStep: -1, round, options })
    if (!option) break
    path.push({ c: option.concept, w: seconds })
    if (!option.concept) { finished = true; break }
    const name = option.concept
    taught.push(name)
    add('brief', name, podcastClipKey('brief', name), name)
    let replayStep = steps.length - 1
    if (input.formulas?.[name]) bridge('class-write-down', name)
    const example = podcastClipKey('example', name)
    if (ok(example)) {
      bridge('class-example', name)
      add('example', name, example, name)
      replayStep = steps.length - 1
    }
    const questionId = input.checks[name]
    if (questionId) {
      bridge('class-your-turn', name)
      stops.push({ kind: 'check', concept: name, at: t, seconds: CHECK_SECONDS, questionId, replayStep, round: -1, options: [] })
    }
  }
  if (finished) {
    const refreshers = taught.filter(n => ok(podcastClipKey('refresher', n)))
    if (taught.length >= 2 && refreshers.length > 0) {
      bridge('class-recap', null)
      for (const name of refreshers) add('refresher', name, podcastClipKey('refresher', name), name)
    }
    bridge('class-close', null)
  }
  return {
    steps,
    stops,
    concepts: taught,
    path,
    finished,
    trackSeconds: t,
    liveSeconds: t + stops.reduce((n, s) => n + s.seconds, 0),
  }
}

// ── The room's clock ─────────────────────────────────────────────────────────

/** Where a class is, `elapsed` seconds into its sitting. */
export interface ClassPosition {
  /** Seconds into the joined track (held at a stop while it is on the board). */
  track: number
  /** The stop on the board, by index into `plan.stops`; null while the track plays. */
  check: number | null
  /** Seconds left of that stop. */
  checkLeft: number
  /** Past the end of a finished class. */
  over: boolean
  /** At the open vote with its window run out: the room is deciding. */
  waiting: boolean
}

type Clock = Pick<ClassPlan, 'stops' | 'trackSeconds' | 'liveSeconds' | 'finished'>

export function livePosition(plan: Clock, elapsed: number): ClassPosition {
  const e = Math.max(0, elapsed)
  let shift = 0
  for (let i = 0; i < plan.stops.length; i++) {
    const s = plan.stops[i]
    if (e < s.at + shift) return { track: e - shift, check: null, checkLeft: 0, over: false, waiting: false }
    if (e < s.at + shift + s.seconds) {
      return { track: s.at, check: i, checkLeft: s.at + shift + s.seconds - e, over: false, waiting: false }
    }
    shift += s.seconds
  }
  const last = plan.stops.length - 1
  // An open vote is the plan's last stop: past its window the room holds there until it is decided.
  if (!plan.finished && last >= 0 && plan.stops[last].kind === 'vote' && plan.stops[last].at >= plan.trackSeconds) {
    return { track: plan.stops[last].at, check: last, checkLeft: 0, over: false, waiting: true }
  }
  const track = Math.min(e - shift, plan.trackSeconds)
  return { track, check: null, checkLeft: 0, over: plan.finished && e >= plan.liveSeconds, waiting: false }
}

/** The room's clock where stop `index` goes on the board. */
export function stopElapsed(plan: Pick<ClassPlan, 'stops'>, index: number): number {
  const s = plan.stops[index]
  if (!s) return 0
  let shift = 0
  for (let i = 0; i < index; i++) shift += plan.stops[i].seconds
  return s.at + shift
}

/** The room's clock where stop `index` ends: where a reader who answered goes on from. */
export function elapsedAfterCheck(plan: Pick<ClassPlan, 'stops'>, index: number): number {
  const s = plan.stops[index]
  return s ? stopElapsed(plan, index) + s.seconds : 0
}

/** The room's clock where a step starting at `track` starts: after every stop held at or before it. */
export function elapsedAt(plan: Pick<ClassPlan, 'stops'>, track: number): number {
  let shift = 0
  for (const s of plan.stops) {
    if (s.at <= track) shift += s.seconds
    else break
  }
  return track + shift
}

/** The step playing at a track time (the last one past the end); -1 for an empty plan. */
export function stepAt(steps: readonly ClassStep[], track: number): number {
  for (let i = steps.length - 1; i >= 0; i--) if (track >= steps[i].start) return i
  return steps.length ? 0 : -1
}

/** The concepts' segments for the progress bar: where each starts and ends on the room's clock. */
export function conceptSegments(plan: ClassPlan): Array<{ concept: string; start: number; end: number; check: number }> {
  const out: Array<{ concept: string; start: number; end: number; check: number }> = []
  for (const c of plan.concepts) {
    const own = plan.steps.filter(s => s.concept === c && s.kind !== 'refresher')
    if (own.length === 0) continue
    const first = own[0]
    const last = own[own.length - 1]
    const check = plan.stops.findIndex(s => s.kind === 'check' && s.concept === c)
    const end = check >= 0 ? elapsedAfterCheck(plan, check) : elapsedAt(plan, last.start) + last.seconds
    out.push({ concept: c, start: elapsedAt(plan, first.start), end, check })
  }
  return out
}

/** "14 min", for a class's header. */
export function classMinutesLabel(seconds: number): string {
  if (seconds < 60) return 'Under a minute'
  return `${Math.round(seconds / 60)} min`
}

/** Where an exam's class is: `/class/<exam page>`. */
export function classPath(examFileName: string): string {
  return `/class/${toSlug(examFileName)}`
}

/** Silence after the open vote, so the track plays on while the room decides (§11.6). */
export const VOTE_TAIL_SECONDS = 120

/** One piece of the class's audio: a step's clip, or a stop held as silence. */
export type TrackPiece = { kind: 'clip'; step: number } | { kind: 'silence'; seconds: number }

/**
 * The class as audio (docs/classes.md §11.6): every step's clip in order, and
 * every stop held as that many seconds of silence where it falls, then a tail
 * while an open vote is decided. The audio's time is then the class's clock,
 * so the track plays straight through a check or a vote and a locked phone
 * keeps hearing it.
 */
export function trackLayout(plan: Pick<ClassPlan, 'steps' | 'stops' | 'finished'>): TrackPiece[] {
  const out: TrackPiece[] = []
  let next = 0
  const stopsTo = (t: number) => {
    while (next < plan.stops.length && plan.stops[next].at <= t + 1e-6) {
      if (plan.stops[next].seconds > 0) out.push({ kind: 'silence', seconds: plan.stops[next].seconds })
      next++
    }
  }
  plan.steps.forEach((s, i) => {
    stopsTo(s.start)
    out.push({ kind: 'clip', step: i })
  })
  stopsTo(Infinity)
  if (!plan.finished && plan.stops.length > 0) out.push({ kind: 'silence', seconds: VOTE_TAIL_SECONDS })
  return out
}

/** A layout's identity: the track needs joining again only when this changes. */
export function trackKey(plan: Pick<ClassPlan, 'steps' | 'stops' | 'finished'>): string {
  return trackLayout(plan).map(p => (p.kind === 'clip' ? plan.steps[p.step].key : `~${p.seconds}`)).join('|')
}

/** Where a track time (a moment of a step) is in the audio: the class clock it plays at. */
export function audioAt(plan: Pick<ClassPlan, 'stops'>, track: number): number {
  return elapsedAt(plan, track)
}
