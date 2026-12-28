import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BookOpen, ChevronLeft, Search as SearchIcon, X } from 'lucide-react'
import { useOwnPageSearch } from '@/stores/pageSearch'
import { MultiSelectDropdown } from '@/components/MultiSelectDropdown'
import { useWikiPage } from '@/hooks/useWikiPage'
import { backLabel, useBack } from '@/hooks/useBack'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useExamProgress } from '@/contexts/examProgress'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useFlipList } from '@/hooks/useFlipList'
import { buildWikiIndex, bundledWikiIndex, type WikiIndexItem } from '@/lib/wikiIndex'
import { RESOURCES_ROUTE, examDisplayName, type WikiEntryRef } from '@/lib/wikiRoutes'
import { splitAuthors } from '@/lib/authorNames'
import {
  RESOURCE_FACETS,
  RESOURCE_FACET_LABEL,
  ALL_EXAMS,
  emptyResourceFacets,
  filterResources,
  resourceFacetOptions,
  resourceFacetsFromParams,
  resourceFacetsToParams,
  resourceQueryFromParams,
  resourceQueryToParams,
  searchResources,
  shelfExams,
  toggleResourceFacet,
  type ResourceFacet,
} from '@/lib/resourceFilters'
import {
  vintageFromParams,
  vintageShelf,
  vintageToParams,
  vintageView,
  withCurrentExams,
  type VintageChange,
  type VintageShelfEntry,
} from '@/lib/resourceVintages'
import { syllabusEditions } from '@/data/syllabusVintages'
import { cn } from '@/lib/utils'
import { AddedCount, ChangePill, DroppedToggle } from '@/components/wiki/VintageChanges'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { usePagedList } from '@/hooks/usePagedList'
import { ShowMore } from '@/components/ShowMore'

// The Exam filter leads the row; it writes the address its own way
// (`toggleExam`), so the other facets are drawn after it.
const DROPDOWN_FACETS = RESOURCE_FACETS.filter(facet => facet !== 'exam')

const EMPTY_TITLE: Record<ResourceFacet, string> = {
  exam: 'None of these resources is a syllabus reading',
  publisher: 'None of these resources names its publisher',
  year: 'None of these resources names its year',
}

/**
 * A reading's cover, filling the card from its top edge to its foot. Covers run
 * from 0.63 to 0.8 wide for their height; every one is drawn in the same 112 by
 * 160 frame, trimmed at the edges to fill it, so the shelf's covers are all one
 * size. A reading with no cover, or whose image fails, keeps a blank frame.
 */
function ShelfCover({ src, dimmed }: { src?: string; dimmed: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className={cn('flex h-40 w-28 shrink-0 items-center justify-center border-r border-border', dimmed && 'opacity-40')}>
      {src && !failed ? (
        <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <BookOpen className="h-7 w-7" strokeWidth={1.5} aria-hidden />
      )}
    </span>
  )
}

/**
 * One syllabus reading on the shelf, as an outlined card: its cover down the
 * left side, then its title (two lines at most, so every card is the cover's
 * height) and its facts as plain text — the exams it is a
 * reading for first (left out where the shelf is one exam's), its authors,
 * year, edition and publisher, and whether it can be read here. On a vintage's
 * shelf, a reading the edition added leads its words with that mark, and — while
 * dropped readings are shown — a dropped one is struck through and its cover
 * dimmed: it is on the shelf to be seen, not because the edition assigns it.
 */
function ResourceShelfCard({
  book,
  change,
  edition,
  showExams,
  flipKey,
  reading = false,
  onOpen,
}: {
  /** The reader is showing it over the shelf: the card is marked. */
  reading?: boolean
  book: WikiIndexItem
  change: VintageChange | null
  edition: string | null
  showExams: boolean
  flipKey: string
  /** Absent for a reading the vault has no page for. */
  onOpen?: () => void
}) {
  const dropped = change === 'dropped'
  const authors = splitAuthors(book.author)
  const facts = [
    ...(showExams ? book.exams ?? [] : []),
    authors.length > 0 ? authors.join(', ') : null,
    book.publisher && book.publisher !== book.author ? book.publisher : null,
    book.year,
    book.edition ? `${book.edition} ed.` : null,
    book.pdf ? 'PDF' : null,
  ].filter((f): f is string => !!f)
  const body = (
    <>
      <ShelfCover src={book.coverImage} dimmed={dropped} />
      <span className="flex min-w-0 flex-1 flex-col gap-1 px-3.5 py-3">
        {change && edition && <ChangePill change={change} edition={edition} />}
        <span
          className={cn(
            'line-clamp-2 text-base font-semibold leading-snug',
            dropped && 'line-through decoration-answer-incorrect decoration-[1.5px]',
          )}
          title={book.title ?? book.name}
        >
          {book.title ?? book.name}
        </span>
        {facts.length > 0 && <span className="line-clamp-3 text-sm leading-snug tabular-nums">{facts.join(' · ')}</span>}
      </span>
    </>
  )
  const classes = cn(OUTLINE_TILE, 'flex h-[162px] w-full min-w-0 items-stretch overflow-hidden text-left [overflow-wrap:anywhere]')
  if (!onOpen) return <div data-flip={flipKey} className={classes}>{body}</div>
  return (
    <button
      type="button"
      data-flip={flipKey}
      data-resource={book.name}
      aria-current={reading ? 'true' : undefined}
      onClick={onOpen}
      className={cn(
        classes,
        // The card the reader is on: a wash and a ring.
        reading ? 'border-foreground bg-foreground/[0.08] ring-1 ring-foreground' : 'hover:border-foreground',
        'transition-colors active:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
    >
      {body}
    </button>
  )
}

/**
 * The way back to Learn's home, Study Guides (`/wiki`), whose row opened this
 * page: the browser's Back when the reader came from there, else up to it.
 */
function ResourcesBack() {
  const back = useBack({ to: '/wiki', label: 'Study Guides' })
  const label = back.fromTrail ? backLabel(back) : 'Back to Study Guides'
  // On a phone it stands in the top row; on a wide screen, beside the title.
  const { setHeaderBack } = useWikiPage()
  useEffect(() => { setHeaderBack(back) }, [back, setHeaderBack])
  return (
    <Link
      to={back.to}
      onClick={back.onLinkClick}
      aria-label={label}
      title={label}
      data-testid="resources-back"
      className="-ml-3 flex max-lg:hidden h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ChevronLeft className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
    </Link>
  )
}

/**
 * The Study Guides tab's **Resources** page (`/wiki/resources`): every
 * `Resources/Books` page — the syllabus readings and the documents beside
 * them — as one shelf, filtered by Exam, Publisher and Year
 * (`lib/resourceFilters.ts`), and by **Vintage** — which edition of one exam's
 * syllabus — with what that edition added marked, and what it dropped on request
 * (`lib/resourceVintages.ts`). It used to be a section at the foot of the exam
 * ladder; it is a page of its own in Learn, a row of Study Guides' home.
 *
 * The filters ride the URL, so a filtered shelf survives the browser's Back,
 * Learn's return to it from another place and a reload. A card opens its resource in
 * the concept popup, and the popup's Previous / Next walk the shelf as it is
 * filtered.
 */
export default function WikiResources() {
  const { setPageRefs, setExamId } = useWikiPage()
  const openAt = useConceptPopup(s => s.openAt)
  // Seeded from the bundle, as the exam ladder is, so the shelf is there on the
  // first frame rather than one "Loading…" later.
  const [index, setIndex] = useState<WikiIndexItem[]>(() => bundledWikiIndex() ?? [])
  const [searchParams, setSearchParams] = useSearchParams()
  // The shelf's own search (`?q=`): the header's search opens this field rather
  // than the one search's overlay (stores/pageSearch.ts), so what is typed
  // filters the shelf already on screen.
  const urlQuery = resourceQueryFromParams(searchParams)
  const [query, setQuery] = useState(urlQuery)
  const [searching, setSearching] = useState(urlQuery !== '')
  const fieldRef = useRef<HTMLInputElement>(null)
  const shownQuery = useDeferredValue(query)
  useOwnPageSearch(() => {
    setSearching(true)
    // The field is drawn on the next frame the first time.
    requestAnimationFrame(() => {
      fieldRef.current?.focus()
      fieldRef.current?.select()
    })
  })
  // The address follows the field after a pause, never per keystroke.
  useEffect(() => {
    if (query.trim() === urlQuery) return
    const timer = window.setTimeout(() => {
      setSearchParams(prev => resourceQueryToParams(query, prev), { replace: true })
    }, 300)
    return () => window.clearTimeout(timer)
  }, [query, urlQuery, setSearchParams])
  // Back or a link to another query brings the field with it.
  useEffect(() => {
    setQuery(current => (current.trim() === urlQuery ? current : urlQuery))
    if (urlQuery) setSearching(true)
  }, [urlQuery])
  function closeSearch() {
    setQuery('')
    setSearching(false)
    setSearchParams(prev => resourceQueryToParams('', prev), { replace: true })
  }
  // The shelf opens on the exam in focus; its address can name another exam,
  // or every exam (lib/resourceFilters.ts, `shelfExams`).
  const { focusId, setFocusId } = useExamProgress()
  const { active, exams: myExams, loading: examsLoading } = useExamInFocus()

  useEffect(() => {
    setPageRefs([])
    setExamId(null)
  }, [setPageRefs, setExamId])

  useEffect(() => {
    buildWikiIndex().then(setIndex).catch(() => setIndex([]))
  }, [])

  // Where the shelf was left is kept by the router (lib/routeScrollMemory.ts),
  // which brings a resource page's "All resources" link and Back here to it.

  // A retired reading an exam page keeps for the record is no longer that
  // exam's reading, so its card isn't tagged or counted as one.
  const books = useMemo(
    () => withCurrentExams(index.filter(i => i.category === 'document'), syllabusEditions),
    [index],
  )
  // The address, as written: what a filter change is merged into.
  const urlSelection = useMemo(() => resourceFacetsFromParams(searchParams), [searchParams])
  const focusLabel = active?.fileName ? examDisplayName(active.fileName) : null
  const shelf = useMemo(() => shelfExams(urlSelection.exam, focusLabel), [urlSelection.exam, focusLabel])
  // The shelf, as shown: the address's filters, on the exams the shelf is showing.
  const selection = useMemo(() => ({ ...urlSelection, exam: shelf.exams }), [urlSelection, shelf.exams])
  const chosenExam = shelf.exams.size > 0 ? [...shelf.exams][0] : null
  // An address that names one of the reader's exams puts it in focus.
  const namedId = !shelf.fromFocus && shelf.exams.size === 1
    ? myExams.find(e => e.fileName && examDisplayName(e.fileName) === chosenExam)?.examId ?? null
    : null
  useEffect(() => {
    if (!examsLoading && namedId && focusId !== namedId) setFocusId(namedId)
  }, [examsLoading, namedId, focusId, setFocusId])
  const { label: vintageLabel, showDropped } = useMemo(() => vintageFromParams(searchParams), [searchParams])
  // One exam with its syllabus editions on file: the shelf is one edition's
  // reading list, and the Exam filter's work is done by that list.
  const vintage = useMemo(
    () => vintageView(books, selection.exam, vintageLabel, syllabusEditions),
    [books, selection.exam, vintageLabel],
  )
  const entries = useMemo<VintageShelfEntry[]>(
    () => vintage
      ? vintageShelf(books, vintage, showDropped)
      : books.map(item => ({ item, change: null, stub: false })),
    [books, vintage, showDropped],
  )
  const pool = useMemo(() => entries.map(e => e.item), [entries])
  const facetSelection = useMemo(
    () => (vintage ? { ...selection, exam: new Set<string>() } : selection),
    [vintage, selection],
  )
  const filtered = useMemo(() => {
    const kept = new Set(filterResources(pool, facetSelection))
    return searchResources(entries.filter(e => kept.has(e.item)), shownQuery, e => e.item)
  }, [entries, pool, facetSelection, shownQuery])
  // A page of the shelf at a time; the body and the filters make it a different shelf.
  const paged = usePagedList(filtered, `resources:${[...shelf.exams].join('|')}:${searchParams.toString()}:${shownQuery}`)
  // A filter rearranges the shelf: the cards that stay slide to their new places.
  const shelfRef = useFlipList<HTMLDivElement>(`${[...shelf.exams].join('|')}:${searchParams.toString()}:${shownQuery}`)
  const options = useMemo(
    () => Object.fromEntries(DROPDOWN_FACETS.map(facet => [
      facet,
      resourceFacetOptions(pool, facet, facetSelection),
    ])),
    [pool, facetSelection],
  ) as Record<ResourceFacet, ReturnType<typeof resourceFacetOptions>>

  // The Exam filter counts over every reading, whatever edition is showing:
  // choosing another exam leaves the edition behind.
  const examOptions = useMemo(
    () => resourceFacetOptions(books, 'exam', selection),
    [books, selection],
  )

  const vintageOptions = useMemo(
    () => (vintage?.editions ?? []).map((edition, i) => ({
      value: edition.label,
      label: edition.label,
      hint: edition.source.title,
      count: vintage!.counts[i],
    })),
    [vintage],
  )

  // The popup walks what is on screen — the shelf as filtered, less the
  // readings the vault has no page for.
  const opened = useMemo(() => filtered.filter(e => !e.stub), [filtered])
  const refs = useMemo<WikiEntryRef[]>(
    () => opened.map(e => ({ kind: 'resource', name: e.item.name })),
    [opened],
  )

  // The resource the reader is showing over the shelf. Its card is marked, and
  // as Previous and Next walk the shelf the mark follows: the list opens far
  // enough to hold the card and scrolls it into the room above the reader.
  const reading = useConceptPopup(s => {
    if (!s.open || s.sourcePath !== RESOURCES_ROUTE) return null
    const at = s.list[s.index]
    return at?.kind === 'resource' ? at.name : null
  })
  const readingAt = reading ? opened.findIndex(e => e.item.name === reading) : -1
  const readingShown = readingAt >= 0 && paged.shown.some(e => !e.stub && e.item.name === reading)
  const { showThrough } = paged
  useEffect(() => {
    if (readingAt < 0 || readingShown) return
    showThrough(filtered.indexOf(opened[readingAt]))
  }, [readingAt, readingShown, showThrough, filtered, opened])
  useEffect(() => {
    if (!reading || !readingShown) return
    const bring = () => {
      const row = shelfRef.current?.querySelector<HTMLElement>(`[data-resource="${CSS.escape(reading)}"]`)
      if (!row) return
      const rect = row.getBoundingClientRect()
      const pane = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--concept-split-height')) || 0
      const top = 96
      const bottom = window.innerHeight - pane - 16
      if (bottom <= top) return
      // A card taller than the room shows its top: the cover, at least.
      const by = rect.top < top || rect.height > bottom - top ? rect.top - top : rect.bottom > bottom ? rect.bottom - bottom : 0
      if (by !== 0) window.scrollBy({ top: by, behavior: 'smooth' })
    }
    // The reader's height is published a frame after it opens.
    const frame = requestAnimationFrame(bring)
    const timer = window.setTimeout(bring, 400)
    return () => { cancelAnimationFrame(frame); window.clearTimeout(timer) }
  }, [reading, readingShown, shelfRef])

  // A filter is the same page showing something else, so it replaces the
  // history entry rather than stacking one per tick.
  function toggle(facet: ResourceFacet, value: string) {
    setSearchParams(resourceFacetsToParams(toggleResourceFacet(urlSelection, facet, value), searchParams), { replace: true })
  }

  // An exam ticked in or out of the shelf. Nothing ticked is every exam
  // (`?exam=all`), and the exam in focus alone needs no name in the address.
  // A sitting is an edition of one exam's syllabus, so the change starts at
  // the newest.
  function toggleExam(value: string) {
    const ticked = new Set(shelf.exams)
    if (ticked.has(value)) ticked.delete(value)
    else ticked.add(value)
    const exam = ticked.size === 0
      ? new Set([ALL_EXAMS])
      : ticked.size === 1 && focusLabel && ticked.has(focusLabel) ? new Set<string>() : ticked
    const next = resourceFacetsToParams({ ...urlSelection, exam }, searchParams)
    setSearchParams(vintageToParams(null, showDropped, next), { replace: true })
  }

  function chooseVintage(label: string) {
    // The newest edition is the default, so it leaves the URL clean.
    const value = vintage?.editions[0]?.label === label ? null : label
    setSearchParams(vintageToParams(value, showDropped, searchParams), { replace: true })
  }

  function toggleDropped() {
    setSearchParams(vintageToParams(vintageLabel, !showDropped, searchParams), { replace: true })
  }

  function clearFilters() {
    setQuery('')
    setSearching(false)
    setSearchParams(
      resourceQueryToParams('', vintageToParams(null, false, resourceFacetsToParams({ ...emptyResourceFacets(), exam: urlSelection.exam }, searchParams))),
      { replace: true },
    )
  }

  return (
    <div className="space-y-6">
      <header className="flex items-center gap-1">
        <ResourcesBack />
        <h1 className="truncate text-2xl font-bold tracking-tight">Resources</h1>
      </header>

      {searching && (
        <div
          className="-mt-2 flex h-12 items-center gap-2 rounded-full border-[1.5px] border-foreground pl-4 pr-1 focus-within:ring-2 focus-within:ring-ring"
          data-testid="resource-search"
        >
          <SearchIcon className="h-[18px] w-[18px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
          <input
            ref={fieldRef}
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Escape') {
                e.preventDefault()
                closeSearch()
              }
            }}
            placeholder="Search these resources"
            aria-label="Search these resources"
            enterKeyHint="search"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* The filters every list of questions offers in the search: Exam and
          Sitting (here, the edition of one exam's syllabus), then Publisher
          and Year. */}
      <div className="-mt-2 flex flex-wrap items-center gap-2" data-testid="resource-filters">
        <MultiSelectDropdown
          label={RESOURCE_FACET_LABEL.exam}
          options={examOptions}
          selected={selection.exam}
          onToggle={toggleExam}
          getCount={value => examOptions.find(o => o.value === value)?.count ?? 0}
          emptyTitle={EMPTY_TITLE.exam}
        />
        <MultiSelectDropdown
          label="Sitting"
          options={vintageOptions}
          selected={new Set(vintage ? [vintage.edition.label] : [])}
          onToggle={chooseVintage}
          getCount={value => vintageOptions.find(o => o.value === value)?.count ?? 0}
          emptyTitle={
            selection.exam.size === 1
              ? 'No earlier edition of this exam’s syllabus is on file'
              : 'Choose one exam to see its syllabus by sitting'
          }
          single
        />
        {DROPDOWN_FACETS.map(facet => {
          const opts = options[facet]
          const counts = new Map(opts.map(o => [o.value, o.count]))
          return (
            <MultiSelectDropdown
              key={facet}
              label={RESOURCE_FACET_LABEL[facet]}
              options={opts}
              selected={selection[facet]}
              onToggle={value => toggle(facet, value)}
              getCount={value => counts.get(value) ?? 0}
              emptyTitle={EMPTY_TITLE[facet]}
            />
          )
        })}
      </div>

      {vintage?.previous && (
        <div className="-mt-3 flex flex-wrap items-center gap-2" data-testid="vintage-changes">
          <span className="text-[15px]">
            Since {vintage.previous.label}
          </span>
          <AddedCount count={vintage.added.length} />
          <DroppedToggle
            count={vintage.dropped.length}
            active={showDropped}
            onToggle={toggleDropped}
          />
        </div>
      )}

      {books.length === 0 ? (
        <p className="text-[15px]">Loading resources…</p>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-[22px] border border-dashed border-border px-4 py-10 text-center">
          <p className="text-[15px]">
            {shownQuery.trim() ? `No resources match “${shownQuery.trim()}”.` : 'No resources match these filters.'}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="h-10 rounded-full border-[1.5px] border-foreground px-4 text-[15px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
        {/* One card across on a phone, two from md. */}
        <div
          ref={shelfRef}
          data-testid="resource-shelf"
          className="grid grid-cols-1 gap-3 md:grid-cols-2"
        >
          {paged.shown.map(entry => {
            const at = opened.indexOf(entry)
            const key = entry.stub ? `stub:${entry.item.name}` : entry.item.path
            return (
              <ResourceShelfCard
                key={key}
                flipKey={key}
                book={entry.item}
                change={entry.change}
                edition={vintage?.edition.label ?? null}
                showExams={shelf.all || shelf.exams.size !== 1}
                reading={!entry.stub && entry.item.name === reading}
                onOpen={entry.stub ? undefined : () => openAt(refs, at, RESOURCES_ROUTE)}
              />
            )
          })}
        </div>
        <ShowMore nextSize={paged.nextSize} remaining={paged.remaining} noun="resources" onShowMore={paged.showMore} />
        </>
      )}
    </div>
  )
}
