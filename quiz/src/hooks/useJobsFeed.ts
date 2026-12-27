import { useEffect, useState } from 'react'
import { JOBS_FEED_ENDPOINT, parseJobsFeed, type JobsFeed } from '@/lib/jobs'

export type JobsFeedStatus = 'loading' | 'ready' | 'unavailable'

// One fetch a page load, shared by Apply's card and the Jobs map: the
// endpoint's CDN entry is hours old at most, so there is nothing to gain from
// asking again while the app is open.
let pending: Promise<JobsFeed | null> | null = null

function load(): Promise<JobsFeed | null> {
  pending ??= fetch(JOBS_FEED_ENDPOINT)
    .then(r => (r.ok ? r.json() : null))
    .then(json => (json ? parseJobsFeed(json) : null))
    .catch(() => null)
    .then(feed => {
      if (!feed || feed.jobs.length === 0) pending = null // a failure is tried again on the next visit
      return feed
    })
  return pending
}

/** The actuarial job postings (`/api/jobs-feed`), and `unavailable` when no source could be read. */
export function useJobsFeed(): JobsFeed & { status: JobsFeedStatus } {
  const [state, setState] = useState<JobsFeed & { status: JobsFeedStatus }>({ jobs: [], sources: [], asOf: null, status: 'loading' })
  useEffect(() => {
    let live = true
    load().then(feed => {
      if (!live) return
      setState(feed && feed.jobs.length ? { ...feed, status: 'ready' } : { jobs: [], sources: feed?.sources ?? [], asOf: null, status: 'unavailable' })
    })
    return () => { live = false }
  }, [])
  return state
}
