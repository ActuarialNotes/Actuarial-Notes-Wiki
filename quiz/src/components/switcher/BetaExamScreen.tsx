// What Beta means, shown over the whole screen when a reader picks a Beta exam
// to add, before its date is asked. It says what the study guide's Beta popup
// says (`BetaExamDetails`). Nothing is added until they have pressed
// I understand; Back and Escape return to where the exam was picked.

import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { BetaExamDetails } from '@/components/wiki/BetaExamInfo'

export function BetaExamScreen({
  header, onUnderstand, onBack,
}: {
  /** The flow's own top row: Back, the exam and Close. */
  header: ReactNode
  onUnderstand: () => void
  onBack: () => void
}) {
  const titleId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const onBackRef = useRef(onBack)
  onBackRef.current = onBack

  useLayoutEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const root = rootRef.current
    root?.focus()

    // On the window, so ahead of the keys of the popup underneath, which would close it.
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        if (!e.repeat) onBackRef.current()
      } else if (e.key === 'Tab') {
        e.preventDefault()
        e.stopPropagation()
        const stops = Array.from(root?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [])
        const at = stops.indexOf(document.activeElement as HTMLElement)
        const next = e.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : (at + 1) % stops.length
        stops[next]?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      // Back: the row the exam was picked from is still there.
      before?.focus?.()
    }
  }, [])

  return (
    <OverlayPortal>
      <div
        ref={rootRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        data-testid="beta-exam-screen"
        className="fixed inset-0 z-[90] flex flex-col bg-ground text-foreground outline-none"
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto flex w-full max-w-md flex-col gap-[22px] px-5 pb-6 pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-10">
            {header}
            <h2 id={titleId} className="text-display font-bold leading-tight tracking-tight">This exam is in Beta</h2>
            <BetaExamDetails />
          </div>
        </div>
        <div className="mx-auto w-full max-w-md shrink-0 px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-3 sm:pb-10">
          <Button size="main" className="w-full" onClick={onUnderstand}>I understand</Button>
        </div>
      </div>
    </OverlayPortal>
  )
}
