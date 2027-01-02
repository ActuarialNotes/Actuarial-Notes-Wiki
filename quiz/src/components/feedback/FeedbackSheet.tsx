// Send feedback: what kind, the message, and the page it was sent from, saved
// to `app_feedback` in one press. No mail app is needed; if the save fails, the
// same words can still go by email. Logic in lib/feedback.ts.

import { useId, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { TickBox } from '@/components/ui/TickBox'
import { inkChip } from '@/components/ui/ink'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import {
  FEEDBACK_KINDS,
  FEEDBACK_MAX_LENGTH,
  feedbackMailto,
  feedbackPage,
  feedbackRow,
  type FeedbackKind,
} from '@/lib/feedback'
import { cn } from '@/lib/utils'
import { useFeedback } from '@/stores/feedback'
import { ReadMark } from './ReadMark'

// Outlined fields on the ground (style guide §13.1).
const FIELD =
  'flex w-full rounded-[14px] border border-border bg-ground px-3.5 py-2.5 text-[16px] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

type Status = 'editing' | 'sending' | 'sent' | 'failed'

export default function FeedbackSheet({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const { user } = useAuth()
  const { pathname } = useLocation()
  // The page under the sheet when it opened.
  const page = useMemo(() => feedbackPage(pathname), []) // eslint-disable-line react-hooks/exhaustive-deps
  const [kind, setKind] = useState<FeedbackKind>('problem')
  const [body, setBody] = useState('')
  const [withPage, setWithPage] = useState(true)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('editing')
  const markSent = useFeedback(s => s.markSent)

  const draft = { kind, body, page: withPage ? page : null, email }

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    const row = feedbackRow(draft, user?.id ?? null)
    if (!row || status === 'sending') return
    setStatus('sending')
    const { error } = await supabase.from('app_feedback').insert(row)
    if (error) {
      console.error('feedback: insert failed:', error)
      setStatus('failed')
      return
    }
    setStatus('sent')
    markSent()
  }

  if (status === 'sent') {
    const kindLabel = FEEDBACK_KINDS.find(k => k.value === kind)?.label
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        <div className="flex justify-center pt-1">
          <ReadMark />
        </div>
        <PopupTitle id={titleId} className="text-center">Thank you</PopupTitle>
        <p className="text-center text-[16px] leading-normal" data-testid="feedback-sent">
          We received your message{user || draft.email ? ' and will reply by email' : ''}.{user ? ' It’s listed under You › Your reports.' : ''}
        </p>
        <figure className="rounded-[14px] border border-border px-3.5 py-3" data-testid="feedback-sent-message">
          <figcaption className="mb-1.5 text-[13px] font-semibold">{kindLabel}</figcaption>
          <blockquote className="max-h-48 overflow-y-auto whitespace-pre-wrap break-words text-[15px] leading-normal">
            {body.trim()}
          </blockquote>
          {draft.page && (
            <p className="mt-2 break-all font-mono text-[13px]">{draft.page}</p>
          )}
        </figure>
        <Button size="main" className="w-full" onClick={onClose}>Done</Button>
      </Popup>
    )
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Send feedback</PopupTitle>
      <form onSubmit={send} className="space-y-4" data-testid="feedback-sheet">
        <div role="radiogroup" aria-label="Kind" className="flex flex-wrap gap-1.5">
          {FEEDBACK_KINDS.map(k => (
            <button
              key={k.value}
              type="button"
              role="radio"
              aria-checked={kind === k.value}
              onClick={() => setKind(k.value)}
              className={cn(inkChip(kind === k.value), 'text-[15px]')}
            >
              {k.label}
            </button>
          ))}
        </div>
        <textarea
          aria-label="Your message"
          value={body}
          onChange={e => setBody(e.target.value)}
          maxLength={FEEDBACK_MAX_LENGTH}
          placeholder={
            kind === 'problem' ? 'What happened, and what did you expect?'
            : kind === 'idea' ? 'What would make the app better for you?'
            : 'What’s working for you?'
          }
          rows={5}
          autoFocus
          className={cn(FIELD, 'h-auto resize-none')}
          data-testid="feedback-body"
        />
        {/* A 44px target whose margins keep the form's 16px gaps to the box. */}
        <button
          type="button"
          role="checkbox"
          aria-checked={withPage}
          data-sound="tick"
          data-testid="feedback-with-page"
          onClick={() => setWithPage(on => !on)}
          className="!-mb-2.5 !mt-1.5 flex min-h-[44px] w-full items-center gap-3 rounded-lg text-left text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <TickBox state={withPage ? 'all' : 'none'} />
          <span className="min-w-0">
            Include this page <span className="break-all font-mono text-[13px]">{page}</span>
          </span>
        </button>
        {!user && (
          <input
            type="email"
            aria-label="Your email, for a reply"
            placeholder="Email, if you’d like a reply"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className={FIELD}
          />
        )}
        {status === 'failed' && (
          <p role="alert" className="text-[15px] leading-normal">
            It couldn’t be sent just now.{' '}
            <a href={feedbackMailto(draft)} className="font-semibold underline">Send it by email instead</a>
          </p>
        )}
        <PopupFoot>
          <Button type="submit" size="main" className="w-full" disabled={!body.trim() || status === 'sending'} data-testid="feedback-send">
            {status === 'sending' ? 'Sending…' : 'Send'}
          </Button>
        </PopupFoot>
      </form>
    </Popup>
  )
}
