// The newest notification the reader hasn't read, on Today
// (docs/notifications.md): a change to the app, or Pro extended by hand. The ✕
// marks it read, here and on every device; the rest is on
// `/you/notifications`, where the reader can read it again.

import { Bell, Gift } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Notice, NOTICE_ACTION } from '@/components/ui/Notice'
import { useNotifications } from '@/hooks/useNotifications'
import { notificationPath } from '@/lib/you'

export function NotificationNotice({ className }: { className?: string }) {
  const { newest, unread, markRead } = useNotifications()
  if (!newest) return null
  const pro = newest.kind === 'pro'
  // A Pro extension is short and said whole; a change says its first line here.
  const lines = pro ? newest.lines : newest.lines.slice(0, 1)
  const others = unread - 1
  return (
    <Notice
      testId="notification-notice"
      title={newest.title}
      icon={pro ? Gift : Bell}
      onDismiss={() => markRead([newest.id])}
      className={className}
      actions={(!pro || others > 0) ? (
        <>
          {!pro && (
            <Link to={notificationPath(newest.id)} className={NOTICE_ACTION} data-testid="notification-notice-more">
              Read more
            </Link>
          )}
          {others > 0 && (
            <Link to={notificationPath()} className={NOTICE_ACTION}>
              {others} more
            </Link>
          )}
        </>
      ) : undefined}
    >
      {lines.map(line => <p key={line}>{line}</p>)}
      {newest.note && <p className="mt-2 italic">“{newest.note}”</p>}
    </Notice>
  )
}
