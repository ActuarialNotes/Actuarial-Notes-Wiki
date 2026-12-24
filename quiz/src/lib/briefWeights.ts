/**
 * The colleagues' notes on a project brief, sorted: each note the reader has
 * judged Relevant or Doubtful, by its place in the brief. Kept in the browser
 * per attempt (or per brief, read before starting), so a reader who leaves for
 * the workspace and comes back finds the slips where they left them.
 */

export type Weight = 'relevant' | 'doubtful'

export type Weights = Record<number, Weight>

const KEY = 'pcpa-brief-weights:'

/** What was stored, kept to the notes the brief has and the two weights. */
export function parseWeights(raw: string | null, count: number): Weights {
  if (!raw) return {}
  try {
    const data = JSON.parse(raw) as Record<string, unknown>
    const out: Weights = {}
    for (const [k, v] of Object.entries(data)) {
      const i = Number(k)
      if (Number.isInteger(i) && i >= 0 && i < count && (v === 'relevant' || v === 'doubtful')) out[i] = v
    }
    return out
  } catch {
    return {}
  }
}

/** Picking the weight a note already has takes it off again. */
export function toggleWeight(weights: Weights, index: number, weight: Weight): Weights {
  const next = { ...weights }
  if (next[index] === weight) delete next[index]
  else next[index] = weight
  return next
}

/** The line over the slips: how many are sorted and how many are left. */
export function weightTally(weights: Weights, count: number): string {
  const sorted = Object.keys(weights).length
  if (sorted === 0) return count === 1 ? '1 to sort' : `${count} to sort`
  if (sorted >= count) return count === 1 ? 'Sorted' : `All ${count} sorted`
  return `${sorted} sorted · ${count - sorted} to go`
}

export function loadWeights(key: string, count: number): Weights {
  try {
    return parseWeights(localStorage.getItem(KEY + key), count)
  } catch {
    return {}
  }
}

export function saveWeights(key: string, weights: Weights) {
  try {
    localStorage.setItem(KEY + key, JSON.stringify(weights))
  } catch {
    // Storage full or blocked: the slips stay sorted for this visit only.
  }
}

/** "Priya Natarajan, Manager, Special Investigations" → name, first name and role. */
export function senderParts(from: string): { name: string; first: string; role: string } {
  const at = from.indexOf(', ')
  const name = at < 0 ? from : from.slice(0, at)
  return { name, first: name.split(' ')[0], role: at < 0 ? '' : from.slice(at + 2) }
}

/** The key a brief's sorted notes are kept under: the attempt's id, or the brief's when it is only being read. */
export const weightsKey = (caseId: string, attemptId?: string) => attemptId ?? `brief:${caseId}`
