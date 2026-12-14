// The Store's cards — one shape per aisle, so a shelf reads at a glance, all
// of them outlined tiles on the one ground (style guide §13.1):
//
//   • a registration is a **row**: the exam's logo, its name, the fee and one
//     line saying where registration stands;
//   • a study material or a calculator is a **product card**: its picture,
//     its name, who sells it, and its price;
//   • a textbook is its **cover**, from the vault's own resource page, bound
//     into a book.
//
// A card says only what a reader picks by — the name, the seller, the price.
// The rest (the kind, the reviews, the sitting's dates, an edition) is on the
// product sheet the whole card opens: nothing on a card is a second control.
// The price is a **tag** (`PriceTag`), the one thing on a card with a
// highlight behind it, so a shelf can be read down its prices. Facts are text, not pills (style guide §7.2a), except the exam
// logos, the one place an exam's colour shows.

import { ExamLogo } from '@/components/ExamLogo'
import { CheckMark } from '@/components/CheckMark'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { ArtStage, CalculatorPicture, StudyArt, TextbookArt } from '@/components/store/ProductArt'
import { SellerLogo } from '@/components/store/SellerLogo'
import { STORE_SELLERS } from '@/data/storeCatalog'
import {
  STUDY_KIND_LABEL,
  dayLabel,
  formatPrice,
  priceSummary,
  registrationStatus,
  storeExam,
  type ExamBody,
  type StoreItem,
} from '@/lib/store'
import { cn } from '@/lib/utils'

/** The number of days left at which a registration deadline is printed in bold — due soon. */
export const DEADLINE_SOON_DAYS = 14

const CARD = cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'group relative w-full overflow-hidden text-left')

/** The picture's place on a card: a column on a phone, the top of the card from `sm`. */
const STAGE = 'w-28 shrink-0 self-stretch border-r border-border sm:aspect-[16/10] sm:w-full sm:border-b sm:border-r-0'

/** The exams a product is for, as a row of the ladder's own logos. */
export function ExamChips({ exams, max = 4, size = 'xs', className }: { exams: readonly string[]; max?: number; size?: 'xs' | 'sm'; className?: string }) {
  if (exams.length === 0) return null
  const shown = exams.slice(0, max)
  const more = exams.length - shown.length
  return (
    <span className={cn('flex shrink-0 items-center gap-1', className)}>
      {shown.map(key => (
        <ExamLogo key={key} examKey={key} size={size} />
      ))}
      {more > 0 && <span className="text-[13px] font-medium">+{more}</span>}
      <span className="sr-only">For {exams.map(key => storeExam(key)?.name ?? key).join(', ')}</span>
    </span>
  )
}

/**
 * A price as a tag: large and bold on a light highlight, so it reads first.
 * `from` puts a small "from" before it, for a product sold at several prices.
 */
export function PriceTag({ children, from, className }: { children: React.ReactNode; from?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap rounded-full bg-foreground/[0.1] px-3 py-1 text-[17px] font-bold leading-none tabular-nums',
        className,
      )}
    >
      {from && <span className="text-[13px] font-semibold">from</span>}
      {children}
    </span>
  )
}

/** The price a card prints: "$199", or "from $149" over several — or a fee paid in parts, part by part. */
export function CardPrice({ item, className }: { item: StoreItem; className?: string }) {
  // PCPA's exam and project are paid for separately, months apart: "$300 +
  // $700" says so where a $1,000 total would read as one payment.
  if (item.type === 'registration' && item.registration.fee.parts.length > 1) {
    return (
      <PriceTag className={className}>
        {item.registration.fee.parts.map(p => formatPrice({ amount: p.amount, currency: 'USD' })).join(' + ')}
      </PriceTag>
    )
  }
  const summary = priceSummary(item.prices)
  if (!summary) return null
  return (
    <PriceTag from={summary.from} className={className}>
      {formatPrice(summary.price)}
    </PriceTag>
  )
}

/** The bodies whose lists allow a calculator, each with its tick. */
function Allowed({ bodies }: { bodies: readonly ExamBody[] }) {
  return (
    <span className="flex items-center gap-2 text-[13px] font-semibold">
      {(['SOA', 'CAS'] as const).filter(b => bodies.includes(b)).map(body => (
        <span key={body} className="inline-flex items-center gap-1">
          <CheckMark className="h-3.5 w-3.5 text-foreground" />
          {body}
        </span>
      ))}
    </span>
  )
}

/** "For Exam P, Exam FM" — what the exam logos say, for a screen reader (the picture they sit on is hidden). */
function forExams(exams: readonly string[]): string {
  return exams.length ? `For ${exams.map(key => storeExam(key)?.name ?? key).join(', ')}` : ''
}

/** A study material or a calculator. */
export function ProductCard({ item, onOpen }: { item: StoreItem; onOpen: () => void }) {
  const seller = item.sellerId ? STORE_SELLERS[item.sellerId] : undefined
  const examKey = item.exams[0]

  let art: React.ReactNode = null
  let kind = ''
  if (item.type === 'study') {
    art = <StudyArt product={item.study} examKey={examKey} />
    kind = STUDY_KIND_LABEL[item.study.kind]
  } else if (item.type === 'calculator') {
    art = <CalculatorPicture calculator={item.calculator} />
    kind = 'Calculator'
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      data-testid={`store-item-${item.id}`}
      data-flip={`store:${item.id}`}
      className={cn(CARD, 'flex flex-row sm:flex-col')}
    >
      <ArtStage
        examKey={item.type === 'calculator' ? undefined : examKey}
        className={STAGE}
        overlay={
          <span className="absolute left-2 top-2">
            {item.type === 'calculator' ? <Allowed bodies={item.calculator.approvedBy} /> : <ExamChips exams={item.exams} max={3} size="sm" />}
          </span>
        }
      >
        {art}
      </ArtStage>
      <span className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-4">
        <span className="line-clamp-2 text-[15px] font-semibold leading-snug">{item.name}</span>
        <span className="sr-only">
          {kind}. {item.type === 'calculator' ? `Allowed by ${item.calculator.approvedBy.join(' and ')}` : forExams(item.exams)}
        </span>
        <span className="mt-auto flex min-w-0 items-center justify-between gap-2">
          {seller ? (
            <span className="flex min-w-0 items-center gap-1.5 text-[13px]">
              <SellerLogo seller={seller} size="xs" />
              <span className="truncate">{seller.name}</span>
            </span>
          ) : <span />}
          {item.type === 'calculator' && item.calculator.discontinued ? (
            <span className="shrink-0 text-[13px] font-semibold">Discontinued</span>
          ) : (
            <CardPrice item={item} />
          )}
        </span>
      </span>
    </button>
  )
}

/** A textbook: its cover, from the vault. */
export function BookCard({ item, onOpen }: { item: Extract<StoreItem, { type: 'book' }>; onOpen: () => void }) {
  const { book } = item
  return (
    <button
      type="button"
      onClick={onOpen}
      data-testid={`store-item-${item.id}`}
      data-flip={`store:${item.id}`}
      className={cn(CARD, 'flex flex-row sm:flex-col')}
    >
      <ArtStage
        className={STAGE}
        overlay={
          <span className="absolute left-2 top-2">
            <ExamChips exams={item.exams} max={3} size="sm" />
          </span>
        }
      >
        <TextbookArt book={book} examKey={item.exams[0]} />
      </ArtStage>
      <span className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-4">
        <span className="line-clamp-2 text-[15px] font-semibold leading-snug">{book.title}</span>
        <span className="sr-only">{forExams(item.exams)}</span>
        <span className="mt-auto flex min-w-0 items-center justify-between gap-2 text-[13px]">
          <span className="truncate">{book.authors}</span>
          {book.freeUrl && <PriceTag>Free online</PriceTag>}
        </span>
      </span>
    </button>
  )
}

/**
 * Where an exam's registration stands, in a few words: "Register by Dec 15"
 * (bold in the last fortnight), "Opens Jan 3", "Closed", or that the next
 * sitting — or its registration dates — isn't published.
 */
export function RegistrationLine({ examKey, today, className }: { examKey: string; today: string; className?: string }) {
  const status = registrationStatus(examKey, today)
  const line = cn('text-[13px]', className)
  if (status.state === 'unscheduled') {
    return <span className={line}>{status.sitting ? 'Dates not out yet' : 'No sitting published'}</span>
  }
  if (status.state === 'opens') {
    // "Registration opens week of October 26" is how the SOA dates it: a week, not a day.
    return (
      <span className={line}>
        Opens {status.opensWeekOf ? 'the week of ' : ''}
        {dayLabel(status.opens!, today)}
      </span>
    )
  }
  if (status.state === 'closed') {
    return <span className={line}>Closed</span>
  }
  const soon = status.daysLeft !== undefined && status.daysLeft <= DEADLINE_SOON_DAYS
  return (
    <span className={cn(line, soon && 'font-bold')}>
      {/* Within the year ahead the month and day say it; the year is noise. */}
      Register by {dayLabel(status.deadline!, (status.daysLeft ?? 999) < 300 ? status.deadline! : today)}
    </span>
  )
}

/**
 * A registration: the exam, where registration stands, and the fee. The
 * sitting's dates are on its sheet. A course that includes its exam (a DISC)
 * is sold the same way, under its seller's name.
 */
export function RegistrationTicket({ item, today, onOpen }: { item: StoreItem; today: string; onOpen: () => void }) {
  const examKey = item.exams[0]!
  const exam = storeExam(examKey)
  const seller = item.sellerId ? STORE_SELLERS[item.sellerId] : undefined

  return (
    <button
      type="button"
      onClick={onOpen}
      data-testid={`store-item-${item.id}`}
      data-flip={`store:${item.id}`}
      className={cn(CARD, 'flex items-center gap-3 p-4')}
    >
      <ExamLogo examKey={examKey} size="lg" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[17px] font-semibold leading-snug">{exam?.name ?? examKey}</span>
        {item.type === 'registration' ? (
          <RegistrationLine examKey={examKey} today={today} className="block truncate" />
        ) : (
          <span className="block truncate text-[13px]">{seller?.name}</span>
        )}
      </span>
      <CardPrice item={item} />
    </button>
  )
}
