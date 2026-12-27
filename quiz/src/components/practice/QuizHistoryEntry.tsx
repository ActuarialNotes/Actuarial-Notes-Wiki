// The way into Quiz history (docs/quiz-history.md), a row on the Quiz screen
// and on You. With Pro it goes to the list; without, it carries the Pro tag and
// opens a popup with the way to Upgrade (or to sign in, for a visitor, since
// history is kept with the account). Nothing of the history is fetched here.

import { useEffect, useId, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ProBadge } from '@/components/ProBadge'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { useAuth } from '@/hooks/useAuth'
import { useSubscription } from '@/hooks/useSubscription'
import { QUIZ_HISTORY_PATH } from '@/lib/quizHistory'
import { upgradePath } from '@/lib/upgradeBenefits'
import { cn } from '@/lib/utils'

export function QuizHistoryProPopup({ signedIn, onClose }: { signedIn: boolean; onClose: () => void }) {
  const titleId = useId()
  return (
    <Popup onClose={onClose} labelledBy={titleId} layer="z-[60]" className="sm:max-w-md">
      <div className="flex flex-col gap-2" data-testid="quiz-history-pro">
        <ProBadge size="md" className="self-start" />
        <PopupTitle id={titleId}>Quiz history</PopupTitle>
        <p className="text-[15px] leading-relaxed">
          Every quiz you finish, with its score and time, and its results screen to open again: what you
          missed, the explanations and what levelled up.
        </p>
      </div>
      <div className="flex flex-col gap-2.5">
        {signedIn ? (
          <Link to={upgradePath('history')} onClick={onClose} className={cn(buttonVariants({ size: 'main' }), 'w-full')} data-testid="quiz-history-upgrade">
            Upgrade to Pro
          </Link>
        ) : (
          <Link
            to="/auth"
            state={{ from: QUIZ_HISTORY_PATH }}
            className={cn(buttonVariants({ size: 'main' }), 'w-full')}
            data-testid="quiz-history-sign-in"
          >
            Sign in
          </Link>
        )}
        <button type="button" onClick={onClose} className={cn(buttonVariants({ variant: 'edge' }), 'w-full')}>
          Not now
        </button>
      </div>
    </Popup>
  )
}

/**
 * The entry, drawn by its host (`render` gets the row's tag and either a link
 * target or an opener): the Quiz screen and You draw their rows differently.
 */
export function QuizHistoryEntry({
  render,
}: {
  render: (entry: { to?: string; onOpen?: () => void; tag: ReactNode }) => ReactNode
}) {
  const { user } = useAuth()
  const { isPro, loading } = useSubscription()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const unlocked = !!user && isPro
  // A tap made before the plan is known waits for it: then the list opens for
  // Pro, the popup for anyone else. (A link here took a free reader who tapped
  // early to the history's locked page instead of the popup.)
  useEffect(() => {
    if (!open || loading || !unlocked) return
    setOpen(false)
    navigate(QUIZ_HISTORY_PATH)
  }, [open, loading, unlocked, navigate])
  return (
    <>
      {unlocked && !loading
        ? render({ to: QUIZ_HISTORY_PATH, tag: null })
        // No Pro tag until the plan is known, so a Pro reader never sees one flash.
        : render({ onOpen: () => setOpen(true), tag: loading ? null : <ProBadge /> })}
      {open && !loading && !unlocked && <QuizHistoryProPopup signedIn={!!user} onClose={() => setOpen(false)} />}
    </>
  )
}
