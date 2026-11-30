import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'

interface IncompletePartsDialogProps {
  onCancel: () => void
  onConfirm: () => void
}

export function IncompletePartsDialog({ onCancel, onConfirm }: IncompletePartsDialogProps) {
  return (
    <Popup onClose={onCancel} labelledBy="incomplete-parts-title" layer="z-50">
      <div className="space-y-1">
        <PopupTitle id="incomplete-parts-title">Submit without answering every part?</PopupTitle>
        <p className="text-[15px]">
          You haven't filled in all parts of this question. Unanswered parts will be marked incorrect.
        </p>
      </div>
      <div className="flex flex-col gap-2.5">
        <Button size="main" className="w-full" onClick={onConfirm}>
          Submit Anyway
        </Button>
        <Button variant="edge" size="lg" className="w-full text-[17px]" onClick={onCancel}>
          Keep Answering
        </Button>
      </div>
    </Popup>
  )
}
