// The plan built again after a change, forming over whatever page the change
// was made on: the screen Add an exam ends on, without its offers.

import { Popup } from '@/components/ui/Popup'
import { PlanFormingStep } from '@/components/switcher/AddExamFlow'
import { usePlanChange } from '@/stores/planChange'

export default function PlanFormingSheet() {
  const forming = usePlanChange(s => s.forming)
  const end = usePlanChange(s => s.endForming)
  if (!forming) return null
  return (
    <Popup onClose={end} label="Your study plan" full aboveReader>
      <PlanFormingStep
        exam={forming.exam}
        examDate={forming.examDate}
        onDone={end}
        doneLabel="Done"
        offerVacation={false}
      />
    </Popup>
  )
}
