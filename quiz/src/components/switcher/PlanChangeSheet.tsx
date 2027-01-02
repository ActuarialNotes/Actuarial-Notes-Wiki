// "Regenerate your study plan?": asked before any change to what a plan is
// built from is saved (hooks/useChangePlan.ts). It lists what would change, so
// a slip shows; closing it any way but the main button leaves the plan alone.

import { useId } from 'react'
import { ArrowRight } from 'lucide-react'
import { ExamLogo } from '@/components/ExamLogo'
import { Button } from '@/components/ui/button'
import { ROW_CARD } from '@/components/ui/OutlineCard'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { usePlanChange } from '@/stores/planChange'

export default function PlanChangeSheet() {
  const titleId = useId()
  const ask = usePlanChange(s => s.ask)
  if (!ask) return null
  const undo = () => ask.answer(false)

  return (
    <Popup onClose={undo} labelledBy={titleId} layer="z-[90]">
      <div className="flex items-center gap-3" data-testid="plan-change">
        <ExamLogo examKey={ask.exam.key} size="sm" />
        <p className="text-base font-semibold">{ask.exam.name}</p>
      </div>
      <PopupTitle id={titleId}>Regenerate your study plan?</PopupTitle>

      <ul className={ROW_CARD} aria-label="What changes">
        {ask.rows.map(row => (
          <li key={row.label} className="flex flex-col gap-0.5 py-3" data-testid="plan-change-row">
            <span className="text-[15px]">{row.label}</span>
            <span className="flex flex-wrap items-center gap-x-2 text-[17px]">
              <span className="sr-only">from </span>
              <span>{row.from}</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span className="sr-only"> to </span>
              <span className="font-bold">{row.to}</span>
            </span>
          </li>
        ))}
      </ul>

      <p className="text-[15px] leading-snug">
        Your plan is built again to fit the change. Your levels stay as they are.
      </p>

      <PopupFoot>
        <Button size="main" className="w-full" data-sound="planRefresh" onClick={() => ask.answer(true)}>
          Regenerate study plan
        </Button>
        <Button size="main" variant="edge" className="w-full" onClick={undo}>
          Undo change
        </Button>
      </PopupFoot>
    </Popup>
  )
}
