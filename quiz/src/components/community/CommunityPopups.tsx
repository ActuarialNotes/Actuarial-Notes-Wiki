// What a Community row opens (docs/community.md, "The look"): an event, a group
// or a post in the redesign's popup. Each is the same shape, which is a
// posting's in Jobs: a photo of the place as a card with its name on it, the
// title, the facts as one filled card with an icon to each, the page's own
// words, what else can be done as one list of rows, and held at the foot the
// one thing the reader does here: a reply to an event, Follow on a group. An
// event and a group have an address of their own (`/community/event/<id>`,
// `/community/group/<id>`), which the link button beside the title copies. An
// event's organiser and a group's next meeting are rows of the facts that open
// the other popup, laid over this one with a row back to it (`back`), so the
// reader never loses the popup they were on. *Where* and *Meets in* unfold the
// place on a map under the facts.
//
// A reply of Going or Interested puts an event on the Following list and the
// reader's calendar, and following a group does the same for its meetings; the
// calendar button beside the reply unfolds Google Calendar, Outlook and an
// iCalendar file (`lib/community/calendar.ts`).
//
// Every fact is the catalogue's or the feed's, as transcribed (the rule in
// docs/community.md); the line at the end says where it was read and when.

import { useId, useState, type ReactNode } from 'react'
import { BookOpen, CalendarDays, CalendarPlus, Check, ChevronDown, ChevronRight, Download, ExternalLink, Globe2, Lightbulb, Link2, ListChecks, Plus } from 'lucide-react'
import { LoadingMark } from '@/components/LoadingMark'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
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
import { eventPhoto, photoCredit, placePhoto, type CommunityPhoto } from '@/lib/community/photos'
import { kindColour, kmLabel } from '@/lib/community/screen'
import { DETAIL_LINE } from '@/components/ui/Detail'
import { CommunityMeta, CommunityMetaIcon, type CommunityMetaKind } from './CommunityMeta'
import { ActionRow, KIND_ICON } from './CommunityRows'
import type { StudyLinks } from '@/lib/community/studyLinks'
import { quizScreenPath } from '@/lib/practiceHome'
import { wikiRoute } from '@/lib/wikiRoutes'
import { agoText, groupFacts, type GroupStats } from '@/lib/community/stats'
import { cn } from '@/lib/utils'

const OUT_LINK = cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')
const FACT = 'flex min-h-[48px] w-full items-center justify-between gap-4 px-4 py-2.5 text-subhead'

/**
 * A photo of the place, above the title: the venue, or the city when the venue
 * has none (lib/community/photos.ts), named on it, with the photographer and
 * licence linked to the file on Commons, as a city's card on the globe is.
 */
function PlacePhoto({ photo }: { photo: CommunityPhoto }) {
  return (
    <figure className="relative overflow-hidden rounded-[20px] bg-black" data-testid="community-photo">
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={photo.of === 'venue' ? photo.shows : `${photo.shows}, the city`}
        loading="eager"
        decoding="async"
        className="aspect-[16/9] w-full object-cover"
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black via-black/60 to-transparent px-4 pb-3 pt-12 text-white">
        <span className="min-w-0 text-body font-bold leading-tight">{photo.shows}</span>
        <a href={photo.file} target="_blank" rel="noopener noreferrer" className="line-clamp-2 max-w-[50%] shrink-0 text-right text-caption leading-tight text-white/80 underline-offset-2 hover:underline">
          {photoCredit(photo)}
        </a>
      </figcaption>
    </figure>
  )
}

/** The facts: one filled card, a label led by its icon and its value on each row. */
function Facts({ children }: { children: ReactNode }) {
  return <dl className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border overflow-hidden')}>{children}</dl>
}

function FactLabel({ kind, children }: { kind: CommunityMetaKind; children: ReactNode }) {
  return (
    <dt className="flex shrink-0 items-center gap-2.5 font-semibold">
      <CommunityMetaIcon kind={kind} />
      {children}
    </dt>
  )
}

/** A long value goes under its label rather than squeezed beside it. */
function Fact({ kind, label, children, stacked = false }: { kind: CommunityMetaKind; label: string; children: ReactNode; stacked?: boolean }) {
  if (stacked) {
    return (
      <div className="flex flex-col gap-0.5 px-4 py-2.5 text-subhead">
        <FactLabel kind={kind}>{label}</FactLabel>
        <dd className="pl-[30px]">{children}</dd>
      </div>
    )
  }
  return (
    <div className={FACT}>
      <FactLabel kind={kind}>{label}</FactLabel>
      <dd className="min-w-0 text-right">{children}</dd>
    </div>
  )
}

/** A fact that opens something: the other popup, or (with `expanded`) the map under the facts. */
function FactButton({ kind, label, children, onClick, testId, ariaLabel, expanded }: { kind: CommunityMetaKind; label: string; children: ReactNode; onClick: () => void; testId?: string; ariaLabel?: string; expanded?: boolean }) {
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
        <FactLabel kind={kind}>{label}</FactLabel>
        <dd className="flex min-w-0 items-center gap-1 text-right">
          {children}
          {expanded === undefined
            ? <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
            : <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', expanded && 'rotate-180')} strokeWidth={2.5} aria-hidden />}
        </dd>
      </button>
    </div>
  )
}

/** Past this, a value reads better on a line of its own. */
const isLong = (text: string) => text.length > 28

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
      className="grid h-11 w-11 shrink-0 place-items-center self-start rounded-full surface-card hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? <Check className="h-5 w-5" strokeWidth={2.25} aria-hidden /> : <Link2 className="h-5 w-5" strokeWidth={2.25} aria-hidden />}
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
    <div role="radiogroup" aria-label={`Your reply to ${what}`} className="grid grid-cols-3 gap-1 rounded-full surface-card p-1" data-testid="community-rsvp">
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
              'inline-flex h-10 items-center justify-center gap-1 rounded-full text-subhead focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              on ? 'bg-pick font-bold text-pick-foreground' : 'font-semibold hover:bg-foreground/5',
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

/** The calendars one event can go on, unfolded over the reply. */
function CalendarChoices({ event }: { event: CommunityEvent }) {
  return (
    <div data-testid="community-calendar-choices">
      <ListPanel>
        <ActionRow icon={CalendarDays} title="Google Calendar" href={googleCalendarUrl(event)} />
        <ActionRow icon={CalendarDays} title="Outlook" href={outlookCalendarUrl(event)} />
        <ActionRow
          icon={CalendarDays}
          title="Apple Calendar or another"
          detail="An .ics file your calendar opens"
          onClick={() => downloadIcs([event], event.title)}
          mark={<Download className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />}
          testId="community-calendar-ics"
        />
      </ListPanel>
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
        <Fact kind="when" label="When">{eventDateLabel(event.start, event.end)}</Fact>
        {event.time && <Fact kind="time" label="Time">{event.time}</Fact>}
        {mappable ? (
          <FactButton kind="place" label="Where" onClick={() => setMapShown(s => !s)} testId="community-view-in-map"
            ariaLabel={`${where}. ${mapShown ? 'Hide the map' : 'View in map'}`}
            expanded={mapShown}
          >
            <span>
              {where}
              {event.hybrid && <span className="block">or online</span>}
            </span>
          </FactButton>
        ) : (
          <Fact kind={event.virtual ? 'online' : 'place'} label="Where">
            {where}
            {event.hybrid && !event.virtual && <span className="block">or online</span>}
          </Fact>
        )}
        {distance && <Fact kind="distance" label={`From ${home!.label}`}>{distance}</Fact>}
        {going != null && going >= 3 && (
          <Fact kind="going" label="Going">
            <span data-testid="community-event-going">{going} readers</span>
          </Fact>
        )}
        {host ? (
          <FactButton kind="organiser" label="Organiser" onClick={onOpenHost} testId="community-event-host">
            <span>{host.name}</span>
          </FactButton>
        ) : (
          <Fact kind="organiser" label="Organiser">{event.host}</Fact>
        )}
      </Facts>
      {mappable && mapShown && <PopupMap>{map}</PopupMap>}
      {people}
      <p className="text-base leading-normal">{event.summary}</p>
      {(event.audience || event.cost || event.credits || reg) && (
        <section aria-labelledby={`${titleId}-signup`} className="flex flex-col gap-2" data-testid="community-event-signup">
          <h3 id={`${titleId}-signup`} className="text-[17px] font-bold">Signing up</h3>
          <Facts>
            {event.audience && <Fact kind="audience" label="Who can go" stacked={isLong(event.audience)}>{event.audience}</Fact>}
            {event.cost && <Fact kind="cost" label="Cost" stacked={isLong(event.cost)}>{event.cost}</Fact>}
            {event.credits && <Fact kind="credit" label="Credit" stacked={isLong(event.credits)}>{event.credits}</Fact>}
            {status && (
              <Fact kind="registration" label="Registration">
                <span data-testid="community-registration-status" className={cn(status.state === 'closed' && 'line-through')}>
                  {status.label}
                </span>
              </Fact>
            )}
          </Facts>
          {reg && <p className="text-base leading-normal">{reg.how}</p>}
          {register && <OutLink href={register}>Register</OutLink>}
        </section>
      )}
      <ListPanel>
        <ActionRow icon={Globe2} title="The organiser’s page" href={event.url} testId="community-organiser-page" />
      </ListPanel>
      <p className="text-sm">
        From the organiser’s page, read {readOn(event.checked)}. Check the dates there before you go.
      </p>
      <PopupFoot>
        {calendars && <CalendarChoices event={event} />}
        <div className="flex items-center gap-2">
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
              'grid h-12 w-12 shrink-0 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              calendars ? 'bg-pick text-pick-foreground' : 'surface-card hover:bg-foreground/5',
            )}
          >
            <CalendarPlus className="h-5 w-5" strokeWidth={2.25} aria-hidden />
          </button>
        </div>
      </PopupFoot>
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
        <dl className={cn(OUTLINE_TILE, 'grid grid-cols-2 gap-px overflow-hidden')}>
          {facts.map(f => (
            <div key={f.label} className="flex flex-col gap-0.5 px-4 py-3 shadow-[0_0_0_0.5px_hsl(var(--border))]">
              <dd className="text-title font-bold tabular-nums">{f.value}</dd>
              <dt className="text-sm font-medium">{f.label}</dt>
            </div>
          ))}
        </dl>
      )}
      {stats.lastPost && (
        <a
          href={stats.lastPost.url}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="community-group-last-post"
          className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'flex items-center gap-3 px-4 py-3')}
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
  const KindIcon = KIND_ICON[place.kind]
  return (
    <Popup onClose={onClose} labelledBy={titleId} back={back}>
      {photo && <PlacePhoto photo={photo} />}
      <TitleRow link={link}>
        <PopupTitle id={titleId}>{place.name}</PopupTitle>
      </TitleRow>
      <Facts>
        <Fact kind="kind" label="Kind">
          <span className="inline-flex items-center gap-1.5">
            <KindIcon className="h-4 w-4 shrink-0" style={{ color: kindColour(place.kind) }} aria-hidden />
            {PLACE_KIND_LABEL[place.kind]}
          </span>
        </Fact>
        {place.location && (mappable ? (
          <FactButton kind="place" label="Meets in" onClick={() => setMapShown(s => !s)} testId="community-view-in-map"
            ariaLabel={`Meets in ${cityLabel(place.location)}. ${mapShown ? 'Hide the map' : 'View in map'}`}
            expanded={mapShown}
          >
            <span>{cityLabel(place.location)}</span>
          </FactButton>
        ) : (
          <Fact kind="place" label="Meets in">{cityLabel(place.location)}</Fact>
        ))}
        {place.covers && <Fact kind="serves" label="Serves" stacked={isLong(place.covers)}>{place.covers}</Fact>}
        {!place.location && place.country && <Fact kind="country" label="Country">{countryName(place.country)}</Fact>}
        {place.audience && <Fact kind="audience" label="For" stacked={isLong(place.audience)}>{place.audience}</Fact>}
        {place.cadence && <Fact kind="cadence" label="How often" stacked={isLong(place.cadence)}>{place.cadence}</Fact>}
        {place.cost && <Fact kind="cost" label="Cost" stacked={isLong(place.cost)}>{place.cost}</Fact>}
        {place.join && <Fact kind="join" label="How to join" stacked={isLong(place.join)}>{place.join}</Fact>}
        {next && (
          <FactButton kind="when" label="Next meeting" onClick={onOpenNext} testId="community-group-next">
            <span>{eventDateLabel(next.start, next.end)}</span>
          </FactButton>
        )}
      </Facts>
      {mappable && mapShown && <PopupMap>{map}</PopupMap>}
      {stats && <GroupFigures stats={stats} now={now} />}
      {people}
      <p className="text-base leading-normal">{place.description}</p>
      {media}
      <ListPanel>
        <ActionRow icon={Globe2} title={`Visit ${place.short ?? place.name}`} href={place.url} />
        {place.eventsUrl && <ActionRow icon={ListChecks} title="Its events page" href={place.eventsUrl} />}
        <ActionRow icon={CalendarDays} title="View its calendar" onClick={onViewCalendar} testId="community-group-view-calendar" />
        {meetings.length > 0 && (
          <ActionRow
            icon={CalendarPlus}
            title={meetings.length === 1 ? 'Add its meeting to your calendar' : `Add its ${meetings.length} meetings to your calendar`}
            onClick={() => downloadIcs(meetings, place.short ?? place.name)}
            mark={<Download className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />}
            testId="community-group-calendar"
          />
        )}
      </ListPanel>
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
      <PopupFoot>
        {following && <p className="text-footnote">On your Following list, with its meetings.</p>}
        <FollowButton following={following} onToggle={onFollow} what={place.name} filled />
      </PopupFoot>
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
            <li key={r.id} className={cn(OUTLINE_TILE, 'flex flex-col gap-1 px-4 py-3')}>
              <p className={cn(DETAIL_LINE, 'text-footnote')}>
                <CommunityMeta kind="author">{`u/${r.author}`}</CommunityMeta>
                <CommunityMeta kind="posted">{agoLabel(r.createdAt, now)}</CommunityMeta>
              </p>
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
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-1.5">
        <p className={cn(DETAIL_LINE, 'text-footnote')}>
          {post.author && <CommunityMeta kind="author">{`u/${post.author}`}</CommunityMeta>}
          <CommunityMeta kind="posted">{agoLabel(post.createdAt, now)}</CommunityMeta>
          {post.flair && <CommunityMeta kind="flair">{post.flair}</CommunityMeta>}
        </p>
        <PopupTitle id={titleId}>{post.title}</PopupTitle>
      </div>
      {post.excerpt && <p className="whitespace-pre-line text-base leading-normal">{post.excerpt}</p>}
      <Facts>
        <Fact kind="score" label="Score">{post.score}</Fact>
        <Fact kind="comments" label="Comments">{post.comments === 0 ? commentsLabel(0) : post.comments}</Fact>
      </Facts>
      <InTheApp links={links} onClose={onClose} />
      <TopReplies post={post} now={now} />
      <OutLink href={post.url}>{post.comments === 0 ? 'Answer it' : 'Read the thread'} on {source.name}</OutLink>
      <p className="text-sm">Shown as posted on {source.name}: the start of each post and reply, cut at a word. Replies are the highest scored when the archive read them.</p>
    </Popup>
  )
}
