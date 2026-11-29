import { useId } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OutlineCard, OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { useStreak } from '@/hooks/useStreak'
import { useXp } from '@/hooks/useXp'

interface Props {
  /** The quiz's score as the results page prints it: "7", "9" and its unit. */
  score: { earned: string; possible: string; unit: string }
  /** How many concepts this quiz levelled up. */
  levelledUp: number
  /** Open the sign-up form; the review is where it returns to. */
  onCreateAccount: () => void
  onSignIn: () => void
  onClose: () => void
}

/**
 * Asks a visitor to save their progress, once, after their first finished quiz
 * (the rule is `lib/guestSavePrompt.ts`). It plays last, after the level-up
 * ceremony, the streak and Rewards. The card lists what this browser is
 * holding, so the reason to sign up is the reader's own progress. Signing up
 * or in from here lands back on /review, which syncs the finished quiz to the
 * new account. The ✕ is "Not now".
 */
export function GuestSavePrompt({ score, levelledUp, onCreateAccount, onSignIn, onClose }: Props) {
  const titleId = useId()
  const streak = useStreak()
  const xp = useXp()

  const rows: { name: string; figure: string; unit?: string }[] = [
    { name: 'This quiz', figure: score.earned, unit: `of ${score.possible}${score.unit}` },
  ]
  if (levelledUp > 0) rows.push({ name: 'Concepts levelled up', figure: String(levelledUp) })
  if (streak.currentStreak > 0) {
    rows.push({ name: 'Streak', figure: String(streak.currentStreak), unit: streak.currentStreak === 1 ? 'day' : 'days' })
  }
  if (xp.totalXp > 0) rows.push({ name: 'XP', figure: String(xp.totalXp) })

  return (
    <Popup onClose={onClose} labelledBy={titleId} layer="z-[100]">
      <div className="flex items-center justify-between gap-3">
        <PopupTitle id={titleId}>Save your progress</PopupTitle>
        <button
          type="button"
          onClick={onClose}
          aria-label="Not now"
          className="-my-2.5 -mr-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>

      <OutlineCard className="px-4">
        <ul>
          {rows.map(row => (
            <li key={row.name} className={`flex min-h-[52px] items-center gap-3 py-3 text-[17px] ${OUTLINE_ROW_RULE}`}>
              <span className="min-w-0 flex-1">{row.name}</span>
              <span className="shrink-0 tabular-nums">
                <strong>{row.figure}</strong>
                {row.unit && <span className="text-[15px]"> {row.unit}</span>}
              </span>
            </li>
          ))}
        </ul>
      </OutlineCard>

      <p className="text-[17px] leading-normal">
        Kept in this browser only. An account keeps it on every device.
      </p>

      <div className="flex flex-col gap-2.5">
        <Button size="main" className="w-full" onClick={onCreateAccount} autoFocus>
          Create an account
        </Button>
        <Button variant="edge" size="lg" className="w-full text-[17px]" onClick={onSignIn}>
          I have an account
        </Button>
      </div>
    </Popup>
  )
}
