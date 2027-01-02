// How long to pay for Pro at a time: one row a plan, the shortest that runs
// past the reader's exam marked (docs/pro-plans.md). Real radio buttons, so the
// arrow keys and a screen reader work as they do on any form.

import { useId } from 'react'
import { CheckMark } from '@/components/CheckMark'
import { SwitchRow } from '@/components/you/rows'
import { PRO_PLANS, dollars, planCents, planMonthly, planName, planSaving, savingRange, type ProPlanId } from '@/lib/proPlans'
import { cn } from '@/lib/utils'

export function PlanPicker({ value, onChange, renew, onRenew, through, disabled }: {
  value: ProPlanId
  onChange: (next: ProPlanId) => void
  renew: boolean
  /** Turns renewing on or off; absent while the reader has time left, when only a pass can be added. */
  onRenew?: (next: boolean) => void
  /** The plan that runs through the reader's exam, and how to say so. */
  through: { id: ProPlanId; text: string } | null
  disabled?: boolean
}) {
  const name = useId()
  return (
    <fieldset className="flex flex-col gap-2" disabled={disabled} data-testid="plan-picker">
      <legend className="mb-3 text-title font-bold">How long do you want Pro?</legend>
      {PRO_PLANS.map(plan => {
        const on = plan.id === value
        return (
          <label
            key={plan.id}
            data-testid={`plan-${plan.id}`}
            className={cn(
              'flex min-h-[64px] cursor-pointer items-center gap-3 rounded-[18px] px-4 py-2.5',
              'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-ground',
              // An inset line, so choosing a row doesn't move what is in it.
              on ? 'shadow-[inset_0_0_0_2px_hsl(var(--foreground))]' : 'shadow-[inset_0_0_0_1px_hsl(var(--border))]',
            )}
          >
            <input type="radio" name={name} value={plan.id} checked={on} onChange={() => onChange(plan.id)} className="sr-only" />
            <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center" aria-hidden="true">
              {on ? <CheckMark className="h-[22px] w-[22px] text-foreground" /> : <span className="h-[22px] w-[22px] rounded-full border-[1.5px] border-border" />}
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[17px] font-semibold">{planName(plan)}</span>
              {through?.id === plan.id && <span className="text-[13px] leading-snug">{through.text}</span>}
              {onRenew && (
                <span className="text-[13px] leading-snug" data-testid={`saving-${plan.id}`}>
                  {renew ? `You save ${dollars(planSaving(plan).cents)} (${planSaving(plan).percent}%)` : `Renewing saves ${dollars(planSaving(plan).cents)}`}
                </span>
              )}
            </span>
            <span className="flex shrink-0 flex-col items-end tabular-nums">
              <span className="text-[20px] font-bold leading-tight">{dollars(planCents(plan, renew))}</span>
              <span className="text-[13px]">{planMonthly(plan, renew)}</span>
            </span>
          </label>
        )
      })}
      {onRenew && <SwitchRow label={`Auto-renew, save ${savingRange()}`} on={renew} onChange={onRenew} testId="upgrade-renew" />}
    </fieldset>
  )
}
