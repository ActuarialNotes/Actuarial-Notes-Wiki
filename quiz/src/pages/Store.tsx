import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { ChevronDown, ChevronRight } from 'lucide-react'
import booksBundle from 'virtual:store-books'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useFlipList } from '@/hooks/useFlipList'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { StoreSearchBar } from '@/components/store/StoreSearchBar'
import { LogoTile } from '@/components/LogoTile'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { inkChip } from '@/components/ui/ink'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { BookCard, PriceTag, ProductCard, RegistrationTicket } from '@/components/store/StoreCards'
import { ProductSheet } from '@/components/store/ProductSheet'
import { CompareSheet } from '@/components/store/CompareSheet'
import { ExamKit } from '@/components/store/ExamKit'
import { useStoreKit } from '@/hooks/useStoreKit'
import { examKit } from '@/lib/storeKit'
import { QUIZ_EXAMS } from '@/lib/quizBuilder'
import { quizScreenPath } from '@/lib/practiceHome'
import { MultiSelectDropdown } from '@/components/MultiSelectDropdown'
import { CALCULATORS, STUDY_PRODUCTS } from '@/data/storeCatalog'
import { useExamProgress } from '@/contexts/examProgress'
import { useSubscription } from '@/hooks/useSubscription'
import { ProBadge } from '@/components/ProBadge'
import { PRO_PLANS, dollars } from '@/lib/proPlans'
import { usePageHead } from '@/hooks/usePageHead'
import { useBack } from '@/hooks/useBack'
import { HeaderBack } from '@/components/nav/Places'
import { PlaceCover } from '@/components/nav/PlaceCover'
import { CoverSearch } from '@/components/nav/CoverSearch'
import { useIsMobile } from '@/hooks/useIsMobile'
import { STORE_HEAD } from '@/lib/seoHead'
import {
  AISLE_LABEL,
  STORE_AISLES,
  aisleCounts,
  buildStoreItems,
  examFilterOptions,
  parseSocieties,
  societyOptions,
  type StoreBody,
  comparableExams,
  hasRefinement,
  makerOptions,
  priceOptions,
  FREE_PRICE,
  parsePriceBands,
  type PriceBand,
  type ShelfFilter,
  isoDay,
  parseAisle,
  parseStoreExam,
  registrationUrgency,
  showcase,
  stockedExams,
  storeExam,
  storeDisclaimer,
  storeShelf,
  type StoreAisle,
  type StoreItem,
  type StudyKind,
} from '@/lib/store'
import { cn } from '@/lib/utils'

/** The gem shop's tabs, which used to live at `/store?tab=…` — sent on to `/store/gems`. */
const GEM_SHOP_TABS = new Set(['characters', 'skins', 'banners'])

/** How many of an aisle the "everything" view shows before "See all". */
const SHELF_PREVIEW = 6

/**
 * The **Store** (`/store`) — real products an actuarial candidate buys,
 * gathered by exam: registration, study materials, the calculators the exams
 * allow, and the syllabus textbooks. Nothing is sold here: every product opens
 * a sheet of what its seller says about it, and the sheet's one button goes to
 * the seller's own page (docs/store.md).
 *
 * Its header is the Resources page's: the search bar on top (`?q=`), the title
 * with the **SOA / CAS** picker beside it (the same stored choice as the Study
 * Guides and Quiz tabs, `lib/bodyFilter.ts`), and the strip of that body's exam
 * logos under it. An exam sat under a syllabus per region (Exam 6) is one logo,
 * and choosing it puts a **region** picker under the strip (`?region=6C`).
 *
 * Two choices narrow the shelf, and both ride the URL (`?exam=FM&aisle=study`)
 * so Back and a shared link keep them: the **exam** — a strip of the ladder's
 * own logos, blue at Exam P to red at Exam 9 — and the **aisle**. With no
 * aisle chosen each aisle shows its first few products and a way to see the
 * rest, so the Store reads as four shelves rather than one long list.
 */
export default function Store() {
  usePageHead(STORE_HEAD)
  // The Store is a row of You (and of the account menu): back to the page
  // left, else up to You.
  const back = useBack({ to: '/you', label: 'You' })
  const phone = useIsMobile(1023)
  const [params, setParams] = useSearchParams()
  // What stays on the shelf through a change of exam, aisle or filter slides to its new place.
  const shelfRef = useFlipList<HTMLDivElement>(params.toString())
  const urlExam = parseStoreExam(params.get('exam'))
  // `?exam=all` is the reader choosing every exam over the one the kit would
  // open on; with no `exam` at all, the Shop opens on their next exam.
  const allExams = params.get('exam') === 'all'
  const query = params.get('q') ?? ''
  const aisle = parseAisle(params.get('aisle'))
  const free = params.get('free') === '1'
  const prices = useMemo(() => parsePriceBands(params.getAll('price')), [params])
  const makers = useMemo(() => params.getAll('by'), [params])
  const societies = useMemo(() => parseSocieties(params.getAll('society')), [params])
  const [comparing, setComparing] = useState<{ exam: string; kinds: StudyKind[] | null; title: string | null } | null>(null)
  const kitTicks = useStoreKit()
  const [today] = useState(() => isoDay(new Date()))
  const [open, setOpen] = useState<StoreItem | null>(null)
  const shelfTop = useRef<HTMLDivElement>(null)
  const { isPro } = useSubscription()
  const { progress, focusId, setFocusId } = useExamProgress()
  // The Store opens on the exam in focus (docs/redesign-spec.md §6); its
  // address can name another exam, or every exam (`?exam=all`).
  const { active, activeKey, exams: myExams, loading: examsLoading } = useExamInFocus()

  const items = useMemo(() => buildStoreItems({ study: STUDY_PRODUCTS, calculators: CALCULATORS }, booksBundle), [])
  const exams = useMemo(() => stockedExams(items), [items])
  const studying = useMemo(
    () => new Set(Object.entries(progress).filter(([, status]) => status === 'in_progress').map(([key]) => key)),
    [progress],
  )
  const homeExam = activeKey && exams.some(e => e.key === activeKey) ? activeKey : null
  const exam = urlExam ?? (allExams || params.get('exam') ? null : homeExam)
  // An address that names one of the reader's exams puts it in focus.
  const namedId = urlExam ? myExams.find(e => wikiExamIdToProgressKey(e.examId) === urlExam)?.examId ?? null : null
  const namedIsFocus = !!namedId && urlExam === activeKey
  useEffect(() => {
    if (!examsLoading && namedId && !namedIsFocus && focusId !== namedId) setFocusId(namedId)
  }, [examsLoading, namedId, namedIsFocus, focusId, setFocusId])
  const variants = (exam && storeExam(exam)?.variants) || null
  const regionParam = params.get('region')
  // The region: the address's, else the page the reader's exam in focus is (Exam 6C).
  const focusRegion = exam === activeKey && active ? active.examId : null
  const variant = variants && regionParam && variants.includes(regionParam)
    ? regionParam
    : variants && focusRegion && variants.includes(focusRegion) ? focusRegion : null
  // The Society filter narrows the whole ladder; one exam chosen already names its society.
  const filter: ShelfFilter = useMemo(
    () => ({ exam, aisle, free, prices, makers, variant, query, bodies: exam ? [] : societies }),
    [exam, aisle, free, prices, makers, variant, query, societies],
  )
  const refined = hasRefinement(filter)
  const shelf = useMemo(() => storeShelf(items, filter), [items, filter])
  const counts = useMemo(() => aisleCounts(items, { ...filter, aisle: null }), [items, filter])
  const comparable = useMemo(() => comparableExams(items), [items])
  // The kit is one exam's shelf as steps; any aisle, search or refinement
  // is browsing instead, and shows the shelves.
  const kitMode = !!exam && !aisle && !refined
  const kit = useMemo(() => (kitMode && exam ? examKit(items, exam, variant) : null), [kitMode, items, exam, variant])
  // What the app already gives for the kit's steps: the exam's question bank in
  // Practice, and the flashcards its quizzes collect.
  const included = useMemo(() => {
    const bank = exam ? QUIZ_EXAMS.find(e => e.progressKey === exam) : undefined
    if (!bank) return {}
    return {
      practise: { label: `${bank.label} questions in Practice`, to: quizScreenPath(bank.value) },
      review: { label: 'Your flashcard deck in Practice', to: '/flashcards' },
    }
  }, [exam])

  // A filter is the same page showing something else: it replaces the history
  // entry rather than stacking one per tap (as the Resources shelf does).
  function choose(next: { exam?: string | null; aisle?: StoreAisle | null }) {
    const p = new URLSearchParams(params)
    const nextExam = next.exam === undefined ? exam : next.exam
    const nextAisle = next.aisle === undefined ? aisle : next.aisle
    if (nextExam) p.set('exam', nextExam)
    else if (homeExam) p.set('exam', 'all')
    else p.delete('exam')
    // A region is one exam's: another exam starts on all of its own.
    if (nextExam !== exam) p.delete('region')
    // An exam names its society, so choosing one lets the Society filter go.
    if (nextExam) p.delete('society')
    if (nextAisle) p.set('aisle', nextAisle)
    else p.delete('aisle')
    setParams(p, { replace: true })
  }

  // The refinements: free, price bands and makers, each its own param
  // (`?free=1&price=under-100&by=ACTEX+Learning`), repeated for several.
  function refine(next: { free?: boolean; prices?: readonly PriceBand[]; makers?: readonly string[]; query?: string; societies?: readonly StoreBody[] }) {
    const p = new URLSearchParams(params)
    if (next.query === '') p.delete('q')
    if (next.societies) {
      p.delete('society')
      for (const body of next.societies) p.append('society', body)
    }
    if (next.free !== undefined) {
      if (next.free) p.set('free', '1')
      else p.delete('free')
    }
    if (next.prices) {
      p.delete('price')
      for (const band of next.prices) p.append('price', band)
    }
    if (next.makers) {
      p.delete('by')
      for (const name of next.makers) p.append('by', name)
    }
    setParams(p, { replace: true })
  }
  // The search and the region ride the URL like every other choice.
  function setParam(key: 'q' | 'region', value: string | null) {
    const p = new URLSearchParams(params)
    if (value) p.set(key, value)
    else p.delete(key)
    setParams(p, { replace: true })
  }

  const toggle = <T,>(list: readonly T[], value: T) => (list.includes(value) ? list.filter(v => v !== value) : [...list, value])
  const options = makerOptions(items, filter)
  const priceChoices = priceOptions(items, filter)
  const societyChoices = societyOptions(items, filter)
  const examChoices = examFilterOptions(items, filter)
  function openCompare() {
    const start = exam && comparable.some(e => e.key === exam) ? exam : [...studying].find(k => comparable.some(e => e.key === k)) ?? comparable[0]?.key ?? null
    if (start) setComparing({ exam: start, kinds: null, title: null })
  }

  // "See all" lands on the top of the shelf it opened, not halfway down it.
  function seeAll(a: StoreAisle) {
    choose({ aisle: a })
    requestAnimationFrame(() => {
      const top = shelfTop.current
      if (!top || top.getBoundingClientRect().top >= 0) return
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      top.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    })
  }

  // Links into the old Store, which was the gem shop: `/store?tab=skins`.
  const legacyTab = params.get('tab')
  if (legacyTab && GEM_SHOP_TABS.has(legacyTab)) return <Navigate to={`/store/gems?tab=${legacyTab}`} replace />

  const examName = exam ? storeExam(exam)?.name : null

  // Actuarial Notes' own offer leads the study materials, ahead of what other
  // people sell.
  const proRow = (
    <ListPanel>
      <ListRow
        to="/upgrade"
        leading={
          <LogoTile size="lg" className="bg-foreground text-background shadow-sm">
            <ProBadge size="md" className="bg-background text-foreground" />
          </LogoTile>
        }
        title="Actuarial Notes Pro"
        trailing={isPro ? <span className="text-[15px] font-semibold">Active</span> : <PriceTag>{dollars(PRO_PLANS[0].cents)} / month</PriceTag>}
      />
    </ListPanel>
  )

  return (
    <>
      {/* The Store opens on a cover (style guide §14.7). On a phone it runs to the edges and holds the search; a wide screen keeps its search bar above it. */}
      {phone ? (
        <PlaceCover title="Store" back={<HeaderBack back={back} restoreScroll testId="store-back" />}>
          <CoverSearch value={query} onChange={q => setParam('q', q || null)} placeholder="Search the Store" ariaLabel="Search the Store" />
        </PlaceCover>
      ) : (
        <StoreSearchBar query={query} onQuery={q => setParam('q', q || null)} />
      )}
      <div className={cn('container mx-auto max-w-5xl space-y-6 px-4 sm:px-6', phone ? 'pb-8 pt-4' : 'py-8')}>
        {/* The Resources page's title row: this exam, or every exam. */}
        {!phone && <PlaceCover title="Store" back={<HeaderBack back={back} restoreScroll testId="store-back" />} />}
        <header className="flex items-center justify-end gap-2">
          {(exam || homeExam) && (
            <SegmentedControl
              label="Exams shown"
              size="lg"
              pill
              fit
              value={exam ? 'exam' : 'all'}
              onChange={value => choose({ exam: value === 'all' ? null : homeExam })}
              options={[
                { value: 'exam', label: storeExam(exam ?? homeExam ?? '')?.name ?? '' },
                { value: 'all', label: 'All exams' },
              ]}
              className="shrink-0"
            />
          )}
        </header>

        {/* The aisles ride above the shelf. The kit lists them as rows of its own,
            so its one filled button is the next thing to decide. */}
        <div ref={shelfTop} className="scroll-mt-16" />
        {!kit && <AisleNav value={aisle} counts={counts} kit={!!exam && !refined} onChange={a => choose({ aisle: a })} />}

        {kit && exam ? (
          <ExamKit
            examKey={exam}
            examName={examName ?? exam}
            kit={kit}
            picks={kitTicks.done[exam] ?? {}}
            onPick={(step, value) => kitTicks.pick(exam, step, value)}
            today={today}
            isPro={isPro}
            included={included}
            aisleCounts={counts}
            onAisle={seeAll}
            onOpen={setOpen}
            onCompare={(kinds, title) => setComparing({ exam, kinds, title })}
          />
        ) : (
          <>
            {/* The refinements: the filter row every list in the app carries
                (Resources, the question search): Society, Exam, Price, Publisher. */}
            <div className="-mt-2 flex flex-wrap items-center gap-2" data-testid="store-filters">
              {/* Society and Exam narrow every aisle, registration included. Society
                  is offered only while no exam is chosen, and only the societies
                  something on the shelf is for. */}
              {!exam && (
                <MultiSelectDropdown
                  label="Society"
                  options={societyChoices.map(o => ({ value: o.value, label: o.value }))}
                  selected={new Set(societies)}
                  onToggle={v => refine({ societies: toggle(societies, v as StoreBody) })}
                  getCount={v => societyChoices.find(o => o.value === v)?.count ?? 0}
                  emptyTitle="Nothing on this shelf is for a society's exams"
                />
              )}
              <MultiSelectDropdown
                label="Exam"
                single
                options={examChoices.map(o => ({ value: o.value, label: o.label, group: o.group }))}
                selected={new Set(exam ? [exam] : [])}
                onToggle={v => choose({ exam: v === exam ? null : v })}
                getCount={v => examChoices.find(o => o.value === v)?.count ?? 0}
                emptyTitle="Nothing on this shelf is for an exam"
              />
              {/* Registration is one fee per exam, nothing to narrow by price or maker. */}
              {aisle !== 'registration' && (<>
                <MultiSelectDropdown
                  label="Price"
                  options={priceChoices}
                  selected={new Set([...(free ? [FREE_PRICE] : []), ...prices])}
                  onToggle={v => (v === FREE_PRICE ? refine({ free: !free }) : refine({ prices: toggle(prices, v as PriceBand) }))}
                  getCount={v => priceChoices.find(o => o.value === v)?.count ?? 0}
                />
                <MultiSelectDropdown
                  label="Publisher"
                  options={[
                    ...options.publishers.map(([name]) => ({ value: name, label: name, group: 'Publishers' })),
                    ...options.authors.filter(([name]) => !options.publishers.some(([p]) => p === name)).map(([name]) => ({ value: name, label: name, group: 'Authors' })),
                  ]}
                  selected={new Set(makers)}
                  onToggle={v => refine({ makers: toggle(makers, v) })}
                  getCount={v => (options.publishers.find(([n]) => n === v) ?? options.authors.find(([n]) => n === v))?.[1] ?? 0}
                  emptyTitle="Nothing on this shelf names a publisher or author"
                />
              </>)}
            </div>

            {shelf.length === 0 ? (
              <EmptyAisle
                examName={examName ?? null}
                aisle={aisle}
                refined={refined}
                onReset={() => (refined ? refine({ free: false, prices: [], makers: [], query: '', societies: [] }) : choose({ aisle: null }))}
              />
            ) : (
              <div ref={shelfRef} className="space-y-10">
                {shelf.map(group => {
                  const preview = !aisle && !refined && group.items.length > SHELF_PREVIEW + 1
                  // The front shelf, for every exam, shows the range up the ladder;
                  // narrowed to one exam it shows that exam's own first few.
                  // Registration leads with what is open now, soonest deadline first.
                  const shown = !preview
                    ? group.items
                    : exam
                      ? group.items.slice(0, SHELF_PREVIEW)
                      : group.aisle === 'registration'
                        ? registrationUrgency(group.items, today).slice(0, SHELF_PREVIEW)
                        : showcase(group.items, SHELF_PREVIEW)
                  // Comparing is a study-materials question, so it lives in that
                  // aisle's heading rather than in the filter row, outlined: the
                  // Store has no main action of its own.
                  const compare = group.aisle === 'study' && comparable.length > 0 ? (
                    <Button
                      variant="edge"
                      size="sm"
                      onClick={openCompare}
                      data-testid="store-compare"
                      aria-label="Compare study materials"
                      title="Compare study materials"
                    >
                      Compare
                    </Button>
                  ) : null
                  const more = preview ? (
                    <button
                      type="button"
                      onClick={() => seeAll(group.aisle)}
                      className="inline-flex h-9 items-center gap-0.5 whitespace-nowrap text-[15px] font-semibold"
                    >
                      See all
                      <ChevronRight className="h-4 w-4" aria-hidden />
                    </button>
                  ) : null
                  return (
                    <Aisle
                      key={group.aisle}
                      aisle={group.aisle}
                      count={group.items.length}
                      // One aisle chosen, its pill already names it: the heading
                      // would only say it again, unless it carries a control.
                      heading={!aisle || !!compare}
                      action={compare || more ? <span className="flex items-center gap-3">{compare}{more}</span> : null}
                      lead={group.aisle === 'study' ? proRow : undefined}
                    >
                      {shown.map(item =>
                        item.aisle === 'registration' ? (
                          <RegistrationTicket key={item.id} item={item} today={today} onOpen={() => setOpen(item)} />
                        ) : item.type === 'book' ? (
                          <BookCard key={item.id} item={item} onOpen={() => setOpen(item)} />
                        ) : (
                          <ProductCard key={item.id} item={item} onOpen={() => setOpen(item)} />
                        ),
                      )}
                    </Aisle>
                  )
                })}
              </div>
            )}

          </>
        )}

        <footer className="mx-auto max-w-2xl border-t border-border pt-4 text-[13px] leading-relaxed" data-testid="store-disclaimer">
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 font-semibold [&::-webkit-details-marker]:hidden">
              Nothing is sold here. Disclaimer
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="space-y-2 pt-1">
              {storeDisclaimer(null, null).map(p => <p key={p}>{p}</p>)}
            </div>
          </details>
        </footer>

        {open && <ProductSheet item={open} today={today} onClose={() => setOpen(null)} />}
        {comparing && (
          <CompareSheet
            items={items}
            exams={comparable}
            examKey={comparing.exam}
            kinds={comparing.kinds}
            title={comparing.title}
            onExam={key => setComparing({ ...comparing, exam: key })}
            onOpen={item => {
              setComparing(null)
              setOpen(item)
            }}
            onClose={() => setComparing(null)}
          />
        )}
      </div>
    </>
  )
}

/** The aisle pills, pinned under the search bar as the shelf scrolls past. */
function AisleNav({
  value,
  counts,
  kit,
  onChange,
}: {
  value: StoreAisle | null
  counts: Record<StoreAisle, number>
  /** One exam chosen and nothing narrowed: the first pill is its kit, not "Everything". */
  kit: boolean
  onChange: (aisle: StoreAisle | null) => void
}) {
  const total = STORE_AISLES.reduce((n, a) => n + counts[a], 0)
  return (
    <nav
      aria-label="Aisles"
      className="sticky top-0 z-20 -mx-4 flex gap-1 lg:top-14 overflow-x-auto bg-ground px-4 py-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
    >
      <AislePill active={value === null} onClick={() => onChange(null)} count={kit ? null : total}>
        {kit ? 'Your kit' : 'Everything'}
      </AislePill>
      {STORE_AISLES.map(a => (
        <AislePill key={a} active={value === a} disabled={counts[a] === 0} onClick={() => onChange(value === a ? null : a)} count={counts[a]}>
          {AISLE_LABEL[a]}
        </AislePill>
      ))}
    </nav>
  )
}

/** One aisle: words at rest, solid in the pick when chosen (Ink, style guide §7.0). */
function AislePill({
  active,
  disabled,
  count,
  onClick,
  children,
}: {
  active: boolean
  disabled?: boolean
  count: number | null
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-pressed={active} data-sound="select" className={inkChip(active)}>
      {children}
      {count !== null && <span className="tabular-nums opacity-70">{count}</span>}
    </button>
  )
}

function Aisle({ aisle, count, heading = true, action, lead, children }: { aisle: StoreAisle; count: number; heading?: boolean; action?: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={`aisle-${aisle}`} aria-label={heading ? undefined : AISLE_LABEL[aisle]} className="space-y-3" data-testid={`aisle-${aisle}`}>
      <div data-flip={`aisle:${aisle}`} className={cn('flex min-h-10 items-center gap-2', !heading && 'sr-only')}>
        <h2 id={`aisle-${aisle}`} className="min-w-0 truncate text-[20px] font-bold">
          {AISLE_LABEL[aisle]}
        </h2>
        <span className="text-[15px] tabular-nums">{count}</span>
        {action && <span className="ml-auto shrink-0">{action}</span>}
      </div>
      {lead}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  )
}

function EmptyAisle({ examName, aisle, refined, onReset }: { examName: string | null; aisle: StoreAisle | null; refined: boolean; onReset: () => void }) {
  return (
    <div className={cn(OUTLINE_CARD, 'flex flex-col items-center gap-4 px-4 py-12 text-center')}>
      <p className="text-[15px] font-semibold">
        Nothing in {aisle ? AISLE_LABEL[aisle].toLowerCase() : 'the Store'}
        {examName ? ` for ${examName}` : ''}
        {refined ? ' matches these filters.' : ' yet.'}
      </p>
      {(aisle || refined) && (
        <Button variant="edge" size="sm" onClick={onReset}>
          {refined ? 'Clear the filters' : 'Show every aisle'}
        </Button>
      )}
    </div>
  )
}
