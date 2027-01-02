// The Jobs list the daily job makes (scripts/jobs-snapshot.mjs, run by
// .github/workflows/jobs-snapshot.yml): one JSON file on the repository's
// `jobs-feed` release, replaced each day. It is kept there rather than in the
// repository so a day's list is neither a commit nor a deployment.

export const SNAPSHOT_URL = 'https://github.com/ActuarialNotes/Actuarial-Notes-Wiki/releases/download/jobs-feed/jobs-feed.json'

// A list this old means the daily job has stopped: the sources are read live instead.
const FRESH_MS = 3 * 86400000
// A posting of a source that can't be read is kept this long after the source last could.
const KEEP_MS = 7 * 86400000
// An employer on Workday is read every fifth day, so its postings are kept until its second turn has passed.
const TURN_DAYS = 5
const KEEP_TURNS_MS = 12 * 86400000

/** Whether a fetched file is a list of postings the daily job made. */
export function isSnapshot(json) {
  return Array.isArray(json?.jobs) && json.jobs.length > 0 && Array.isArray(json.sources) && !Number.isNaN(Date.parse(json.asOf))
}

/** The daily job's list, or null when there is none, it can't be read or it is over three days old. */
export async function freshSnapshot({ fetchFn = fetch, now = Date.now(), url = SNAPSHOT_URL } = {}) {
  try {
    const res = await fetchFn(url, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) return null
    const json = await res.json()
    return isSnapshot(json) && now - Date.parse(json.asOf) < FRESH_MS ? json : null
  } catch { return null }
}

const key = j => `${j.title.toLowerCase()}|${(j.employer ?? '').toLowerCase()}|${(j.location ?? '').toLowerCase()}`

/**
 * The employers on Workday whose turn it is: a fifth of them, those asked
 * longest ago first. Workday counts every employer's requests together, and
 * asked for all of them in one run it refuses most. The turn goes by when an
 * employer was last asked (`triedAt`), not last read, so one that always
 * refuses doesn't hold a place every day.
 */
export function workdayTurn(sources, previous) {
  const asked = new Map((previous?.sources ?? []).map(s => [s.id, s.triedAt ?? s.readAt ?? '']))
  const all = sources.filter(s => s.kind === 'workday')
  const at = s => asked.get(s.id) ?? ''
  return all.sort((a, b) => at(a).localeCompare(at(b))).slice(0, Math.ceil(all.length / TURN_DAYS))
}

/**
 * The ways of reading (`kind`) that have stopped working: at least five sources
 * asked and over half of them unread. By kind, since Workday's share of a day is
 * small enough to fail whole without moving the day's total.
 */
export function brokenKinds(results) {
  const kinds = new Map()
  for (const r of results) {
    if (r.resting) continue
    const k = kinds.get(r.source.kind) ?? { kind: r.source.kind, asked: 0, down: 0 }
    k.asked++
    if (!r.ok) k.down++
    kinds.set(r.source.kind, k)
  }
  return [...kinds.values()].filter(k => k.asked >= 5 && k.down > k.asked / 2)
}

/**
 * Yesterday's postings that today's read could not look at: a source that was
 * down, ran out of time or is waiting its turn (`resting`), or a page that didn't
 * answer. Kept for a week past the source's last good read (`readAt`), twelve days on Workday, so an outage doesn't empty an
 * employer's list and a source that has gone for good does leave it. A posting
 * whose source was read and no longer has it is closed, and isn't kept.
 */
export function keptPostings(previous, results, jobs, now = Date.now()) {
  if (!isSnapshot(previous)) return []
  const read = new Map(results.map(r => [r.source.id, r]))
  const lastRead = new Map(previous.sources.map(s => [s.id, Date.parse(s.readAt ?? previous.asOf)]))
  const ids = new Set(jobs.map(j => j.id)), keys = new Set(jobs.map(key))
  return previous.jobs.filter(j => {
    const r = read.get(j.source)
    if (!r || ids.has(j.id) || keys.has(key(j))) return false
    if (!(now - lastRead.get(j.source) < (r.source.kind === 'workday' ? KEEP_TURNS_MS : KEEP_MS))) return false
    return r.resting || !r.ok || (r.failed ? r.failed.includes(j.url) : r.partial === true)
  })
}
