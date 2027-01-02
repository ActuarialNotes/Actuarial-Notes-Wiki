// Free beside Pro, a row a feature (docs/pro-plans.md): what Free holds first,
// with the promise that it stays free, then what Pro adds.

import { CheckMark } from '@/components/CheckMark'
import { FREE_FEATURES } from '@/lib/upgradeBenefits'

function Mark({ on }: { on: boolean }) {
  return (
    <td className="w-14 py-2.5 text-center align-middle">
      {on
        ? <CheckMark className="mx-auto h-[20px] w-[20px] text-foreground" />
        : <span aria-hidden="true">–</span>}
      <span className="sr-only">{on ? 'Included' : 'Not included'}</span>
    </td>
  )
}

/** `pro` is the titles of Pro's cards, so a feature has one name on the page. */
export function TierTable({ pro }: { pro: readonly string[] }) {
  return (
    <div className="flex flex-col gap-3" data-testid="tier-table">
      <table className="w-full border-collapse text-[15px] leading-snug">
        <caption className="sr-only">What Free and Pro include</caption>
        <thead>
          <tr className="border-b border-border text-[17px] font-bold">
            <td />
            <th scope="col" className="w-14 pb-2.5 text-center">Free</th>
            <th scope="col" className="w-14 pb-2.5 text-center">Pro</th>
          </tr>
        </thead>
        <tbody>
          {[...FREE_FEATURES.map(name => ({ name, free: true })), ...pro.map(name => ({ name, free: false }))].map(({ name, free }) => (
            <tr key={name} className="hair-b border-b border-border last:border-b-0">
              <th scope="row" className="py-2.5 pr-2 text-left font-normal">{name}</th>
              <Mark on={free} />
              <Mark on />
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-[15px] font-semibold leading-normal">Everything in the Free column stays free.</p>
    </div>
  )
}
