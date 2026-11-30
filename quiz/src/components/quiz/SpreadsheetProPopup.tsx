import { useId } from 'react'
import { Link } from 'react-router-dom'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { SpreadsheetArt } from '@/components/ProBenefitArt'
import type { SpreadsheetProfile } from '@/data/examSpreadsheets'
import { cn } from '@/lib/utils'
import { upgradePath } from '@/lib/upgradeBenefits'

/**
 * **Open in spreadsheet** for a reader without Pro (docs/question-spreadsheet.md):
 * the question's More row and a part's Use spreadsheet button open this popup
 * over the question instead of the sheet, so the question stays where it is.
 * Upgrade to Pro is the reader's own choice; Not now puts them back on the
 * question.
 */
export default function SpreadsheetProPopup({ profile, onClose }: {
  profile: SpreadsheetProfile
  onClose: () => void
}) {
  const titleId = useId()
  const onExamDay = profile.functionList
    ? `Formulas are checked against ${profile.name}’s own function list, so you practice with what you’ll have on exam day.`
    : 'On exam day you work in Excel, and one question is answered in it.'
  return (
    <Popup onClose={onClose} labelledBy={titleId} layer="z-[90]">
      <PopupTitle id={titleId}>The spreadsheet comes with Pro</PopupTitle>
      <SpreadsheetArt name={profile.name} />
      <p className="text-[17px] leading-normal">
        Work this question in a spreadsheet beside it that already holds its tables. {onExamDay}
      </p>
      <div className="flex flex-col gap-2.5">
        <Link
          to={upgradePath('spreadsheet')}
          onClick={onClose}
          className={cn(buttonVariants({ size: 'main' }), 'w-full')}
          data-testid="spreadsheet-pro-upgrade"
        >
          Upgrade to Pro
        </Link>
        <button
          type="button"
          onClick={onClose}
          className={cn(buttonVariants({ variant: 'edge', size: 'main' }), 'w-full')}
        >
          Not now
        </button>
      </div>
    </Popup>
  )
}
