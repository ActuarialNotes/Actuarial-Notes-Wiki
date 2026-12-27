// Saved and Applied on Jobs, kept in the browser and, signed in, on the
// account (`user_saved_jobs`; lib/jobsSaved.ts is the record and the merge).
//
// The store is the browser's copy and answers at once. `useSavedJobsSync`,
// mounted by the Jobs page, joins it with the account's on sign-in and each
// time the tab comes back into view, and writes each change as it is made. A
// write that fails (offline) is not lost: the record stays newer than the
// account's, so the next join writes it.

import { useEffect } from 'react'
import { create } from 'zustand'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import type { JobPosting } from '@/lib/jobs'
import {
  fromRows, loadSavedJobs, mergeSavedJobs, newerThan, storeSavedJobs, toRow, toggleSaved, withStatus,
  type SavedJob, type SavedJobs, type SavedStatus,
} from '@/lib/jobsSaved'

type Posting = Pick<JobPosting, 'id' | 'title' | 'employer' | 'location' | 'url'>

interface SavedJobsState {
  saved: SavedJobs
  /** The bookmark: save a posting, or take a saved one off. */
  toggle: (job: Posting) => void
  /** Saved, applied, or off the list. */
  setStatus: (job: Posting, status: SavedStatus) => void
  /** The account's copy joined in. */
  join: (remote: SavedJobs) => void
}

/** The account signed in, or null: who a change is written for. */
let syncUser: string | null = null

async function writeRecords(userId: string, records: readonly SavedJob[]): Promise<void> {
  if (records.length === 0) return
  try {
    await supabase.from('user_saved_jobs').upsert(records.map(r => ({ ...toRow(r), user_id: userId })), { onConflict: 'user_id,job_id' })
  } catch { /* offline: the next join writes it */ }
}

function changed(next: SavedJobs, id: string) {
  storeSavedJobs(next)
  if (syncUser) void writeRecords(syncUser, [next[id]])
}

export const useSavedJobs = create<SavedJobsState>((set, get) => ({
  saved: typeof window === 'undefined' ? {} : loadSavedJobs(),
  toggle: job => {
    const next = toggleSaved(get().saved, job, Date.now())
    set({ saved: next })
    changed(next, job.id)
  },
  setStatus: (job, status) => {
    const next = withStatus(get().saved, job, status, Date.now())
    set({ saved: next })
    changed(next, job.id)
  },
  join: remote => {
    const next = mergeSavedJobs(get().saved, remote)
    set({ saved: next })
    storeSavedJobs(next)
  },
}))

async function pull(userId: string): Promise<void> {
  const { data, error } = await supabase.from('user_saved_jobs').select('job_id,status,title,employer,location,url,updated_at')
  // Read failed (offline, or the table isn't there yet): keep the browser's copy.
  if (error || !data || syncUser !== userId) return
  const remote = fromRows(data)
  const local = useSavedJobs.getState().saved
  useSavedJobs.getState().join(remote)
  await writeRecords(userId, newerThan(local, remote))
}

/** Joins the browser's Saved and Applied with the account's. Mount once, on the Jobs page. */
export function useSavedJobsSync(): void {
  const { user } = useAuth()
  const userId = user?.id ?? null
  useEffect(() => {
    syncUser = userId
    if (!userId) return
    void pull(userId)
    const onVisible = () => { if (document.visibilityState === 'visible') void pull(userId) }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      if (syncUser === userId) syncUser = null
    }
  }, [userId])
}
