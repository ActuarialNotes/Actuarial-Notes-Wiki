// Where the reader left a Community show's episode (docs/community.md,
// "Media"), so it opens there next time — kept in this browser only, one
// number per episode, the most recent few dozen.

const KEY = 'quiz.communityEpisodePositions'
const KEEP = 40

/** Too near the start to be worth resuming, and so near the end it is heard. */
const MIN_RESUME = 15
const END_MARGIN = 30

/**
 * Where to start an episode from what was saved: nothing near either end, and
 * a few seconds back so the reader hears the sentence they stopped in.
 */
export function resumePoint(saved: number | null, length: number | null): number {
  if (saved == null || !Number.isFinite(saved) || saved < MIN_RESUME) return 0
  if (length && saved > length - END_MARGIN) return 0
  return Math.max(0, Math.floor(saved - 3))
}

type Store = Record<string, { t: number; at: number }>

function read(): Store {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return raw && typeof raw === 'object' ? (raw as Store) : {}
  } catch {
    return {}
  }
}

function write(store: Store) {
  try {
    const kept = Object.entries(store).sort((a, b) => b[1].at - a[1].at).slice(0, KEEP)
    localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(kept)))
  } catch { /* storage full or blocked */ }
}

export function readShowPosition(id: string): number | null {
  const t = read()[id]?.t
  return typeof t === 'number' && Number.isFinite(t) ? t : null
}

export function saveShowPosition(id: string, seconds: number): void {
  if (!Number.isFinite(seconds) || seconds <= 0) return
  write({ ...read(), [id]: { t: Math.round(seconds), at: Date.now() } })
}

export function forgetShowPosition(id: string): void {
  const store = read()
  if (!(id in store)) return
  delete store[id]
  write(store)
}
