// Notifications (docs/notifications.md), `/you/notifications`: everything the
// app has told the reader, newest first, to be read again. What was unread
// when the page opened is marked New, and is read from then on. `?item=<id>`
// scrolls to one (Today's "Read more").

import { useEffect, useRef, useState } from 'react'
import { Bell, Gift } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { usePageLabel } from '@/hooks/useBack'
import { useNotifications } from '@/hooks/useNotifications'
import { itemDate, itemStamp } from '@/lib/notifications'
import { YOU_PATH } from '@/lib/you'
import { cn } from '@/lib/utils'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { NOTICE_ACTION } from '@/components/ui/Notice'
import { YouScreen } from '@/components/you/rows'

export default function Notifications() {
  usePageLabel('Notifications')
  const { items, markRead } = useNotifications()
  const [params] = useSearchParams()
  const focus = params.get('item')

  // What was unread when it reached the page keeps its New mark for this visit,
  // including what arrives after the page (the account loads a moment later).
  const [fresh, setFresh] = useState<ReadonlySet<string>>(() => new Set())
  useEffect(() => {
    const unread = items.filter(i => !i.read).map(i => i.id)
    if (unread.length === 0) return
    setFresh(prev => new Set([...prev, ...unread]))
    markRead(unread)
  }, [items, markRead])

  const focused = useRef<HTMLLIElement>(null)
  useEffect(() => {
    focused.current?.scrollIntoView({ block: 'start' })
  }, [focus, items.length])

  return (
    <YouScreen title="Notifications" way="back" to={YOU_PATH} label="You" testId="notifications">
      <div className="px-5 pb-10 pt-3">
        {items.length === 0 ? (
          <p className="pt-6 text-center text-[16px]" data-testid="notifications-empty">Nothing yet.</p>
        ) : (
          <ol className="flex flex-col">
            {items.map((item, i) => {
              const isNew = fresh.has(item.id) || !item.read
              const stamp = itemStamp(item.at)
              const last = i === items.length - 1
              return (
                <li
                  key={item.id}
                  ref={item.id === focus ? focused : undefined}
                  data-testid="notification"
                  data-new={isNew || undefined}
                  className="grid scroll-mt-4 grid-cols-[3.5rem_1fr] gap-x-3.5"
                >
                  {/* The date, stamped like a calendar's page, on a line through the list. */}
                  <div className="flex flex-col items-center">
                    <time
                      dateTime={item.at}
                      aria-label={itemDate(item.at)}
                      className={cn(
                        'flex w-14 flex-col items-center overflow-hidden rounded-[12px] border text-center',
                        isNew ? 'border-foreground bg-pick text-pick-foreground' : 'border-border bg-ground',
                      )}
                    >
                      <span className={cn(
                        'w-full py-0.5 text-[11px] font-bold uppercase tracking-[0.08em]',
                        isNew ? 'bg-pick-foreground/15' : 'border-b border-border',
                      )}>
                        {stamp.month}
                      </span>
                      <span className="pb-1 pt-0.5 text-[24px] font-bold leading-tight tabular-nums">{stamp.day}</span>
                      {stamp.year && <span className="-mt-1 pb-1 text-[11px] tabular-nums">{stamp.year}</span>}
                    </time>
                    {!last && <span aria-hidden className="mt-1.5 w-px flex-1 bg-border" />}
                  </div>
                  <article className={cn(
                    OUTLINE_TILE,
                    'mb-4 min-w-0 px-4 py-3.5',
                    isNew && 'border-[1.5px] border-foreground',
                  )}>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground">
                      {item.kind === 'pro'
                        ? <Gift className="size-3.5" aria-hidden />
                        : <Bell className="size-3.5" aria-hidden />}
                      <span>{item.kind === 'pro' ? 'Pro' : 'App update'}</span>
                      {stamp.ago && <><span aria-hidden>·</span><span>{stamp.ago}</span></>}
                      {isNew && (
                        <span className="ml-auto rounded-full bg-pick px-2 text-[12px] font-bold leading-5 text-pick-foreground">New</span>
                      )}
                    </p>
                    <h2 className="mt-1.5 text-[18px] font-semibold leading-snug">{item.title}</h2>
                    <div className="mt-2 flex flex-col gap-2.5 text-[15px] leading-relaxed">
                      {item.lines.map(line => <p key={line}>{line}</p>)}
                    </div>
                    {item.note && (
                      <blockquote className="mt-3 border-l-2 border-foreground pl-3 text-[15px] italic">
                        {item.note}
                      </blockquote>
                    )}
                    {item.link && (
                      <div className="mt-3.5">
                        <Link to={item.link.to} className={NOTICE_ACTION}>{item.link.label}</Link>
                      </div>
                    )}
                  </article>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </YouScreen>
  )
}
