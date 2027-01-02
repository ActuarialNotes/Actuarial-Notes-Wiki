// A concept's **Comprehension Check**: the button in the foot, beside Practice,
// and the sheet it opens over the page (components/learn/ComprehensionCheck.tsx,
// lib/comprehensionQuestions.ts). The concept's page and the reader both take
// the pair from here. A concept with no questions has neither.
//
// The button says where the reader stands: **Check**, then "1 of 3" when the
// check was closed part way, then the green tick alone once the page is read.

import { useEffect, useState, type ReactNode } from 'react'
import { create } from 'zustand'
import { Button } from '@/components/ui/button'
import { ComprehensionCheckSheet } from '@/components/learn/ComprehensionCheck'
import { ReadTick } from '@/components/learn/ReadMark'
import { useIsRead } from '@/hooks/useReadConcepts'
import { hasComprehensionQuestions, type CheckState } from '@/lib/comprehensionQuestions'
import { cn } from '@/lib/utils'

interface CheckProgressState {
  /** Checks under way, by concept: a check closed part way is taken up where it was left. */
  checks: Record<string, CheckState>
  set: (concept: string, state: CheckState | null) => void
}

/** Kept for the visit only. What lasts is the read mark (hooks/useReadConcepts.ts). */
const useCheckProgress = create<CheckProgressState>(set => ({
  checks: {},
  set: (concept, state) => set(s => {
    const checks = { ...s.checks }
    if (state) checks[concept] = state
    else delete checks[concept]
    return { checks }
  }),
}))

export function useComprehensionCheck(
  concept: string | null,
  { size, practice = null }: {
    /** `main` beside a page's 58px Practice, `foot` beside the reader's 52px one. */
    size: 'main' | 'foot'
    /** The concept's Practice button, for the end of the check. */
    practice?: ((close: () => void) => ReactNode) | null
  },
): {
  button: ReactNode
  sheet: ReactNode
  /** The sheet is up and has the keyboard. */
  open: boolean
} {
  const [has, setHas] = useState<string | null>(null)
  const [openFor, setOpenFor] = useState<string | null>(null)
  const read = useIsRead(concept)
  const state = useCheckProgress(s => (concept ? s.checks[concept] ?? null : null))
  const setProgress = useCheckProgress(s => s.set)

  useEffect(() => {
    // Gone to another page with the check up: it does not come back by itself.
    setOpenFor(null)
    if (!concept) return
    let cancelled = false
    hasComprehensionQuestions(concept)
      .then(yes => { if (!cancelled && yes) setHas(concept) })
      .catch(() => { /* no check to offer */ })
    return () => { cancelled = true }
  }, [concept])

  if (!concept || has !== concept) return { button: null, sheet: null, open: false }

  const open = openFor === concept
  const close = () => setOpenFor(null)
  const begun = state ? state.right.length : 0
  const total = state ? new Set([...state.queue, ...state.right]).size : 0
  const label = read
    ? 'Comprehension Check, read'
    : begun > 0 ? `Comprehension Check, ${begun} of ${total} right` : 'Comprehension Check'

  return {
    open,
    button: (
      <Button
        variant="edge"
        onClick={() => setOpenFor(concept)}
        aria-label={label}
        aria-haspopup="dialog"
        title="Comprehension Check"
        data-testid="comprehension-open"
        className={cn(
          'shrink-0 text-base',
          size === 'main' ? 'h-[58px]' : 'h-[52px]',
          read ? cn('px-0', size === 'main' ? 'w-[58px]' : 'w-[52px]') : 'min-w-[72px] px-4 max-[359px]:min-w-0 max-[359px]:px-2.5',
        )}
      >
        {read ? <ReadTick size="lg" /> : begun > 0 ? `${begun} of ${total}` : 'Check'}
      </Button>
    ),
    sheet: open ? (
      <ComprehensionCheckSheet
        concept={concept}
        state={state}
        onState={next => setProgress(concept, next)}
        onClose={close}
        practice={practice?.(close) ?? null}
      />
    ) : null,
  }
}
