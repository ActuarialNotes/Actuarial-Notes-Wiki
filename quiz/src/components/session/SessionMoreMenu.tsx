import type { ReactNode } from 'react'
import { Bookmark, BookmarkCheck, Calculator, ChevronLeft, Info, Keyboard, Sheet, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { cn } from '@/lib/utils'

// "More" on the question screen (docs/redesign-spec.md §5.1): everything that
// used to be an icon above the question. Flag, question info (with its Fact
// Check), the spreadsheet, the calculator, sound, and the quiz's settings with the timer's.

function Row({ icon, label, value, onClick, className, ...rest }: {
  icon: ReactNode
  label: string
  /** The setting as it stands, at the right. */
  value?: ReactNode
  onClick: () => void
  className?: string
  'aria-pressed'?: boolean
  'data-sound'?: string
  'data-testid'?: string
}) {
  return (
    <li className={cn('border-b border-border last:border-b-0', className)}>
      <button
        type="button"
        onClick={onClick}
        {...rest}
        className="flex min-h-[56px] w-full items-center gap-3.5 text-left text-[17px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
      >
        <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center">{icon}</span>
        <span className="min-w-0 flex-1">{label}</span>
        {value && <span className="shrink-0 text-base font-normal">{value}</span>}
      </button>
    </li>
  )
}

export function SessionMoreMenu({
  onClose,
  flagged,
  onFlag,
  onInfo,
  spreadsheet,
  calculator,
  soundOn,
  onSound,
  onSettings,
  onShortcuts,
  onPrevious,
}: {
  onClose: () => void
  flagged: boolean
  onFlag: () => void
  onInfo: () => void
  /**
   * The exam is sat with a spreadsheet: whether its pane is open, and the
   * toggle. `locked` for a reader without Pro, whose row opens the Pro popup
   * over the question.
   */
  spreadsheet?: { open: boolean; onToggle: () => void } | { locked: true; onOpen: () => void }
  /** The calculator, for an exam that allows one (docs/calculator.md). */
  calculator?: { open: boolean; onToggle: () => void }
  soundOn: boolean
  onSound: () => void
  onSettings: () => void
  onShortcuts: () => void
  /** Go back a question; absent on the first. */
  onPrevious?: () => void
}) {
  const icon = 'h-[22px] w-[22px]'
  const then = (act: () => void) => () => { onClose(); act() }
  return (
    <Popup onClose={onClose} labelledBy="session-more-title" sound="menu">
      <PopupTitle id="session-more-title" className="sr-only">More</PopupTitle>
      <ul className="-my-2 flex flex-col">
        <Row
          icon={flagged ? <BookmarkCheck className={icon} /> : <Bookmark className={icon} />}
          label={flagged ? 'Remove flag' : 'Flag question'}
          aria-pressed={flagged}
          // The flag's own cue (a tab pressed on, or peeled off) is played by the page.
          data-sound="click"
          onClick={then(onFlag)}
        />
        <Row icon={<Info className={icon} />} label="Question info" onClick={then(onInfo)} />
        {spreadsheet && 'locked' in spreadsheet && (
          <Row
            icon={<Sheet className={icon} />}
            label="Open in spreadsheet"
            value={<span className="rounded-full border-[1.5px] border-foreground px-2.5 py-0.5 text-[13px] font-bold">Pro</span>}
            data-testid="more-spreadsheet-pro"
            onClick={then(spreadsheet.onOpen)}
          />
        )}
        {spreadsheet && !('locked' in spreadsheet) && (
          <Row
            icon={<Sheet className={icon} />}
            label={spreadsheet.open ? 'Close the spreadsheet' : 'Open in spreadsheet'}
            aria-pressed={spreadsheet.open}
            data-sound={spreadsheet.open ? undefined : 'ledgerOpen'}
            onClick={then(spreadsheet.onToggle)}
          />
        )}
        {calculator && (
          <Row
            icon={<Calculator className={icon} />}
            label={calculator.open ? 'Close the calculator' : 'Open the calculator'}
            aria-pressed={calculator.open}
            onClick={then(calculator.onToggle)}
          />
        )}
        <Row
          icon={soundOn ? <Volume2 className={icon} /> : <VolumeX className={icon} />}
          label="Sound"
          value={soundOn ? 'On' : 'Off'}
          aria-pressed={soundOn}
          data-sound="none"
          onClick={onSound}
        />
        <Row icon={<SlidersHorizontal className={icon} />} label="Quiz settings" onClick={then(onSettings)} />
        <Row icon={<Keyboard className={icon} />} label="Keyboard shortcuts" onClick={then(onShortcuts)} className="hidden sm:block" />
        {onPrevious && (
          <Row icon={<ChevronLeft className={icon} />} label="Previous question" onClick={then(onPrevious)} />
        )}
      </ul>
    </Popup>
  )
}
