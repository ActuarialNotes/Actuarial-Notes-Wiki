// The kit's **chooser**: one step's products in a popup, to pick the one the
// reader will use (docs/store.md, "The kit"). Narrowed by kind, sorted by the
// shelf's order or lowest price first, each on the step's one price scale.
// A product's name opens its sheet; Compare opens the step's comparison.
// Picking is a choice the reader confirms, so a stray tap changes nothing.

import { useId, useState, type ReactNode } from 'react'
import { ArrowUpDown, ChevronRight, Columns3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CheckMark } from '@/components/CheckMark'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { STORE_SELLERS } from '@/data/storeCatalog'
import { STUDY_KIND_LABEL, formatPrice, type StoreItem, type StudyKind } from '@/lib/store'
import {
  KIT_OWN,
  KIT_STEP_TITLE,
  comparableKinds,
  priceBar,
  priceScale,
  priceSpan,
  stepKinds,
  stepOptions,
  type KitSort,
  type KitStep,
  type KitStepId,
} from '@/lib/storeKit'
import { cn } from '@/lib/utils'

/** What the pending choice is: a product's id, `KIT_OWN`, or `INCLUDED` for what the app gives. */
const INCLUDED = '\u0000included'

export function KitChooser({
  id,
  step,
  pick,
  included,
  onPick,
  onOpen,
  onCompare,
  onClose,
}: {
  id: KitStepId
  step: KitStep | null
  pick: string | undefined
  included: { label: string; to: string } | undefined
  /** The choice confirmed: a product's id, `KIT_OWN`, or null to clear it. */
  onPick: (value: string | null) => void
  onOpen: (item: StoreItem) => void
  onCompare: (kinds: StudyKind[], title: string) => void
  onClose: () => void
}) {
  const titleId = useId()
  const title = id === 'learn' ? 'Study guide or course' : KIT_STEP_TITLE[id]
  const [kind, setKind] = useState<StudyKind | null>(null)
  const [sort, setSort] = useState<KitSort>('shelf')
  const [pending, setPending] = useState<string | null>(pick ?? (included ? INCLUDED : null))
  const items = step ? stepOptions(step, kind, sort) : []
  const kinds = step ? stepKinds(step) : []
  const scale = step ? priceScale(step.items) : null
  const compare = step ? comparableKinds(step) : null
  const n = step?.items.length ?? 0
  const other = id === 'calculator' ? null : id === 'register' ? null : 'Something not listed here'
  const changed = pending !== (pick ?? (included ? INCLUDED : null))

  function confirm() {
    if (pending === null) return
    onPick(pending === INCLUDED ? null : pending)
  }

  return (
    <Popup onClose={onClose} labelledBy={titleId} className="sm:max-w-lg">
      <div data-testid="store-kit-chooser" className="contents">
        <div className="space-y-1">
          <PopupTitle id={titleId}>{title}</PopupTitle>
          <p className="text-sm text-muted-foreground">
            {id === 'calculator' ? `${n} allowed in the exam room. Which one will you use?` : `${n} ${n === 1 ? 'option' : 'options'}. Which one will you use?`}
          </p>
        </div>

        {(kinds.length > 0 || n > 2) && (
          <div className="flex flex-wrap items-center gap-2">
            {kinds.length > 0 && (
              <div role="group" aria-label="Kind" className="flex flex-wrap gap-2">
                <Chip on={kind === null} onClick={() => setKind(null)}>All</Chip>
                {kinds.map(k => (
                  <Chip key={k} on={kind === k} onClick={() => setKind(kind === k ? null : k)}>{STUDY_KIND_LABEL[k]}</Chip>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => setSort(sort === 'price' ? 'shelf' : 'price')}
              aria-pressed={sort === 'price'}
              data-sound="select"
              className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowUpDown className="h-3.5 w-3.5" aria-hidden />
              {sort === 'price' ? 'Lowest price first' : 'By kind'}
            </button>
          </div>
        )}

        <div role="radiogroup" aria-label={`Which ${title.toLowerCase()} you’ll use`} className="space-y-2">
          {included && (
            <Option
              picked={pending === INCLUDED}
              label={included.label}
              onPick={() => setPending(INCLUDED)}
              detail={<Link to={included.to} className="underline underline-offset-2">Included in the app</Link>}
              price="Free"
            />
          )}
          {items.map(item => {
            const span = priceSpan(item)
            const seller = item.sellerId ? STORE_SELLERS[item.sellerId] : undefined
            const discontinued = item.type === 'calculator' && item.calculator.discontinued
            const range = span
              ? span.high > span.low
                ? `${fmt(span.low, span.currency)} to ${fmt(span.high, span.currency)}`
                : fmt(span.low, span.currency)
              : discontinued ? 'Discontinued' : 'No price listed'
            const bar = span && scale ? priceBar(span, scale) : null
            return (
              <Option
                key={item.id}
                picked={pending === item.id}
                label={item.name}
                onPick={() => setPending(item.id)}
                kind={item.type === 'study' ? STUDY_KIND_LABEL[item.study.kind] : undefined}
                price={range}
                detail={seller?.name}
                bar={scale ? bar : undefined}
                onOpen={() => onOpen(item)}
                testId={`store-item-${item.id}`}
              />
            )
          })}
          {other && <Option picked={pending === KIT_OWN} label={other} onPick={() => setPending(KIT_OWN)} />}
          {items.length === 0 && <p className="py-4 text-center text-sm text-muted-foreground">Nothing of this kind for this exam.</p>}
        </div>

        <div className="sticky -bottom-7 -mx-5 flex flex-wrap items-center gap-2 border-t border-border bg-ground px-5 pb-7 pt-3 sm:-bottom-6 sm:-mx-6 sm:px-6 sm:pb-6">
          {compare && (
            <button
              type="button"
              onClick={() => onCompare(compare, title)}
              data-testid={id === 'learn' ? 'store-compare' : `store-compare-${id}`}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Columns3 className="h-4 w-4" aria-hidden />
              Compare {n}
            </button>
          )}
          {pick !== undefined && !changed && (
            <button
              type="button"
              onClick={() => onPick(null)}
              className="inline-flex h-12 items-center px-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear choice
            </button>
          )}
          <button
            type="button"
            onClick={confirm}
            disabled={!changed || pending === null}
            data-testid="store-kit-choose"
            className="ml-auto inline-flex h-12 min-w-[9rem] flex-1 items-center justify-center rounded-full bg-foreground px-5 text-base font-semibold text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:bg-muted disabled:text-muted-foreground"
          >
            {changed ? 'Use this one' : pending === null ? 'Pick one above' : 'Chosen'}
          </button>
        </div>
      </div>
    </Popup>
  )
}

function fmt(amount: number, currency: string): string {
  return formatPrice({ amount, currency: currency as 'USD' })
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      data-sound="select"
      className={cn(
        'inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        on ? 'bg-pick text-pick-foreground' : 'border border-border hover:bg-accent',
      )}
    >
      {children}
    </button>
  )
}

/** One choice: its radio and words, its price on the step's scale, and its sheet behind the chevron. */
function Option({
  picked,
  label,
  onPick,
  kind,
  price,
  detail,
  bar,
  onOpen,
  testId,
}: {
  picked: boolean
  label: string
  onPick: () => void
  kind?: string
  price?: string
  detail?: ReactNode
  bar?: { left: number; width: number } | null
  onOpen?: () => void
  testId?: string
}) {
  return (
    <div className={cn('flex items-stretch rounded-2xl border transition-colors', picked ? 'border-foreground' : 'border-border')}>
      <button
        type="button"
        role="radio"
        aria-checked={picked}
        aria-label={label}
        onClick={onPick}
        data-sound="select"
        className="flex min-w-0 flex-1 items-start gap-3 rounded-l-2xl py-3 pl-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        {picked ? (
          <CheckMark className="mt-0.5 h-5 w-5 shrink-0" />
        ) : (
          <span aria-hidden className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-muted-foreground/50" />
        )}
        <span className="min-w-0 flex-1 space-y-1">
          {kind && <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{kind}</span>}
          <span className="block text-sm font-semibold leading-snug">{label}</span>
          {(detail || price) && (
            <span className="flex flex-wrap justify-between gap-x-3 text-xs text-muted-foreground">
              <span>{detail}</span>
              {price && <span className="font-semibold tabular-nums text-foreground">{price}</span>}
            </span>
          )}
          {bar !== undefined && (
            <span className="relative block h-1 rounded-full bg-muted" aria-hidden>
              {bar && (
                <span className="absolute top-0 h-1 min-w-[6px] rounded-full bg-foreground/60" style={{ left: `${bar.left}%`, width: `${bar.width}%` }} />
              )}
            </span>
          )}
        </span>
      </button>
      {onOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`What the seller says about ${label}`}
          data-testid={testId}
          className="flex w-11 shrink-0 items-center justify-center rounded-r-2xl text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      )}
    </div>
  )
}
