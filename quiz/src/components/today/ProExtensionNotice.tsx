// Pro extended by hand (docs/pro-extensions.md): a notice on Today for the
// newest extension still in force that the reader hasn't put away. The ✕
// marks it seen on the account, so it shows once, on whichever device is
// opened first. The words are lib/proExtension.ts's.

import { Gift } from 'lucide-react'
import { Notice } from '@/components/ui/Notice'
import { useSubscription } from '@/hooks/useSubscription'
import { useProExtensions } from '@/hooks/useProExtensions'
import { extensionInForce, extensionNotice } from '@/lib/proExtension'

export function ProExtensionNotice({
  userId,
  nameOf,
  className,
}: {
  userId: string | null
  /** "Exam FM", for an exam_progress key. */
  nameOf: (examId: string) => string
  className?: string
}) {
  const { rows, markSeen } = useProExtensions(userId)
  const { currentPeriodEnd, loading } = useSubscription()
  if (loading) return null
  const ext = extensionInForce(rows, currentPeriodEnd)
  if (!ext || ext.seen_at) return null
  const text = extensionNotice(ext, ext.exam_id ? nameOf(ext.exam_id) : null)
  return (
    <Notice
      testId="pro-extension-notice"
      title={text.title}
      icon={Gift}
      onDismiss={() => markSeen(ext.id)}
      className={className}
    >
      {text.lines.map(line => <p key={line}>{line}</p>)}
      {ext.note && <p className="mt-2 italic">“{ext.note}”</p>}
    </Notice>
  )
}
