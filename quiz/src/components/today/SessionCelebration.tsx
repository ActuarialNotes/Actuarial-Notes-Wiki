// The moment today's session is done: confetti falls over the whole screen,
// the desk bell rings (`complete`, docs/sound-design.md) and a popup says what
// the day got done. Played once per day and exam, when the card's Done state
// is new since Today was last on screen (the `session` key of
// `hooks/useDoneReveal.ts`), after the concepts' ticks have landed.

import { useMemo } from 'react'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { useSoundOnMount } from '@/hooks/useSoundEffects'
import { finishedSummary, type SessionView } from '@/lib/todaySession'

const PIECES = 64

export function SessionCelebration({
  view, missed, onClose, onFixMissed,
}: {
  view: SessionView
  /** Questions missed today and not yet fixed. */
  missed: number
  onClose: () => void
  onFixMissed: () => void
}) {
  useSoundOnMount('complete')
  const still = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Fixed per piece, so the fall looks the same every time.
  const confetti = useMemo(
    () => Array.from({ length: PIECES }, (_, i) => ({
      left: (i * 37 + (i % 5) * 7) % 100,
      delay: (i % 12) * 70 + Math.floor(i / 12) * 40,
      duration: 2200 + ((i * 131) % 1200),
      drift: ((i * 53) % 160) - 80,
      spin: ((i * 97) % 720) + 240,
      tint: i % 3 === 0,
      wide: i % 2 === 0,
    })),
    [],
  )

  return (
    <>
      {!still && (
        <OverlayPortal>
          <div aria-hidden className="pointer-events-none fixed inset-0 z-[81] overflow-hidden">
            {confetti.map((p, i) => (
              <span
                key={i}
                className={`today-confetti absolute -top-3 block rounded-[1px] ${p.tint ? 'bg-tint' : 'bg-foreground'}`}
                style={{
                  left: `${p.left}%`,
                  width: p.wide ? 10 : 6,
                  height: p.wide ? 6 : 11,
                  animationDelay: `${p.delay}ms`,
                  animationDuration: `${p.duration}ms`,
                  ['--drift' as string]: `${p.drift}px`,
                  ['--spin' as string]: `${p.spin}deg`,
                }}
              />
            ))}
          </div>
        </OverlayPortal>
      )}
      <Popup onClose={onClose} labelledBy="session-done-title" className="text-center" sound="none">
        <div className="flex flex-col items-center gap-4 pt-2">
          <span aria-hidden className="relative flex h-24 w-24 items-center justify-center">
            <span className="streak-celebrate-halo absolute inset-0 rounded-full border border-border" />
            <CheckMark className="session-done-pop h-16 w-16 text-foreground" />
          </span>
          <div className="space-y-1.5">
            <PopupTitle id="session-done-title">You finished today's session</PopupTitle>
            <p className="text-[15px]">{finishedSummary(view.steps)}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-2">
          <Button size="main" className="w-full" onClick={onClose} autoFocus>
            Done
          </Button>
          {missed > 0 && (
            <Button
              variant="edge"
              size="lg"
              className="h-[52px] w-full text-base"
              data-sound="begin"
              onClick={() => { onClose(); onFixMissed() }}
            >
              {missed === 1 ? 'Fix the 1 you missed' : `Fix the ${missed} you missed`}
            </Button>
          )}
        </div>
      </Popup>
    </>
  )
}
