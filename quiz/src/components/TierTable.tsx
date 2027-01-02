// Free beside Pro, a row a feature (docs/pro-plans.md): what Free holds first,
// with the promise that it stays free, then what only Pro has, on a shaded
// block. Each of Pro's rows opens on what the feature does; the first, which is
// the one the reader came for, starts open.

import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { FREE_FEATURES, type TierFeature } from '@/lib/upgradeBenefits'
import { cn } from '@/lib/utils'

export interface ProFeature extends TierFeature {
  id: string
  detail: ReactNode
}

const SHADE = 'bg-foreground/10'
const RULE = 'hair-b border-b border-border'

function Mark({ on, className }: { on: boolean; className?: string }) {
  return (
    <td className={cn('w-14 py-2.5 text-center align-middle', className)}>
      {on
        ? <CheckMark className="mx-auto h-[20px] w-[20px] text-foreground" />
        : <span aria-hidden="true">–</span>}
      <span className="sr-only">{on ? 'Included' : 'Not included'}</span>
    </td>
  )
}

function Name({ feature }: { feature: TierFeature }) {
  return (
    <>
      <span className="block font-bold">{feature.title}</span>{' '}
      <span className="block text-[13px]">{feature.line}</span>
    </>
  )
}

function ProRow({ feature, open, onToggle, first, last }: {
  feature: ProFeature
  open: boolean
  onToggle: () => void
  first: boolean
  last: boolean
}) {
  const id = useId()
  // The cells carry the line, the shade and the corners: a row can't draw them.
  const cell = cn(SHADE, !open && !last && RULE)
  const foot = last && !open
  return (
    <>
      <tr data-testid={`tier-${feature.id}`}>
        <th scope="row" className={cn(cell, 'p-0 text-left font-normal', first && 'rounded-tl-[14px]', foot && 'rounded-bl-[14px]')}>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={open ? id : undefined}
            onClick={onToggle}
            className="flex min-h-11 w-full items-center gap-2 rounded-[14px] py-2.5 pl-3 pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <span className="min-w-0 flex-1"><Name feature={feature} /></span>
            <ChevronDown aria-hidden="true" className={cn('h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none', open && 'rotate-180')} />
          </button>
        </th>
        <Mark on={false} className={cell} />
        <Mark on className={cn(cell, first && 'rounded-tr-[14px]', foot && 'rounded-br-[14px]')} />
      </tr>
      {open && (
        <tr id={id} data-testid={`tier-${feature.id}-detail`}>
          <td colSpan={3} className={cn(SHADE, 'px-3 pb-4 pt-1', last ? 'rounded-b-[14px]' : RULE)}>
            {feature.detail}
          </td>
        </tr>
      )}
    </>
  )
}

/** `pro` is Pro's features, the one the reader came for first. */
export function TierTable({ pro }: { pro: readonly ProFeature[] }) {
  // What the reader has opened or closed; until then the first is open, which
  // can change while their exam is still loading.
  const [toggled, setToggled] = useState<Record<string, boolean>>({})
  const isOpen = (id: string, i: number) => toggled[id] ?? i === 0
  return (
    <div className="flex flex-col gap-4" data-testid="tier-table">
      <table className="-mx-3 w-[calc(100%+1.5rem)] border-separate border-spacing-0 text-[15px] leading-snug">
        <caption className="sr-only">What Free and Pro include</caption>
        <thead>
          <tr className="text-[17px] font-bold">
            <td className="border-b border-border" />
            <th scope="col" className="w-14 border-b border-border pb-2.5 text-center">Free</th>
            <th scope="col" className="w-14 border-b border-border pb-2.5 text-center">Pro</th>
          </tr>
        </thead>
        <tbody data-testid="tier-free">
          {FREE_FEATURES.map((feature, i) => {
            const rule = i < FREE_FEATURES.length - 1 && RULE
            return (
              <tr key={feature.title}>
                <th scope="row" className={cn(rule, 'py-2.5 pl-3 pr-2 text-left font-normal')}><Name feature={feature} /></th>
                <Mark on className={cn(rule)} />
                <Mark on className={cn(rule)} />
              </tr>
            )
          })}
        </tbody>
        <tbody data-testid="tier-pro">
          {pro.map((feature, i) => (
            <ProRow
              key={feature.id}
              feature={feature}
              open={isOpen(feature.id, i)}
              onToggle={() => setToggled(t => ({ ...t, [feature.id]: !isOpen(feature.id, i) }))}
              first={i === 0}
              last={i === pro.length - 1}
            />
          ))}
        </tbody>
      </table>
      <p className="text-[15px] font-semibold leading-normal">Everything in Free stays free.</p>
    </div>
  )
}
