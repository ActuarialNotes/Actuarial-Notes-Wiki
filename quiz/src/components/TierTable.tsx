// Free beside Pro, a row a feature (docs/pro-plans.md): what Free holds first,
// with the promise that it stays free, then what only Pro has, on a shaded block.

import { CheckMark } from '@/components/CheckMark'
import { FREE_FEATURES, type TierFeature } from '@/lib/upgradeBenefits'
import { cn } from '@/lib/utils'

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

function Row({ feature, free, first, last }: { feature: TierFeature; free: boolean; first: boolean; last: boolean }) {
  // The cells carry the line and the shade: a row can hold neither with rounded corners.
  const cell = cn(!last && 'hair-b border-b border-border', !free && 'bg-foreground/10')
  return (
    <tr>
      <th scope="row" className={cn(cell, 'py-2.5 pl-3 pr-2 text-left font-normal', !free && first && 'rounded-tl-[14px]', !free && last && 'rounded-bl-[14px]')}>
        <span className="block font-bold">{feature.title}</span>{' '}
        <span className="block text-[13px]">{feature.line}</span>
      </th>
      <Mark on={free} className={cell} />
      <Mark on className={cn(cell, !free && first && 'rounded-tr-[14px]', !free && last && 'rounded-br-[14px]')} />
    </tr>
  )
}

/** `pro` is Pro's cards by title, so a feature has one name on the page. */
export function TierTable({ pro }: { pro: readonly TierFeature[] }) {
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
        {[FREE_FEATURES, pro].map((features, group) => (
          <tbody key={group} data-testid={group === 0 ? 'tier-free' : 'tier-pro'}>
            {features.map((feature, i) => (
              <Row key={feature.title} feature={feature} free={group === 0} first={i === 0} last={i === features.length - 1} />
            ))}
          </tbody>
        ))}
      </table>
      <p className="text-[15px] font-semibold leading-normal">Everything in Free stays free.</p>
    </div>
  )
}
