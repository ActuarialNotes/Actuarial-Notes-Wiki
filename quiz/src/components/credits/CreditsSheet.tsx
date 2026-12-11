// "Your credits" (Settings, roadmap L36): the requirements the reader holds by
// credit, with the rule each came by, and the designations they ticked. A
// credit is taken back here; it is added on the Credential Path page's
// checker, which the sheet links to.

import { useId, useState } from 'react'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { useExamCredits } from '@/hooks/useExamCredits'
import { requirementName, ruleLabel } from '@/lib/examCreditClaims'
import { useCreditChecker } from '@/stores/creditChecker'
import { cn } from '@/lib/utils'

export default function CreditsSheet({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const { record, unclaim } = useExamCredits()
  const showChecker = useCreditChecker(s => s.show)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)

  async function remove(id: string) {
    setBusy(id)
    setError(null)
    const ok = await unclaim(id)
    setBusy(null)
    if (!ok) setError(`${requirementName(id)} wasn't changed. Check your connection and try again.`)
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <PopupTitle id={titleId}>Your credits</PopupTitle>
      {record.credits.length === 0 ? (
        <p className="text-[17px] leading-normal">
          Nothing is credited yet. A requirement you hold by credit counts as done on your route, marked By credit.
        </p>
      ) : (
        <ul className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border px-4')} data-testid="credits-list">
          {record.credits.map(c => (
            <li key={c.id} className="flex min-h-14 items-center gap-3 py-2">
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-medium">{requirementName(c.id)}</span>
                <span className="block text-[15px]">{ruleLabel(c.rule)}</span>
              </span>
              <Button variant="outline" size="sm" disabled={busy === c.id} onClick={() => void remove(c.id)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
      {record.designations.length > 0 && (
        <p className="text-[15px]">Designations you hold: {record.designations.join(', ')}</p>
      )}
      {error && <p role="alert" className="text-[15px] text-destructive">{error}</p>}
      <Button variant="outline" size="main" className="w-full" onClick={() => { onClose(); showChecker() }} data-testid="add-credit">
        Add a credit
      </Button>
    </Popup>
  )
}
