// Jobs (`/apply/jobs`, a card of Apply): actuarial job postings on a globe,
// and one list of them beside it (docs/jobs.md, "On screen").
//
// The globe is the screen: every city with a posting is marked, filled where
// one of its postings names only exams the reader has passed. Beside it on a
// wide screen, and as a sheet over its foot on a phone, is **the list**: every
// posting the globe marks (and the remote ones), narrowed by Remote, Ready for
// me and the filter, sorted Nearest, For you or Newest. The search is a button
// in the globe's top right corner. **The reader's city** is chosen at the top
// left (any city, with a posting or not, shown with its flag): the globe turns
// to it and the list is every posting, the nearest first. A city tapped on the
// globe narrows the list to it; a row pointed at rings its city. A row opens
// the posting in the same place (`?job=<id>`), whose one filled button goes
// out to the source.
//
// **Saved** and **Applied** are the reader's own lists, kept on the account
// (hooks/useSavedJobs.ts). A posting is remote or it has a city: one that names
// no city (Remote, Nationwide) is **Remote**, never guessed onto the map. **Where to look** keeps the
// career centres, boards and recruiters (`data/jobPlaces.ts`). The rules are
// `lib/jobs.ts` and `lib/jobsDiscover.ts`; the map is the Community globe
// (components/community/CommunityMap.tsx), drawn with `what="jobs"`.

import { Fragment, useContext, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { BadgeCheck, Bookmark, Home, Building2, ChevronDown, ChevronRight, ExternalLink, Globe2, LocateFixed, MapPin, Search, SlidersHorizontal, Star, X } from 'lucide-react'
import { CommunityMap, type MapFocus, type MapSite } from '@/components/community/CommunityMap'
import { ExamProgressContext } from '@/contexts/examProgress'
import { HeaderBack } from '@/components/nav/Places'
import { LoadingMark } from '@/components/LoadingMark'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { INK_MENU, INK_MENU_VALUE, inkChevron, inkChip, inkMenuItem, inkTrigger } from '@/components/ui/ink'
import { COVER_GLASS } from '@/components/ui/Cover'
import { OUTLINE_CARD, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { useExamFamily } from '@/components/nav/PlaceCover'
import { cn } from '@/lib/utils'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { SellerLogo } from '@/components/store/SellerLogo'
import { JOB_PLACES } from '@/data/jobPlaces'
import { useBack } from '@/hooks/useBack'
import { usePagedList } from '@/hooks/usePagedList'
import { useStopSheet } from '@/hooks/useStopSheet'
import { useWide } from '@/hooks/useWide'
import { ShowMore } from '@/components/ShowMore'
import type { SheetStop } from '@/lib/sheetDrag'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useExamCredits } from '@/hooks/useExamCredits'
import { useJobsFeed } from '@/hooks/useJobsFeed'
import { useCopyCountry } from '@/hooks/useCopyCountry'
import { useSavedJobs, useSavedJobsSync } from '@/hooks/useSavedJobs'
import { useExamSwitcher } from '@/stores/examSwitcher'
import { copyCountry, countryFlag } from '@/lib/copyPlaces'
import { examPageIdFromFile } from '@/lib/examMenu'
import { EXAM_BODIES } from '@/lib/questionPublisher'
import { wikiRoute } from '@/lib/wikiRoutes'
import { cityPhoto, photoCredit, postingLogo, type JobCityPhoto } from '@/lib/jobMedia'
import {
  AREA_LABEL, JOB_EXAMS, LEVEL_LABEL, choicesIn, companyCounts, filterCounts, filterJobs, filterLabel, groupPlaces, hostOf, jobCities, jobsIn,
  placeCountries, placesCountry, postedLabel, placeInRegion, regionCounts, postingFrom, postingsCount, readJobFilter, tagPieces, visiblePlaces, writeJobFilter, countryWithoutPostings, remoteJobs,
  type JobArea, type JobFilter, type JobLevel, type JobPosting, type JobSource,
} from '@/lib/jobs'
import {
  SORT_LABEL, distanceLabel, fitLine, hasReaderExams, isHere, isNearby, jobDistance, jobFit, loadFilterChoice, loadJobsNear, loadSeenJobs, matchJobs, namesFilter,
  newJobs, postedShort, readJobList, readerExams, readyJobs, rowTags, splitNearby, saveFilterChoice, saveJobsNear, saveSeenJobs, seenAfter, sortChoices, sortJobs, suggestedFilter, suggestionLine,
  writeJobList, type JobFit, type JobListState, type JobSort, type JobTab, type JobsNear, type ReaderExams,
} from '@/lib/jobsDiscover'
import { RESUME_ENABLED } from '@/lib/featureFlags'
import { cityChoices, nearestPickCity, readCities, searchCities, type PickCity, type StoredCity } from '@/lib/jobCityList'
import { savedAsPosting, savedList, savedStatus } from '@/lib/jobsSaved'
import { browseHqs, hqCountries, hqSites, readHqState, siteLine, siteTitle, sourceHost, writeHqLayer, type EmployerHq, type HqSite } from '@/lib/employerHqs'

/** The body that sets an exam, by progress key. */
function bodyOf(examKey: string | null): string | null {
  if (!examKey) return null
  return EXAM_BODIES[examKey] ?? (examKey.startsWith('CIA-') ? 'CIA' : examKey.startsWith('CAS-') ? 'CAS' : null)
}

/** A round button over the globe, the size and edge of the globe's own. */
/** The same button while what it switches is on: solid in the pick. */
const MAP_BUTTON_ON = 'inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-foreground bg-pick text-pick-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const MAP_BUTTON = `${COVER_GLASS} inline-flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`

/** An employer with no logo: its initials on a soft tile in the colour of the exam in focus (style guide §14.3). */
const MONOGRAM = 'bg-family-tint text-family'

/**
 * A city's photo as a card over its badge on the globe, edge to edge, the city
 * named on it and its credit linked to the file on Commons. The map is dragged
 * through it: only the credit and the close button take a touch.
 */
function CityCard({ photo, city, onClose }: { photo: JobCityPhoto; city: string; onClose: () => void }) {
  return (
    <figure className="relative h-full w-full drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]" data-testid="jobs-city-photo">
      <span aria-hidden className="absolute -bottom-[6px] left-[var(--card-tail,50%)] h-4 w-4 -translate-x-1/2 rotate-45 rounded-[3px] bg-black" />
      <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-black">
        <img src={photo.src} width={photo.width} height={photo.height} alt="" loading="eager" decoding="async" className="h-full w-full object-cover" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black via-black/60 to-transparent px-4 pb-3 pt-12 text-white">
          <span className="min-w-0 truncate text-[20px] font-bold leading-tight tracking-tight">{city}</span>
          <a href={photo.file} target="_blank" rel="noopener noreferrer" className="pointer-events-auto line-clamp-2 max-w-[55%] shrink-0 text-right text-[11px] leading-tight text-white/80 underline-offset-2 hover:underline">{photoCredit(photo)}</a>
        </figcaption>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the photo"
          className="pointer-events-auto absolute right-0 top-0 grid h-11 w-11 place-items-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          data-testid="jobs-city-photo-close"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-black/60"><X className="h-4 w-4" strokeWidth={2.5} aria-hidden /></span>
        </button>
      </div>
    </figure>
  )
}

/** Where the reader stands against a posting's exams, in words, with a badge when they have them all. */
function FitLine({ fit }: { fit: JobFit }) {
  return (
    <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold leading-snug" data-testid="job-fit" data-fit={fit.kind}>
      {fit.kind === 'ready' ? <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden /> : <span aria-hidden className="h-2 w-2 shrink-0 rounded-full border-[1.5px] border-foreground" />}
      {fitLine(fit)}
    </span>
  )
}

/** A row of the posting's facts: its label and its value. */
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-[48px] items-center justify-between gap-4 px-4 py-2.5 text-[15px]">
      <dt className="shrink-0 font-semibold">{label}</dt>
      <dd className="min-w-0 text-right">{children}</dd>
    </div>
  )
}

/** Links to the exams' study guides and the credentials' pages, comma-separated. */
function TagLinks({ pieces }: { pieces: ReturnType<typeof tagPieces> }) {
  return (
    <>
      {pieces.map((p, i) => (
        <Fragment key={p.text}>
          {i > 0 && ', '}
          {p.kind === 'text'
            ? p.text
            : <Link to={wikiRoute({ kind: p.kind === 'exam' ? 'exam' : 'concept', name: p.page })} className="font-semibold underline underline-offset-2" data-testid="job-tag-link">{p.text}</Link>}
        </Fragment>
      ))}
    </>
  )
}

/** The Location row's value while the list is on one city, which is not a region of the filter's. */
const IN_CITY = 'city'

/**
 * The filter: one level, practice area, location and company, each choice with
 * how many postings it would leave **of the list it was opened over**. `pool`
 * is what Remote and the search leave; with a city tapped on the
 * globe the level, area and company are that city's own, and Location says the
 * city and is the way out of it.
 */
function FilterPopup({ pool, city, country, sources, filter, onChange, onLeaveCity, onClose, suggestion, auto, because }: {
  pool: readonly JobPosting[]; sources: readonly JobSource[]; filter: JobFilter; onChange: (f: JobFilter) => void; onClose: () => void
  /** The city the list is narrowed to, and the country being looked at, which leads the locations. */
  city: { label: string; country: string } | null; country: string | null; onLeaveCity: () => void
  /** What the reader's exams suggest, and whether the filter on screen is still that suggestion. */
  suggestion: JobFilter | null; auto: boolean; because: string
}) {
  const same = (a: JobFilter, b: JobFilter) => a.level === b.level && a.area === b.area && a.region === b.region && (a.company ?? null) === (b.company ?? null)
  const jobs = city ? jobsIn(pool, city.label) : pool
  const counts = filterCounts(jobs, filter)
  const choices = choicesIn(jobs)
  const levels = (Object.keys(LEVEL_LABEL) as JobLevel[]).filter(l => choices.levels.includes(l) || filter.level === l)
  const areas = (Object.keys(AREA_LABEL) as JobArea[]).filter(a => choices.areas.includes(a) || filter.area === a)
  const regions = regionCounts(pool, filter, country)
  const companies = companyCounts(jobs, filter)
  // Each company led by its logo, read off one of its postings.
  const companyLogo = (company: string) => {
    const job = jobs.find(j => j.employer === company)
    const seller = job ? postingLogo(job, postingFrom(job, sources)) : { name: company, short: company.slice(0, 2).toUpperCase() }
    return <SellerLogo seller={seller} size="sm" className="shrink-0" />
  }
  const shown = filterJobs(jobs, filter).length
  const chip = (on: boolean, label: string, count: number | null, onClick: () => void, testId: string) => (
    <button type="button" aria-pressed={on} className={inkChip(on, 'gap-1.5')} onClick={onClick} data-testid={testId}>
      {label}{count !== null && <span className="tabular-nums">{count}</span>}
    </button>
  )
  return (
    <Popup onClose={onClose} labelledBy="jobs-filter-title">
      <PopupTitle id="jobs-filter-title">Filter</PopupTitle>
      {suggestion && (
        <div className="flex items-center gap-3 rounded-[18px] border border-border px-4 py-3" data-testid="jobs-filter-suggested">
          <Star className="h-5 w-5 shrink-0" aria-hidden />
          <p className="min-w-0 flex-1 text-[15px] leading-snug">
            {auto && same(filter, suggestion) ? because : `Your exams suggest ${filterLabel(suggestion)}`}
          </p>
          {!(auto && same(filter, suggestion)) && !same(filter, suggestion) && (
            <button type="button" className={inkChip(false)} onClick={() => onChange(suggestion)} data-testid="jobs-filter-use-suggested">Use it</button>
          )}
        </div>
      )}
      {levels.length > 0 && <section className="flex flex-col gap-2">
        <h3 className="px-1 text-[17px] font-bold">Level</h3>
        <div className="flex flex-wrap gap-2">
          {chip(filter.level === null, 'Any', null, () => onChange({ ...filter, level: null }), 'jobs-level-any')}
          {levels.map(l => chip(filter.level === l, LEVEL_LABEL[l], counts.level[l], () => onChange({ ...filter, level: l }), `jobs-level-${l}`))}
        </div>
      </section>}
      {areas.length > 0 && <section className="flex flex-col gap-2">
        <h3 className="px-1 text-[17px] font-bold">Practice area</h3>
        <div className="flex flex-wrap gap-2">
          {chip(filter.area === null, 'Any', null, () => onChange({ ...filter, area: null }), 'jobs-area-any')}
          {areas.map(a => chip(filter.area === a, AREA_LABEL[a], counts.area[a], () => onChange({ ...filter, area: a }), `jobs-area-${a}`))}
        </div>
      </section>}
      {(regions.length > 0 || city) && (
        <section className="flex flex-col gap-2">
          <FoldPicker
            name="Location"
            value={city ? IN_CITY : filter.region}
            options={[
              { value: null, label: everywhere, count: filterJobs(pool, { ...filter, region: null }).length },
              ...(city ? [{ value: IN_CITY, label: foldLabel(flag(city.country), city.label), count: shown }] : []),
              ...regions.map(r => ({ value: r.region, label: foldLabel(flag(r.region.slice(0, 2)), r.name), count: r.count })),
            ]}
            onPick={region => {
              if (region === IN_CITY) return
              if (city) onLeaveCity()
              onChange({ ...filter, region })
            }}
            testId="jobs-region"
          />
        </section>
      )}
      {companies.length > 0 && (
        <section className="flex flex-col gap-2">
          <FoldPicker
            name="Company"
            value={filter.company ?? null}
            options={[
              { value: null, label: foldLabel(<Building2 className="h-5 w-5 shrink-0" aria-hidden />, 'Any company'), count: filterJobs(jobs, { ...filter, company: null }).length },
              ...companies.map(c => ({ value: c.company, label: foldLabel(companyLogo(c.company), c.company), count: c.count })),
            ]}
            onPick={company => onChange({ ...filter, company })}
            testId="jobs-company"
          />
        </section>
      )}
      <PopupFoot>
        <Button size="main" className="w-full" onClick={onClose} data-testid="jobs-filter-show">
          Show {shown} {shown === 1 ? 'job' : 'jobs'}
        </Button>
      </PopupFoot>
    </Popup>
  )
}

/** The countries Where to look narrows to: the reader's first, then as the places name them. */
function countryChoices(reader: string): string[] {
  const named = placeCountries(JOB_PLACES)
  return named.includes(reader) ? [reader, ...named.filter(c => c !== reader)] : named
}

/**
 * One choice as one row: the choice made, and a tap unfolds every option under
 * it, each with its count. Where to look's country and the filter's location
 * and company use it: a row of chips scrolled sideways hid most of them off the
 * edge of a phone.
 */
interface FoldOption { value: string | null; label: ReactNode; count: number }

function FoldPicker({ name, value, options, onPick, testId }: { name: string; value: string | null; options: readonly FoldOption[]; onPick: (value: string | null) => void; testId: string }) {
  const [open, setOpen] = useState(false)
  const chosen = options.find(o => o.value === value) ?? options[0]
  return (
    <div className="overflow-hidden rounded-[22px] border border-border" data-testid={`${testId}-picker`}>
      <button type="button" aria-expanded={open} aria-controls={testId} onClick={() => setOpen(o => !o)} className={inkMenuItem(false)} data-testid={`${testId}-toggle`}>
        <span className="shrink-0 text-[15px] font-normal">{name}</span>
        <span className="flex min-w-0 flex-1 items-center justify-end gap-2">{chosen.label}</span>
        <ChevronDown className={inkChevron(open)} aria-hidden />
      </button>
      {open && (
        <div role="group" aria-label={name} id={testId} className="divide-y divide-border border-t border-border" data-testid={testId}>
          {options.map(o => (
            <button key={o.value ?? 'all'} type="button" aria-pressed={value === o.value} onClick={() => { onPick(o.value); setOpen(false) }} className={inkMenuItem(value === o.value)}>
              {o.label}
              <span className={INK_MENU_VALUE}>{o.count}</span>
              <span className="flex w-5 shrink-0 justify-center">{value === o.value && <CheckMark className="h-5 w-5" />}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const foldLabel = (lead: ReactNode, text: string) => <>{lead}<span className="min-w-0 flex-1 truncate">{text}</span></>
const everywhere = foldLabel(<Globe2 className="h-5 w-5 shrink-0" aria-hidden />, 'Everywhere')
const flag = (country: string) => <span aria-hidden className="w-5 shrink-0 text-center text-lg leading-none">{countryFlag(country)}</span>

/**
 * The career centres, boards and recruiters, each going out to its own site.
 * It opens on the country of the city the list is narrowed to, else the reader's country (the one Get a copy keeps, guessed from the
 * time zone) when a place names it, and a row of countries changes it.
 */
/** The head offices, fetched the first time the layer is switched on. */
let hqData: Promise<EmployerHq[]> | null = null
function loadHqs(): Promise<EmployerHq[]> {
  hqData ??= import('@/data/employerHqs.json').then(m => m.default.employers as EmployerHq[])
  hqData.catch(() => { hqData = null })
  return hqData
}

const HQ_DAY = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** One city's head offices: each employer, where its city was read, and its postings on the map. */
function HeadOfficesPopup({ site, jobs, cityJobs, onSearch, onCity, onClose }: {
  site: HqSite
  jobs: readonly JobPosting[]
  /** The postings in this city, whoever posted them. */
  cityJobs: number
  onSearch: (name: string) => void
  onCity: () => void
  onClose: () => void
}) {
  return (
    <Popup onClose={onClose} labelledBy="jobs-hq-title">
      <div className="flex flex-col gap-1">
        <PopupTitle id="jobs-hq-title">{site.city}</PopupTitle>
        <span className="text-[15px]">{site.employers.length === 1 ? '1 head office' : `${site.employers.length} head offices`}</span>
      </div>
      <ul className="divide-y divide-border rounded-[18px] border border-border" data-testid="jobs-hq-list">
        {site.employers.map(e => {
          const term = e.name.replace(/\s*\(.*\)$/, '')
          const count = matchJobs(jobs, term).length
          return (
            <li key={e.id} className="flex items-center gap-3 px-4 py-3" data-testid="jobs-hq-row">
              <div className="min-w-0 flex-1">
                <div className="text-base font-bold">{e.name}</div>
                <a href={e.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm underline-offset-2 hover:underline">
                  Read at {sourceHost(e.source)}, {HQ_DAY.format(new Date(`${e.checked}T00:00:00Z`))}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </a>
              </div>
              {count > 0 && (
                <button type="button" className={inkChip(false, 'h-9 shrink-0')} onClick={() => onSearch(term)} data-testid="jobs-hq-jobs">
                  {count === 1 ? '1 job' : `${count} jobs`}
                </button>
              )}
            </li>
          )
        })}
      </ul>
      {cityJobs > 0 && (
        <ListPanel>
          <ListRow title={`${cityJobs === 1 ? '1 job' : `${cityJobs} jobs`} in ${site.city.split(',')[0]}`} onClick={onCity} data-testid="jobs-hq-city" />
        </ListPanel>
      )}
      <p className="px-1 text-sm leading-snug">A head office is where the company says it is based. Its actuaries may work in other offices.</p>
    </Popup>
  )
}

/** The Head offices tab: every head office as a row, searched, narrowed to a country, the nearest first. */
function HeadOfficesList({ hqs, near, jobCounts, onPick, onSearch }: {
  hqs: readonly EmployerHq[] | null
  near: JobsNear | null
  jobCounts: ReadonlyMap<string, number>
  onPick: (hq: EmployerHq) => void
  /** The search field taken up: a phone's keyboard is about to cover the lower half. */
  onSearch: () => void
}) {
  const [q, setQ] = useState('')
  const [country, setCountry] = useState<string | null>(null)
  const countries = useMemo(() => hqCountries(hqs ?? []), [hqs])
  const rows = useMemo(() => browseHqs(hqs ?? [], { q, country, near }), [hqs, q, country, near])
  if (!hqs) return <div className="grid place-items-center py-10"><LoadingMark /></div>
  return (
    <div className="flex flex-col" data-testid="jobs-hq-browse">
      <div className="flex flex-col gap-2.5 px-4 pb-2 pt-3">
        <label className="flex h-11 items-center gap-2.5 rounded-full border-[1.5px] border-foreground px-4 focus-within:ring-2 focus-within:ring-ring">
          <Search className="h-[18px] w-[18px] shrink-0" aria-hidden />
          <span className="sr-only">Search head offices</span>
          <input
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            onFocus={onSearch}
            placeholder="Company, city or country"
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none"
            data-testid="jobs-hq-search"
          />
        </label>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]" role="group" aria-label="Country">
          <button type="button" aria-pressed={country === null} className={inkChip(country === null, 'h-9 whitespace-nowrap')} onClick={() => setCountry(null)} data-testid="jobs-hq-country-all">
            All <span className="tabular-nums">{hqs.length}</span>
          </button>
          {countries.map(c => (
            <button key={c.country} type="button" aria-pressed={country === c.country} className={inkChip(country === c.country, 'h-9 gap-1.5 whitespace-nowrap')} onClick={() => setCountry(country === c.country ? null : c.country)} data-testid="jobs-hq-country">
              <span aria-hidden>{countryFlag(c.country)}</span>
              {c.name} <span className="tabular-nums">{c.count}</span>
            </button>
          ))}
        </div>
        <p className="px-1 text-sm" data-testid="jobs-hq-order">
          {rows.length} {rows.length === 1 ? 'head office' : 'head offices'}{rows.length > 1 ? (near ? `, the nearest to ${near.label.split(',')[0]} first` : ', A to Z') : ''}
        </p>
      </div>
      {rows.length === 0
        ? <p className="px-4 py-6 text-[15px]" data-testid="jobs-hq-none">No head office matches. The map has only the employers whose own page or SEC record names the city.</p>
        : (
          <ul className="divide-y divide-border border-y border-border">
            {rows.map(({ hq, km }) => {
              const n = jobCounts.get(hq.id) ?? 0
              return (
                <li key={hq.id}>
                  <button
                    type="button"
                    onClick={() => onPick(hq)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    data-testid="jobs-hq-item"
                  >
                    <span aria-hidden className="mx-1 h-[9px] w-[9px] shrink-0 rotate-45 bg-foreground" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-bold leading-snug">{hq.name}</span>
                      <span className="block truncate text-sm leading-snug">
                        {hq.city}
                        {km !== null && <> · <span className="whitespace-nowrap font-semibold">{distanceLabel(km)}</span></>}
                      </span>
                    </span>
                    {n > 0 && <span className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums" data-testid="jobs-hq-item-jobs">{n === 1 ? '1 job' : `${n} jobs`}</span>}
                    <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
    </div>
  )
}

function WhereToLookPopup({ body, near, gap, onClose }: { body: string | null; near: string | null; gap: string | null; onClose: () => void }) {
  const [reader] = useCopyCountry()
  const [country, setCountry] = useState<string | null>(() => placesCountry(JOB_PLACES, near ?? gap ?? reader))
  const [query, setQuery] = useState('')
  const [students, setStudents] = useState(false)
  const shown = visiblePlaces(JOB_PLACES, { country, students, body, query })
  const groups = groupPlaces(shown)
  const choices = useMemo(() => countryChoices(reader), [reader])
  return (
    <Popup onClose={onClose} labelledBy="jobs-places-title">
      <div className="flex flex-col gap-1">
        <PopupTitle id="jobs-places-title">Where to look</PopupTitle>
        <span className="text-[15px]" data-testid="jobs-places-count">{shown.length} {shown.length === 1 ? 'place' : 'places'}</span>
      </div>
      {gap && country === gap && (
        <p className="px-1 text-[15px] leading-snug" data-testid="jobs-places-gap">
          The map has no jobs in {copyCountry(gap).name}: its employers post on their own sites, which the map can’t read. These list jobs there.
        </p>
      )}
      <div className="flex gap-2">
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search places"
          aria-label="Search places"
          className="h-11 min-w-0 flex-1 rounded-full border border-border bg-card shadow-[var(--shadow-card)] px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-testid="jobs-places-search"
        />
        <button type="button" aria-pressed={students} className={inkChip(students, 'h-11')} onClick={() => setStudents(s => !s)} data-testid="jobs-places-students">Students</button>
      </div>
      <FoldPicker
        name="Country"
        value={country}
        options={[null, ...choices].map(code => ({
          value: code,
          label: code === null ? everywhere : foldLabel(flag(code), copyCountry(code).name),
          count: visiblePlaces(JOB_PLACES, { country: code, students, body, query }).length,
        }))}
        onPick={setCountry}
        testId="jobs-places-country"
      />
      {groups.length === 0 && <p className="px-1 text-[15px]" data-testid="jobs-places-none">No place matches.</p>}
      {groups.map(group => (
        <section key={group.kind} className="flex flex-col gap-2" data-testid={`jobs-${group.kind}`}>
          <h3 className="px-1 text-[17px] font-bold">{group.heading}</h3>
          <div className="overflow-hidden rounded-[22px] border border-border">
            {group.places.map(place => (
              <a
                key={place.id}
                href={place.url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="job-place"
                className="relative flex items-start gap-3 py-3 pl-4 pr-3 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&+&]:before:absolute [&+&]:before:left-4 [&+&]:before:right-0 [&+&]:before:top-0 [&+&]:before:h-px [&+&]:before:bg-border [&+&]:before:content-['']"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-semibold leading-snug">{place.name}</span>
                  <span className="block text-[15px] leading-snug">{place.description}</span>
                  <span className="mt-1 block text-sm font-medium">{hostOf(place.url)}{place.entryLevel && ' · Students'}</span>
                </span>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0" aria-hidden />
              </a>
            ))}
          </div>
        </section>
      ))}
    </Popup>
  )
}

/**
 * The reader's city: any city in the world, searched by name, or the one
 * nearest where the browser says the reader is. Cities with postings come
 * first, each with its count; the rest are fetched when the popup opens.
 */
function CityPopup({ withJobs, counts, city, readerCountry, onPick, onClear, onClose }: {
  withJobs: readonly PickCity[]; counts: ReadonlyMap<string, number>; city: JobsNear | null; readerCountry: string
  onPick: (city: PickCity) => void; onClear: () => void; onClose: () => void
}) {
  const [world, setWorld] = useState<PickCity[] | null>(null)
  const [query, setQuery] = useState('')
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    let alive = true
    import('@/data/jobCities.json').then(m => { if (alive) setWorld(readCities(m.default.cities as unknown as StoredCity[])) }, () => { if (alive) setWorld([]) })
    return () => { alive = false }
  }, [])
  const all = useMemo(() => cityChoices(withJobs, world ?? []), [withJobs, world])
  const shown = useMemo(() => searchCities(all, query, city?.country ?? readerCountry), [all, query, city, readerCountry])
  const canLocate = typeof navigator !== 'undefined' && 'geolocation' in navigator
  const locate = () => {
    setLocating(true)
    setError(null)
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLocating(false)
        const nearest = nearestPickCity(all, { lat: pos.coords.latitude, lng: pos.coords.longitude })
        if (nearest) onPick(nearest)
      },
      () => { setLocating(false); setError('Your browser didn’t share a location. Search for your city instead.') },
      { maximumAge: 3_600_000, timeout: 10_000 },
    )
  }
  return (
    <Popup onClose={onClose} labelledBy="jobs-city-title">
      <div className="flex flex-col gap-1">
        <PopupTitle id="jobs-city-title">Your city</PopupTitle>
        <p className="text-[15px] leading-snug">Any city, with jobs or not. The list shows every job, the nearest first.</p>
      </div>
      <label className="flex h-12 items-center gap-2.5 rounded-full border-[1.5px] border-foreground px-4 focus-within:ring-2 focus-within:ring-ring">
        <Search className="h-5 w-5 shrink-0" aria-hidden />
        <span className="sr-only">Search cities</span>
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search cities"
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none [&::-webkit-search-cancel-button]:hidden"
          data-testid="jobs-city-search"
        />
      </label>
      {canLocate && (
        <button type="button" onClick={locate} disabled={locating} className={buttonVariants({ variant: 'edge', className: 'w-full gap-2' })} data-testid="jobs-city-locate">
          <LocateFixed className="h-[18px] w-[18px]" aria-hidden />
          {locating ? 'Finding your city…' : 'Use my location'}
        </button>
      )}
      {error && <p className="text-sm" role="status">{error}</p>}
      {shown.length > 0 ? (
        <div className="divide-y divide-border overflow-hidden rounded-[22px] border border-border" data-testid="jobs-cities">
          {shown.map(c => {
            const on = city?.label === c.label
            const count = counts.get(c.label) ?? 0
            return (
              <button key={c.label} type="button" aria-pressed={on} onClick={() => onPick(c)} className={inkMenuItem(on)} data-testid="jobs-city-option">
                {foldLabel(flag(c.country), c.label)}
                {count > 0 && <span className={INK_MENU_VALUE}>{count} {count === 1 ? 'job' : 'jobs'}</span>}
                <span className="flex w-5 shrink-0 justify-center">{on && <CheckMark className="h-5 w-5" label="Your city" />}</span>
              </button>
            )
          })}
        </div>
      ) : (
        <p className="px-1 text-[15px]" data-testid="jobs-city-none">{world === null ? 'Loading cities…' : 'No city by that name. Try a larger one nearby.'}</p>
      )}
      {city && (
        <ListPanel>
          <ListRow title="Clear my city" onClick={onClear} data-testid="jobs-city-clear" />
        </ListPanel>
      )}
    </Popup>
  )
}

type Kept = 'saved' | 'applied' | null

/** One posting in the list: who it is from, its title, its tags and its fit; it opens the posting, and its bookmark saves it. */
function PostingRow({ job, sources, now, isNew, fit, status, gone, distance, nearby, onOpen, onSave, onPoint }: {
  job: JobPosting; sources: readonly JobSource[]; now: Date; isNew: boolean; fit: JobFit | null; status: Kept; gone: boolean
  /** How far it is from the reader's city ("40 km"), when one is chosen and the posting has a city. */
  distance: string | null
  /** In the reader's city or a town beside it: the row is marked with a bar and its distance filled. */
  nearby: boolean
  onOpen: () => void; onSave: () => void; onPoint: (on: boolean) => void
}) {
  const from = postingFrom(job, sources)
  const posted = postedShort(job.posted, now)
  const tags = gone ? '' : rowTags(job.tags, fit).map(p => p.text).join(' · ')
  const where = job.location ?? (job.places.length === 0 ? 'Remote' : null)
  const mark = status === 'applied' ? 'Applied' : gone ? 'No longer listed' : isNew ? 'New' : null
  return (
    <div
      className="relative flex items-start [&+&]:before:absolute [&+&]:before:left-[62px] [&+&]:before:right-0 [&+&]:before:top-0 [&+&]:before:h-px [&+&]:before:bg-border [&+&]:before:content-['']"
      data-testid="job-posting"
      data-nearby={nearby || undefined}
      onMouseEnter={() => onPoint(true)}
      onMouseLeave={() => onPoint(false)}
    >
      <button
        type="button"
        onClick={onOpen}
        data-testid="job-open"
        className="flex min-w-0 flex-1 items-start gap-3 py-3 pl-4 pr-1 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <SellerLogo seller={postingLogo(job, from)} size="md" className="mt-0.5 shrink-0" monogramClassName={MONOGRAM} />
        <span className="min-w-0 flex-1">
          <span className="block text-body font-semibold leading-snug">{job.title}</span>
          <span className="block text-subhead leading-snug">{[from, where].filter(Boolean).join(' · ')}{distance && <> · <span className="whitespace-nowrap font-semibold" data-testid="job-distance">{distance}</span></>}</span>
          {(mark || tags || posted) && (
            <span className="mt-0.5 block text-footnote leading-snug">
              {mark && <span className="font-bold" data-testid={mark === 'New' ? 'job-new' : 'job-mark'}>{mark}</span>}
              {mark && (tags || posted) && ' · '}
              {tags && <span data-testid="job-tags">{tags}</span>}
              {tags && posted && ' · '}
              {posted}
            </span>
          )}
          {fit && <FitLine fit={fit} />}
        </span>
      </button>
      <button
        type="button"
        onClick={onSave}
        disabled={status === 'applied'}
        aria-pressed={status !== null}
        aria-label={status === 'applied' ? `Applied: ${job.title}` : status === 'saved' ? `Remove ${job.title} from Saved` : `Save ${job.title}`}
        data-testid="job-save"
        className="mr-1 mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-100"
      >
        <Bookmark className="h-5 w-5" fill={status ? 'currentColor' : 'none'} aria-hidden />
      </button>
    </div>
  )
}

/** The list's order: the one chosen as a label with a chevron, which opens the others (style guide §7.0). */
function SortMenu({ sort, sorts, onPick, onOpen }: { sort: JobSort; sorts: readonly JobSort[]; onPick: (sort: JobSort) => void; onOpen: () => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open])
  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Sorted by ${SORT_LABEL[sort]}. Change the order`}
        onClick={() => { if (!open) onOpen(); setOpen(o => !o) }}
        className={inkTrigger(open, 'rounded-full px-3 text-subhead font-bold')}
        data-testid="jobs-sort"
      >
        {SORT_LABEL[sort]}
        <ChevronDown className={inkChevron(open)} aria-hidden />
      </button>
      {open && (
        <div role="menu" aria-label="Order" className={cn(INK_MENU, 'absolute right-0 top-full z-20 mt-1 w-48')} data-testid="jobs-sort-menu">
          {sorts.map(s => (
            <button key={s} type="button" role="menuitemradio" aria-checked={s === sort} onClick={() => { onPick(s); setOpen(false) }} className={inkMenuItem(s === sort)} data-testid={`jobs-sort-${s}`}>
              <span className="min-w-0 flex-1">{SORT_LABEL[s]}</span>
              <span className="flex w-5 shrink-0 justify-center">{s === sort && <CheckMark className="h-5 w-5" />}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/** The exams a posting names, each ticked when passed and dashed when not, and the one thing to do about the one left. */
function YourExams({ job, fit, exams }: { job: JobPosting; fit: JobFit; exams: ReaderExams }) {
  const openAdd = useExamSwitcher(s => s.openAdd)
  const named = job.tags.exams ?? []
  const missing = fit.kind === 'next' && fit.missing ? JOB_EXAMS[fit.missing] ?? null : null
  return (
    <section className="flex flex-col gap-3 surface-card rounded-[18px] px-4 py-3.5" data-testid="job-page-fit">
      <h3 className="text-[15px] font-bold">Your exams</h3>
      {named.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {named.map(id => {
            const passed = exams.passed.has(id)
            return (
              <li key={id} className={`inline-flex h-8 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-3 text-sm font-bold ${passed ? '' : 'border-dashed'}`} data-passed={passed}>
                {passed && <CheckMark className="h-4 w-4" />}
                {JOB_EXAMS[id]?.label ?? id}
              </li>
            )
          })}
        </ul>
      )}
      <p className="text-[15px] font-semibold">{fitLine(fit)}</p>
      {missing?.page && (exams.studying.has(fit.missing!)
        ? (
          <Link to={wikiRoute({ kind: 'exam', name: missing.page })} className={inkMenuItem(false, 'rounded-[14px] bg-foreground/5')} data-testid="job-gap">
            <span className="min-w-0 flex-1">Study for {missing.label}</span>
            <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
          </Link>
        ) : (
          <button type="button" onClick={() => openAdd(examPageIdFromFile(missing.page!))} className={inkMenuItem(false, 'rounded-[14px] bg-foreground/5')} data-testid="job-gap">
            <span className="min-w-0 flex-1">Add {missing.label} to your exams</span>
            <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
          </button>
        ))}
    </section>
  )
}

/**
 * One posting, in the list's place: who it is from, the reader's
 * exams against it, what its words ask for, and the way out as the one filled
 * button at the foot. Back from the source, the reader is asked whether they
 * applied. Nothing here is more than the feed keeps (docs/jobs.md).
 */
function PostingDetail({ job, sources, exams, status, gone, backLabel, onBack, onSave, onStatus }: {
  job: JobPosting; sources: readonly JobSource[]; exams: ReaderExams; status: Kept; gone: boolean
  backLabel: string; onBack: () => void; onSave: () => void; onStatus: (status: 'saved' | 'applied' | 'removed') => void
}) {
  const fit = jobFit(job, exams)
  const now = useMemo(() => new Date(), [])
  const [ask, setAsk] = useState(false)
  const from = postingFrom(job, sources)
  const pieces = gone ? [] : tagPieces(job.tags)
  const area = !gone && job.tags.area ? AREA_LABEL[job.tags.area] : null
  // "2+ exams", then the exams it names ("Exam 6" names no one guide, so it stays text).
  const examPieces = pieces.filter(p => p.kind === 'exam' || (p.kind === 'text' && (/^\d+\+ exams?$/.test(p.text) || p.text.startsWith('Exam '))))
  const designations = pieces.filter(p => p.kind === 'designation')
  const posted = postedLabel(job.posted, now).replace(/^Posted /, '')
  const host = hostOf(job.url)
  return (
    <div className="flex min-h-0 flex-1 flex-col" data-testid="job-detail">
      <div className="flex shrink-0 items-center justify-between px-2 pt-1">
        <button type="button" onClick={onBack} className="inline-flex h-11 items-center gap-1 rounded-full px-2 text-[15px] font-semibold hover:bg-foreground/5" data-testid="job-back">
          <ChevronRight className="h-5 w-5 rotate-180" aria-hidden />
          {backLabel}
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={status === 'applied'}
          aria-pressed={status !== null}
          aria-label={status === 'applied' ? 'Applied' : status === 'saved' ? 'Remove from Saved' : 'Save'}
          className="grid h-11 w-11 place-items-center rounded-full hover:bg-foreground/5 disabled:opacity-100"
          data-testid="job-page-save"
        >
          <Bookmark className="h-5 w-5" fill={status ? 'currentColor' : 'none'} aria-hidden />
        </button>
      </div>
      {/* Children keep their height: a flex child with overflow-hidden (the facts card) would otherwise be squeezed to fit. */}
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 pb-4 [&>*]:shrink-0" data-sheet-scroll>
        <div className="flex items-start gap-3" data-testid="job-page">
          <SellerLogo seller={postingLogo(job, from)} size="lg" className="shrink-0" monogramClassName={MONOGRAM} />
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2 id="job-title" className="text-title font-bold leading-tight tracking-tight">{job.title}</h2>
            {from && <span className="text-[15px]">{from}</span>}
          </div>
        </div>
        {gone && <p className="text-[15px] font-semibold" data-testid="job-gone">No longer listed. It may have been filled or taken down; the link may still open.</p>}
        {fit && <YourExams job={job} fit={fit} exams={exams} />}
        <dl className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border overflow-hidden')}>
          {job.location && <Fact label="Where">{job.location}</Fact>}
          {!gone && <Fact label="Level">{LEVEL_LABEL[job.tags.level]}</Fact>}
          {area && <Fact label="Practice area">{area}</Fact>}
          {examPieces.length > 0 && <Fact label="Exams"><TagLinks pieces={examPieces} /></Fact>}
          {designations.length > 0 && <Fact label="Credentials"><TagLinks pieces={designations} /></Fact>}
          {!gone && job.tags.french && <Fact label="Language">French</Fact>}
          {posted && <Fact label="Posted">{posted}</Fact>}
        </dl>
        <p className="px-1 text-footnote">The full posting, with how to apply, is on {host}.</p>
        {(RESUME_ENABLED || status === 'applied') && (
          <ListPanel>
            {RESUME_ENABLED && <ListRow title="Make a resume for this job" to={`/apply/jobs/resume?job=${encodeURIComponent(job.id)}`} data-testid="job-resume" />}
            {status === 'applied' && <ListRow title="Take it off Applied" onClick={() => onStatus('removed')} data-testid="job-unapply" />}
          </ListPanel>
        )}
      </div>
      <div className="flex shrink-0 flex-col gap-2 border-t border-border bg-ground px-4 pb-4 pt-3">
        {ask && status !== 'applied' && (
          <div className="flex items-center justify-between gap-2 surface-card rounded-[18px] py-2 pl-4 pr-2" data-testid="job-ask" role="group" aria-label="Did you apply?">
            <span className="text-[15px] font-bold">Did you apply?</span>
            <span className="flex gap-1.5">
              <button type="button" className={inkChip(true)} onClick={() => { onStatus('applied'); setAsk(false) }} data-testid="job-applied-yes">Yes</button>
              <button type="button" className={inkChip(false)} onClick={() => { if (!status) onStatus('saved'); setAsk(false) }} data-testid="job-applied-no">Not yet</button>
            </span>
          </div>
        )}
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => { if (status !== 'applied') setAsk(true) }}
          className={buttonVariants({ size: 'main', className: 'w-full gap-2' })}
          data-testid="job-posting-link"
        >
          {status === 'applied' ? `Open on ${host}` : `Apply on ${host}`}
          <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </div>
  )
}

const TAB_LABEL: Readonly<Record<JobTab, string>> = { all: 'All', saved: 'Saved', applied: 'Applied' }

export default function Jobs() {
  const back = useBack({ to: '/apply', label: 'Apply' })
  const family = useExamFamily()
  const { activeKey } = useExamInFocus()
  const feed = useJobsFeed()
  const wide = useWide()
  const [open, setOpen] = useState<'city' | 'places' | 'filter' | null>(null)
  const [params, setParams] = useSearchParams()
  const filter = readJobFilter(params)
  const list = readJobList(params)
  const filtered = !!(filter.level || filter.area || filter.region || filter.company)
  const setList = (l: Partial<JobListState>) => setParams(p => writeJobList(p, l), { replace: true })
  /** One of the jobs' own tabs: with the head offices on, they stay on the globe and leave the list. */
  const jobsTab = (p: URLSearchParams, tab: JobTab, more: Partial<JobListState> = {}) => {
    const next = writeJobList(p, { tab, ...more })
    return readHqState(next) === 'list' ? writeHqLayer(next, 'map') : next
  }

  // Head offices: a second layer on the globe, switched on from its top right corner and kept in the address.
  const hqState = readHqState(params)
  const hqOn = hqState !== null
  const hqTab = hqState === 'list'
  const [hqs, setHqs] = useState<readonly EmployerHq[] | null>(null)
  const [hqSite, setHqSite] = useState<string | null>(null)
  useEffect(() => {
    if (!hqOn || hqs) return
    let live = true
    loadHqs().then(list => { if (live) setHqs(list) }, () => {})
    return () => { live = false }
  }, [hqOn, hqs])
  const hqList = useMemo(() => (hqOn && hqs ? hqSites(hqs) : []), [hqOn, hqs])
  const sites = useMemo<MapSite[]>(() => hqList.map(s => ({ id: s.city, lat: s.lat, lng: s.lng, title: siteTitle(s), sub: siteLine(s) })), [hqList])
  const openSite = hqSite ? hqList.find(s => s.city === hqSite) ?? null : null
  // How many postings name each employer, for its row in the list.
  const hqJobCounts = useMemo(() => new Map((hqTab && hqs ? hqs : []).map(e => [e.id, matchJobs(feed.jobs, e.name.replace(/\s*\(.*\)$/, '')).length])), [hqTab, hqs, feed.jobs])
  // Set for you: until the reader picks a filter themselves, the map opens on the one their exams suggest.
  const [auto, setAuto] = useState(false)
  const setFilter = (f: JobFilter) => {
    saveFilterChoice(f)
    setAuto(false)
    setParams(p => writeJobFilter(p, f), { replace: true })
  }

  // Saved and Applied, on the account.
  useSavedJobsSync()
  const saved = useSavedJobs(s => s.saved)
  const toggleSaved = useSavedJobs(s => s.toggle)
  const setSavedStatus = useSavedJobs(s => s.setStatus)

  // The reader's city, kept on this browser: any city, chosen at the top left. The list is ranked from it.
  const [near, setNearState] = useState<JobsNear | null>(loadJobsNear)
  const setNear = (n: JobsNear | null) => { saveJobsNear(n); setNearState(n) }

  // The reader's own exams (and designations held), which each posting is held against.
  const progressRows = useContext(ExamProgressContext)?.examRows
  const designations = useExamCredits().record.designations
  const loadingExams = useContext(ExamProgressContext)?.loadingExams ?? false
  const exams = useMemo(() => readerExams(progressRows ?? [], designations), [progressRows, designations])
  const withExams = hasReaderExams(exams)
  const suggestion = useMemo(() => suggestedFilter(feed.jobs, exams), [feed.jobs, exams])
  const settled = useRef(false)
  useEffect(() => {
    if (settled.current || feed.status !== 'ready' || loadingExams) return
    settled.current = true
    if (namesFilter(params)) return
    const chosen = loadFilterChoice()
    const next = chosen ?? suggestion
    if (!next) return
    if (!chosen) setAuto(true)
    setParams(p => writeJobFilter(p, next), { replace: true })
  }, [feed.status, loadingExams, suggestion, params, setParams])

  // The search, behind the button in the globe's top right corner: the field answers each key; the address follows after a pause.
  const [query, setQuery] = useState(list.q)
  const [searching, setSearching] = useState(false)
  const deferredQuery = useDeferredValue(query)
  useEffect(() => {
    if (query === list.q) return
    const t = window.setTimeout(() => setList({ q: query }), 300)
    return () => window.clearTimeout(t)
  }, [query]) // eslint-disable-line react-hooks/exhaustive-deps
  const searchOpen = searching || query !== ''

  // What the globe and the list show: the filter, the search, Remote.
  const jobs = useMemo(() => filterJobs(feed.jobs, filter), [feed.jobs, filter.level, filter.area, filter.region, filter.company]) // eslint-disable-line react-hooks/exhaustive-deps
  const found = useMemo(() => matchJobs(jobs, deferredQuery), [jobs, deferredQuery])
  // Remote: what the source calls remote work, and what names no city. Every other posting has a city on the globe.
  const remote = useMemo(() => remoteJobs(found), [found])
  const shown = list.remote ? remote : found

  // New since the last visit: the ids seen before this visit, read once; this visit's are kept for the next.
  const [seenBefore] = useState(loadSeenJobs)
  const fresh = useMemo(() => newJobs(feed.jobs, seenBefore), [feed.jobs, seenBefore])
  const freshIds = useMemo(() => new Set(fresh.map(j => j.id)), [fresh])
  useEffect(() => {
    if (feed.status === 'ready' && feed.jobs.length > 0) saveSeenJobs(seenAfter(feed.jobs, seenBefore))
  }, [feed.status, feed.jobs, seenBefore])

  // The globe: with a location chosen, only its cities are marked (a posting in two places keeps its other city off the map).
  const cities = useMemo(() => jobCities(shown).filter(c => !filter.region || placeInRegion({ label: c.home.label, country: c.home.country ?? '' }, filter.region)), [shown, filter.region])
  // The cities with a posting the reader has every exam for: filled on the globe.
  const strong = useMemo(() => withExams ? new Set(readyJobs(shown, exams).flatMap(j => j.places.map(p => p.label))) : null, [shown, exams, withExams])
  // Every city with a posting: first in the city popup, each with its count.
  const allCities = useMemo(() => jobCities(feed.jobs), [feed.jobs])
  const pickCities = useMemo<PickCity[]>(() => allCities.map(c => ({ label: c.home.label, lat: c.home.lat, lng: c.home.lng, country: c.home.country ?? '' })), [allCities])
  const cityCounts = useMemo(() => new Map(allCities.map(c => [c.home.label, c.count])), [allCities])
  // The city's country, for its flag: kept with the city, or read off a posting there for a city kept before it was.
  const nearCountry = near ? near.country ?? allCities.find(c => c.home.label === near.label)?.home.country ?? null : null
  // The reader's country (their city's, else the one guessed from the time zone) with no posting on the map: said, with the way to its employers' own sites.
  const [readerCountry] = useCopyCountry()
  const gap = useMemo(() => countryWithoutPostings(feed.jobs, JOB_PLACES, nearCountry ?? readerCountry), [feed.jobs, nearCountry, readerCountry])

  // The phone's sheet over the globe's foot (hooks/useStopSheet.ts): the list's head alone, half the screen, or all of it under the title.
  const [sheet, setSheet] = useState<SheetStop>('half')
  const frameRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  /** Up from its head, so that what was just asked for can be seen; a taller sheet stays. */
  const showList = () => setSheet(s => (s === 'peek' ? 'half' : s))

  // The list's place: one city tapped on the globe, or everywhere.
  const [scope, setScope] = useState<string | null>(null)
  const [focus, setFocus] = useState<MapFocus | null>(null)
  // The photo over its badge, until it is closed; the city tapped again brings it back.
  const [photoClosed, setPhotoClosed] = useState(false)
  const [pointed, setPointed] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const toTop = () => listRef.current?.scrollTo({ top: 0 })
  const pickCity = (label: string) => {
    setPhotoClosed(false)
    const city = cities.find(c => c.home.label === label) ?? allCities.find(c => c.home.label === label)
    setScope(label)
    if (city) setFocus({ lat: city.home.lat, lng: city.home.lng, label })
    if (list.tab !== 'all' || hqTab) setParams(p => jobsTab(p, 'all'), { replace: true })
    showList()
    toTop()
  }
  // A head office picked in the list: the globe turns to its city and the city's head offices open.
  const pickHq = (hq: EmployerHq) => {
    setFocus({ lat: hq.lat, lng: hq.lng, label: hq.city })
    setHqSite(hq.city)
    // Back from the popup, the city is on the part of the globe the sheet leaves.
    if (!wide) setSheet('half')
  }
  const clearScope = () => { setScope(null); setFocus(null); toTop() }

  // Choosing the reader's city: the globe turns to it and the list is every posting again, the nearest first.
  const chooseCity = (city: PickCity) => {
    setNear({ label: city.label, lat: city.lat, lng: city.lng, ...(city.country ? { country: city.country } : {}) })
    setScope(null)
    setFocus(null)
    setList({ tab: 'all', sort: null })
    setOpen(null)
    toTop()
  }
  const clearCity = () => { setNear(null); setList({ sort: null }); setOpen(null) }

  // The order: Nearest with a city, else For you with exams, else Newest.
  const sorts = sortChoices(withExams, !!near)
  const sort: JobSort = list.sort && sorts.includes(list.sort) ? list.sort : sorts[0]

  // The rows: All is the scope's postings in order; Saved and Applied are the reader's, newest change first, filters aside.
  const scoped = scope ? jobsIn(shown, scope) : shown
  const byId = useMemo(() => new Map(feed.jobs.map(j => [j.id, j])), [feed.jobs])
  const keptRows = (status: 'saved' | 'applied') => savedList(saved, status).map(r => ({ job: byId.get(r.id) ?? savedAsPosting(r), gone: feed.status === 'ready' && !byId.has(r.id) }))
  const sorted = useMemo(() => sortJobs(scope ? jobsIn(shown, scope) : shown, sort, { exams, fresh: freshIds, near }).map(job => ({ job, gone: false })), [shown, scope, sort, exams, freshIds, near])
  const rows = list.tab === 'all' ? sorted : keptRows(list.tab)
  // Hundreds of postings, a page at a time: the next is added as the foot nears.
  const paged = usePagedList(rows, `jobs:${JSON.stringify([list.tab, scope, sort, deferredQuery, list.remote, filter])}`)
  const tabCount: Record<JobTab, number> = { all: scoped.length, saved: savedList(saved, 'saved').length, applied: savedList(saved, 'applied').length }
  const now = useMemo(() => new Date(), [])
  const kmOf = (job: JobPosting) => (near ? jobDistance(job, near) : null)
  const distanceOf = (job: JobPosting) => {
    const d = kmOf(job)
    return d === null ? null : distanceLabel(d)
  }

  // A posting's page rides the address (`?job=<id>`), so it can be shared and Back closes it.
  const navigate = useNavigate()
  const pushed = useRef(false)
  const jobId = params.get('job')
  const keptOpen = jobId && !byId.has(jobId) && saved[jobId] && saved[jobId].status !== 'removed' ? saved[jobId] : null
  const openJob = jobId ? byId.get(jobId) ?? (keptOpen ? savedAsPosting(keptOpen) : null) : null
  // A posting is read on a full sheet; closed, however that is done, the sheet
  // and the list go back to where they were left.
  const reading = openJob !== null
  const listAt = useRef(0)
  const stopBefore = useRef<SheetStop | null>(null)
  useLayoutEffect(() => {
    if (reading) {
      stopBefore.current = sheet
      setSheet('full')
      return
    }
    if (stopBefore.current === null) return
    setSheet(stopBefore.current)
    stopBefore.current = null
    listRef.current?.scrollTo({ top: listAt.current })
  }, [reading]) // eslint-disable-line react-hooks/exhaustive-deps
  const foot = useStopSheet({
    enabled: !wide, frame: frameRef, panel: panelRef, behind: mapRef, top: titleRef, stop: sheet, onStop: setSheet,
    content: reading ? 'job' : hqTab ? 'hq' : 'jobs',
  })

  // On a phone the search has the keyboard under it, so its results take the whole sheet, right below the field.
  const openSearch = () => {
    setSearching(true)
    setSheet('full')
    // It searches the jobs, so the head offices give up the list (and stay on the globe).
    if (hqTab) setParams(p => jobsTab(p, list.tab), { replace: true })
  }
  const closeSearch = () => { setQuery(''); setList({ q: '' }); setSearching(false); setSheet(s => (s === 'full' ? 'half' : s)) }

  const showJob = (job: JobPosting) => {
    const next = new URLSearchParams(params)
    next.set('job', job.id)
    pushed.current = true
    listAt.current = listRef.current?.scrollTop ?? 0
    setParams(next)
    const city = job.places[0]
    if (city) setFocus({ lat: city.lat, lng: city.lng, label: city.label })
  }
  const leaveJob = () => {
    if (!scope) setFocus(null)
    if (pushed.current) { pushed.current = false; navigate(-1); return }
    const next = new URLSearchParams(params)
    next.delete('job')
    setParams(next, { replace: true })
  }

  const scopeCity = scope ? cities.find(c => c.home.label === scope) ?? allCities.find(c => c.home.label === scope) ?? null : null
  const photo = scope && focus?.label === scope && list.tab === 'all' && !hqTab && !reading && !photoClosed ? cityPhoto(scope) : null
  const scopeCountry = scopeCity?.home.country ?? null
  // The filter is held against the list it opens over: what Remote and the search leave, before the filter itself.
  const filterPool = useMemo(() => {
    if (open !== 'filter') return []
    const matched = matchJobs(feed.jobs, deferredQuery)
    return list.remote ? remoteJobs(matched) : matched
  }, [open, feed.jobs, deferredQuery, list.remote])
  const countLine = feed.status === 'ready'
    ? [list.remote ? (shown.length ? `${shown.length} remote ${shown.length === 1 ? 'job' : 'jobs'}` : '') : postingsCount(shown.length, cities.length, remote.length), fresh.length > 0 ? `${fresh.length} new` : ''].filter(Boolean).join(' · ') || (filtered || list.remote || deferredQuery ? 'No jobs match.' : '')
    : feed.status === 'unavailable' ? 'The postings can’t be read right now.' : ''
  const backLabel = list.tab !== 'all' ? TAB_LABEL[list.tab] : scope ? scope.split(',')[0] : 'Jobs'

  // A chip of the list's head: outlined at rest, solid in the pick when on.
  const chip = (on: boolean) => inkChip(on, cn('h-10 gap-1.5 whitespace-nowrap', !on && 'border border-border text-foreground'))
  // A tab: a word at rest, solid when it is the list shown.
  const tabClass = (on: boolean) => inkChip(on, cn('h-10 px-3.5 text-subhead font-bold', !on && 'text-foreground'))
  // Under Nearest the list is two groups: the reader's city and the towns beside it, then the rest.
  const groups = list.tab === 'all' && !scope && near && sort === 'near' ? splitNearby(paged.shown, r => kmOf(r.job)) : null
  // Under a group's heading a row leaves out "Here": the heading has said it.
  const postingRow = ({ job, gone }: { job: JobPosting; gone: boolean }) => (
    <PostingRow
      key={job.id}
      job={job}
      sources={feed.sources}
      now={now}
      isNew={freshIds.has(job.id)}
      fit={gone ? null : jobFit(job, exams)}
      status={savedStatus(saved, job.id)}
      gone={gone}
      distance={groups && isHere(kmOf(job)) ? null : distanceOf(job)}
      nearby={isNearby(kmOf(job))}
      onOpen={() => showJob(job)}
      onSave={() => toggleSaved(job)}
      onPoint={on => { if (wide) setPointed(on ? job.places[0]?.label ?? null : null) }}
    />
  )
  const rowCard = cn(OUTLINE_CARD, 'overflow-hidden')

  const panel = (
    <aside
      ref={panelRef}
      aria-label="Jobs list"
      className={wide
        ? 'flex h-full w-[420px] shrink-0 flex-col border-l border-border bg-ground'
        : 'absolute inset-x-0 bottom-0 z-10 flex flex-col overflow-hidden rounded-t-[22px] border-t border-border bg-ground shadow-[0_-8px_24px_rgba(0,0,0,0.08)]'}
      data-testid="jobs-panel"
      data-sheet={wide ? undefined : sheet}
      data-no-swipe
    >
      {!wide && (
        <button
          type="button"
          onClick={() => setSheet(s => (s === 'half' ? 'full' : 'half'))}
          data-sheet-handle
          aria-label={sheet === 'full' ? 'Make the list shorter' : 'Make the list taller'}
          className="flex h-6 w-full shrink-0 touch-none items-center justify-center"
          data-testid="jobs-sheet-handle"
        >
          <span aria-hidden className="h-1.5 w-10 rounded-full bg-foreground/30" />
        </button>
      )}
      {openJob ? (
        <PostingDetail
          key={openJob.id}
          job={openJob}
          sources={feed.sources}
          exams={exams}
          status={savedStatus(saved, openJob.id)}
          gone={feed.status === 'ready' && !byId.has(openJob.id)}
          backLabel={backLabel}
          onBack={leaveJob}
          onSave={() => toggleSaved(openJob)}
          onStatus={status => setSavedStatus(openJob, status)}
        />
      ) : (
        <>
          <div className={`flex shrink-0 flex-col gap-2.5 px-3 pb-3 ${wide ? 'pt-4' : 'pt-1'}`} data-sheet-head>
            <div className="-mx-1 flex min-w-0 gap-1 overflow-x-auto px-1 [scrollbar-width:none]" role="group" aria-label="Which list">
              {(['all', 'saved', 'applied'] as const).map(tab => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={!hqTab && list.tab === tab}
                  onClick={() => { setParams(p => jobsTab(p, tab), { replace: true }); toTop() }}
                  className={tabClass(!hqTab && list.tab === tab)}
                  data-testid={`jobs-tab-${tab}`}
                >
                  {TAB_LABEL[tab]}{(tab === 'all' || tabCount[tab] > 0) && <> <span className="tabular-nums">{tabCount[tab]}</span></>}
                </button>
              ))}
              {hqOn && (
                <button
                  type="button"
                  aria-pressed={hqTab}
                  onClick={() => { setParams(p => writeHqLayer(p, 'list'), { replace: true }); toTop() }}
                  className={tabClass(hqTab)}
                  data-testid="jobs-tab-hq"
                >
                  Head offices{hqs ? <> <span className="tabular-nums">{hqs.length}</span></> : null}
                </button>
              )}
            </div>
            {feed.jobs.length > 0 && !hqTab && (
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 gap-2 overflow-x-auto [scrollbar-width:none]">
                  {(remote.length > 0 || list.remote) && (
                    <button type="button" className={chip(list.remote)} aria-pressed={list.remote} onClick={() => { setList({ remote: !list.remote }); toTop() }} data-testid="jobs-remote">
                      <Home className="h-4 w-4" aria-hidden />
                      Remote <span className="tabular-nums">{remote.length}</span>
                    </button>
                  )}
                  <button type="button" className={chip(filtered)} onClick={() => setOpen('filter')} data-testid="jobs-filter" aria-haspopup="dialog">
                    <SlidersHorizontal className="h-4 w-4" aria-hidden />
                    {filterLabel(filter)}
                  </button>
                </div>
                {list.tab === 'all' && sorts.length > 1 && <SortMenu sort={sort} sorts={sorts} onPick={s => { setList({ sort: s }); toTop() }} onOpen={showList} />}
              </div>
            )}
          </div>
          <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-sheet-scroll data-testid="jobs-list">
            {hqTab ? <HeadOfficesList hqs={hqs} near={near} jobCounts={hqJobCounts} onPick={pickHq} onSearch={() => setSheet('full')} /> : <>
            {list.tab === 'all' && scope && (
              <div className="flex flex-col gap-2 px-4 pb-2 pt-1" data-testid="jobs-scope">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="truncate text-title font-bold">{scope}</h2>
                    <p className="text-footnote">{scoped.length} {scoped.length === 1 ? 'actuarial job' : 'actuarial jobs'}</p>
                  </div>
                  <button type="button" onClick={clearScope} className={chip(false)} data-testid="jobs-scope-clear">Every city</button>
                </div>
              </div>
            )}
            {feed.status === 'loading' && <div className="grid place-items-center py-10"><LoadingMark /></div>}
            {/* The reader's country with no posting: said at the head of the list, with the way to its employers' own sites. */}
            {feed.status === 'ready' && gap && list.tab === 'all' && !scope && (
              <button
                type="button"
                className={cn(OUTLINE_TILE, 'mx-3 mb-3 flex w-[calc(100%-1.5rem)] items-center justify-between gap-2 px-4 py-3 text-left text-subhead font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
                onClick={() => setOpen('places')}
                data-testid="jobs-country-gap"
                aria-haspopup="dialog"
              >
                <span>None in {copyCountry(gap).name} · Where to look</span>
                <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
              </button>
            )}
            {rows.length > 0 && (
              <div className="flex flex-col gap-2 px-3" data-testid="jobs-rows">
                {groups && groups.near.length > 0 ? (
                  <>
                    <h2 className="px-1 text-subhead font-bold" data-testid="jobs-group-near">Near {near!.label.split(',')[0]}</h2>
                    <div className={rowCard}>{groups.near.map(postingRow)}</div>
                    {groups.far.length > 0 && (
                      <>
                        <h2 className="px-1 pt-2 text-subhead font-bold" data-testid="jobs-group-far">Further away</h2>
                        <div className={rowCard}>{groups.far.map(postingRow)}</div>
                      </>
                    )}
                  </>
                ) : (
                  <div className={rowCard}>{paged.shown.map(postingRow)}</div>
                )}
                <ShowMore nextSize={paged.nextSize} remaining={paged.remaining} noun="jobs" onShowMore={paged.showMore} auto />
              </div>
            )}
            {feed.status !== 'loading' && rows.length === 0 && (
              <p className="px-4 py-6 text-[15px]" data-testid="jobs-empty">
                {list.tab === 'saved' ? 'Nothing saved yet. Tap the bookmark on a job to keep it here.'
                  : list.tab === 'applied' ? 'Nothing here yet. After you apply on a job’s own site, say so and it’s kept here.'
                  : feed.status === 'unavailable' ? 'The postings can’t be read right now. The places below list jobs too.'
                  : 'No jobs match. Try another filter, or search for something else.'}
              </p>
            )}
            <div className="flex flex-col gap-2 px-3 pb-6 pt-3">
              <ListPanel>
                <ListRow
                  title={scopeCountry ? `More places that list jobs in ${copyCountry(scopeCountry).name}` : 'Where else to look'}
                  onClick={() => setOpen('places')}
                  data-testid="jobs-where"
                />
                {RESUME_ENABLED && <ListRow title="Your resume" to="/apply/jobs/resume" data-testid="jobs-resume" />}
              </ListPanel>
            </div>
            </>}
          </div>
        </>
      )}
    </aside>
  )

  return (
    <div
      ref={frameRef}
      className={cn('fixed inset-x-0 top-0 flex bg-ground lg:left-[var(--sidebar-width,0px)]', family.className)}
      style={{ ...family.style, bottom: 'var(--place-bar-height, 0px)' }}
      data-testid="jobs-map"
    >
      {/* On a phone the globe is the whole screen, under the sheet; what floats over its foot stands on the sheet's edge (`--sheet-foot`). */}
      <div ref={mapRef} className="absolute inset-0 lg:relative lg:inset-auto lg:min-w-0 lg:flex-1">
        <CommunityMap
          cities={cities}
          home={near ? { label: near.label, lat: near.lat, lng: near.lng } : null}
          radiusKm={null}
          marks={near || focus ? cities.map(c => ({ label: c.home.label, lat: c.home.lat, lng: c.home.lng, count: c.count })) : []}
          onPickMark={pickCity}
          what="jobs"
          focus={focus}
          card={photo && scope ? { content: <CityCard key={scope} photo={photo} city={scope} onClose={() => setPhotoClosed(true)} />, top: wide ? 16 : 106, maxWidth: wide ? 340 : 440 } : null}
          onClearFocus={clearScope}
          onPickCity={home => pickCity(home.label)}
          selected={pointed ?? scope}
          strong={strong}
          sites={sites}
          onPickSite={setHqSite}
          foot={foot}
          controlsClassName="bottom-[calc(var(--sheet-foot,0px)+10px)]"
          backClassName={wide ? undefined : 'left-5 top-[calc(max(12px,env(safe-area-inset-top))+48px)] h-10 text-[15px]'}
          glass
          className="h-full rounded-none border-0 sm:h-full"
        />

        {/* Top left, over the globe: the way back and the title, the reader's city, the count. While the globe is on one city its own Back takes the city's place on a phone (so nothing moves), and stands above the title on a wide screen. */}
        <div className={`pointer-events-none absolute left-0 top-0 flex flex-col items-start gap-1 px-5 ${focus && wide ? 'pt-[max(56px,calc(env(safe-area-inset-top)+44px))]' : 'pt-[max(12px,env(safe-area-inset-top))]'}`}>
          <div ref={titleRef} className={`pointer-events-auto flex items-center gap-1 ${searchOpen && !(focus && wide) ? 'invisible' : ''}`}>
            <HeaderBack back={back} testId="jobs-back" />
            <h1 className="text-figure font-bold leading-none">Jobs</h1>
          </div>
          <button
            type="button"
            onClick={() => setOpen('city')}
            className={cn(COVER_GLASS, 'pointer-events-auto inline-flex h-10 max-w-[70vw] items-center gap-2 rounded-full pl-3 pr-2.5 text-subhead font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', focus && !wide && 'invisible')}
            data-testid="jobs-city"
            aria-haspopup="dialog"
            aria-label={near ? `Your city: ${near.label}. Change it` : 'Choose your city'}
          >
            {near && nearCountry
              ? <span aria-hidden className="text-lg leading-none" data-testid="jobs-city-flag">{countryFlag(nearCountry)}</span>
              : <MapPin className="h-[18px] w-[18px] shrink-0" aria-hidden />}
            <span className="min-w-0 truncate">{near ? near.label : 'Choose your city'}</span>
            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
          </button>
          {/* The count is not drawn (the tabs carry the numbers); a screen reader still hears it. */}
          <p className="sr-only" aria-live="polite" data-testid="jobs-count">{countLine}</p>
        </div>

        {/* Top right, beside the globe's full-screen button: the search, a button that opens into a field across the top. */}
        {searchOpen ? (
          <label className="absolute left-3 right-[54px] top-2 flex h-10 items-center gap-2 rounded-full border border-border bg-card shadow-[var(--shadow-card)] pl-3.5 pr-1 focus-within:ring-2 focus-within:ring-ring" data-no-swipe>
            <Search className="h-[18px] w-[18px] shrink-0" aria-hidden />
            <span className="sr-only">Search jobs</span>
            <input
              type="search"
              autoFocus={searching}
              value={query}
              onChange={e => { setQuery(e.target.value); showList() }}
              onKeyDown={e => {
                if (e.key === 'Escape') closeSearch()
                // Searched: the keyboard goes, and the globe shows where the results are.
                if (e.key === 'Enter' && !wide) { e.currentTarget.blur(); setSheet('half') }
              }}
              enterKeyHint="search"
              placeholder="Title, company, city or exam"
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none [&::-webkit-search-cancel-button]:hidden"
              data-testid="jobs-search"
            />
            <button type="button" onClick={closeSearch} aria-label="Close the search" className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-foreground/5" data-testid="jobs-search-close">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </label>
        ) : (
          <>
          <button
            type="button"
            onClick={() => { setParams(p => writeHqLayer(p, hqOn ? null : 'list'), { replace: true }); if (!hqOn) { setSheet('half'); toTop() } }}
            aria-pressed={hqOn}
            aria-label="Head offices"
            title={hqOn ? 'Hide head offices' : 'Show head offices'}
            className={`${hqOn ? MAP_BUTTON_ON : MAP_BUTTON} absolute right-[98px] top-2.5`}
            data-testid="jobs-hq-toggle"
          >
            <Building2 className="h-[18px] w-[18px]" strokeWidth={2.25} aria-hidden />
          </button>
          <button type="button" onClick={openSearch} aria-label="Search jobs" title="Search jobs" className={`${MAP_BUTTON} absolute right-[54px] top-2.5`} data-testid="jobs-search-open">
            <Search className="h-[18px] w-[18px]" strokeWidth={2.25} aria-hidden />
          </button>
          </>
        )}

        {feed.status === 'loading' && (
          <div className="pointer-events-none absolute inset-x-0 bottom-[var(--sheet-foot,0px)] top-0 grid place-items-center">
            <LoadingMark />
          </div>
        )}

        {/* On the globe: what a filled dot means, and what a diamond is. */}
        <div className="pointer-events-none absolute bottom-[calc(var(--sheet-foot,0px)+12px)] left-4 flex flex-col gap-1 text-sm font-medium">
          {sites.length > 0 && (
            <span className="flex items-center gap-1.5 whitespace-nowrap" data-testid="jobs-hq-legend">
              <span aria-hidden className="mx-[1.5px] h-[9px] w-[9px] rotate-45 bg-foreground" />
              Head offices
            </span>
          )}
          {strong && strong.size > 0 && (
            <span className="flex items-center gap-1.5 whitespace-nowrap" data-testid="jobs-legend">
              <span aria-hidden className="h-3 w-3 rounded-full bg-foreground" />
              Jobs you’re ready for
            </span>
          )}
        </div>
      </div>

      {panel}

      {open === 'places' && <WhereToLookPopup body={bodyOf(activeKey ?? null)} near={scopeCountry ?? nearCountry} gap={gap} onClose={() => setOpen(null)} />}
      {open === 'filter' && (
        <FilterPopup
          pool={filterPool}
          city={scope && list.tab === 'all' ? { label: scope, country: scopeCountry ?? '' } : null}
          country={scopeCountry ?? filter.region?.slice(0, 2) ?? nearCountry}
          onLeaveCity={clearScope}
          sources={feed.sources} filter={filter} onChange={setFilter} onClose={() => setOpen(null)} suggestion={suggestion} auto={auto} because={suggestionLine(exams)} />
      )}
      {openSite && (
        <HeadOfficesPopup
          site={openSite}
          jobs={feed.jobs}
          cityJobs={allCities.find(c => c.home.label === openSite.city)?.count ?? 0}
          onSearch={name => { setHqSite(null); setQuery(name); setParams(p => jobsTab(p, 'all', { q: name }), { replace: true }); clearScope() }}
          onCity={() => { setHqSite(null); pickCity(openSite.city) }}
          onClose={() => setHqSite(null)}
        />
      )}
      {open === 'city' && (
        <CityPopup withJobs={pickCities} counts={cityCounts} city={near} readerCountry={readerCountry} onPick={chooseCity} onClear={clearCity} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}
