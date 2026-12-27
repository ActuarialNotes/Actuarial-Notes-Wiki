// Sprints (docs/sprints.md): 90 seconds of one-step calculations, done in the
// reader's head, to build speed on what should be automatic. This is the
// engine, pure and tested: which skills are on, what comes next, marking, a
// skill's time and when it is automatic. The calculations are
// data/sprintSkills.ts; what the browser keeps is lib/sprintStore.ts.

import type { Calculation, SprintSkill } from '@/data/sprintSkills'
import type { Rng } from './distributionMath'
import { RECENT, type SkillTimes, type SprintRecord } from './sprintStore'

export const SPRINT_SECONDS = 90
/** How many calculations a sprint with no clock holds. */
export const UNTIMED_COUNT = 15
/** A skill is automatic at this many seconds or fewer. */
export const AUTOMATIC_SECONDS = 5
/** Right answers in one finished sprint that keep the day's streak. */
export const STREAK_RIGHT = 5
/** A sprint never runs on fewer skills: the same one twice running is no draw. */
export const MIN_SKILLS = 2
/** The longest answer a reader can type. */
const MAX_TYPED = 8
/** Answers that pass between a miss and the same skill coming back. */
const MISS_RETURNS_AFTER = 3
/** How much likelier a skill that isn't automatic yet is to be drawn. */
const LEARNING_WEIGHT = 3

export function formatFigure(n: number): string {
  return Number(n.toFixed(6)).toLocaleString('en-US', { maximumFractionDigits: 6 })
}

/** The answer as it is printed, with its unit. */
export function formatAnswer(c: Pick<Calculation, 'answer' | 'unit'>): string {
  return `${formatFigure(c.answer)}${c.unit ?? ''}`
}

// ── A skill's time ───────────────────────────────────────────────────────────

/** The middle time of the last five right answers, or null before the first. */
export function skillSeconds(times: SkillTimes | undefined): number | null {
  if (!times || times.right.length === 0) return null
  const sorted = [...times.right].sort((a, b) => a - b)
  const mid = sorted.length >> 1
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2
}

/** The last five answers all right, at five seconds or less in the middle. */
export function isAutomatic(times: SkillTimes | undefined): boolean {
  if (!times || times.recent.length < RECENT || times.recent.some(ok => !ok)) return false
  const seconds = skillSeconds(times)
  return seconds !== null && seconds <= AUTOMATIC_SECONDS
}

export function withAnswer(times: SkillTimes | undefined, right: boolean, seconds: number): SkillTimes {
  const { recent, right: rights } = times ?? { recent: [], right: [] }
  return {
    recent: [...recent, right].slice(-RECENT),
    right: right ? [...rights, Number(seconds.toFixed(2))].slice(-RECENT) : rights,
  }
}

/** Slowest first; a skill never answered right is last, since it has no time to compare. */
export function slowestFirst<T extends { id: string }>(skills: readonly T[], times: Record<string, SkillTimes>): T[] {
  return [...skills].sort((a, b) => (skillSeconds(times[b.id]) ?? -1) - (skillSeconds(times[a.id]) ?? -1))
}

// ── Which skills are on ──────────────────────────────────────────────────────

/**
 * The skills a sprint draws from: the reader's choice, else those whose
 * concept they have at Level 1 or above. With too few to alternate, all.
 */
export function chosenSkills(
  skills: readonly SprintSkill[],
  chosen: readonly string[] | null,
  learned: (concept: string) => boolean,
): SprintSkill[] {
  const on = skills.filter(s => (chosen ? chosen.includes(s.id) : learned(s.concept)))
  return on.length >= MIN_SKILLS ? on : [...skills]
}

/** The choice with one skill switched, or the same choice where that would leave too few. */
export function toggleSkill(on: readonly string[], id: string): string[] {
  if (!on.includes(id)) return [...on, id]
  return on.length > MIN_SKILLS ? on.filter(s => s !== id) : [...on]
}

// ── A sprint ─────────────────────────────────────────────────────────────────

export interface SprintAnswer {
  skill: string
  concept: string
  right: boolean
  /** The calculation in full: "3,000 × 0.05 = 150". */
  worked: string
}

export interface Sprint {
  pool: readonly SprintSkill[]
  clock: boolean
  log: SprintAnswer[]
  /** Skills missed, and the length the log must reach before each comes back. */
  due: { skill: string; at: number }[]
  skill: SprintSkill
  calculation: Calculation
}

function drawSkill(
  pool: readonly SprintSkill[],
  last: string | null,
  times: Record<string, SkillTimes>,
  rng: Rng,
): SprintSkill {
  const open = pool.length > 1 ? pool.filter(s => s.id !== last) : pool
  const weights = open.map(s => (isAutomatic(times[s.id]) ? 1 : LEARNING_WEIGHT))
  let at = rng() * weights.reduce((a, b) => a + b, 0)
  for (const [i, skill] of open.entries()) {
    at -= weights[i]!
    if (at < 0) return skill
  }
  return open[open.length - 1]!
}

export function startSprint(
  pool: readonly SprintSkill[],
  clock: boolean,
  times: Record<string, SkillTimes>,
  rng: Rng,
): Sprint {
  const skill = drawSkill(pool, null, times, rng)
  return { pool, clock, log: [], due: [], skill, calculation: skill.draw(rng) }
}

/** A typed answer as a number, or null when nothing that is one was typed. */
export function typedAnswer(text: string): number | null {
  return /\d/.test(text) ? Number(text) : null
}

/** The typed answer after one key: a digit, the point or ⌫. */
export function typeKey(text: string, key: string): string {
  if (key === '⌫') return text.slice(0, -1)
  if (key === '.' ? text.includes('.') : !/^\d$/.test(key)) return text
  return text.length < MAX_TYPED ? text + key : text
}

export function isRight(calculation: Calculation, answer: number): boolean {
  return Math.abs(answer - calculation.answer) < 1e-6
}

/** Marks the calculation on screen. A miss is due again three answers later. */
export function answerSprint(sprint: Sprint, answer: number): Sprint {
  const { skill, calculation } = sprint
  const right = isRight(calculation, answer)
  const log = [...sprint.log, {
    skill: skill.id,
    concept: skill.concept,
    right,
    worked: `${calculation.working} = ${formatAnswer(calculation)}`,
  }]
  const due = right ? sprint.due : [...sprint.due, { skill: skill.id, at: log.length + MISS_RETURNS_AFTER - 1 }]
  return { ...sprint, log, due }
}

/** The next calculation: a miss that is due, else a draw. Never the same skill twice running. */
export function nextCalculation(sprint: Sprint, times: Record<string, SkillTimes>, rng: Rng): Sprint {
  const last = sprint.log[sprint.log.length - 1]?.skill ?? null
  const dueIndex = sprint.due.findIndex(d => d.at <= sprint.log.length && d.skill !== last)
  const back = dueIndex >= 0 ? sprint.pool.find(s => s.id === sprint.due[dueIndex]!.skill) : undefined
  const skill = back ?? drawSkill(sprint.pool, last, times, rng)
  const previous = skill.id === sprint.skill.id ? sprint.calculation : null
  let calculation = skill.draw(rng)
  // The same figures again would test memory of the answer.
  for (let i = 0; i < 5 && previous && sameFigures(previous, calculation); i++) calculation = skill.draw(rng)
  return { ...sprint, skill, calculation, due: dueIndex >= 0 ? sprint.due.filter((_, i) => i !== dueIndex) : sprint.due }
}

function sameFigures(a: Calculation, b: Calculation): boolean {
  return a.ask === b.ask && JSON.stringify(a.givens) === JSON.stringify(b.givens)
}

/** Whether a sprint with no clock has had its last answer. */
export function untimedDone(sprint: Sprint): boolean {
  return !sprint.clock && sprint.log.length >= UNTIMED_COUNT
}

export function rightCount(marks: readonly { right: boolean }[]): number {
  return marks.filter(m => m.right).length
}

/** The record with a finished sprint on it. An empty sprint leaves it alone. */
export function withSprint(record: SprintRecord, sprint: Sprint, at: string): SprintRecord {
  if (sprint.log.length === 0) return record
  const right = rightCount(sprint.log)
  return {
    ...record,
    best: sprint.clock ? Math.max(record.best ?? 0, right) : record.best,
    runs: [...record.runs, { at, marks: sprint.log.map(a => a.right), clock: sprint.clock }],
  }
}

/** The line under the count: against the best before this sprint, or null with nothing to compare. */
export function bestLine(sprint: Sprint, before: number | null): string | null {
  if (!sprint.clock || before === null) return null
  const right = rightCount(sprint.log)
  return right > before ? `Your best yet. It was ${before}.` : `Your best is ${before}.`
}

/** "0:47", counted up to the whole second so it reaches 0:00 as the time runs out. */
export function clockText(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
