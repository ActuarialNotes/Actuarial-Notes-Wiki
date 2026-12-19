// Jobs (`/apply/jobs`, a card of Apply): actuarial job postings on a globe.
// The map is the screen: every city with a posting is marked, the busiest
// named, and tapping one opens its postings in a popup, each going out to the
// posting's own page. The postings are `/api/jobs-feed` (the CAS's and the
// Academy's career centres, employers' job boards and DW Simpson, read as
// they publish), placed by city; one that names no city (Remote, Nationwide)
// is under **Off the map**, never guessed onto the map. **Where to
// look** keeps the career centres, boards and recruiters (`data/jobPlaces.ts`).
// The rules are `lib/jobs.ts`; the map is the Community globe
// (components/community/CommunityMap.tsx), drawn with `what="jobs"`.

import { Fragment, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ExternalLink, Globe2, List, Search, SlidersHorizontal } from 'lucide-react'
import { CommunityMap } from '@/components/community/CommunityMap'
import { HeaderBack } from '@/components/nav/Places'
import { LoadingMark } from '@/components/LoadingMark'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { inkChip } from '@/components/ui/ink'
import { Button } from '@/components/ui/button'
import { JOB_PLACES } from '@/data/jobPlaces'
import { useBack } from '@/hooks/useBack'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useJobsFeed } from '@/hooks/useJobsFeed'
import { EXAM_BODIES } from '@/lib/questionPublisher'
import { wikiRoute } from '@/lib/wikiRoutes'
import {
  AREA_LABEL, LEVEL_LABEL, filterCounts, filterJobs, filterLabel, groupPlaces, hostOf, jobCities, jobsIn,
  postedLabel, postingFrom, postingsCount, readJobFilter, tagPieces, unplacedJobs, visiblePlaces, writeJobFilter,
  type JobArea, type JobCity, type JobFilter, type JobLevel, type JobPosting, type JobSource,
} from '@/lib/jobs'

/** The body that sets an exam, by progress key. */
function bodyOf(examKey: string | null): string | null {
  if (!examKey) return null
  return EXAM_BODIES[examKey] ?? (examKey.startsWith('CIA-') ? 'CIA' : examKey.startsWith('CAS-') ? 'CAS' : null)
}

const FLOAT = 'inline-flex h-11 shrink-0 items-center whitespace-nowrap gap-2 rounded-full border-[1.5px] border-foreground bg-background px-4 text-[15px] font-bold shadow-sm hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** A posting's tags on one line; an exam or designation links to its page. */
function PostingTags({ job }: { job: JobPosting }) {
  const pieces = tagPieces(job.tags)
  return (
    <span className="mt-1 block text-sm leading-snug" data-testid="job-tags">
      {pieces.map((p, i) => (
        <Fragment key={`${p.kind}-${p.text}`}>
          {i > 0 && ' · '}
          {p.kind === 'text'
            ? p.text
            : <Link to={wikiRoute({ kind: p.kind === 'exam' ? 'exam' : 'concept', name: p.page })} className="font-semibold underline underline-offset-2" data-testid="job-tag-link">{p.text}</Link>}
        </Fragment>
      ))}
    </span>
  )
}

/** One posting: its title goes out to its own page; its tags stay here. */
function PostingRow({ job, sources, now, showPlace }: { job: JobPosting; sources: readonly JobSource[]; now: Date; showPlace: boolean }) {
  const from = postingFrom(job, sources)
  const posted = postedLabel(job.posted, now)
  return (
    <div
      data-testid="job-posting"
      className="group relative flex items-start gap-3 py-3 pl-4 pr-3 [&+&]:before:absolute [&+&]:before:left-4 [&+&]:before:right-0 [&+&]:before:top-0 [&+&]:before:h-px [&+&]:before:bg-border [&+&]:before:content-['']"
    >
      <span className="min-w-0 flex-1">
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-3 rounded-md hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-testid="job-posting-link"
        >
          <span className="min-w-0 flex-1 text-[17px] font-semibold leading-snug">{job.title}</span>
          <ExternalLink className="mt-1 h-4 w-4 shrink-0" aria-hidden />
        </a>
        {from && <span className="block text-[15px] leading-snug">{from}</span>}
        <PostingTags job={job} />
        <span className="mt-1 flex flex-wrap gap-x-1.5 text-sm font-medium">
          {showPlace && job.location && <span>{job.location} ·</span>}
          {posted && <span>{posted} ·</span>}
          <span>{hostOf(job.url)}</span>
        </span>
      </span>
    </div>
  )
}

/** The filter: one level and one practice area, each choice with how many postings it would leave. */
function FilterPopup({ jobs, filter, onChange, onClose }: { jobs: readonly JobPosting[]; filter: JobFilter; onChange: (f: JobFilter) => void; onClose: () => void }) {
  const counts = filterCounts(jobs, filter)
  const shown = filterJobs(jobs, filter).length
  const chip = (on: boolean, label: string, count: number | null, onClick: () => void, testId: string) => (
    <button type="button" aria-pressed={on} className={inkChip(on, 'gap-1.5')} onClick={onClick} data-testid={testId}>
      {label}{count !== null && <span className="tabular-nums">{count}</span>}
    </button>
  )
  return (
    <Popup onClose={onClose} labelledBy="jobs-filter-title">
      <PopupTitle id="jobs-filter-title">Filter</PopupTitle>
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
      <PopupFoot>
        <Button size="main" className="w-full" onClick={onClose} data-testid="jobs-filter-show">
          Show {shown} {shown === 1 ? 'job' : 'jobs'}
        </Button>
      </PopupFoot>
    </Popup>
  )
}

function PostingsPopup({ title, note, jobs, sources, showPlace, onClose, back }: { title: string; note?: string; jobs: JobPosting[]; sources: readonly JobSource[]; showPlace: boolean; onClose: () => void; back?: { label: string; onBack: () => void } }) {
  const now = useMemo(() => new Date(), [])
  return (
    <Popup onClose={onClose} labelledBy="jobs-popup-title" back={back}>
      <div className="flex flex-col gap-1">
        <PopupTitle id="jobs-popup-title">{title}</PopupTitle>
        <span className="text-[15px]">{jobs.length} {jobs.length === 1 ? 'actuarial job' : 'actuarial jobs'}{note && <> · {note}</>}</span>
      </div>
      <div className="overflow-hidden rounded-[22px] border border-border" data-testid="jobs-popup-list">
        {jobs.map(job => <PostingRow key={job.id} job={job} sources={sources} now={now} showPlace={showPlace} />)}
      </div>
    </Popup>
  )
}

/** The career centres, boards and recruiters, each going out to its own site. */
function WhereToLookPopup({ body, onClose }: { body: string | null; onClose: () => void }) {
  const groups = groupPlaces(visiblePlaces(JOB_PLACES, { country: null, students: false, body }))
  return (
    <Popup onClose={onClose} labelledBy="jobs-places-title">
      <PopupTitle id="jobs-places-title">Where to look</PopupTitle>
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

type Open = { kind: 'city'; label: string; fromList?: boolean } | { kind: 'cities' } | { kind: 'elsewhere' } | { kind: 'places' } | { kind: 'filter' } | null

export default function Jobs() {
  const back = useBack({ to: '/apply', label: 'Apply' })
  const { activeKey } = useExamInFocus()
  const feed = useJobsFeed()
  const [open, setOpen] = useState<Open>(null)
  const [params, setParams] = useSearchParams()
  const filter = readJobFilter(params)
  const filtered = !!(filter.level || filter.area)
  const setFilter = (f: JobFilter) => setParams(writeJobFilter(params, f), { replace: true })
  const jobs = useMemo(() => filterJobs(feed.jobs, filter), [feed.jobs, filter.level, filter.area]) // eslint-disable-line react-hooks/exhaustive-deps
  const cities = useMemo(() => jobCities(jobs), [jobs])
  const elsewhere = useMemo(() => unplacedJobs(jobs), [jobs])
  const placed = jobs.length - elsewhere.length

  return (
    <div
      className="fixed inset-x-0 top-0 bg-ground lg:left-[var(--sidebar-width,0px)]"
      style={{ bottom: 'var(--place-bar-height, 0px)' }}
      data-testid="jobs-map"
    >
      <CommunityMap
        cities={cities}
        home={null}
        radiusKm={null}
        marks={[]}
        what="jobs"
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
            ? (postingsCount(placed, cities.length) || (filtered ? 'No jobs on the map match the filter.' : ''))
            : feed.status === 'unavailable' ? 'The postings can’t be read right now.' : ''}
        </p>
      </div>

      {feed.status === 'loading' && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <LoadingMark />
        </div>
      )}

      {/* One row, scrolled sideways where it doesn't fit, so the globe keeps the screen. */}
      <div className="absolute inset-x-0 bottom-0 flex gap-2 overflow-x-auto px-4 pb-4 pt-1 [scrollbar-width:none]" data-no-swipe>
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
        {cities.length > 0 && (
          <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'cities' })} data-testid="jobs-cities" aria-haspopup="dialog">
            <List className="h-5 w-5" aria-hidden />
            Cities · {cities.length}
          </button>
        )}
        {elsewhere.length > 0 && (
          <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'elsewhere' })} data-testid="jobs-elsewhere" aria-haspopup="dialog">
            <Globe2 className="h-5 w-5" aria-hidden />
            Off the map · {elsewhere.length}
          </button>
        )}
        <button type="button" className={FLOAT} onClick={() => setOpen({ kind: 'places' })} data-testid="jobs-where" aria-haspopup="dialog">
          <Search className="h-5 w-5" aria-hidden />
          Where to look
        </button>
      </div>

      {open?.kind === 'city' && (
        <PostingsPopup
          title={open.label}
          jobs={jobsIn(jobs, open.label)}
          sources={feed.sources}
          showPlace={false}
          onClose={() => setOpen(null)}
          back={open.fromList ? { label: 'Cities', onBack: () => setOpen({ kind: 'cities' }) } : undefined}
        />
      )}
      {open?.kind === 'cities' && <CitiesPopup cities={cities} onPick={label => setOpen({ kind: 'city', label, fromList: true })} onClose={() => setOpen(null)} />}
      {open?.kind === 'elsewhere' && (
        <PostingsPopup title="Off the map" note="Remote, nationwide, or a city the map doesn’t have." jobs={elsewhere} sources={feed.sources} showPlace onClose={() => setOpen(null)} />
      )}
      {open?.kind === 'places' && <WhereToLookPopup body={bodyOf(activeKey ?? null)} onClose={() => setOpen(null)} />}
      {open?.kind === 'filter' && <FilterPopup jobs={feed.jobs} filter={filter} onChange={setFilter} onClose={() => setOpen(null)} />}
    </div>
  )
}
