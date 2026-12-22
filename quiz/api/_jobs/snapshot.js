// The Jobs list the daily job makes (scripts/jobs-snapshot.mjs, run by
// .github/workflows/jobs-snapshot.yml): one JSON file on the repository's
// `jobs-feed` release, replaced each day. It is kept there rather than in the
// repository so a day's list is neither a commit nor a deployment.

export const SNAPSHOT_URL = 'https://github.com/ActuarialNotes/Actuarial-Notes-Wiki/releases/download/jobs-feed/jobs-feed.json'

// A list this old means the daily job has stopped: the sources are read live instead.
const FRESH_MS = 3 * 86400000
// A posting of a source that can't be read is kept this long after the source last could.
const KEEP_MS = 7 * 86400000

/** Whether a fetched file is a list of postings the daily job made. */
export function isSnapshot(json) {
  return Array.isArray(json?.jobs) && json.jobs.length > 0 && Array.isArray(json.sources) && !Number.isNaN(Date.parse(json.asOf))
}

/** The daily job's list, or null when there is none, it can't be read or it is over three days old. */
export async function freshSnapshot({ fetchFn = fetch, now = Date.now(), url = SNAPSHOT_URL } = {}) {
  try {
    const res = await fetchFn(url, { signal: AbortSignal.timeout(8000) })
    if (!res.ok) return null
    const json = await res.json()
    return isSnapshot(json) && now - Date.parse(json.asOf) < FRESH_MS ? json : null
  } catch { return null }
}

const key = j => `${j.title.toLowerCase()}|${(j.employer ?? '').toLowerCase()}|${(j.location ?? '').toLowerCase()}`

/**
 * Yesterday's postings that today's read could not look at: a source that was
 * down or ran out of time, or a page that didn't answer. Kept for a week past
 * the source's last good read (`readAt`), so an outage doesn't empty an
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
    if (!(now - lastRead.get(j.source) < KEEP_MS)) return false
    return !r.ok || (r.failed ? r.failed.includes(j.url) : r.partial === true)
  })
}
