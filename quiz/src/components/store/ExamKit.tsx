// The Shop's **exam kit** — one exam's shelf read as what a candidate needs
// (lib/storeKit.ts, docs/store.md "The kit").
//
//   • what the kit costs: the registration fee and the lowest price of each
//     product picked, added up (`kitCost`);
//   • registration as a status, not a button: what the examining body has
//     published, the fee, and "I've registered";
//   • what the reader will use, one row per step, each saying what was chosen,
//     what the app already includes, or Choose. A row opens the chooser
//     (`KitChooser`): the step's products, filtered by kind and sorted by price;
//   • browsing: the aisles as rows, then Pro;
//   • one filled button at the foot, for the next decision.
//
// Every product still opens its sheet, whose one button goes to the seller.
// Nothing is sold here.

import { useEffect, useState, type ReactNode } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { ProBadge } from '@/components/ProBadge'
import { PRO_PLANS, dollars } from '@/lib/proPlans'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { Button } from '@/components/ui/button'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { KitChooser } from '@/components/store/KitChooser'
import { PriceTag } from '@/components/store/StoreCards'
import {
  AISLE_LABEL,
  STORE_AISLES,
  daysBetween,
  dayLabel,
  formatPrice,
  formatWholePrice,
  CURRENCY_FLAG,
  inDays,
  registrationStatus,
  type Currency,
  type StoreAisle,
  type StoreItem,
  type StudyKind,
} from '@/lib/store'
import {
  KIT_OWN,
  KIT_STEP_TITLE,
  kitCost,
  priceSpan,
  type ExamKit as Kit,
  type KitPicks,
  type KitStep,
  type KitStepId,
} from '@/lib/storeKit'
import { cn } from '@/lib/utils'

/** A section's heading: words in the text colour, hierarchy by size (style guide §13.1). */
const CAPTION = 'px-1 text-[17px] font-bold'

/** The steps a reader chooses a product for, in the order they meet them. */
const CHOICE_STEPS: readonly KitStepId[] = ['calculator', 'learn', 'practise', 'review']

/** What the app includes for a step, where a reader needn't buy anything. */
export interface KitIncluded {
  practise?: { label: string; to: string }
  review?: { label: string; to: string }
}

const USD = (amount: number) => formatPrice({ amount, currency: 'USD' })

export function ExamKit({
  examKey,
  examName,
  kit,
  picks,
  onPick,
  today,
  isPro,
  included,
  aisleCounts,
  onAisle,
  onOpen,
  onCompare,
}: {
  examKey: string
  examName: string
  kit: Kit
  /** What the reader has chosen, by step (`KIT_OWN` for a choice that isn't a listed product). */
  picks: KitPicks
  /** Choose a product for a step (or `KIT_OWN`); null clears the choice. */
  onPick: (step: KitStepId, pick: string | null) => void
  today: string
  isPro: boolean
  included: KitIncluded
  aisleCounts: Record<StoreAisle, number>
  onAisle: (aisle: StoreAisle) => void
  onOpen: (item: StoreItem) => void
  onCompare: (kinds: StudyKind[], title: string) => void
}) {
  const [choosing, setChoosing] = useState<KitStepId | null>(null)
  // Another exam is another kit.
  useEffect(() => setChoosing(null), [examKey])

  const status = registrationStatus(examKey, today)
  const sitting = status.sitting?.startDate
  const register = kit.steps.find(s => s.id === 'register')
  const fee = register && register.items.length === 1 && register.items[0]!.type === 'registration' ? register.items[0]! : null
  const registered = picks.register !== undefined
  const cost = kitCost(kit, picks)

  // The rows: every step with products, and practice and flashcards whenever the app includes them.
  const includedFor = (id: KitStepId) => (id === 'practise' || id === 'review' ? included[id] : undefined)
  const rows: { id: KitStepId; step: KitStep | null }[] = []
  if (register && !fee) rows.push({ id: 'register', step: register })
  for (const id of CHOICE_STEPS) {
    const step = kit.steps.find(s => s.id === id) ?? null
    if (step || includedFor(id)) rows.push({ id, step })
  }

  // The next decision the reader can act on: registering while it is open,
  // then the first step that needs a product and has none.
  const next: { label: string; act: () => void } | null =
    fee && !registered && status.state === 'open'
      ? { label: `Register for ${examName}`, act: () => onOpen(fee) }
      : (() => {
          const row = rows.find(r => r.step && picks[r.id] === undefined && !includedFor(r.id))
          return row ? { label: `Choose ${chooseNoun(row.id)}`, act: () => setChoosing(row.id) } : null
        })()

  const chooserStep = choosing ? kit.steps.find(s => s.id === choosing) ?? null : null

  return (
    <div className="space-y-6" data-testid="store-kit">
      {sitting && (
        <p className="px-1 text-[15px]" data-testid="store-kit-sitting">
          Sitting {dayLabel(sitting, today)} · {inDays(daysBetween(today, sitting))}
        </p>
      )}

      {cost && <CostCard cost={cost} />}

      {fee && (
        <section aria-labelledby="kit-registration" className="space-y-2">
          <h2 id="kit-registration" className={CAPTION}>Registration</h2>
          <RegistrationCard
            examKey={examKey}
            fee={fee}
            today={today}
            registered={registered}
            onRegistered={() => onPick('register', registered ? null : KIT_OWN)}
            onOpen={() => onOpen(fee)}
          />
        </section>
      )}

      <section aria-labelledby="kit-use" className="space-y-2">
        <h2 id="kit-use" className={CAPTION}>What you’ll use</h2>
        <div className={cn(OUTLINE_CARD, 'overflow-hidden')}>
          {rows.map(({ id, step }, i) => (
            <StepRow
              key={id}
              id={id}
              step={step}
              pick={picks[id]}
              included={includedFor(id)}
              first={i === 0}
              onChoose={() => setChoosing(id)}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="kit-browse" className="space-y-2">
        <h2 id="kit-browse" className={CAPTION}>Browse</h2>
        <ListPanel>
          {STORE_AISLES.filter(a => aisleCounts[a] > 0).map(a => (
            <ListRow
              key={a}
              onClick={() => onAisle(a)}
              title={AISLE_LABEL[a]}
              trailing={<span className="text-[15px] tabular-nums">{aisleCounts[a]}</span>}
            />
          ))}
          <ListRow
            to="/upgrade"
            leading={<ProBadge size="sm" />}
            title="Actuarial Notes Pro"
            trailing={isPro ? <span className="text-[15px] font-semibold">Active</span> : <PriceTag>{dollars(PRO_PLANS[0].cents)} / month</PriceTag>}
          />
        </ListPanel>
      </section>

      {next && (
        <StickyFoot className="-mx-4 !mb-[-2rem] px-4 sm:-mx-6 sm:px-6" innerClassName="max-w-none sm:items-end">
          <Button size="main" onClick={next.act} data-testid="store-kit-next" className="w-full sm:w-auto sm:min-w-[18rem]">
            {next.label}
          </Button>
        </StickyFoot>
      )}

      {choosing && (
        <KitChooser
          id={choosing}
          step={chooserStep}
          pick={picks[choosing]}
          included={includedFor(choosing)}
          onPick={value => {
            onPick(choosing, value)
            setChoosing(null)
          }}
          onOpen={item => {
            setChoosing(null)
            onOpen(item)
          }}
          onCompare={(kinds, title) => {
            setChoosing(null)
            onCompare(kinds, title)
          }}
          onClose={() => setChoosing(null)}
        />
      )}
    </div>
  )
}

/** How the foot's button names a step: "Choose a calculator". */
function chooseNoun(id: KitStepId): string {
  if (id === 'calculator') return 'a calculator'
  if (id === 'learn') return 'a study guide'
  if (id === 'register') return 'a course package'
  return KIT_STEP_TITLE[id].toLowerCase()
}

/** What the kit costs: the total, with each part's share folded under it. */
function CostCard({ cost }: { cost: NonNullable<ReturnType<typeof kitCost>> }) {
  const currency = cost.currency as Currency
  const money = (amount: number) => formatWholePrice({ amount, currency })
  // Shades of the card's own ink, darkest first: the bar tells the parts apart without the exam's colour.
  const shades = ['bg-foreground', 'bg-foreground/60', 'bg-foreground/35', 'bg-foreground/20']
  return (
    <details
      className="group surface-card corner-card rounded-[22px] p-5 text-foreground"
      data-testid="store-kit-cost"
      aria-label="What your kit costs"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <span className="flex flex-col gap-1">
          <span className="flex items-center gap-1 text-[17px] font-semibold">
            Your kit costs
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
          </span>
          <span className="text-footnote font-semibold tracking-wide" data-testid="store-kit-currency">
            <span aria-hidden className="mr-1">{CURRENCY_FLAG[currency]}</span>
            {currency}
          </span>
        </span>
        <span className="whitespace-nowrap text-figure font-bold leading-none tabular-nums">
          {cost.from && <span className="mr-1 text-[17px] font-semibold">from</span>}
          {money(cost.total)}
        </span>
      </summary>
      <div className="space-y-3 pt-4">
      {cost.parts.length > 1 && (
        <div className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-foreground/10" aria-hidden>
          {cost.parts.map((p, i) => (
            <span key={p.step} className={shades[i % shades.length]} style={{ flex: `${p.amount} 1 0` }} />
          ))}
        </div>
      )}
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
        {cost.parts.map((p, i) => (
          <li key={p.step} className="flex min-w-0 items-center gap-1.5">
            {cost.parts.length > 1 && <span aria-hidden className={cn('h-2 w-2 shrink-0 rounded-full', shades[i % shades.length])} />}
            <span className="truncate">{p.label}</span>
            <span className="font-semibold tabular-nums">{money(p.amount)}</span>
          </li>
        ))}
      </ul>
      {cost.leftOut > 0 && (
        <p className="text-footnote">
          {cost.leftOut === 1 ? 'One choice is' : `${cost.leftOut} choices are`} priced in another currency and not added in.
        </p>
      )}
      </div>
    </details>
  )
}

/** Where registration stands: what the body has published, the fee, and the reader's own tick. */
function RegistrationCard({
  examKey,
  fee,
  today,
  registered,
  onRegistered,
  onOpen,
}: {
  examKey: string
  fee: StoreItem
  today: string
  registered: boolean
  onRegistered: () => void
  onOpen: () => void
}) {
  const status = registrationStatus(examKey, today)
  const title = registered
    ? 'Registered'
    : status.state === 'open' && status.deadline
      ? `Open until ${dayLabel(status.deadline, today)}`
      : status.state === 'opens' && status.opens
        ? `Opens ${status.opensWeekOf ? 'the week of ' : ''}${dayLabel(status.opens, today)}`
        : status.state === 'closed'
          ? 'Closed'
          : 'Dates not out yet'
  const price = fee.prices[0] ? formatPrice(fee.prices[0]) : null
  return (
    <div className={cn(OUTLINE_CARD, 'space-y-4 p-5')} data-testid="store-kit-registration">
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-[17px] font-semibold">
          {registered && <CheckMark className="h-5 w-5 shrink-0 text-foreground" />}
          {title}
        </p>
        {price && <PriceTag>{price}</PriceTag>}
      </div>
      <div className="flex flex-wrap gap-2">
        <OutlineButton onClick={onOpen} testId={`store-item-${fee.id}`}>
          Dates and fee
        </OutlineButton>
        <OutlineButton onClick={onRegistered}>
          {registered ? 'Not registered yet' : 'I’ve registered'}
        </OutlineButton>
      </div>
    </div>
  )
}

/** A secondary action on the kit: outlined in the text colour (style guide §13.4). */
function OutlineButton({ onClick, testId, children }: { onClick: () => void; testId?: string; children: ReactNode }) {
  return (
    <Button variant="edge" size="sm" onClick={onClick} data-testid={testId}>
      {children}
    </Button>
  )
}

/** One step: what was chosen, what the app includes, or Choose. */
function StepRow({
  id,
  step,
  pick,
  included,
  first,
  onChoose,
}: {
  id: KitStepId
  step: KitStep | null
  pick: string | undefined
  included: { label: string; to: string } | undefined
  first: boolean
  onChoose: () => void
}) {
  const title = id === 'learn' ? 'Study guide or course' : KIT_STEP_TITLE[id]
  const item = pick && step ? step.items.find(i => i.id === pick) : undefined
  const span = item ? priceSpan(item) : null
  const covered = pick !== undefined || !!included

  // A row says as little as it can: the step, what was picked (if anything),
  // and a price tag. How many options there are is in the chooser it opens.
  let sub: string | null = null
  let trailing: ReactNode = null
  if (item) {
    sub = id === 'calculator' ? `You have the ${item.name}` : item.name
    if (span) trailing = <PriceTag from={span.high > span.low}>{formatPrice({ amount: span.low, currency: span.currency as 'USD' })}</PriceTag>
  } else if (pick === KIT_OWN) {
    sub = id === 'calculator' ? 'You have one' : id === 'register' ? 'You’ve registered' : 'Not listed here'
  } else if (included) {
    trailing = <span className="text-[15px] font-semibold">Included</span>
  } else {
    const low = lowestPrice(step)
    // A step with a free option says so, rather than "from Free".
    trailing = low === null
      ? <span className="text-[15px] font-semibold">Choose</span>
      : <PriceTag from={low > 0}>{low > 0 ? USD(low) : 'Free option'}</PriceTag>
  }

  return (
    <button
      type="button"
      onClick={onChoose}
      disabled={!step}
      data-testid={`store-kit-step-${id}`}
      className={cn(
        'flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-default disabled:hover:bg-transparent',
        !first && 'border-t border-border',
      )}
    >
      {covered ? (
        <CheckMark className="h-6 w-6 shrink-0 text-foreground" />
      ) : (
        <span aria-hidden className="h-6 w-6 shrink-0 rounded-full border-[1.5px] border-border" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-semibold">{title}</span>
        {sub && <span className="block truncate text-[15px] leading-snug">{sub}</span>}
      </span>
      {trailing}
      {step && <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />}
    </button>
  )
}

/** The lowest price a step's products are sold at, in US dollars, or null. */
function lowestPrice(step: KitStep | null): number | null {
  const lows = (step?.items ?? []).map(priceSpan).filter(s => s !== null && s.currency === 'USD').map(s => s!.low)
  return lows.length ? Math.min(...lows) : null
}
