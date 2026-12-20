// Jobs (`/apply/jobs`, a card of Apply): actuarial job postings on a globe.
// The map is the screen: every city with a posting is marked, the busiest
// named, and tapping one opens its postings in a popup, each going out to the
// posting's own page. The postings are `/api/jobs-feed` (the CAS's and the
// Academy's career centres, employers' job boards and DW Simpson, read as
// they publish), placed by city; one that names no city (Remote, Nationwide)
// is never guessed onto the map: one its source calls remote is under
// **Remote**, the rest under **Not on the map**. **Where to
// look** keeps the career centres, boards and recruiters (`data/jobPlaces.ts`).
// The rules are `lib/jobs.ts`; the map is the Community globe
// (components/community/CommunityMap.tsx), drawn with `what="jobs"`.

import { Fragment, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { BadgeCheck, Building2, ChevronDown, ChevronRight, Dices, ExternalLink, FileText, Globe2, Home, List, LocateFixed, MapPin, Search, SlidersHorizontal, Sparkles, Star } from 'lucide-react'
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
import { copyCountry, countryFlag } from '@/lib/copyPlaces'
import { EXAM_BODIES } from '@/lib/questionPublisher'
import { wikiRoute } from '@/lib/wikiRoutes'
import { cityPhoto, photoCredit, postingLogo, type JobCityPhoto } from '@/lib/jobMedia'
import {
  AREA_LABEL, LEVEL_LABEL, companyCounts, countryWithoutPostings, filterCounts, filterJobs, filterLabel, groupPlaces, hostOf, jobCities, jobsIn,
  placeCountries, placesCountry, postedLabel, regionCounts, regionOf, postingFrom, postingsCount, notOnMapJobs, readJobFilter, remoteJobs, tagPieces, unplacedJobs, visiblePlaces, writeJobFilter,
  type JobArea, type JobCity, type JobFilter, type JobLevel, type JobPosting, type JobSource,
} from '@/lib/jobs'
import {
  citiesNear, fitLine, hasReaderExams, jobFit, jobsNear, loadFilterChoice, loadJobsNear, loadSeenJobs, namesFilter, nearLine, nearestJobCity,
  newJobs, readerExams, recommendJobs, saveFilterChoice, saveJobsNear, saveSeenJobs, seenAfter, spinCity, suggestedFilter, suggestionLine,
  type JobFit, type JobsNear, type ReaderExams,
} from '@/lib/jobsDiscover'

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

/** One posting in a list: who it is from, its title and its tags; it opens the posting's page. */
function PostingRow({ job, sources, now, showPlace, isNew, fit, why, onOpen }: { job: JobPosting; sources: readonly JobSource[]; now: Date; showPlace: boolean; isNew: boolean; fit: JobFit | null; why?: string; onOpen: () => void }) {
  const from = postingFrom(job, sources)
  const posted = postedLabel(job.posted, now)
  const tags = tagPieces(job.tags).map(p => p.text).join(' · ')
  return (
    <button
      type="button"
      onClick={onOpen}
      data-testid="job-posting"
      className="relative flex w-full items-start gap-3 py-3 pl-4 pr-3 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&+&]:before:absolute [&+&]:before:left-4 [&+&]:before:right-0 [&+&]:before:top-0 [&+&]:before:h-px [&+&]:before:bg-border [&+&]:before:content-['']"
    >
      <SellerLogo seller={postingLogo(job, from)} size="md" className="mt-0.5 shrink-0" />
      <span className="min-w-0 flex-1">
        {isNew && <span className="mb-1 inline-block rounded-full bg-foreground px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-background" data-testid="job-new">New</span>}
        <span className="block text-[17px] font-semibold leading-snug">{job.title}</span>
        {from && <span className="block text-[15px] leading-snug">{from}</span>}
        {tags && <span className="mt-1 block text-sm leading-snug" data-testid="job-tags">{tags}</span>}
        {fit && <FitLine fit={fit} />}
        {why && <span className="mt-1 block text-sm font-semibold leading-snug" data-testid="job-why">{why}</span>}
        <span className="mt-1 block text-sm font-medium">
          {[showPlace ? job.location : null, posted].filter(Boolean).join(' · ')}
        </span>
      </span>
      <ChevronRight className="mt-3 h-5 w-5 shrink-0" aria-hidden />
    </button>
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

/**
 * One posting's page, before the reader leaves for the source: the city, who
 * it is from, what its words ask for, and the way out as the one filled button
 * at the foot. Nothing here is more than the feed keeps (docs/jobs.md).
 */
function PostingPopup({ job, sources, readerExams: mine, onClose, back }: { job: JobPosting; sources: readonly JobSource[]; readerExams: ReaderExams; onClose: () => void; back?: { label: string; onBack: () => void } }) {
  const fit = jobFit(job, mine)
  const now = useMemo(() => new Date(), [])
  const from = postingFrom(job, sources)
  const city = job.places[0]?.label ?? null
  const photo = city ? cityPhoto(city) : null
  const pieces = tagPieces(job.tags)
  const area = job.tags.area ? AREA_LABEL[job.tags.area] : null
  // "2+ exams", then the exams it names ("Exam 6" names no one guide, so it stays text).
  const exams = pieces.filter(p => p.kind === 'exam' || (p.kind === 'text' && (/^\d+\+ exams?$/.test(p.text) || p.text.startsWith('Exam '))))
  const designations = pieces.filter(p => p.kind === 'designation')
  const posted = postedLabel(job.posted, now).replace(/^Posted /, '')
  const host = hostOf(job.url)
  return (
    <Popup onClose={onClose} labelledBy="job-title" back={back}>
      {photo && city && <CityPhoto photo={photo} city={city} />}
      <div className="flex items-start gap-3" data-testid="job-page">
        <SellerLogo seller={postingLogo(job, from)} size="lg" className="shrink-0" />
        <div className="flex min-w-0 flex-col gap-0.5">
          <PopupTitle id="job-title">{job.title}</PopupTitle>
          {from && <span className="text-[15px]">{from}</span>}
        </div>
      </div>
      <dl className="flex flex-col divide-y divide-border overflow-hidden rounded-[18px] border border-border">
        {job.location && <Fact label="Where">{job.location}</Fact>}
        <Fact label="Level">{LEVEL_LABEL[job.tags.level]}</Fact>
        {area && <Fact label="Practice area">{area}</Fact>}
        {exams.length > 0 && <Fact label="Exams"><TagLinks pieces={exams} /></Fact>}
        {fit && <Fact label="Your exams"><span data-testid="job-page-fit">{fitLine(fit)}</span></Fact>}
        {designations.length > 0 && <Fact label="Credentials"><TagLinks pieces={designations} /></Fact>}
        {job.tags.french && <Fact label="Language">French</Fact>}
        {posted && <Fact label="Posted">{posted}</Fact>}
      </dl>
      <p className="px-1 text-sm">The full posting, with how to apply, is on {host}.</p>
      <ListPanel>
        <ListRow title="Make a resume for this job" to={`/apply/jobs/resume?job=${encodeURIComponent(job.id)}`} data-testid="job-resume" />
      </ListPanel>
      <PopupFoot>
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ size: 'main', className: 'w-full gap-2' })}
          data-testid="job-posting-link"
        >
          Open on {host}
          <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
      </PopupFoot>
    </Popup>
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

function PostingsPopup({ title, note, jobs, sources, showPlace, photo, fresh, exams, why, onOpen, onClose, back }: { title: string; note?: string; jobs: JobPosting[]; sources: readonly JobSource[]; showPlace: boolean; photo?: JobCityPhoto | null; fresh: ReadonlySet<string>; exams: ReaderExams; why?: ReadonlyMap<string, string>; onOpen: (job: JobPosting) => void; onClose: () => void; back?: { label: string; onBack: () => void } }) {
  const now = useMemo(() => new Date(), [])
  return (
    <Popup onClose={onClose} labelledBy="jobs-popup-title" back={back}>
      {photo && <CityPhoto photo={photo} city={title} />}
      <div className="flex flex-col gap-1">
        <PopupTitle id="jobs-popup-title">{title}</PopupTitle>
        <span className="text-[15px]">{jobs.length} {jobs.length === 1 ? 'actuarial job' : 'actuarial jobs'}{note && <> · {note}</>}</span>
      </div>
      <div className="overflow-hidden rounded-[22px] border border-border" data-testid="jobs-popup-list">
        {jobs.map(job => <PostingRow key={job.id} job={job} sources={sources} now={now} showPlace={showPlace} isNew={fresh.has(job.id)} fit={jobFit(job, exams)} why={why?.get(job.id)} onOpen={() => onOpen(job)} />)}
      </div>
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
 * It opens on the reader's country (the one Get a copy keeps, guessed from the
 * time zone) when a place names it, and a row of countries changes it.
 */
function WhereToLookPopup({ body, gap, onClose }: { body: string | null; gap: string | null; onClose: () => void }) {
  const [reader] = useCopyCountry()
  const [country, setCountry] = useState<string | null>(() => placesCountry(JOB_PLACES, reader))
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

/** Every city on the map as a list: the way to a city without the globe (a keyboard, a screen reader). */
function CitiesPopup({ cities, onPick, onClose }: { cities: readonly JobCity[]; onPick: (label: string) => void; onClose: () => void }) {
  return (
    <Popup onClose={onClose} labelledBy="jobs-cities-title">
      <PopupTitle id="jobs-cities-title">Cities</PopupTitle>
      <ListPanel>
        {cities.map(c => (
          <ListRow key={c.home.label} title={c.home.label} trailing={<span className="text-[15px] tabular-nums">{c.count}</span>} onClick={() => onPick(c.home.label)} data-testid="jobs-city" />
        ))}
      </ListPanel>
    </Popup>
  )
}

/** How far round the reader's place a first Near me looks. */
const DEFAULT_REACH = 250

type Open = { kind: 'city'; label: string; fromList?: boolean } | { kind: 'near' } | { kind: 'cities' } | { kind: 'remote' } | { kind: 'elsewhere' } | { kind: 'new' } | { kind: 'recommended' } | { kind: 'places' } | { kind: 'filter' } | null

export default function Jobs() {
  const back = useBack({ to: '/apply', label: 'Apply' })
  const { activeKey } = useExamInFocus()
  const feed = useJobsFeed()
  const [open, setOpen] = useState<Open>(null)
  const [params, setParams] = useSearchParams()
  const filter = readJobFilter(params)
  const filtered = !!(filter.level || filter.area || filter.region || filter.company)
  // Set for you: until the reader picks a filter themselves, the map opens on the one their exams suggest.
  const [auto, setAuto] = useState(false)
  const setFilter = (f: JobFilter) => {
    saveFilterChoice(f)
    setAuto(false)
    setParams(writeJobFilter(params, f), { replace: true })
  }

  // Near me: the reader's place, kept on this browser. One tap asks the browser; the popup picks a city or the reach.
  const [near, setNearState] = useState<JobsNear | null>(loadJobsNear)
  const setNear = (n: JobsNear | null) => { saveJobsNear(n); setNearState(n) }
  const [locating, setLocating] = useState(false)

  // The reader's own exams (and designations held), which each posting is held against.
  const progressRows = useContext(ExamProgressContext)?.examRows
  const designations = useExamCredits().record.designations
  const loadingExams = useContext(ExamProgressContext)?.loadingExams ?? false
  const exams = useMemo(() => readerExams(progressRows ?? [], designations), [progressRows, designations])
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
    setParams(writeJobFilter(params, next), { replace: true })
  }, [feed.status, loadingExams, suggestion, params, setParams])
  const jobs = useMemo(() => jobsNear(filterJobs(feed.jobs, filter), near), [feed.jobs, filter.level, filter.area, filter.region, filter.company, near]) // eslint-disable-line react-hooks/exhaustive-deps

  // New since the last visit: the ids seen before this visit, read once; this visit's are kept for the next.
  const [seenBefore] = useState(loadSeenJobs)
  const fresh = useMemo(() => newJobs(feed.jobs, seenBefore), [feed.jobs, seenBefore])
  const freshIds = useMemo(() => new Set(fresh.map(j => j.id)), [fresh])
  useEffect(() => {
    if (feed.status === 'ready' && feed.jobs.length > 0) saveSeenJobs(seenAfter(feed.jobs, seenBefore))
  }, [feed.status, feed.jobs, seenBefore])

  // Recommended for you: the filtered postings ranked by the reader's exams, level and area.
  const recommended = useMemo(() => recommendJobs(jobs, exams, freshIds), [jobs, exams, freshIds])
  // Why each is recommended, less the fit (its own line) and New (its own tag).
  const why = useMemo(() => new Map(recommended.map(r => {
    const fit = jobFit(r.job, exams)
    return [r.job.id, r.reasons.filter(w => w !== 'New' && (!fit || w !== fitLine(fit))).join(' · ')]
  })), [recommended, exams])

  // Spin the globe: fly to a city at random, then open it.
  const [focus, setFocus] = useState<MapFocus | null>(null)
  const lastSpin = useRef<string | null>(null)
  const spinTimer = useRef<number | null>(null)
  useEffect(() => () => { if (spinTimer.current !== null) window.clearTimeout(spinTimer.current) }, [])
  // With a province or state chosen, only its cities are marked (a posting in two places keeps its other city off the map).
  const cities = useMemo(() => citiesNear(jobCities(jobs).filter(c => !filter.region || regionOf({ label: c.home.label, country: c.home.country ?? '' }) === filter.region), near), [jobs, filter.region, near])
  // Every city with a posting, for Near me to settle on and the place popup to list.
  const allCities = useMemo(() => jobCities(feed.jobs), [feed.jobs])
  const pickCities = useMemo(() => allCities.map(c => c.home).sort((a, b) => a.label.localeCompare(b.label)), [allCities])
  const locate = () => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) { setOpen({ kind: 'near' }); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLocating(false)
        const city = nearestJobCity(allCities, { lat: pos.coords.latitude, lng: pos.coords.longitude })
        if (city) setNear({ label: city.home.label, lat: city.home.lat, lng: city.home.lng, km: near?.km ?? DEFAULT_REACH })
      },
      () => { setLocating(false); setOpen({ kind: 'near' }) },
      { maximumAge: 3_600_000, timeout: 10_000 },
    )
  }
  const unplaced = useMemo(() => unplacedJobs(jobs), [jobs])
  // Remote: what the source calls remote work, with or without an office on the map.
  const remote = useMemo(() => remoteJobs(jobs), [jobs])
  // Not on the map: no city, and not called remote ("United States", a town the map doesn't have).
  const elsewhere = useMemo(() => notOnMapJobs(jobs), [jobs])
  // The reader's country with no posting on the map (Canada, today): said, with the way to its employers' own sites.
  const [readerCountry] = useCopyCountry()
  const gap = useMemo(() => countryWithoutPostings(feed.jobs, JOB_PLACES, readerCountry), [feed.jobs, readerCountry])
  const placed = jobs.length - unplaced.length
  const spin = () => {
    const city = spinCity(cities, Math.random, lastSpin.current)
    if (!city) return
    lastSpin.current = city.home.label
    setOpen(null)
    setFocus({ lat: city.home.lat, lng: city.home.lng, label: city.home.label })
    const still = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (spinTimer.current !== null) window.clearTimeout(spinTimer.current)
    spinTimer.current = window.setTimeout(() => { spinTimer.current = null; setOpen({ kind: 'city', label: city.home.label }) }, still ? 0 : 2200)
  }
  const closeCity = () => { setOpen(null); setFocus(null) }

  // A posting's page rides the address (`?job=<id>`), so it can be shared and Back closes it.
  const navigate = useNavigate()
  const pushed = useRef(false)
  const jobId = params.get('job')
  const openJob = feed.jobs.find(j => j.id === jobId) ?? null
  const showJob = (job: JobPosting) => {
    const next = new URLSearchParams(params)
    next.set('job', job.id)
    pushed.current = true
    setParams(next)
  }
  const leaveJob = () => {
    if (pushed.current) { pushed.current = false; navigate(-1); return }
    const next = new URLSearchParams(params)
    next.delete('job')
    setParams(next, { replace: true })
  }
  const jobBack = open?.kind === 'city' ? { label: open.label, onBack: leaveJob }
    : open?.kind === 'remote' ? { label: 'Remote', onBack: leaveJob }
    : open?.kind === 'elsewhere' ? { label: 'Not on the map', onBack: leaveJob }
    : open?.kind === 'new' ? { label: 'New', onBack: leaveJob }
    : open?.kind === 'recommended' ? { label: 'For you', onBack: leaveJob } : undefined

  return (
    <div
      className="fixed inset-x-0 top-0 bg-ground lg:left-[var(--sidebar-width,0px)]"
      style={{ bottom: 'var(--place-bar-height, 0px)' }}
      data-testid="jobs-map"
    >
      <CommunityMap
        cities={cities}
        home={near ? { label: near.label, lat: near.lat, lng: near.lng } : null}
        radiusKm={near?.km ?? null}
        marks={near ? cities.map(c => ({ label: c.home.label, lat: c.home.lat, lng: c.home.lng, count: c.count })) : []}
        onPickMark={label => setOpen({ kind: 'city', label })}
        what="jobs"
        focus={focus}
        onClearFocus={() => setFocus(null)}
        onPickCity={home => setOpen({ kind: 'city', label: home.label })}
        className="h-full rounded-none border-0 sm:h-full"
        controlsClassName="bottom-20"
      />

      {/* The way back and the title, over the globe's top left; its own buttons are at the top right. */}
      <div className="pointer-events-none absolute left-0 top-0 flex flex-col gap-0.5 px-5 pt-[max(12px,env(safe-area-inset-top))]">
        <div className="pointer-events-auto flex items-center gap-1">
          <HeaderBack back={back} testId="jobs-back" />
          <h1 className="text-[28px] font-bold tracking-tight">Jobs</h1>
        </div>
        <p className="pl-1 text-[15px] font-medium" data-testid="jobs-count">
          {feed.status === 'ready'
            ? near ? [nearLine(placed, near), fresh.length > 0 ? `${fresh.length} new` : ''].filter(Boolean).join(' · ') : ([postingsCount(jobs.length, cities.length, remote.length, unplaced.length), fresh.length > 0 ? `${fresh.length} new` : ''].filter(Boolean).join(' · ') || (filtered ? 'No jobs on the map match the filter.' : ''))
            : feed.status === 'unavailable' ? 'The postings can’t be read right now.' : ''}
        </p>
        {feed.status === 'ready' && gap && (
          <button
            type="button"
            className="pointer-events-auto flex items-center gap-1 self-start rounded-full pl-1 text-left text-[15px] font-semibold underline underline-offset-4"
            onClick={() => setOpen({ kind: 'places' })}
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

      {/* One row, scrolled sideways where it doesn't fit, so the globe keeps the screen. */}
      <div className="absolute inset-x-0 bottom-0 flex gap-2 overflow-x-auto px-4 pb-4 pt-1 [scrollbar-width:none]" data-no-swipe>
        {feed.jobs.length > 0 && (near ? (
          <button
            type="button"
            className={`${FLOAT} bg-foreground text-background hover:bg-foreground/90`}
            onClick={() => setOpen({ kind: 'near' })}
            data-testid="jobs-near"
            aria-haspopup="dialog"
          >
            <MapPin className="h-5 w-5" aria-hidden />
            {near.label.split(',')[0]} · {near.km.toLocaleString('en-US')} km
          </button>
        ) : (
          <button type="button" className={FLOAT} onClick={locate} disabled={locating} data-testid="jobs-near">
            <LocateFixed className="h-5 w-5" aria-hidden />
            {locating ? 'Finding you…' : 'Near me'}
          </button>
        ))}
        {feed.jobs.length > 0 && (
          <button
            type="button"
            className={filtered ? `${FLOAT} bg-foreground text-background hover:bg-foreground/90` : FLOAT}
            onClick={() => setOpen({ kind: 'filter' })}
            data-testid="jobs-filter"
            aria-haspopup="dialog"
          >
            <SlidersHorizontal className="h-5 w-5" aria-hidden />
            {filterLabel(filter)}
          </button>
        )}
        {cities.length > 1 && (
          <button type="button" className={FLOAT} onClick={spin} data-testid="jobs-spin">
            <Dices className="h-5 w-5" aria-hidden />
            Spin
          </button>
        )}
        {hasReaderExams(exams) && feed.jobs.length > 0 && (
          <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'recommended' })} data-testid="jobs-recommended" aria-haspopup="dialog">
            <Star className="h-5 w-5" aria-hidden />
            For you · {recommended.length}
          </button>
        )}
        {fresh.length > 0 && (
          <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'new' })} data-testid="jobs-new" aria-haspopup="dialog">
            <Sparkles className="h-5 w-5" aria-hidden />
            New · {fresh.length}
          </button>
        )}
        {cities.length > 0 && (
          <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'cities' })} data-testid="jobs-cities" aria-haspopup="dialog">
            <List className="h-5 w-5" aria-hidden />
            Cities · {cities.length}
          </button>
        )}
        {remote.length > 0 && (
          <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'remote' })} data-testid="jobs-remote" aria-haspopup="dialog">
            <Home className="h-5 w-5" aria-hidden />
            Remote · {remote.length}
          </button>
        )}
        {elsewhere.length > 0 && (
          <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'elsewhere' })} data-testid="jobs-elsewhere" aria-haspopup="dialog">
            <Globe2 className="h-5 w-5" aria-hidden />
            Not on the map · {elsewhere.length}
          </button>
        )}
        <Link to="/apply/jobs/resume" className={FLOAT} data-testid="jobs-resume">
          <FileText className="h-5 w-5" aria-hidden />
          Resume
        </Link>
        <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'places' })} data-testid="jobs-where" aria-haspopup="dialog">
          <Search className="h-5 w-5" aria-hidden />
          Where to look
        </button>
      </div>

      {openJob && (
        <PostingPopup job={openJob} sources={feed.sources} readerExams={exams} back={jobBack} onClose={() => { closeCity(); leaveJob() }} />
      )}
      {!openJob && open?.kind === 'city' && (
        <PostingsPopup
          title={open.label}
          jobs={jobsIn(jobs, open.label)}
          sources={feed.sources}
          showPlace={false}
          photo={cityPhoto(open.label)}
          fresh={freshIds}
          exams={exams}
          onOpen={showJob}
          onClose={closeCity}
          back={open.fromList ? { label: 'Cities', onBack: () => setOpen({ kind: 'cities' }) } : undefined}
        />
      )}
      {open?.kind === 'cities' && <CitiesPopup cities={cities} onPick={label => setOpen({ kind: 'city', label, fromList: true })} onClose={() => setOpen(null)} />}
      {!openJob && open?.kind === 'remote' && (
        <PostingsPopup title="Remote" note="The posting says the work is remote." jobs={remote} sources={feed.sources} showPlace fresh={freshIds} exams={exams} onOpen={showJob} onClose={() => setOpen(null)} />
      )}
      {!openJob && open?.kind === 'elsewhere' && (
        <PostingsPopup title="Not on the map" note="No city given, or a town the map doesn’t have." jobs={elsewhere} sources={feed.sources} showPlace fresh={freshIds} exams={exams} onOpen={showJob} onClose={() => setOpen(null)} />
      )}
      {!openJob && open?.kind === 'recommended' && (
        <PostingsPopup
          title="Recommended for you"
          note="By the exams you have, your level and your practice area."
          jobs={recommended.map(r => r.job)}
          sources={feed.sources}
          showPlace
          fresh={freshIds}
          exams={exams}
          why={why}
          onOpen={showJob}
          onClose={() => setOpen(null)}
        />
      )}
      {!openJob && open?.kind === 'new' && (
        <PostingsPopup title="New since your last visit" jobs={fresh} sources={feed.sources} showPlace fresh={freshIds} exams={exams} onOpen={showJob} onClose={() => setOpen(null)} />
      )}
      {open?.kind === 'places' && <WhereToLookPopup body={bodyOf(activeKey ?? null)} gap={gap} onClose={() => setOpen(null)} />}
      {open?.kind === 'filter' && (
        <FilterPopup jobs={jobsNear(feed.jobs, near)} sources={feed.sources} filter={filter} onChange={setFilter} onClose={() => setOpen(null)} suggestion={suggestion} auto={auto} because={suggestionLine(exams)} />
      )}
      {open?.kind === 'near' && (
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
