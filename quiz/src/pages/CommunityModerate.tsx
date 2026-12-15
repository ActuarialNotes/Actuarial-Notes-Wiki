// The moderator's screen for Community (docs/community-content-policy.md §2):
// open reports and review requests, oldest first, each with the profile it is
// about; and the profiles hidden now, to restore one. Every action goes
// through `moderate_community`, which checks the account is a moderator and
// adds a row to the append-only log. A reader who isn't a moderator gets a
// sentence and nothing else: the functions refuse them anyway.

import { useCallback, useEffect, useState } from 'react'
import { LoadingMark } from '@/components/LoadingMark'
import { ReaderAvatar } from '@/components/community/People'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { YouScreen } from '@/components/you/rows'
import { useIsCommunityModerator } from '@/hooks/useCommunityProfile'
import { usePageHead } from '@/hooks/usePageHead'
import { usePageLabel } from '@/hooks/useBack'
import { ruleLabel } from '@/lib/community/guidelines'
import { DEFAULT_AVATAR, type AnimalAvatar } from '@/lib/community/profile'
import type { PageHead } from '@/lib/seoHead'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

const HEAD: PageHead = { title: 'Community reports | Actuarial Notes', description: 'Community reports and hidden profiles.', noindex: true }

interface QueueRow {
  report_id: number
  kind: 'report' | 'review'
  created_at: string
  rule: number | null
  note: string
  reporter_handle: string | null
  target_handle: string
  avatar: AnimalAvatar | null
  live: boolean
  hidden: boolean
  hidden_rule: number | null
  reports_on_target: number
}

interface HiddenRow {
  handle: string
  avatar: AnimalAvatar | null
  hidden_at: string
  hidden_rule: number | null
}

const ACTION = cn(buttonVariants({ variant: 'edge' }), 'px-4')

function when(iso: string): string {
  return new Date(iso).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

export default function CommunityModerate() {
  usePageHead(HEAD)
  usePageLabel('Community reports')
  const moderator = useIsCommunityModerator()
  const [queue, setQueue] = useState<QueueRow[] | null>(null)
  const [hidden, setHidden] = useState<HiddenRow[]>([])
  const [problem, setProblem] = useState<string | null>(null)

  const load = useCallback(async () => {
    const [q, h] = await Promise.all([supabase.rpc('community_mod_queue'), supabase.rpc('community_hidden_profiles')])
    if (q.error || h.error) {
      setProblem('The queue couldn’t be read just now.')
      setQueue([])
      return
    }
    setQueue((q.data ?? []) as QueueRow[])
    setHidden((h.data ?? []) as HiddenRow[])
  }, [])

  useEffect(() => {
    if (moderator) void load()
  }, [moderator, load])

  const act = async (handle: string, action: 'hide' | 'restore' | 'clear-handle' | 'dismiss', rule: number | null, report: number | null) => {
    setProblem(null)
    const { data, error } = await supabase.rpc('moderate_community', { p_handle: handle, p_action: action, p_rule: rule, p_report: report, p_note: '' })
    if (error || data !== 'done') setProblem(`That didn’t work (${error?.message ?? String(data)}).`)
    await load()
  }

  return (
    <YouScreen way="back" to="/community?tab=people" label="Community" title="Reports" testId="community-moderate">
      <div className="flex flex-col gap-5 px-5 pb-10 pt-3">
        {!moderator ? (
          <p className="text-[15px]">This screen is for Community moderators.</p>
        ) : queue === null ? (
          <LoadingMark className="flex justify-center py-12" />
        ) : (
          <>
            {problem && <p role="alert" className="text-[15px] font-semibold">{problem}</p>}
            <section className="flex flex-col gap-3" aria-label="Open">
              <h2 className="text-[17px] font-bold">Open ({queue.length})</h2>
              {!queue.length && <p className="text-[15px]">Nothing to read.</p>}
              {queue.map(r => (
                <article key={r.report_id} className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-4')} data-testid="community-mod-item">
                  <div className="flex items-center gap-3">
                    <ReaderAvatar avatar={r.avatar ?? DEFAULT_AVATAR} size={44} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-base font-bold">{r.target_handle}</span>
                      <span className="block text-sm font-medium">
                        {r.kind === 'review' ? 'Asks for another look' : ruleLabel(r.rule)} · {when(r.created_at)}
                      </span>
                    </span>
                  </div>
                  <p className="text-sm">
                    {r.hidden ? `Hidden under ${ruleLabel(r.hidden_rule).toLowerCase()}` : r.live ? 'Live' : 'Off'} · {r.reports_on_target}{' '}
                    {r.reports_on_target === 1 ? 'report' : 'reports'} in all
                    {r.reporter_handle ? ` · from ${r.reporter_handle}` : ''}
                  </p>
                  {r.note && <p className="whitespace-pre-wrap text-[15px] leading-normal">{r.note}</p>}
                  <div className="flex flex-wrap gap-2">
                    {r.kind === 'review' || r.hidden ? (
                      <button type="button" className={ACTION} onClick={() => void act(r.target_handle, 'restore', null, r.report_id)}>
                        Restore
                      </button>
                    ) : (
                      <button type="button" className={ACTION} onClick={() => void act(r.target_handle, 'hide', r.rule, r.report_id)} data-testid="community-mod-hide">
                        Hide
                      </button>
                    )}
                    <button type="button" className={ACTION} onClick={() => void act(r.target_handle, 'clear-handle', r.rule, r.report_id)}>
                      Replace handle
                    </button>
                    <button type="button" className={ACTION} onClick={() => void act(r.target_handle, 'dismiss', null, r.report_id)}>
                      {r.kind === 'review' ? 'Keep hidden' : 'Dismiss'}
                    </button>
                  </div>
                </article>
              ))}
            </section>
            <section className="flex flex-col gap-3" aria-label="Hidden">
              <h2 className="text-[17px] font-bold">Hidden ({hidden.length})</h2>
              {hidden.map(h => (
                <div key={h.handle} className={cn(OUTLINE_CARD, 'flex items-center gap-3 p-4')}>
                  <ReaderAvatar avatar={h.avatar ?? DEFAULT_AVATAR} size={44} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-base font-bold">{h.handle}</span>
                    <span className="block text-sm font-medium">{ruleLabel(h.hidden_rule)} · {when(h.hidden_at)}</span>
                  </span>
                  <button type="button" className={ACTION} onClick={() => void act(h.handle, 'restore', null, null)}>
                    Restore
                  </button>
                </div>
              ))}
            </section>
          </>
        )}
      </div>
    </YouScreen>
  )
}
