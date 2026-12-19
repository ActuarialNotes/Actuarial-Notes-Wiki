// The tool template's **keypad sheet** (docs/actuarial-tools.md §19,
// docs/tool-template-v2.md §3.7): what tapping a value's number opens. The
// slider and the tools a value can be taken from stay on the row, in place;
// the sheet is for typing — the published figures the Assumptions Bank holds
// for the field, each one line that opens in place (and the ones the document
// holds that haven't been entered yet, listed but not selectable), then the
// reader's own value on the app's keypad (so the phone's keyboard never covers
// the sheet) and the way back to the default. For a choice, its options.
//
// A bottom sheet on a phone, a centred one from `sm`, drawn as the redesign's
// popup (style guide §13.5): the ground, a 1.5px edge in the text colour, the
// page behind dimmed with no blur. It keeps its own shell rather than `Popup`
// because it carries the exam accent's custom properties and its own layer. Every change applies as it is made; the card behind recomputes live.

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Delete, X } from 'lucide-react'
import type { PendingFigure } from '@/lib/toolBank'
import { FigureDetails, FigureLine } from './FigureNote'
import { GHOST, readFigure, readLabel } from './figureRead'
import { type BankFigure, type ChoiceField, type NumberField } from '@/lib/tools'
import { fromDisplay } from '@/lib/tools/format'
import { keypadValue, pressKey, type KeypadKey, type ValueSource } from '@/lib/toolTemplate'
import { useDragToClose } from '@/hooks/useDragToClose'
import { useClips } from '@/stores/clips'
import { clipFigures, type ClipFigure } from '@/lib/clipStore'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { SheetHandle } from '@/components/ui/SheetHandle'
import { Button } from '@/components/ui/button'
import { CheckMark } from '@/components/CheckMark'
import { cn } from '@/lib/utils'

export function BottomSheet({ title, symbol, value, onClose, style, children }: {
  title: string
  symbol?: string
  value?: ReactNode
  onClose: () => void
  style?: CSSProperties
  children: ReactNode
}) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  // On a phone the sheet is resized by its handle, and pulled down to close it.
  useDragToClose(panelRef, onClose, { backdrop: backdropRef })
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <OverlayPortal>
      <div
        className="paper-scrim fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4"
        style={style}
      >
        <div ref={backdropRef} className="absolute inset-0 bg-ground/70" onClick={onClose} aria-hidden="true" />
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="relative z-10 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[22px] border-[1.5px] border-b-0 border-foreground bg-ground text-foreground sm:max-w-sm sm:rounded-[22px] sm:border-b-[1.5px]"
          data-testid="value-sheet"
        >
          <SheetHandle className="-mb-2 sm:hidden" />
          <div className="flex shrink-0 items-center gap-3 px-5 pb-1 pt-3 sm:pt-5">
            {symbol && <Symbol className="border border-border bg-transparent">{symbol}</Symbol>}
            <h2 id={titleId} className="min-w-0 flex-1 truncate text-[22px] font-bold leading-tight">{title}</h2>
            {value != null && <span className="shrink-0 text-2xl font-bold tabular-nums" data-testid="value-sheet-value">{value}</span>}
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-foreground/5"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
            {children}
          </div>
        </div>
      </div>
    </OverlayPortal>
  )
}

/** An input's symbol in its small square — the same square its row leads with. */
export function Symbol({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn('flex h-8 min-w-8 shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-border px-1.5 font-serif text-sm font-semibold italic', className)} aria-hidden>
      {/* An underscore starts a subscript ("t_f"), never printed raw. */}
      {children.split(/_([A-Za-z0-9]+)/).map((run, k) => (k % 2 ? <sub key={k} className="text-[0.75em]">{run}</sub> : run))}
    </span>
  )
}

function SheetGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="space-y-1.5">
      <h3 className="px-1 text-[15px] font-semibold">{label}</h3>
      <div className="divide-y divide-border overflow-hidden rounded-[22px] border border-border bg-ground">{children}</div>
    </section>
  )
}

/** One option of a sheet: the radio, what it is, and its value. */
function OptionRow({ on, onPick, label, detail, value, testId, sound }: {
  on: boolean
  onPick: () => void
  label: ReactNode
  detail?: ReactNode
  value?: ReactNode
  testId?: string
  /** A cue in place of the radio's own, as `data-sound`. */
  sound?: string
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onPick}
      data-sound={sound}
      className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-foreground/5"
      data-testid={testId}
    >
      <span
        className={cn('h-[18px] w-[18px] shrink-0 rounded-full border-2', on ? 'border-[5px] border-pick' : 'border-foreground/60')}
        aria-hidden
      />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium">{label}</span>
        {detail && <span className="block text-[13px]">{detail}</span>}
      </span>
      {value != null && <span className="shrink-0 text-[15px] font-semibold tabular-nums">{value}</span>}
    </button>
  )
}

const KEYS: KeypadKey[] = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '.', '0', '⌫']

export function NumberSheet({
  field,
  value,
  source,
  figure,
  figures,
  pending = [],
  error,
  format,
  onChange,
  onPickFigure,
  onDefault,
  onClose,
  style,
}: {
  field: NumberField
  value: number
  source: ValueSource
  /** The published figure the value is, when it is one. */
  figure: BankFigure | null
  /** The bank's figures this field takes. */
  figures: BankFigure[]
  /** Figures the document holds for the field that haven't been entered yet. */
  pending?: PendingFigure[]
  error: string | null
  /** How the field prints a value ("2022", not "2,022", for a year). */
  format: (v: number) => string
  onChange: (v: number) => void
  onPickFigure: (id: string) => void
  onDefault: () => void
  onClose: () => void
  style?: CSSProperties
}) {
  // What has been typed, in the units shown (a percent as 5, not 0.05).
  const [text, setText] = useState('')
  const typing = text !== ''
  const press = (key: KeypadKey) => {
    const next = pressKey(text, key, { negative: field.min < 0, integer: field.integer })
    setText(next)
    const n = keypadValue(next)
    if (n !== null) onChange(fromDisplay(n, field.unit))
  }
  const suffix = field.unit === 'percent' ? '%' : ''
  const own = source.kind === 'yours' || source.kind === 'linked'
  // The published figure opened to its details (level 2): the one in use, to begin with.
  const [opened, setOpened] = useState<string | null>(figure?.id ?? null)

  return (
    <BottomSheet title={field.label} symbol={field.symbol} value={format(value)} onClose={onClose} style={style}>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

      {(figures.length > 0 || pending.length > 0) && (
        <SheetGroup label="Published">
          <div data-testid="tool-bank-figures">
            {figures.map(f => (
              <div key={f.id} className="px-4 py-1">
                <FigureLine figure={f} open={opened === f.id} onToggle={() => setOpened(o => (o === f.id ? null : f.id))} />
                {opened === f.id && (
                  <div className="pb-2">
                    <FigureDetails
                      figure={f}
                      yours={figure?.id === f.id ? null : { value, shown: format(value) }}
                      onUse={figure?.id === f.id ? undefined : () => { setText(''); onPickFigure(f.id) }}
                    />
                    {figure?.id === f.id && <p className="pt-1 text-[13px] font-semibold" data-testid="figure-in-use">In use</p>}
                  </div>
                )}
              </div>
            ))}
            {pending.map(({ set, row }) => (
              <div key={row.id} className="space-y-1.5 px-4 py-3" data-testid="pending-figure" aria-disabled="true">
                <p className="text-[13px]">{set.publisher}, {set.edition}</p>
                <p className="flex items-center gap-2 text-sm">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{row.label}</span>
                    <span className="block text-[13px]">{row.locator}</span>
                  </span>
                  <span className="shrink-0" aria-label="No value yet">—</span>
                </p>
                <p className="text-[13px]">The figures are in the document but haven’t been entered here yet.</p>
                <button
                  type="button"
                  onClick={() => readFigure({ document: set.document, title: set.title, publisher: set.publisher, locator: row.locator, resource: set.source, pageOffset: set.pageOffset })}
                  className={cn(GHOST, 'w-full')}
                >
                  {readLabel(row.locator)}
                </button>
              </div>
            ))}
          </div>
        </SheetGroup>
      )}

      <ClipFigures field={field} onPick={v => { setText(''); onChange(v) }} format={format} value={value} />

      <SheetGroup label="Your own">
        <div role="radiogroup" aria-label={`${field.label}: yours or the default`}>
          <OptionRow
            on={own || typing}
            onPick={() => undefined}
            label="Type a value"
            value={
              <span className={cn('rounded-md border border-border px-2 py-1', !typing && 'opacity-60')} data-testid="keypad-entry">
                {typing ? text : format(value).replace(/[%$,]/g, '')}
                {suffix}
              </span>
            }
          />
          <OptionRow
            on={source.kind === 'default' && !typing}
            onPick={() => { setText(''); onDefault() }}
            sound="keypadClear"
            label="Back to the default"
            value={format(field.default)}
          />
        </div>
        <div className="grid grid-cols-3 gap-1.5 p-2" role="group" aria-label="Keypad">
          {KEYS.map(k => (
            <button
              key={k}
              type="button"
              onClick={() => press(k)}
              data-sound="keypadKey"
              disabled={(k === '.' && field.integer) || false}
              aria-label={k === '⌫' ? 'Delete' : k === '.' ? 'Point' : k}
              className="flex h-11 items-center justify-center rounded-[14px] border border-border text-lg font-semibold tabular-nums transition-colors hover:bg-foreground/5 active:bg-foreground/10 disabled:opacity-30"
            >
              {k === '⌫' ? <Delete className="h-5 w-5" aria-hidden /> : k}
            </button>
          ))}
          {field.min < 0 && (
            <button
              type="button"
              onClick={() => press('±')}
              data-sound="keypadKey"
              aria-label="Change sign"
              className="col-span-3 flex h-10 items-center justify-center rounded-[14px] border border-border text-[15px] font-semibold transition-colors hover:bg-foreground/5 active:bg-foreground/10"
            >
              ±
            </button>
          )}
        </div>
      </SheetGroup>

      <Button size="main" className="w-full" onClick={onClose}>
        Done
      </Button>
    </BottomSheet>
  )
}

/**
 * The figures the reader clipped (docs/actuarial-tools.md §20), newest clip
 * first, each with the words before it and the clip it came from. A rate is
 * offered only the percents; a percent goes into any other field as its
 * decimal (5% as 0.05); a figure outside the field's range isn't offered.
 */
function ClipFigures({ field, onPick, format, value }: {
  field: NumberField
  onPick: (v: number) => void
  format: (v: number) => string
  value: number
}) {
  const clips = useClips(s => s.clips)
  const percent = field.unit === 'percent'
  const stored = (f: ClipFigure) => fromDisplay(percent ? f.value : f.percent ? f.value / 100 : f.value, field.unit)
  // Only what the field can take: a percent for a rate, and nothing out of its range.
  const figures = clipFigures(clips, { percent, max: 40 })
    .filter(f => (!percent || f.percent) && (!field.integer || Number.isInteger(f.value)))
    .filter(f => {
      const v = stored(f)
      return v >= field.min && v <= field.max
    })
    .slice(0, 8)
  if (!figures.length) return null
  return (
    <SheetGroup label="From your clips">
      <div role="radiogroup" aria-label={`${field.label}: from your clips`} data-testid="clip-figures-sheet">
        {figures.map((f, i) => {
          const v = stored(f)
          return (
            <OptionRow
              key={`${f.clipId}-${i}`}
              on={v === value}
              onPick={() => onPick(v)}
              label={f.label || f.shown}
              detail={f.clipName}
              value={format(v)}
              testId="clip-figure"
            />
          )
        })}
      </div>
    </SheetGroup>
  )
}

/** Past this many options, a choice's sheet has a search box. */
const CHOICE_SEARCH_FROM = 12

export function ChoiceSheet({ field, value, onChange, onClose, style }: {
  field: ChoiceField
  value: string
  onChange: (v: string) => void
  onClose: () => void
  style?: CSSProperties
}) {
  // A long list (every insurer that files with OSFI) gets a search box over it.
  const [query, setQuery] = useState('')
  const searchable = field.options.length > CHOICE_SEARCH_FROM
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const shown = words.length ? field.options.filter(o => words.every(w => o.label.toLowerCase().includes(w))) : field.options
  return (
    <BottomSheet title={field.label} onClose={onClose} style={style}>
      {searchable && (
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={`Search ${field.options.length} ${field.label.toLowerCase()}s`}
          aria-label={`Search ${field.label.toLowerCase()}`}
          className="mb-2 h-11 w-full rounded-full border-[1.5px] border-foreground bg-ground px-4 text-[15px] outline-none focus:ring-2 focus:ring-ring"
        />
      )}
      {searchable && shown.length === 0 && <p className="px-1 py-3 text-[15px]">Nothing matches "{query.trim()}".</p>}
      <div role="radiogroup" aria-label={field.label} className="divide-y divide-border overflow-hidden rounded-[22px] border border-border bg-ground">
        {shown.map(o => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={o.value === value}
            onClick={() => { onChange(o.value); onClose() }}
            className={cn('flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[15px] font-medium transition-colors hover:bg-foreground/5', o.value === value && 'bg-pick text-pick-foreground hover:bg-pick')}
          >
            {o.label}
            {o.value === value && <CheckMark className="h-4 w-4" />}
          </button>
        ))}
      </div>
    </BottomSheet>
  )
}

