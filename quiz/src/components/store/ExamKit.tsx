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
import { BookMarked, Calculator, ChevronRight, Layers, Ticket, type LucideIcon } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { LogoTile } from '@/components/LogoTile'
import { ProBadge } from '@/components/ProBadge'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { KitChooser } from '@/components/store/KitChooser'
import {
  AISLE_LABEL,
  STORE_AISLES,
  daysBetween,
  dayLabel,
  formatPrice,
  inDays,
  registrationStatus,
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

/** The section captions, the grouped list's own (`ListPanel`). */
const CAPTION = 'px-4 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground'

const AISLE_ICON: Record<StoreAisle, LucideIcon> = {
  registration: Ticket,
  study: Layers,
  calculators: Calculator,
  textbooks: BookMarked,
}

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
        <p className="px-1 text-sm text-muted-foreground" data-testid="store-kit-sitting">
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
        <div className="overflow-hidden rounded-2xl bg-card">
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
        <p className="px-4 text-xs leading-relaxed text-muted-foreground">
          Nothing is sold here. Each product opens what its seller says about it, with the date its page was read.
        </p>
      </section>

      <section aria-labelledby="kit-browse" className="space-y-2">
        <h2 id="kit-browse" className={CAPTION}>Browse</h2>
        <ListPanel>
          {STORE_AISLES.filter(a => aisleCounts[a] > 0).map(a => {
            const Icon = AISLE_ICON[a]
            return (
              <ListRow
                key={a}
                onClick={() => onAisle(a)}
                leading={
                  <LogoTile size="sm" className="bg-muted text-foreground">
                    <Icon className="h-4 w-4" />
                  </LogoTile>
                }
                title={AISLE_LABEL[a]}
                trailing={<span className="text-sm tabular-nums text-muted-foreground">{aisleCounts[a]}</span>}
              />
            )
          })}
          <ListRow
            to="/upgrade"
            leading={
              <LogoTile size="sm" className="bg-foreground text-background">
                <ProBadge size="sm" className="bg-background text-foreground" />
              </LogoTile>
            }
            title="Actuarial Notes Pro"
            subtitle="A daily study plan paced to your exam date"
            trailing={
              isPro
                ? <span className="text-sm font-semibold text-green-700 dark:text-green-400">Active</span>
                : <span className="text-sm font-semibold tabular-nums">$10 / month</span>
            }
          />
        </ListPanel>
      </section>

      {next && (
        <div className="sticky bottom-[calc(var(--place-bar-height,0px)+0.75rem)] z-20 flex justify-end pt-2">
          <button
            type="button"
            onClick={next.act}
            data-testid="store-kit-next"
            className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-6 sm:w-auto sm:min-w-[18rem] text-base font-semibold text-background shadow-lg transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {next.label}
          </button>
        </div>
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

/** What the kit costs, with a bar showing each part's share. */
function CostCard({ cost }: { cost: NonNullable<ReturnType<typeof kitCost>> }) {
  const money = (amount: number) => formatPrice({ amount, currency: cost.currency as 'USD' })
  // Neutral shades, darkest first: the bar tells the parts apart without the exam's colour.
  const shades = ['bg-foreground', 'bg-foreground/60', 'bg-foreground/35', 'bg-foreground/20']
  return (
    <section aria-label="What your kit costs" className="space-y-3 rounded-2xl border border-border p-4" data-testid="store-kit-cost">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-muted-foreground">Your kit costs</span>
        <span className="text-2xl font-bold tabular-nums">
          {cost.from && <span className="mr-1 text-base font-medium text-muted-foreground">from</span>}
          {money(cost.total)}
        </span>
      </div>
      {cost.parts.length > 1 && (
        <div className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-muted" aria-hidden>
          {cost.parts.map((p, i) => (
            <span key={p.step} className={shades[i % shades.length]} style={{ flex: `${p.amount} 1 0` }} />
          ))}
        </div>
      )}
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
        {cost.parts.map((p, i) => (
          <li key={p.step} className="flex min-w-0 items-center gap-1.5">
            {cost.parts.length > 1 && <span aria-hidden className={cn('h-2 w-2 shrink-0 rounded-full', shades[i % shades.length])} />}
            <span className="truncate">{p.label}</span>
            <span className="font-semibold tabular-nums text-foreground">{money(p.amount)}</span>
          </li>
        ))}
      </ul>
      {cost.leftOut > 0 && (
        <p className="text-xs text-muted-foreground">
          {cost.leftOut === 1 ? 'One choice is' : `${cost.leftOut} choices are`} priced in another currency and not added in.
        </p>
      )}
    </section>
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
  const [title, body] = registered
    ? ['Registered', 'You marked this exam registered.']
    : status.state === 'open' && status.deadline
      ? ['Open', `Closes ${dayLabel(status.deadline, today)} · ${inDays(status.daysLeft ?? 0)}`]
      : status.state === 'opens' && status.opens
        ? ['Not open yet', `Opens ${status.opensWeekOf ? 'the week of ' : ''}${dayLabel(status.opens, today)}`]
        : status.state === 'closed'
          ? ['Closed', 'Registration for the next sitting has closed.']
          : ['Not open yet', 'The registration dates for the next sitting aren’t published yet.']
  const price = fee.prices[0] ? formatPrice(fee.prices[0]) : null
  return (
    <div className="space-y-3 rounded-2xl bg-card p-4" data-testid="store-kit-registration">
      <div className="flex justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <p className="flex items-center gap-2 font-semibold">
            {registered && <CheckMark className="h-5 w-5" />}
            {title}
          </p>
          <p className="text-sm leading-snug text-muted-foreground">{body}</p>
        </div>
        {price && <span className="shrink-0 font-semibold tabular-nums">{price}</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        <OutlineButton onClick={onOpen} testId={`store-item-${fee.id}`}>
          Dates and fee
        </OutlineButton>
        <OutlineButton onClick={onRegistered} pressed={registered}>
          {registered ? 'Not registered yet' : 'I’ve registered'}
        </OutlineButton>
      </div>
    </div>
  )
}

function OutlineButton({ onClick, pressed, testId, children }: { onClick: () => void; pressed?: boolean; testId?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      data-testid={testId}
      data-sound={pressed === undefined ? undefined : 'select'}
      className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </button>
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

  let sub: string
  let trailing: string
  if (item) {
    sub = id === 'calculator' ? `You have the ${item.name}` : item.name
    trailing = span ? (span.low === 0 ? 'Free' : (span.high > span.low ? 'from ' : '') + formatPrice({ amount: span.low, currency: span.currency as 'USD' })) : 'Chosen'
  } else if (pick === KIT_OWN) {
    sub = id === 'calculator' ? 'You have one' : id === 'register' ? 'You’ve registered' : 'Something not listed here'
    trailing = 'Chosen'
  } else if (included) {
    sub = step ? `${included.label} · or add a paid one` : included.label
    trailing = 'Included'
  } else {
    sub = optionsLine(id, step)
    trailing = 'Choose'
  }

  return (
    <button
      type="button"
      onClick={onChoose}
      disabled={!step}
      data-testid={`store-kit-step-${id}`}
      className={cn(
        'flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-default disabled:hover:bg-transparent',
        !first && 'border-t border-border',
      )}
    >
      {covered ? (
        <CheckMark className="h-6 w-6 shrink-0" />
      ) : (
        <span aria-hidden className="h-6 w-6 shrink-0 rounded-full border-2 border-muted-foreground/50" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        <span className="line-clamp-2 text-sm leading-snug text-muted-foreground">{sub}</span>
      </span>
      <span className={cn('shrink-0 text-sm tabular-nums', trailing === 'Choose' ? 'font-semibold' : 'text-muted-foreground')}>{trailing}</span>
      {step && <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />}
    </button>
  )
}

/** What an unchosen step offers: "6 allowed · from $13.49", "7 options · $159 to $1,755". */
function optionsLine(id: KitStepId, step: KitStep | null): string {
  if (!step) return ''
  const n = step.items.length
  const count = id === 'calculator' ? `${n} allowed` : `${n} ${n === 1 ? 'option' : 'options'}`
  const spans = step.items.map(priceSpan).filter(s => s !== null && s.currency === 'USD')
  if (spans.length === 0) return count
  const low = Math.min(...spans.map(s => s!.low))
  const high = Math.max(...spans.map(s => s!.high))
  if (id === 'calculator' || low === high) return `${count} · from ${USD(low)}`
  return `${count} · ${USD(low)} to ${USD(high)}`
}
