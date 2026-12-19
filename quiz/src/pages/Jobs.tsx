// Jobs (`/apply/jobs`, a card of Apply): the places actuaries and students
// find work, the societies' career centres, the job boards and the
// recruiters, each opening a popup whose one filled button goes to the place
// in a new tab. Nothing here is a posting: the list is `data/jobPlaces.ts`,
// transcribed from each place's own page, and the rules are `lib/jobs.ts`.

import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { HeaderBack, PlaceTopRow, TOP_ROW_EDGES } from '@/components/nav/Places'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { GROUND } from '@/components/ui/OutlineCard'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { inkChip } from '@/components/ui/ink'
import { JOB_PLACES } from '@/data/jobPlaces'
import { useBack } from '@/hooks/useBack'
import { useCopyCountry } from '@/hooks/useCopyCountry'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { EXAM_BODIES } from '@/lib/questionPublisher'
import {
  KIND_HEADING, checkedLabel, groupPlaces, hostOf, openingCountry, type JobPlace, visiblePlaces,
} from '@/lib/jobs'
import { cn } from '@/lib/utils'

function countryName(code: string): string {
  try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code } catch { return code }
}

/** The countries a place covers, in words: "United States and Canada", "Worldwide" or "Not stated". */
function coverage(place: JobPlace): string {
  if (place.countries.length === 0) return place.worldwide ? 'Worldwide' : 'Not stated'
  const names = place.countries.map(countryName)
  return names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

/** The body that sets an exam, by progress key. */
function bodyOf(examKey: string | null): string | null {
  if (!examKey) return null
  return EXAM_BODIES[examKey] ?? (examKey.startsWith('CIA-') ? 'CIA' : examKey.startsWith('CAS-') ? 'CAS' : null)
}

function JobPlacePopup({ place, onClose }: { place: JobPlace; onClose: () => void }) {
  const titleId = `job-${place.id}-title`
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-1">
        <span className="text-[15px] font-medium">{KIND_HEADING[place.kind].replace(/s$/, '')}</span>
        <PopupTitle id={titleId}>{place.name}</PopupTitle>
      </div>
      <p className="text-[17px] leading-snug">{place.description}</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[15px]">
        <dt className="font-semibold">Covers</dt>
        <dd>{coverage(place)}</dd>
        <dt className="font-semibold">For students</dt>
        <dd>{place.entryLevel ? 'Entry-level and internship roles' : 'Not stated'}</dd>
      </dl>
      <PopupFoot>
        <a
          href={place.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: 'main' }), 'w-full')}
          data-testid="job-place-open"
        >
          Open {hostOf(place.url)}
          <ExternalLink className="h-5 w-5" aria-hidden />
        </a>
        <span className="text-center text-sm">{checkedLabel(place.checked)}</span>
      </PopupFoot>
    </Popup>
  )
}

export default function Jobs() {
  const back = useBack({ to: '/apply', label: 'Apply' })
  const { activeKey } = useExamInFocus()
  const [readerCountry] = useCopyCountry()
  const home = openingCountry(JOB_PLACES, readerCountry || null)
  const [nearby, setNearby] = useState(true)
  const [students, setStudents] = useState(false)
  const [open, setOpen] = useState<JobPlace | null>(null)
  const country = nearby ? home : null
  const groups = useMemo(
    () => groupPlaces(visiblePlaces(JOB_PLACES, { country, students, body: bodyOf(activeKey ?? null) })),
    [country, students, activeKey],
  )

  return (
    <div className={cn(GROUND, 'min-h-dvh')}>
      <div className="mx-auto flex max-w-xl flex-col gap-4 px-3 pb-24 pt-3 sm:px-6 lg:pt-10">
        <PlaceTopRow back={<HeaderBack back={back} testId="jobs-back" />} examKey={null} profile className={TOP_ROW_EDGES} desk />
        <h1 className="px-2 text-[28px] font-bold tracking-tight">Jobs</h1>
        <div className="flex flex-wrap gap-2 px-1" role="group" aria-label="Show">
          {home && (
            <>
              <button type="button" className={inkChip(nearby)} aria-pressed={nearby} onClick={() => setNearby(true)} data-testid="jobs-country">
                {countryName(home)}
              </button>
              <button type="button" className={inkChip(!nearby)} aria-pressed={!nearby} onClick={() => setNearby(false)} data-testid="jobs-everywhere">
                Everywhere
              </button>
            </>
          )}
          <button type="button" className={inkChip(students)} aria-pressed={students} onClick={() => setStudents(s => !s)} data-testid="jobs-students">
            Students and interns
          </button>
        </div>
        <div className="flex flex-col gap-5" data-flip>
          {groups.map(group => (
            <section key={group.kind} className="flex flex-col gap-2" data-testid={`jobs-${group.kind}`}>
              <h2 className="px-2 text-[17px] font-bold">{group.heading}</h2>
              <ListPanel>
                {group.places.map(place => (
                  <ListRow
                    key={place.id}
                    title={place.name}
                    subtitle={place.description}
                    subtitleLines={2}
                    meta={<>{hostOf(place.url)}{place.entryLevel && <> · Students</>}</>}
                    onClick={() => setOpen(place)}
                    data-testid="job-place"
                  />
                ))}
              </ListPanel>
            </section>
          ))}
          {groups.length === 0 && <p className="px-2 text-[17px]">No place on the list has roles for students in {countryName(home ?? '')}.</p>}
        </div>
      </div>
      {open && <JobPlacePopup place={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
