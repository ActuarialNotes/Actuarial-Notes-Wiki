import { useState } from 'react'
import { ChevronRight, ChevronUp } from 'lucide-react'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import type { ProjectCase } from '@/data/pcpaProjects'
import type { ProjectAttempt } from '@/lib/pcpaAttempt'
import { FigureFields } from './FigureFields'
import { figuresProgress } from '@/lib/figureGrade'

/**
 * The bar at the foot of a figures brief's Work view: how many figures are in,
 * and a popup to enter them in without leaving the editor or the console. The
 * note is written on the Deliver view, which the popup's last row leads to.
 */
export function AnswersDock({
  attempt,
  projectCase,
  onDeliver,
}: {
  attempt: ProjectAttempt
  projectCase: ProjectCase
  onDeliver: () => void
}) {
  const [open, setOpen] = useState(false)
  const { filled, total, noteWords } = figuresProgress(attempt, projectCase)
  return (
    <>
      <div className="shrink-0 border-t border-border bg-ground px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          data-testid="answers-dock"
          className="mx-auto flex h-12 w-full max-w-xl items-center gap-2.5 rounded-[14px] border-[1.5px] border-foreground px-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex-1 text-base font-bold">Answers</span>
          <span className="text-sm font-medium tabular-nums">{filled} of {total} figures</span>
          <ChevronUp className="h-5 w-5" strokeWidth={2.5} aria-hidden />
        </button>
      </div>
      {open && (
        <Popup onClose={() => setOpen(false)} labelledBy="answers-title">
          <div className="flex flex-col gap-5" data-own-keys>
            <div className="flex items-center justify-between gap-3">
              <PopupTitle id="answers-title">Answers</PopupTitle>
              <Button variant="edge" size="sm" onClick={() => setOpen(false)}>Done</Button>
            </div>
            <FigureFields attempt={attempt} projectCase={projectCase} locked={false} idPrefix="dock-figure" />
            <button
              type="button"
              onClick={() => { setOpen(false); onDeliver() }}
              className="flex min-h-12 items-center gap-2.5 border-t border-border pt-3 text-left text-[15px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex-1">Note</span>
              <span className="font-medium">{noteWords ? `${noteWords} word${noteWords === 1 ? '' : 's'}` : 'Not written'}</span>
              <ChevronRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />
            </button>
          </div>
        </Popup>
      )}
    </>
  )
}
