// What a Community row opens (docs/community.md, "The screen"): an event, a
// group or a post in the redesign's popup. Each is the same shape: the facts
// as an outlined list, the page's own words, then an outlined button out to
// where the thing lives, and last the reader's own choice in the app (a reply,
// Follow). An event and a group have an address of their own
// (`/community/event/<id>`, `/community/group/<id>`), which Copy link beside the
// title copies. An event's organiser and a group's next meeting are
// rows of the list that open the other popup, laid over this one with a row
// back to it (`back`), so the reader never loses the popup they were on.
//
// Under the button out sit the reader's own: on an event, a **reply** (Going,
// Interested, Not going — the first two put it on the Following list and the
// reader's calendar) with the calendar button beside it, and nothing else: the
// Where row unfolds the map in the popup and the organiser's page is the foot line's link,
// so an event has two rows of buttons, not five; on a group, **Follow** (its meetings then join both) and
// **View its calendar**; and on either, **Add to calendar**
// (Google Calendar, Outlook, or an iCalendar file for Apple Calendar and the
// rest — `lib/community/calendar.ts`). A group's Follow is filled until it is
// followed: the popup ends on what the reader does here, not on a page elsewhere.
//
// Every fact is the catalogue's or the feed's, as transcribed (the rule in
// docs/community.md); the line at the foot says where it was read and when.

import { useId, useState, type ReactNode } from 'react'
import { BookOpen, CalendarDays, CalendarPlus, Check, ChevronRight, Download, ExternalLink, Lightbulb, Link2, ListChecks, MapPin, Plus } from 'lucide-react'
import { LoadingMark } from '@/components/LoadingMark'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { useCommunityReplies } from '@/hooks/useCommunityReplies'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { googleCalendarUrl, outlookCalendarUrl, RSVPS, type Rsvp } from '@/lib/community/calendar'
import { downloadIcs } from '@/lib/community/downloadIcs'
import { agoLabel, commentsLabel, FEED_SOURCES, type CommunityPost } from '@/lib/community/feed'
import {
  cityLabel,
  countryName,
  eventDateLabel,
  PLACE_KIND_LABEL,
  registrationStatus,
  type CommunityEvent,
  type CommunityPlace,
  type Home,
} from '@/lib/community/places'
import { eventPhoto, placePhoto, type CommunityPhoto } from '@/lib/community/photos'
import { kindColour, kmLabel } from '@/lib/community/screen'
import { KindDot } from './CommunityRows'
import type { StudyLinks } from '@/lib/community/studyLinks'
import { quizScreenPath } from '@/lib/practiceHome'
import { wikiRoute } from '@/lib/wikiRoutes'
import { agoText, groupFacts, type GroupStats } from '@/lib/community/stats'
import { cn } from '@/lib/utils'

const OUT_LINK = cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')
const FACT = 'flex min-h-[48px] w-full items-center justify-between gap-4 px-4 py-2.5 text-[15px]'

/**
 * A photo of the place, above the title: the venue, or the city when the venue
 * has none (lib/community/photos.ts). The line under it credits the
 * photographer and licence, linked to the file on Commons, and names the city
 * when the photo is of the city rather than the venue.
 */
function PlacePhoto({ photo }: { photo: CommunityPhoto }) {
  return (
    <figure className="flex flex-col gap-1.5" data-testid="community-photo">
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={photo.of === 'venue' ? photo.shows : `${photo.shows}, the city`}
        loading="eager"
        decoding="async"
        className="aspect-[16/9] w-full rounded-[14px] border-[1.5px] border-foreground bg-foreground/5 object-cover"
      />
      <figcaption className="text-xs leading-snug">
        {photo.of === 'city' && `${photo.shows} · `}
        <a href={photo.file} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          Photo{photo.artist ? `: ${photo.artist}` : ''}, {photo.license}
        </a>
      </figcaption>
    </figure>
  )
}

/** The facts: one outlined list, a label and its value on each row. */
function Facts({ children }: { children: ReactNode }) {
  return <dl className="flex flex-col divide-y divide-border overflow-hidden rounded-[18px] border border-border">{children}</dl>
}

/** A long value goes under its label rather than squeezed beside it. */
function Fact({ label, children, stacked = false }: { label: string; children: ReactNode; stacked?: boolean }) {
  if (stacked) {
    return (
      <div className="flex flex-col gap-0.5 px-4 py-2.5 text-[15px]">
        <dt className="font-semibold">{label}</dt>
        <dd>{children}</dd>
      </div>
    )
  }
  return (
    <div className={FACT}>
      <dt className="shrink-0 font-semibold">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  )
}

/** A fact that opens something: the other popup. */
function FactButton({ label, children, onClick, testId, ariaLabel, icon, expanded }: { label: string; children: ReactNode; onClick: () => void; testId?: string; ariaLabel?: string; icon?: ReactNode; expanded?: boolean }) {
  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        data-testid={testId}
        aria-label={ariaLabel}
        aria-expanded={expanded}
        className={cn(FACT, 'text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring')}
      >
        <dt className="shrink-0 font-semibold">{label}</dt>
        <dd className="flex items-center gap-1 text-right">
          {children}
          {icon ?? <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />}
        </dd>
      </button>
    </div>
  )
}

/** Past this, a value reads better on a line of its own. */
const isLong = (text: string) => text.length > 28

const SECONDARY = cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')

/** The secondary button: the place on a map, unfolded in the popup. */
function ViewInMap({ shown, onToggle }: { shown: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} aria-expanded={shown} data-testid="community-view-in-map" className={SECONDARY}>
      <MapPin className="h-4 w-4" strokeWidth={2.5} aria-hidden />
      {shown ? 'Hide the map' : 'View in map'}
    </button>
  )
}

/** A popup's map, unfolded under the row that opened it: the reader never leaves the popup. */
function PopupMap({ children }: { children: ReactNode }) {
  return <div data-testid="community-popup-map">{children}</div>
}

/** What a popup opened from another popup is given: the way back to it. */
export type PopupBack = { label: string; onBack: () => void }

function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={OUT_LINK}>
      {children}
      <ExternalLink className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />
    </a>
  )
}

const readOn = (day: string) => eventDateLabel(day, null)

/** The popup's own address, copied: the title's row ends with it. */
function CopyLink({ path }: { path: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${path}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch { /* the clipboard was refused; nothing to do */ }
  }
  return (
    <button
      type="button"
      onClick={() => void copy()}
      data-testid="community-copy-link"
      aria-label={copied ? 'Link copied' : 'Copy link'}
      title={copied ? 'Link copied' : 'Copy link'}
      className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-full border-[1.5px] border-border px-3 text-sm font-bold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden /> : <Link2 className="h-4 w-4" strokeWidth={2.5} aria-hidden />}
      {copied ? 'Copied' : 'Copy link'}
    </button>
  )
}

const EDGE = cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2 px-4')

/** Follow, or Following with a tick; pressed while followed. */
export function FollowButton({ following, onToggle, what, filled = false }: { following: boolean; onToggle: () => void; what: string; filled?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={following}
      aria-label={following ? `Following ${what}. Stop following` : `Follow ${what}`}
      onClick={onToggle}
      data-testid="community-follow"
      className={filled && !following ? cn(buttonVariants({ size: 'main' }), 'w-full gap-2') : EDGE}
    >
      {following ? <Check className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden /> : <Plus className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />}
      {following ? 'Following' : 'Follow'}
    </button>
  )
}

/**
 * The reader's reply to an event: three buttons, one chosen. Choosing the one
 * already chosen clears it.
 */
export function RsvpChoice({ reply, onReply, what }: { reply: Rsvp | null; onReply: (r: Rsvp) => void; what: string }) {
  return (
    <div role="radiogroup" aria-label={`Your reply to ${what}`} className="grid grid-cols-3 gap-1 rounded-3xl border-[1.5px] border-foreground p-1" data-testid="community-rsvp">
      {RSVPS.map(r => {
        const on = r.value === reply
        return (
          <button
            key={r.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onReply(r.value)}
            data-testid={`community-rsvp-${r.value}`}
            className={cn(
              'inline-flex h-10 items-center justify-center gap-1 rounded-[20px] text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              on ? 'bg-foreground font-bold text-ground' : 'font-semibold hover:bg-foreground/5',
            )}
          >
            {on && <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />}
            {r.label}
          </button>
        )
      })}
    </div>
  )
}

const CHOICE = 'flex min-h-[52px] w-full items-center gap-3 px-4 py-2.5 text-left text-[15px] font-semibold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'

/** The calendars one event can go on, unfolded under the button. */
function CalendarChoices({ event }: { event: CommunityEvent }) {
  return (
    <div className="flex flex-col divide-y divide-border overflow-hidden rounded-[18px] border border-border" data-testid="community-calendar-choices">
      <a href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className={CHOICE}>
        <span className="flex-1">Google Calendar</span>
        <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
      </a>
      <a href={outlookCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className={CHOICE}>
        <span className="flex-1">Outlook</span>
        <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
      </a>
      <button type="button" onClick={() => downloadIcs([event], event.title)} className={CHOICE} data-testid="community-calendar-ics">
        <span className="flex-1">
          Apple Calendar or another
          <span className="block text-sm font-medium">An .ics file your calendar opens</span>
        </span>
        <Download className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
      </button>
    </div>
  )
}

export function EventPopup({
  event,
  host,
  home,
  km,
  today,
  reply,
  onReply,
  onOpenHost,
  map,
  people,
  going,
  link,
  back,
  onClose,
}: {
  event: CommunityEvent
  /** The popup's own address, for Copy link. */
  link?: string
  /** How many readers are going, from three up (`community_event_going`). */
  going?: number | null
  /** The popup this one was opened from. */
  back?: PopupBack
  /** The readers going, as a face pile (components/community/People.tsx), from three up. */
  people?: ReactNode
  /** The reader's reply, if they have given one. */
  reply: Rsvp | null
  onReply: (r: Rsvp) => void
  /** The hosting group, when it is in the catalogue. */
  host: CommunityPlace | null
  home: Home | null
  km: number | null
  /** YYYY-MM-DD, for where registration stands. */
  today: string
  onOpenHost: () => void
  /** The venue on a map, unfolded by the Where row; absent for an event held online. */
  map?: ReactNode
  onClose: () => void
}) {
  const titleId = useId()
  const [calendars, setCalendars] = useState(false)
  const [mapShown, setMapShown] = useState(false)
  const where = event.virtual || !event.location ? 'Online' : [event.venue, event.location.city].filter(Boolean).join(', ')
  const distance = home && !event.virtual ? kmLabel(km) : null
  const reg = event.registration
  const status = registrationStatus(event, today)
  // The one filled button goes where the reader signs up, while they still can.
  const register = reg?.url && status?.state !== 'closed' ? reg.url : null
  const photo = eventPhoto(event)
  // The venue's row opens the map, rather than a button of its own.
  const mappable = !!map && !event.virtual && !!event.location
  return (
    <Popup onClose={onClose} labelledBy={titleId} back={back}>
      {photo && <PlacePhoto photo={photo} />}
      <TitleRow link={link}>
        <PopupTitle id={titleId}>{event.title}</PopupTitle>
      </TitleRow>
      <Facts>
        <Fact label="When">{eventDateLabel(event.start, event.end)}</Fact>
        {event.time && <Fact label="Time">{event.time}</Fact>}
        {mappable ? (
          <FactButton label="Where" onClick={() => setMapShown(s => !s)} testId="community-view-in-map"
            ariaLabel={`${where}. ${mapShown ? 'Hide the map' : 'View in map'}`}
            expanded={mapShown}
            icon={<MapPin className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />}
          >
            <span>
              {where}
              {event.hybrid && <span className="block">or online</span>}
            </span>
          </FactButton>
        ) : (
          <Fact label="Where">
            {where}
            {event.hybrid && !event.virtual && <span className="block">or online</span>}
          </Fact>
        )}
        {distance && <Fact label={`From ${home!.label}`}>{distance}</Fact>}
        {going != null && going >= 3 && (
          <Fact label="Going">
            <span data-testid="community-event-going">{going} readers</span>
          </Fact>
        )}
        {host ? (
          <FactButton label="Organiser" onClick={onOpenHost} testId="community-event-host">
            <span className="inline-flex items-center gap-1.5">
              <KindDot colour={kindColour(host.kind)} />
              {host.name}
            </span>
          </FactButton>
        ) : (
          <Fact label="Organiser">{event.host}</Fact>
        )}
      </Facts>
      {mappable && mapShown && <PopupMap>{map}</PopupMap>}
      {people}
      <p className="text-base leading-normal">{event.summary}</p>
      {(event.audience || event.cost || event.credits || reg) && (
        <section aria-labelledby={`${titleId}-signup`} className="flex flex-col gap-2" data-testid="community-event-signup">
          <h3 id={`${titleId}-signup`} className="text-[17px] font-bold">Signing up</h3>
          <Facts>
            {event.audience && <Fact label="Who can go" stacked={isLong(event.audience)}>{event.audience}</Fact>}
            {event.cost && <Fact label="Cost" stacked={isLong(event.cost)}>{event.cost}</Fact>}
            {event.credits && <Fact label="Credit" stacked={isLong(event.credits)}>{event.credits}</Fact>}
            {status && (
              <Fact label="Registration">
                <span data-testid="community-registration-status" className={cn(status.state === 'closed' && 'line-through')}>
                  {status.label}
                </span>
              </Fact>
            )}
          </Facts>
          {reg && <p className="text-base leading-normal">{reg.how}</p>}
        </section>
      )}
      <OutLink href={register ?? event.url}>{register ? 'Register' : 'Open the organiser’s page'}</OutLink>
      <div className="flex gap-2">
        <div className="min-w-0 flex-1">
          <RsvpChoice reply={reply} onReply={onReply} what={event.title} />
        </div>
        <button
          type="button"
          aria-expanded={calendars}
          aria-label="Add to calendar"
          title="Add to calendar"
          onClick={() => setCalendars(c => !c)}
          data-testid="community-add-calendar"
          className={cn(
            'inline-flex w-[50px] shrink-0 items-center justify-center rounded-3xl border-[1.5px] border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            calendars ? 'bg-foreground text-ground' : 'hover:bg-foreground/5',
          )}
        >
          <CalendarPlus className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />
        </button>
      </div>
      {calendars && <CalendarChoices event={event} />}
      <p className="text-sm">
        From{' '}
        <a href={event.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2" data-testid="community-organiser-page">
          the organiser’s page
        </a>
        , read {readOn(event.checked)}. Check the dates there before you go.
      </p>
    </Popup>
  )
}

/** The title, with Copy link beside it when the popup has an address. */
function TitleRow({ link, children }: { link?: string; children: ReactNode }) {
  if (!link) return <>{children}</>
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">{children}</div>
      <CopyLink path={link} />
    </div>
  )
}

/** The group's figures and its newest post, as its source gave them. */
function GroupFigures({ stats, now }: { stats: GroupStats; now: Date }) {
  const facts = groupFacts(stats, now).filter(f => f.label !== 'Last post')
  return (
    <div className="flex flex-col gap-2" data-testid="community-group-figures">
      {facts.length > 0 && (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-border bg-border">
          {facts.map(f => (
            <div key={f.label} className="flex flex-col gap-0.5 bg-background px-4 py-3">
              <dd className="text-xl font-bold tabular-nums">{f.value}</dd>
              <dt className="text-sm font-medium">{f.label}</dt>
            </div>
          ))}
          {facts.length % 2 === 1 && <div aria-hidden className="bg-background" />}
        </dl>
      )}
      {stats.lastPost && (
        <a
          href={stats.lastPost.url}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="community-group-last-post"
          className="flex items-center gap-3 rounded-[18px] border border-border px-4 py-3 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium">Last post · {agoText(stats.lastPost.at, now)}</span>
            <span className="line-clamp-2 text-[15px] font-semibold leading-snug">{stats.lastPost.title}</span>
          </span>
          <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
        </a>
      )}
    </div>
  )
}

export function GroupPopup({
  place,
  next,
  stats,
  now,
  following,
  onFollow,
  meetings,
  onOpenNext,
  map,
  onViewCalendar,
  people,
  media,
  link,
  back,
  onClose,
}: {
  place: CommunityPlace
  /** The popup's own address, for Copy link. */
  link?: string
  /** The popup this one was opened from. */
  back?: PopupBack
  /** The readers following, as a face pile, from three up. */
  people?: ReactNode
  /** Its newest episodes, videos or articles, when it publishes a feed (components/community/Media.tsx). */
  media?: ReactNode
  /** Opens the Calendar tab on this group's meetings. */
  onViewCalendar: () => void
  following: boolean
  onFollow: () => void
  /** Its meetings still to come, for the calendar. */
  meetings: readonly CommunityEvent[]
  /** Its next meeting in the catalogue. */
  next: CommunityEvent | null
  /** Its figures, when its source gives any (`/api/community-stats`). */
  stats?: GroupStats | null
  now: Date
  onOpenNext: () => void
  /** Where it meets, on a map unfolded in the popup; absent for a group with no city. */
  map?: ReactNode
  onClose: () => void
}) {
  const titleId = useId()
  const photo = placePhoto(place)
  const [mapShown, setMapShown] = useState(false)
  const mappable = !!map && !!place.location
  return (
    <Popup onClose={onClose} labelledBy={titleId} back={back}>
      {photo && <PlacePhoto photo={photo} />}
      <TitleRow link={link}>
        <PopupTitle id={titleId}>{place.name}</PopupTitle>
      </TitleRow>
      <Facts>
        <Fact label="Kind">
          <span className="inline-flex items-center gap-1.5">
            <KindDot colour={kindColour(place.kind)} />
            {PLACE_KIND_LABEL[place.kind]}
          </span>
        </Fact>
        {place.location && <Fact label="Meets in">{cityLabel(place.location)}</Fact>}
        {place.covers && <Fact label="Serves">{place.covers}</Fact>}
        {!place.location && place.country && <Fact label="Country">{countryName(place.country)}</Fact>}
        {place.audience && <Fact label="For">{place.audience}</Fact>}
        {place.cadence && <Fact label="How often">{place.cadence}</Fact>}
        {place.cost && <Fact label="Cost">{place.cost}</Fact>}
        {place.join && <Fact label="How to join">{place.join}</Fact>}
        {next && (
          <FactButton label="Next meeting" onClick={onOpenNext} testId="community-group-next">
            {eventDateLabel(next.start, next.end)}
          </FactButton>
        )}
      </Facts>
      {stats && <GroupFigures stats={stats} now={now} />}
      {people}
      <p className="text-base leading-normal">{place.description}</p>
      {media}
      <OutLink href={place.url}>Visit {place.short ?? place.name}</OutLink>
      {place.eventsUrl && (
        <a href={place.eventsUrl} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
          Its events page
          <ExternalLink className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        </a>
      )}
      {mappable && <ViewInMap shown={mapShown} onToggle={() => setMapShown(s => !s)} />}
      {mappable && mapShown && <PopupMap>{map}</PopupMap>}
      <button type="button" onClick={onViewCalendar} className={SECONDARY} data-testid="community-group-view-calendar">
        <CalendarDays className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        View its calendar
      </button>
      {meetings.length > 0 && (
        <button type="button" onClick={() => downloadIcs(meetings, place.short ?? place.name)} className={EDGE} data-testid="community-group-calendar">
          <CalendarPlus className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />
          {meetings.length === 1 ? 'Add its meeting to your calendar' : `Add its ${meetings.length} meetings to your calendar`}
        </button>
      )}
      <FollowButton following={following} onToggle={onFollow} what={place.name} filled />
      {following && <p className="text-sm">It is on your Following list, with its meetings.</p>}
      <p className="text-sm">
        From its own page, read {readOn(place.checked)}.
        {stats && (
          <>
            {' '}Figures from{' '}
            <a href={stats.from.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {stats.from.name}
            </a>
            {stats.readAt ? `, read ${agoText(stats.readAt, now)}.` : '.'}
          </>
        )}
      </p>
    </Popup>
  )
}

/** Where the post leads in the app: each exam's study guide and questions, then the concepts it names. */
function InTheApp({ links, onClose }: { links: StudyLinks; onClose: () => void }) {
  if (!links.exams.length && !links.concepts.length) return null
  return (
    <section className="flex flex-col gap-2" data-testid="community-post-links">
      <h3 className="text-[17px] font-bold">In Actuarial Notes</h3>
      <ListPanel>
        {links.exams.flatMap(e => [
          <ListRow key={`${e.topic}-guide`} icon leading={<BookOpen className="h-[22px] w-[22px]" strokeWidth={2} aria-hidden />} title={`${e.label} study guide`} to={wikiRoute({ kind: 'exam', name: e.page })} />,
          ...(e.bank
            ? [<ListRow key={`${e.topic}-quiz`} icon leading={<ListChecks className="h-[22px] w-[22px]" strokeWidth={2} aria-hidden />} title={`${e.label} questions`} to={quizScreenPath(e.bank)} />]
            : []),
        ])}
        {links.concepts.map(name => (
          <ListRow
            key={name}
            icon
            leading={<Lightbulb className="h-[22px] w-[22px]" strokeWidth={2} aria-hidden />}
            title={name}
            onClick={() => {
              onClose()
              openConceptOverlay([name])
            }}
          />
        ))}
      </ListPanel>
    </section>
  )
}

/** The post's top replies, as the archive holds them. */
function TopReplies({ post, now }: { post: CommunityPost; now: Date }) {
  const state = useCommunityReplies(post.id, post.comments)
  if (post.comments === 0) return null
  return (
    <section className="flex flex-col gap-2" data-testid="community-post-replies">
      <h3 className="text-[17px] font-bold">Top replies</h3>
      {state.status === 'loading' ? (
        <LoadingMark className="flex justify-center py-6" />
      ) : state.replies.length ? (
        <ol className="flex flex-col gap-2">
          {state.replies.map(r => (
            <li key={r.id} className="flex flex-col gap-1 rounded-[18px] border border-border px-4 py-3">
              <p className="text-sm font-medium">{[`u/${r.author}`, agoLabel(r.createdAt, now)].join(' · ')}</p>
              <p className="whitespace-pre-line break-words text-[15px] leading-normal">{r.body}</p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-[15px]">
          {state.unavailable ? 'The replies couldn’t be read just now.' : 'The archive doesn’t have its replies yet.'} They are on the thread.
        </p>
      )}
    </section>
  )
}

export function PostPopup({ post, now, links, onClose }: { post: CommunityPost; now: Date; links: StudyLinks; onClose: () => void }) {
  const titleId = useId()
  const source = FEED_SOURCES[post.source]
  const byline = [post.author ? `u/${post.author}` : null, agoLabel(post.createdAt, now), post.flair].filter(Boolean).join(' · ')
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-1.5">
        <p className="text-sm font-medium">{byline}</p>
        <PopupTitle id={titleId}>{post.title}</PopupTitle>
      </div>
      {post.excerpt && <p className="whitespace-pre-line text-base leading-normal">{post.excerpt}</p>}
      <Facts>
        <Fact label="Score">{post.score}</Fact>
        <Fact label="Comments">{post.comments === 0 ? commentsLabel(0) : post.comments}</Fact>
      </Facts>
      <InTheApp links={links} onClose={onClose} />
      <TopReplies post={post} now={now} />
      <OutLink href={post.url}>{post.comments === 0 ? 'Answer it' : 'Read the thread'} on {source.name}</OutLink>
      <p className="text-sm">Shown as posted on {source.name}: the start of each post and reply, cut at a word. Replies are the highest scored when the archive read them.</p>
    </Popup>
  )
}
