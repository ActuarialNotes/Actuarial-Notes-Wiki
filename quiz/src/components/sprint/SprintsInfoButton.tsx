import { useId, useState } from 'react'
import { Info } from 'lucide-react'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { AUTOMATIC_SECONDS } from '@/lib/sprint'

/** The info button beside the Sprints title: what a sprint is, and what "automatic" on its cards means. */
export function SprintsInfoButton() {
  const [open, setOpen] = useState(false)
  const titleId = useId()
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="How Sprints work"
        aria-haspopup="dialog"
        data-testid="sprints-info"
        className="-mr-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Info aria-hidden="true" className="h-[22px] w-[22px]" />
      </button>
      {open && (
        <Popup onClose={() => setOpen(false)} labelledBy={titleId}>
          <PopupTitle id={titleId}>How Sprints work</PopupTitle>
          <p className="text-[17px] leading-snug">You do quick, one-step calculations in your head.</p>
          <p className="text-[17px] leading-snug">
            A formula is automatic once you get it right five times in a row, in about {AUTOMATIC_SECONDS} seconds each.
          </p>
        </Popup>
      )}
    </>
  )
}
