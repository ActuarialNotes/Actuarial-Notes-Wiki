// Jobs (`/apply/jobs`, a card of Apply): actuarial job postings on a globe,
// and one list of them beside it (docs/jobs.md, "On screen").
//
// The globe is the screen: every city with a posting is marked, filled where
// one of its postings names only exams the reader has passed. Beside it on a
// wide screen, and as a sheet over its foot on a phone, is **the list**: every
// posting the globe marks (and the remote ones), found by a search, narrowed by
// Near me, Ready for me and the filter, sorted For you, Newest or Nearest. A
// city tapped turns the globe to it and narrows the list to it; a row pointed
// at rings its city. A row opens the posting in the same place (`?job=<id>`),
// whose one filled button goes out to the source.
//
// **Saved** and **Applied** are the reader's own lists, kept on the account
// (hooks/useSavedJobs.ts). A posting that names no city (Remote, Nationwide) is
// under **Remote**, never guessed onto the map. **Where to look** keeps the
// career centres, boards and recruiters (`data/jobPlaces.ts`). The rules are
// `lib/jobs.ts` and `lib/jobsDiscover.ts`; the map is the Community globe
// (components/community/CommunityMap.tsx), drawn with `what="jobs"`.

import { Fragment, useContext, useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowDownUp, BadgeCheck, Bookmark, Home, Building2, ChevronDown, ChevronRight, Dices, ExternalLink, Globe2, LocateFixed, MapPin, Search, SlidersHorizontal, Star, X } from 'lucide-react'
import { CommunityMap, type MapFocus } from '@/components/community/CommunityMap'
import { CitySheet } from '@/components/community/CitySheet'
import { ExamProgressContext } from '@/contexts/examProgress'
import { HeaderBack } from '@/components/nav/Places'
import { LoadingMark } from '@/components/LoadingMark'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { INK_MENU_VALUE, inkChevron, inkChip, inkMenuItem } from '@/components/ui/ink'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { SellerLogo } from '@/components/store/SellerLogo'
import { JOB_PLACES } from '@/data/jobPlaces'
import { useBack } from '@/hooks/useBack'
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
  AREA_LABEL, JOB_EXAMS, LEVEL_LABEL, companyCounts, filterCounts, filterJobs, filterLabel, groupPlaces, hostOf, jobCities, jobsIn,
  placeCountries, placesCountry, postedLabel, regionCounts, regionOf, postingFrom, postingsCount, readJobFilter, tagPieces, unplacedJobs, visiblePlaces, writeJobFilter, countryWithoutPostings, notOnMapJobs, remoteJobs,
  type JobArea, type JobFilter, type JobLevel, type JobPosting, type JobSource,
} from '@/lib/jobs'
import {
  SORT_LABEL, citiesNear, fitLine, hasReaderExams, jobFit, jobsNear, loadFilterChoice, loadJobsNear, loadSeenJobs, matchJobs, namesFilter, nearLine, nearestJobCity,
  newJobs, readJobList, readerExams, readyJobs, saveFilterChoice, saveJobsNear, saveSeenJobs, seenAfter, sortChoices, sortJobs, spinCity, suggestedFilter, suggestionLine,
  writeJobList, type JobFit, type JobListState, type JobSort, type JobTab, type JobsNear, type ReaderExams,
} from '@/lib/jobsDiscover'
import { RESUME_ENABLED } from '@/lib/featureFlags'
import { savedAsPosting, savedList, savedStatus } from '@/lib/jobsSaved'

/** The body that sets an exam, by progress key. */
function bodyOf(examKey: string | null): string | null {
  if (!examKey) return null
  return EXAM_BODIES[examKey] ?? (examKey.startsWith('CIA-') ? 'CIA' : examKey.startsWith('CAS-') ? 'CAS' : null)
}

const FLOAT = 'inline-flex h-11 shrink-0 items-center whitespace-nowrap gap-2 rounded-full border-[1.5px] border-foreground bg-background px-4 text-[15px] font-bold shadow-sm hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** A city's photo across the top of a popup, its credit small beneath it, linked to the file on Commons. */
function CityPhoto({ photo, city }: { photo: JobCityPhoto; city: string }) {
  return (
    <figure className="-mt-1 flex flex-col gap-1" data-testid="jobs-city-photo">
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={city}
        loading="eager"
        decoding="async"
        className="aspect-[2/1] w-full rounded-[14px] border-[1.5px] border-foreground bg-foreground/5 object-cover"
      />
      <figcaption className="truncate text-right text-[11px] leading-snug opacity-70">
        <a href={photo.file} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">{photoCredit(photo)}</a>
      </figcaption>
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

/** The filter: one level, practice area, province or state and company, each choice with how many postings it would leave. */
function FilterPopup({ jobs, sources, filter, onChange, onClose, suggestion, auto, because }: {
  jobs: readonly JobPosting[]; sources: readonly JobSource[]; filter: JobFilter; onChange: (f: JobFilter) => void; onClose: () => void
  /** What the reader's exams suggest, and whether the filter on screen is still that suggestion. */
  suggestion: JobFilter | null; auto: boolean; because: string
}) {
  const same = (a: JobFilter, b: JobFilter) => a.level === b.level && a.area === b.area && a.region === b.region && (a.company ?? null) === (b.company ?? null)
  const counts = filterCounts(jobs, filter)
  const regions = regionCounts(jobs, filter)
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
        <div className="flex items-center gap-3 rounded-[18px] border-[1.5px] border-border px-4 py-3" data-testid="jobs-filter-suggested">
          <Star className="h-5 w-5 shrink-0" aria-hidden />
          <p className="min-w-0 flex-1 text-[15px] leading-snug">
            {auto && same(filter, suggestion) ? because : `Your exams suggest ${filterLabel(suggestion)}`}
          </p>
          {!(auto && same(filter, suggestion)) && !same(filter, suggestion) && (
            <button type="button" className={inkChip(false)} onClick={() => onChange(suggestion)} data-testid="jobs-filter-use-suggested">Use it</button>
          )}
        </div>
      )}
      <section className="flex flex-col gap-2">
        <h3 className="px-1 text-[17px] font-bold">Level</h3>
        <div className="flex flex-wrap gap-2">
          {chip(filter.level === null, 'Any', null, () => onChange({ ...filter, level: null }), 'jobs-level-any')}
          {(Object.keys(LEVEL_LABEL) as JobLevel[]).map(l => chip(filter.level === l, LEVEL_LABEL[l], counts.level[l], () => onChange({ ...filter, level: l }), `jobs-level-${l}`))}
        </div>
      </section>
      <section className="flex flex-col gap-2">
        <h3 className="px-1 text-[17px] font-bold">Practice area</h3>
        <div className="flex flex-wrap gap-2">
          {chip(filter.area === null, 'Any', null, () => onChange({ ...filter, area: null }), 'jobs-area-any')}
          {(Object.keys(AREA_LABEL) as JobArea[]).map(a => chip(filter.area === a, AREA_LABEL[a], counts.area[a], () => onChange({ ...filter, area: a }), `jobs-area-${a}`))}
        </div>
      </section>
      {regions.length > 0 && (
        <section className="flex flex-col gap-2">
          <FoldPicker
            name="Province or state"
            value={filter.region}
            options={[
              { value: null, label: everywhere, count: filterJobs(jobs, { ...filter, region: null }).length },
              ...regions.map(r => ({ value: r.region, label: foldLabel(flag(r.region.slice(0, 2)), r.name), count: r.count })),
            ]}
            onPick={region => onChange({ ...filter, region })}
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
 * it, each with its count. Where to look's country and the filter's province
 * or state use it: a row of chips scrolled sideways hid most of them off the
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
          className="h-11 min-w-0 flex-1 rounded-full border-[1.5px] border-foreground bg-background px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

/** The list narrowed to the postings with no city. */
const REMOTE = '\u0000remote'
/** The list narrowed to the postings with no city that aren't called remote. */
const ELSEWHERE = '\u0000elsewhere'
const apart = (scope: string | null) => scope === REMOTE || scope === ELSEWHERE

/** How far round the reader's place a first Near me looks. */
const DEFAULT_REACH = 250

/** The phone's sheet: the list's head alone, half the screen, or nearly all of it. */
type SheetSize = 'peek' | 'half' | 'full'
const SHEET_PEEK_PX = 176
const SHEET_FULL_GAP_PX = 56

/** Wide enough for the list beside the globe (Tailwind's `lg`). */
function useWide(): boolean {
  const query = '(min-width: 1024px)'
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(query).matches)
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const m = window.matchMedia(query)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

type Kept = 'saved' | 'applied' | null

/** One posting in the list: who it is from, its title, its tags and its fit; it opens the posting, and its bookmark saves it. */
function PostingRow({ job, sources, now, isNew, fit, status, gone, onOpen, onSave, onPoint }: {
  job: JobPosting; sources: readonly JobSource[]; now: Date; isNew: boolean; fit: JobFit | null; status: Kept; gone: boolean
  onOpen: () => void; onSave: () => void; onPoint: (on: boolean) => void
}) {
  const from = postingFrom(job, sources)
  const posted = postedLabel(job.posted, now)
  const tags = gone ? '' : tagPieces(job.tags).map(p => p.text).join(' · ')
  const where = job.location ?? (job.remote ? 'Remote' : null)
  const mark = status === 'applied' ? 'Applied' : gone ? 'No longer listed' : isNew ? 'New' : null
  return (
    <div
      className="relative flex items-start [&+&]:before:absolute [&+&]:before:left-4 [&+&]:before:right-0 [&+&]:before:top-0 [&+&]:before:h-px [&+&]:before:bg-border [&+&]:before:content-['']"
      data-testid="job-posting"
      onMouseEnter={() => onPoint(true)}
      onMouseLeave={() => onPoint(false)}
    >
      <button
        type="button"
        onClick={onOpen}
        data-testid="job-open"
        className="flex min-w-0 flex-1 items-start gap-3 py-3 pl-4 pr-1 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <SellerLogo seller={postingLogo(job, from)} size="md" className="mt-0.5 shrink-0" />
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-semibold leading-snug">{job.title}</span>
          <span className="block text-[15px] leading-snug">{[from, where].filter(Boolean).join(' · ')}</span>
          {tags && <span className="mt-1 block text-sm leading-snug" data-testid="job-tags">{tags}</span>}
          {fit && <FitLine fit={fit} />}
          <span className="mt-1 block text-sm font-medium">
            {mark && <span className="font-bold" data-testid={mark === 'New' ? 'job-new' : 'job-mark'}>{mark}</span>}
            {mark && posted && ' · '}
            {posted}
          </span>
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

/** The exams a posting names, each ticked when passed and dashed when not, and the one thing to do about the one left. */
function YourExams({ job, fit, exams }: { job: JobPosting; fit: JobFit; exams: ReaderExams }) {
  const openAdd = useExamSwitcher(s => s.openAdd)
  const named = job.tags.exams ?? []
  const missing = fit.kind === 'next' && fit.missing ? JOB_EXAMS[fit.missing] ?? null : null
  return (
    <section className="flex flex-col gap-3 rounded-[18px] border-[1.5px] border-foreground px-4 py-3.5" data-testid="job-page-fit">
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
 * One posting, in the list's place: the city, who it is from, the reader's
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
  const city = job.places[0]?.label ?? null
  const photo = city ? cityPhoto(city) : null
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
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4">
        {photo && city && <CityPhoto photo={photo} city={city} />}
        <div className="flex items-start gap-3" data-testid="job-page">
          <SellerLogo seller={postingLogo(job, from)} size="lg" className="shrink-0" />
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2 id="job-title" className="text-[22px] font-bold leading-tight tracking-tight">{job.title}</h2>
            {from && <span className="text-[15px]">{from}</span>}
          </div>
        </div>
        {gone && <p className="text-[15px] font-semibold" data-testid="job-gone">No longer listed. It may have been filled or taken down; the link may still open.</p>}
        {fit && <YourExams job={job} fit={fit} exams={exams} />}
        <dl className="flex flex-col divide-y divide-border overflow-hidden rounded-[18px] border border-border">
          {job.location && <Fact label="Where">{job.location}</Fact>}
          {!gone && <Fact label="Level">{LEVEL_LABEL[job.tags.level]}</Fact>}
          {area && <Fact label="Practice area">{area}</Fact>}
          {examPieces.length > 0 && <Fact label="Exams"><TagLinks pieces={examPieces} /></Fact>}
          {designations.length > 0 && <Fact label="Credentials"><TagLinks pieces={designations} /></Fact>}
          {!gone && job.tags.french && <Fact label="Language">French</Fact>}
          {posted && <Fact label="Posted">{posted}</Fact>}
        </dl>
        <p className="px-1 text-sm">The full posting, with how to apply, is on {host}.</p>
        <ListPanel>
          {RESUME_ENABLED && <ListRow title="Make a resume for this job" to={`/apply/jobs/resume?job=${encodeURIComponent(job.id)}`} data-testid="job-resume" />}
          {status === 'applied' && <ListRow title="Take it off Applied" onClick={() => onStatus('removed')} data-testid="job-unapply" />}
        </ListPanel>
      </div>
      <div className="flex shrink-0 flex-col gap-2 border-t border-border bg-background px-4 pb-4 pt-3">
        {ask && status !== 'applied' && (
          <div className="flex items-center justify-between gap-2 rounded-[18px] border-[1.5px] border-foreground py-2 pl-4 pr-2" data-testid="job-ask" role="group" aria-label="Did you apply?">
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
  const { activeKey } = useExamInFocus()
  const feed = useJobsFeed()
  const wide = useWide()
  const [open, setOpen] = useState<'near' | 'places' | 'filter' | null>(null)
  const [params, setParams] = useSearchParams()
  const filter = readJobFilter(params)
  const list = readJobList(params)
  const filtered = !!(filter.level || filter.area || filter.region || filter.company)
  const setList = (l: Partial<JobListState>) => setParams(p => writeJobList(p, l), { replace: true })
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

  // Near me: the reader's place, kept on this browser. One tap asks the browser; the popup picks a city or the reach.
  const [near, setNearState] = useState<JobsNear | null>(loadJobsNear)
  const setNear = (n: JobsNear | null) => { saveJobsNear(n); setNearState(n) }
  const [locating, setLocating] = useState(false)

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

  // The search: the field answers each key; the address follows after a pause.
  const [query, setQuery] = useState(list.q)
  const deferredQuery = useDeferredValue(query)
  useEffect(() => {
    if (query === list.q) return
    const t = window.setTimeout(() => setList({ q: query }), 300)
    return () => window.clearTimeout(t)
  }, [query]) // eslint-disable-line react-hooks/exhaustive-deps

  // What the globe and the list show: the filter, the place, the search, Ready for me.
  const jobs = useMemo(() => jobsNear(filterJobs(feed.jobs, filter), near), [feed.jobs, filter.level, filter.area, filter.region, filter.company, near]) // eslint-disable-line react-hooks/exhaustive-deps
  const shown = useMemo(() => {
    const found = matchJobs(jobs, deferredQuery)
    return list.ready ? readyJobs(found, exams) : found
  }, [jobs, deferredQuery, list.ready, exams])

  // New since the last visit: the ids seen before this visit, read once; this visit's are kept for the next.
  const [seenBefore] = useState(loadSeenJobs)
  const fresh = useMemo(() => newJobs(feed.jobs, seenBefore), [feed.jobs, seenBefore])
  const freshIds = useMemo(() => new Set(fresh.map(j => j.id)), [fresh])
  useEffect(() => {
    if (feed.status === 'ready' && feed.jobs.length > 0) saveSeenJobs(seenAfter(feed.jobs, seenBefore))
  }, [feed.status, feed.jobs, seenBefore])

  // The globe: with a province or state chosen, only its cities are marked (a posting in two places keeps its other city off the map).
  const cities = useMemo(() => citiesNear(jobCities(shown).filter(c => !filter.region || regionOf({ label: c.home.label, country: c.home.country ?? '' }) === filter.region), near), [shown, filter.region, near])
  // The cities with a posting the reader has every exam for: filled on the globe.
  const strong = useMemo(() => withExams ? new Set(readyJobs(shown, exams).flatMap(j => j.places.map(p => p.label))) : null, [shown, exams, withExams])
  // Remote: what the source calls remote work, with or without an office on the map.
  const remote = useMemo(() => remoteJobs(shown), [shown])
  // Not on the map: no city, and not called remote ("United States", a town the map doesn't have).
  const elsewhere = useMemo(() => notOnMapJobs(shown), [shown])
  const unplaced = useMemo(() => unplacedJobs(shown), [shown])
  const placed = shown.length - unplaced.length
  // The reader's country with no posting on the map (Canada, today): said, with the way to its employers' own sites.
  const [readerCountry] = useCopyCountry()
  const gap = useMemo(() => countryWithoutPostings(feed.jobs, JOB_PLACES, readerCountry), [feed.jobs, readerCountry])
  // Every city with a posting, for Near me to settle on and the place popup to list.
  const allCities = useMemo(() => jobCities(feed.jobs), [feed.jobs])
  const pickCities = useMemo(() => allCities.map(c => c.home).sort((a, b) => a.label.localeCompare(b.label)), [allCities])

  // The phone's sheet over the globe's foot.
  const [sheet, setSheet] = useState<SheetSize>('half')
  const frameRef = useRef<HTMLDivElement>(null)
  const [dragPx, setDragPx] = useState<number | null>(null)
  const drag = useRef<{ y: number; h: number; moved: boolean } | null>(null)
  const sheetPx = (size: SheetSize) => {
    const h = frameRef.current?.clientHeight ?? 700
    return size === 'peek' ? SHEET_PEEK_PX : size === 'half' ? Math.round(h * 0.5) : h - SHEET_FULL_GAP_PX
  }
  const onHandleDown = (e: React.PointerEvent) => {
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
    drag.current = { y: e.clientY, h: sheetPx(sheet), moved: false }
  }
  const onHandleMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    if (Math.abs(e.clientY - d.y) > 4) d.moved = true
    if (d.moved) setDragPx(Math.max(SHEET_PEEK_PX, Math.min(sheetPx('full'), d.h - (e.clientY - d.y))))
  }
  const onHandleUp = () => {
    const d = drag.current
    drag.current = null
    if (!d) return
    if (!d.moved) { setSheet(s => (s === 'peek' ? 'half' : s === 'half' ? 'full' : 'half')); return }
    const at = dragPx ?? d.h
    const nearest = (['peek', 'half', 'full'] as const).reduce((best, size) => (Math.abs(sheetPx(size) - at) < Math.abs(sheetPx(best) - at) ? size : best), 'half' as SheetSize)
    setDragPx(null)
    setSheet(nearest)
  }
  const sheetHeight = dragPx !== null ? `${dragPx}px` : sheet === 'peek' ? `${SHEET_PEEK_PX}px` : sheet === 'half' ? '50%' : `calc(100% - ${SHEET_FULL_GAP_PX}px)`
  // The globe keeps the screen above the sheet, and stays where it was under a sheet pulled all the way up.
  const mapBottom = wide ? '0px' : sheet === 'peek' && dragPx === null ? `${SHEET_PEEK_PX}px` : '50%'

  // The list's place: a city, the remote postings, or everywhere the globe marks.
  const [scope, setScope] = useState<string | null>(null)
  const [focus, setFocus] = useState<MapFocus | null>(null)
  const [pointed, setPointed] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const toTop = () => listRef.current?.scrollTo({ top: 0 })
  const pickCity = (label: string) => {
    const city = cities.find(c => c.home.label === label) ?? allCities.find(c => c.home.label === label)
    setScope(label)
    if (city) setFocus({ lat: city.home.lat, lng: city.home.lng, label })
    if (list.tab !== 'all') setList({ tab: 'all' })
    if (!wide && sheet === 'peek') setSheet('half')
    toTop()
  }
  const clearScope = () => { setScope(null); setFocus(null); toTop() }
  const lastSpin = useRef<string | null>(null)
  const spin = () => {
    const city = spinCity(cities, Math.random, lastSpin.current)
    if (!city) return
    lastSpin.current = city.home.label
    pickCity(city.home.label)
  }

  const locate = () => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) { setOpen('near'); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLocating(false)
        const city = nearestJobCity(allCities, { lat: pos.coords.latitude, lng: pos.coords.longitude })
        if (city) setNear({ label: city.home.label, lat: city.home.lat, lng: city.home.lng, km: near?.km ?? DEFAULT_REACH })
      },
      () => { setLocating(false); setOpen('near') },
      { maximumAge: 3_600_000, timeout: 10_000 },
    )
  }

  // The order: For you with exams, else Newest; Nearest only with a place.
  const sorts = sortChoices(withExams, !!near)
  const sort: JobSort = list.sort && sorts.includes(list.sort) ? list.sort : sorts[0]
  const nextSort = () => setList({ sort: sorts[(sorts.indexOf(sort) + 1) % sorts.length] })

  // The rows: All is the scope's postings in order; Saved and Applied are the reader's, newest change first, filters aside.
  const scoped = scope === REMOTE ? remote : scope === ELSEWHERE ? elsewhere : scope ? jobsIn(shown, scope) : shown
  const byId = useMemo(() => new Map(feed.jobs.map(j => [j.id, j])), [feed.jobs])
  const keptRows = (status: 'saved' | 'applied') => savedList(saved, status).map(r => ({ job: byId.get(r.id) ?? savedAsPosting(r), gone: feed.status === 'ready' && !byId.has(r.id) }))
  const rows = list.tab === 'all'
    ? sortJobs(scoped, sort, { exams, fresh: freshIds, near }).map(job => ({ job, gone: false }))
    : keptRows(list.tab)
  const tabCount: Record<JobTab, number> = { all: scoped.length, saved: savedList(saved, 'saved').length, applied: savedList(saved, 'applied').length }
  const now = useMemo(() => new Date(), [])

  // A posting's page rides the address (`?job=<id>`), so it can be shared and Back closes it.
  const navigate = useNavigate()
  const pushed = useRef(false)
  const jobId = params.get('job')
  const keptOpen = jobId && !byId.has(jobId) && saved[jobId] && saved[jobId].status !== 'removed' ? saved[jobId] : null
  const openJob = jobId ? byId.get(jobId) ?? (keptOpen ? savedAsPosting(keptOpen) : null) : null
  const showJob = (job: JobPosting) => {
    const next = new URLSearchParams(params)
    next.set('job', job.id)
    pushed.current = true
    setParams(next)
    if (!wide) setSheet('full')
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

  const scopeCity = scope && !apart(scope) ? cities.find(c => c.home.label === scope) ?? allCities.find(c => c.home.label === scope) ?? null : null
  const scopeCountry = scopeCity?.home.country ?? null
  const countLine = feed.status === 'ready'
    ? near ? [nearLine(placed, near), fresh.length > 0 ? `${fresh.length} new` : ''].filter(Boolean).join(' · ') : ([postingsCount(shown.length, cities.length, remote.length, unplaced.length), fresh.length > 0 ? `${fresh.length} new` : ''].filter(Boolean).join(' · ') || (filtered || list.ready || deferredQuery ? 'No jobs on the map match.' : ''))
    : feed.status === 'unavailable' ? 'The postings can’t be read right now.' : ''
  const backLabel = list.tab !== 'all' ? TAB_LABEL[list.tab] : scope === REMOTE ? 'Remote' : scope === ELSEWHERE ? 'Not on the map' : scope ? scope.split(',')[0] : 'Jobs'

  const chip = (on: boolean) => inkChip(on, 'h-10 gap-1.5 whitespace-nowrap')

  const panel = (
    <aside
      aria-label="Jobs list"
      className={wide
        ? 'flex h-full w-[420px] shrink-0 flex-col border-l-[1.5px] border-foreground bg-background'
        : 'absolute inset-x-0 bottom-0 z-10 flex flex-col rounded-t-[22px] border-t-[1.5px] border-foreground bg-background shadow-[0_-8px_24px_rgba(0,0,0,0.08)]'}
      style={wide ? undefined : { height: sheetHeight, transition: dragPx !== null ? 'none' : 'height 220ms var(--paper-ease, ease)' }}
      data-testid="jobs-panel"
      data-sheet={wide ? undefined : sheet}
      data-no-swipe
    >
      {!wide && (
        <button
          type="button"
          onPointerDown={onHandleDown}
          onPointerMove={onHandleMove}
          onPointerUp={onHandleUp}
          onPointerCancel={onHandleUp}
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
          <div className={`flex shrink-0 flex-col gap-3 px-4 pb-3 ${wide ? 'pt-5' : 'pt-1'}`}>
            <label className="flex h-12 items-center gap-2.5 rounded-full border-[1.5px] border-foreground px-4 focus-within:ring-2 focus-within:ring-ring">
              <Search className="h-5 w-5 shrink-0" aria-hidden />
              <span className="sr-only">Search jobs</span>
              <input
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onFocus={() => { if (!wide && sheet === 'peek') setSheet('half') }}
                placeholder="Title, company, city or exam"
                className="h-full min-w-0 flex-1 bg-transparent text-base outline-none"
                data-testid="jobs-search"
              />
              {query && (
                <button type="button" onClick={() => { setQuery(''); setList({ q: '' }) }} aria-label="Clear the search" className="-mr-2 grid h-9 w-9 place-items-center rounded-full hover:bg-foreground/5">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              )}
            </label>
            {feed.jobs.length > 0 && (
              <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
                {near ? (
                  <button type="button" className={chip(true)} onClick={() => setOpen('near')} data-testid="jobs-near" aria-haspopup="dialog">
                    <MapPin className="h-4 w-4" aria-hidden />
                    {near.label.split(',')[0]} · {near.km.toLocaleString('en-US')} km
                  </button>
                ) : (
                  <button type="button" className={chip(false)} onClick={locate} disabled={locating} data-testid="jobs-near">
                    <LocateFixed className="h-4 w-4" aria-hidden />
                    {locating ? 'Finding you…' : 'Near me'}
                  </button>
                )}
                {withExams && (
                  <button type="button" className={chip(list.ready)} aria-pressed={list.ready} onClick={() => setList({ ready: !list.ready })} data-testid="jobs-ready">
                    <BadgeCheck className="h-4 w-4" aria-hidden />
                    Ready for me
                  </button>
                )}
                <button type="button" className={chip(filtered)} onClick={() => setOpen('filter')} data-testid="jobs-filter" aria-haspopup="dialog">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden />
                  {filterLabel(filter)}
                </button>
              </div>
            )}
            {auto && filtered && <p className="px-1 text-sm font-medium" data-testid="jobs-auto">{suggestionLine(exams)}</p>}
            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-4" role="group" aria-label="Which jobs">
                {(['all', 'saved', 'applied'] as const).map(tab => (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={list.tab === tab}
                    onClick={() => { setList({ tab }); toTop() }}
                    className={`h-10 border-b-[2.5px] text-[15px] font-bold ${list.tab === tab ? 'border-foreground' : 'border-transparent'}`}
                    data-testid={`jobs-tab-${tab}`}
                  >
                    {TAB_LABEL[tab]} <span className="tabular-nums">{tabCount[tab]}</span>
                  </button>
                ))}
              </div>
              {list.tab === 'all' && sorts.length > 1 && (
                <button type="button" onClick={nextSort} className="inline-flex h-10 items-center gap-1.5 rounded-full px-2 text-sm font-semibold hover:bg-foreground/5" data-testid="jobs-sort" aria-label={`Sorted by ${SORT_LABEL[sort]}. Sort by ${SORT_LABEL[sorts[(sorts.indexOf(sort) + 1) % sorts.length]]}`}>
                  <ArrowDownUp className="h-4 w-4" aria-hidden />
                  {SORT_LABEL[sort]}
                </button>
              )}
            </div>
          </div>
          <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto border-t border-border" data-testid="jobs-list">
            {list.tab === 'all' && scope && (
              <div className="flex flex-col gap-2 px-4 pt-3" data-testid="jobs-scope">
                {scopeCity && cityPhoto(scopeCity.home.label) && <CityPhoto photo={cityPhoto(scopeCity.home.label)!} city={scopeCity.home.label} />}
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="truncate text-[20px] font-bold tracking-tight">{scope === REMOTE ? 'Remote' : scope === ELSEWHERE ? 'Not on the map' : scope}</h2>
                    <p className="text-sm">{scope === REMOTE ? 'The posting says the work is remote.' : scope === ELSEWHERE ? 'No city given, or a town the map doesn’t have.' : `${scoped.length} ${scoped.length === 1 ? 'actuarial job' : 'actuarial jobs'}`}</p>
                  </div>
                  <button type="button" onClick={clearScope} className={chip(false)} data-testid="jobs-scope-clear">Every city</button>
                </div>
              </div>
            )}
            {feed.status === 'loading' && <div className="grid place-items-center py-10"><LoadingMark /></div>}
            {rows.length > 0 && (
              <div className="py-1" data-testid="jobs-rows">
                {rows.map(({ job, gone }) => (
                  <PostingRow
                    key={job.id}
                    job={job}
                    sources={feed.sources}
                    now={now}
                    isNew={freshIds.has(job.id)}
                    fit={gone ? null : jobFit(job, exams)}
                    status={savedStatus(saved, job.id)}
                    gone={gone}
                    onOpen={() => showJob(job)}
                    onSave={() => toggleSaved(job)}
                    onPoint={on => { if (wide) setPointed(on ? job.places[0]?.label ?? null : null) }}
                  />
                ))}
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
            <div className="flex flex-col gap-2 px-4 pb-6 pt-3">
              <ListPanel>
                <ListRow
                  title={scopeCountry ? `More places that list jobs in ${copyCountry(scopeCountry).name}` : 'Where else to look'}
                  onClick={() => setOpen('places')}
                  data-testid="jobs-where"
                />
                {RESUME_ENABLED && <ListRow title="Your resume" to="/apply/jobs/resume" data-testid="jobs-resume" />}
              </ListPanel>
            </div>
          </div>
        </>
      )}
    </aside>
  )

  return (
    <div
      ref={frameRef}
      className="fixed inset-x-0 top-0 flex bg-ground lg:left-[var(--sidebar-width,0px)]"
      style={{ bottom: 'var(--place-bar-height, 0px)' }}
      data-testid="jobs-map"
    >
      <div className="absolute inset-x-0 top-0 lg:relative lg:inset-auto lg:min-w-0 lg:flex-1" style={wide ? undefined : { bottom: mapBottom }}>
        <CommunityMap
          cities={cities}
          home={near ? { label: near.label, lat: near.lat, lng: near.lng } : null}
          radiusKm={near?.km ?? null}
          marks={near || focus ? cities.map(c => ({ label: c.home.label, lat: c.home.lat, lng: c.home.lng, count: c.count })) : []}
          onPickMark={pickCity}
          what="jobs"
          focus={focus}
          onClearFocus={clearScope}
          onPickCity={home => pickCity(home.label)}
          selected={pointed ?? (apart(scope) ? null : scope)}
          strong={strong}
          className="h-full rounded-none border-0 sm:h-full"
          controlsClassName="bottom-16"
        />

        {/* The way back and the title, over the globe's top left (under the globe's own Back while it is zoomed in); its own buttons are at the top right. */}
        <div className={`pointer-events-none absolute left-0 top-0 flex flex-col gap-0.5 px-5 ${focus ? 'pt-[max(56px,calc(env(safe-area-inset-top)+44px))]' : 'pt-[max(12px,env(safe-area-inset-top))]'}`}>
          <div className="pointer-events-auto flex items-center gap-1">
            <HeaderBack back={back} testId="jobs-back" />
            <h1 className="text-[28px] font-bold tracking-tight">Jobs</h1>
          </div>
          <p className="pl-1 text-[15px] font-medium" data-testid="jobs-count">{countLine}</p>
          {feed.status === 'ready' && gap && (
            <button
              type="button"
              className="pointer-events-auto flex items-center gap-1 self-start rounded-full pl-1 text-left text-[15px] font-semibold underline underline-offset-4"
              onClick={() => setOpen('places')}
              data-testid="jobs-country-gap"
              aria-haspopup="dialog"
            >
              None in {copyCountry(gap).name} · Where to look
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            </button>
          )}
        </div>

        {feed.status === 'loading' && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <LoadingMark />
          </div>
        )}

        {/* On the globe: the postings with no city, a city at random, and what a filled dot means. */}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 overflow-x-auto px-4 pb-4 pt-1 [scrollbar-width:none]" data-no-swipe>
          {([[REMOTE, remote, Home, 'Remote', 'jobs-remote'], [ELSEWHERE, elsewhere, Globe2, 'Not on the map', 'jobs-elsewhere']] as const).map(([key, these, Icon, label, testId]) => these.length > 0 && (
            <button
              key={key}
              type="button"
              className={scope === key ? `${FLOAT} bg-foreground text-background hover:bg-foreground/90` : FLOAT}
              aria-pressed={scope === key}
              onClick={() => { if (scope === key) clearScope(); else { setScope(key); setFocus(null); if (list.tab !== 'all') setList({ tab: 'all' }); if (!wide && sheet === 'peek') setSheet('half'); toTop() } }}
              data-testid={testId}
            >
              <Icon className="h-5 w-5" aria-hidden />
              {label} · {these.length}
            </button>
          ))}
          {cities.length > 1 && (
            <button type="button" className={FLOAT} onClick={spin} data-testid="jobs-spin">
              <Dices className="h-5 w-5" aria-hidden />
              Spin
            </button>
          )}
          {strong && strong.size > 0 && (
            <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap px-1 text-sm font-medium" data-testid="jobs-legend">
              <span aria-hidden className="h-3 w-3 rounded-full bg-foreground" />
              Jobs you’re ready for
            </span>
          )}
        </div>
      </div>

      {panel}

      {open === 'places' && <WhereToLookPopup body={bodyOf(activeKey ?? null)} near={scopeCountry} gap={gap} onClose={() => setOpen(null)} />}
      {open === 'filter' && (
        <FilterPopup jobs={jobsNear(feed.jobs, near)} sources={feed.sources} filter={filter} onChange={setFilter} onClose={() => setOpen(null)} suggestion={suggestion} auto={auto} because={suggestionLine(exams)} />
      )}
      {open === 'near' && (
        <CitySheet
          cities={pickCities}
          home={near ? { label: near.label, lat: near.lat, lng: near.lng } : null}
          radiusKm={near?.km ?? DEFAULT_REACH}
          onHome={h => setNear({ label: h.label, lat: h.lat, lng: h.lng, km: near?.km ?? DEFAULT_REACH })}
          onRadius={reach => {
            if (reach === null) { setNear(null); setOpen(null) }
            else if (near) setNear({ ...near, km: reach })
          }}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  )
}
