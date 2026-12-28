// What a browser remembers of a reader's sprints (docs/sprints.md): per exam,
// the clock last chosen, each skill's recent answers, the best timed count of
// each sprint and the last sprints. Kept apart from the engine and the skills
// (lib/sprint.ts, data/sprintSkills.ts) because Practice's home reads it in
// the first paint, and those wait for the Sprints chunk.

export const SPRINTS_KEY = 'actuarial_sprints_v1'
export const SPRINTS_PATH = '/practice/sprints'
export const SPRINT_PATH = '/sprint'

/** The exams with skills, by progress key: what `SPRINT_SETS` holds. */
export const SPRINT_EXAMS: readonly string[] = ['P', 'FM']

/** How many sprints are kept for an exam. */
const RUNS_KEPT = 30
/** How many of a skill's answers its time and its mark are read from. */
export const RECENT = 5

export interface SprintRun {
  /** When it finished, ISO. */
  at: string
  /** Each answer in order: right or not. */
  marks: boolean[]
  /** On the 90-second clock, or the untimed set. */
  clock: boolean
}

export interface SkillTimes {
  /** The last five answers, oldest first: right or not. */
  recent: boolean[]
  /** Seconds taken by the last five right answers, oldest first. */
  right: number[]
}

export interface SprintRecord {
  clock: boolean
  /** Most right in one timed sprint, by the sprint's id. */
  bests: Record<string, number>
  /** Oldest first. */
  runs: SprintRun[]
  times: Record<string, SkillTimes>
}

type Stored = Record<string, SprintRecord>

export function emptySprintRecord(): SprintRecord {
  return { clock: true, bests: {}, runs: [], times: {} }
}

function object(v: unknown): Record<string, unknown> | null {
  return v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : null
}

function booleans(v: unknown): v is boolean[] {
  return Array.isArray(v) && v.every(x => typeof x === 'boolean')
}

function parseRecord(raw: unknown): SprintRecord {
  const r = object(raw)
  const out = emptySprintRecord()
  if (!r) return out
  if (typeof r.clock === 'boolean') out.clock = r.clock
  // Until 2026-12-28 an exam had one sprint, on all its skills, and one best.
  for (const [set, best] of Object.entries({ mixed: r.best, ...object(r.bests) })) {
    if (typeof best === 'number' && Number.isInteger(best) && best >= 0) out.bests[set] = best
  }
  if (Array.isArray(r.runs)) {
    for (const item of r.runs) {
      const run = object(item)
      if (!run || typeof run.at !== 'string' || Number.isNaN(Date.parse(run.at))) continue
      if (!booleans(run.marks) || run.marks.length === 0 || typeof run.clock !== 'boolean') continue
      out.runs.push({ at: run.at, marks: run.marks, clock: run.clock })
    }
  }
  for (const [id, item] of Object.entries(object(r.times) ?? {})) {
    const t = object(item)
    if (!t || !booleans(t.recent) || !Array.isArray(t.right)) continue
    const right = t.right.filter((s): s is number => typeof s === 'number' && Number.isFinite(s) && s >= 0)
    out.times[id] = { recent: t.recent.slice(-RECENT), right: right.slice(-RECENT) }
  }
  return out
}

/** Everything kept, with anything malformed dropped. */
export function sprintsFromStored(raw: string | null): Stored {
  if (!raw) return {}
  try {
    const all = object(JSON.parse(raw)) ?? {}
    return Object.fromEntries(Object.entries(all).map(([exam, r]) => [exam, parseRecord(r)]))
  } catch {
    return {}
  }
}

function readAll(): Stored {
  try { return sprintsFromStored(localStorage.getItem(SPRINTS_KEY)) } catch { return {} }
}

export function loadSprints(exam: string): SprintRecord {
  return readAll()[exam] ?? emptySprintRecord()
}

export function saveSprints(exam: string, record: SprintRecord): void {
  try {
    localStorage.setItem(SPRINTS_KEY, JSON.stringify({ ...readAll(), [exam]: { ...record, runs: record.runs.slice(-RUNS_KEPT) } }))
  } catch { /* full or blocked storage: the sprint still runs */ }
}

/** Forgets every exam's sprints, or one's (Settings, reset progress). */
export function clearSprints(exam?: string): void {
  try {
    if (!exam) return localStorage.removeItem(SPRINTS_KEY)
    const { [exam]: _gone, ...rest } = readAll()
    localStorage.setItem(SPRINTS_KEY, JSON.stringify(rest))
  } catch { /* ignore */ }
}

/** The address of one sprint: the exam by its bank label, the sprint by its id. */
export function sprintUrl(topic: string, set: string): string {
  return `${SPRINT_PATH}?${new URLSearchParams({ topic, set })}`
}

export function lastSprint(record: SprintRecord): SprintRun | null {
  return record.runs[record.runs.length - 1] ?? null
}
