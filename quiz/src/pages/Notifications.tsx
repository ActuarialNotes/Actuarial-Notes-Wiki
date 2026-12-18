// Notifications (docs/notifications.md), `/you/notifications`: everything the
// app has told the reader, newest first, to be read again. What was unread
// when the page opened is marked New, and is read from then on. `?item=<id>`
// scrolls to one (Today's "Read more").

import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { usePageLabel } from '@/hooks/useBack'
import { useNotifications } from '@/hooks/useNotifications'
import { itemDate } from '@/lib/notifications'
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
          <ul className="flex flex-col gap-3">
            {items.map(item => {
              const isNew = fresh.has(item.id) || !item.read
              return (
                <li
                  key={item.id}
                  ref={item.id === focus ? focused : undefined}
                  data-testid="notification"
                  data-new={isNew || undefined}
                  className={cn(OUTLINE_TILE, 'scroll-mt-4 px-4 py-3.5', isNew && 'border-[1.5px] border-foreground')}
                >
                  <p className="flex items-center gap-2 text-[14px]">
                    <time dateTime={item.at}>{itemDate(item.at)}</time>
                    {isNew && <span className="rounded-full bg-pick px-2 text-[12px] font-bold leading-5 text-pick-foreground">New</span>}
                  </p>
                  <h2 className="mt-1 text-[17px] font-semibold leading-snug">{item.title}</h2>
                  <div className="mt-1.5 flex flex-col gap-2 text-[15px] leading-normal">
                    {item.lines.map(line => <p key={line}>{line}</p>)}
                    {item.note && <p className="italic">“{item.note}”</p>}
                  </div>
                  {item.link && (
                    <div className="mt-3">
                      <Link to={item.link.to} className={NOTICE_ACTION}>{item.link.label}</Link>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </YouScreen>
  )
}
