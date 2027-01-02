// The Community screen's rows (docs/community.md, "The look"): an event, a
// group and a post, each one row of a filled list (`ListPanel`). A row opens
// its popup (`CommunityPopups.tsx`); nothing leaves the app on the first tap.
// A 48px tile leads every row: an event's date in the colour of the exam in
// focus, a group's own logo where the catalogue keeps one, else its kind's icon
// washed in the kind's colour, and a post its author's pattern
// (lib/community/identicon.ts). Under the title each detail is led by the icon
// of its kind (`CommunityMeta.tsx`), as in Jobs; a group with a logo has its kind's icon
// there, in the kind's colour, which says what kind of group it is, and nothing else.

import type { ReactNode } from 'react'
import { ChevronRight, Coffee, ExternalLink, GraduationCap, HandHelping, HeartHandshake, Landmark, Layers, MapPinned, MessageCircle, MessagesSquare, Newspaper, Users, Video, type LucideIcon } from 'lucide-react'
import { DETAIL_LINE } from '@/components/ui/Detail'
import { postDetails, type CommunityPost, type PostSort } from '@/lib/community/feed'
import { countryName, eventTile, isHappening, type CommunityEvent, type CommunityPlace, type PlaceKind } from '@/lib/community/places'
import { kindColour, kmLabel } from '@/lib/community/screen'
import { cn } from '@/lib/utils'
import { CommunityMeta } from './CommunityMeta'
import { AuthorPattern } from './People'

/** The hairline over a row; the panel hides the first's. Set where it starts with `before:left-*`. */
export const ROW_LINE = "hair-before before:pointer-events-none before:absolute before:right-0 before:top-0 before:h-px before:bg-border before:content-['']"

export function Row({
  leading,
  title,
  detail,
  meta,
  aside,
  onClick,
  testId,
}: {
  leading?: ReactNode
  /** One figure, set off at the end of the row. */
  aside?: { value: string; label: string } | null
  title: string
  detail?: string | null
  meta: ReactNode
  onClick: () => void
  testId: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      className={cn(
        'group relative flex w-full items-center gap-3 py-3 pl-4 pr-3 text-left transition-colors duration-150',
        'hover:bg-foreground/5 active:bg-foreground/10',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
        ROW_LINE,
        leading ? 'before:left-[76px]' : 'before:left-4',
      )}
    >
      {leading}
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 text-body font-semibold leading-snug">{title}</span>
        {detail && <span className="line-clamp-2 text-subhead leading-snug">{detail}</span>}
        <span className={cn(DETAIL_LINE, 'mt-0.5 text-footnote leading-snug tabular-nums')}>{meta}</span>
      </span>
      {aside && (
        <span className="flex shrink-0 flex-col items-end leading-tight" data-testid="community-group-highlight">
          <span className="text-subhead font-bold tabular-nums">{aside.value}</span>
          <span className="text-footnote">{aside.label}</span>
        </span>
      )}
      <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
    </button>
  )
}

/** The 48px tile a row leads with: washed in its kind's colour, or, for a date, in the exam's. */
export function Tile({ children, colour }: { children: ReactNode; colour?: string }) {
  return (
    <span
      aria-hidden
      data-testid={colour ? 'community-kind-tile' : undefined}
      className={cn('flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[14px] leading-none', !colour && 'bg-family-tint text-family')}
      style={colour ? { backgroundColor: `${colour}1f`, color: colour } : undefined}
    >
      {children}
    </span>
  )
}

/** A community's own logo in the tile's place: the same 48px and corner, the
 *  picture filling it. The name beside it says which, so it is decoration. */
export function PlaceLogo({ src, className }: { src: string; className?: string }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      width={48}
      height={48}
      data-testid="community-place-logo"
      className={cn('h-12 w-12 shrink-0 rounded-[14px] border border-border bg-white object-contain', className)}
    />
  )
}

/** The coloured circle that says what kind of group a row is (`kindColour`).
 *  The words beside it say the same, so it is hidden from screen readers. */
export function KindDot({ colour, className }: { colour: string; className?: string }) {
  return (
    <span
      aria-hidden
      data-testid="community-kind-dot"
      className={cn('inline-block h-2.5 w-2.5 shrink-0 rounded-full', className)}
      style={{ backgroundColor: colour }}
    />
  )
}

export function EventRow({
  event,
  km,
  host,
  colour = null,
  today,
  reply,
  onOpen,
}: {
  event: CommunityEvent
  km: number | null
  host: string
  /** Its organiser's kind's colour (`eventColour`), when the organiser is in the catalogue; worn by the organiser's icon. */
  colour?: string | null
  today: string
  /** The reader's reply, said first on the row ("Going"). */
  reply?: string | null
  onOpen: () => void
}) {
  const tile = eventTile(event.start)
  const distance = event.virtual ? null : kmLabel(km)
  return (
    <Row
      testId="community-event"
      onClick={onOpen}
      leading={
        <Tile>
          {isHappening(event, today) ? (
            <span className="text-footnote font-bold">Now</span>
          ) : (
            <>
              <span className="text-caption font-bold">{tile.month}</span>
              <span className="mt-0.5 text-title font-bold text-foreground">{tile.day}</span>
            </>
          )}
        </Tile>
      }
      title={event.title}
      meta={
        <>
          {reply && <CommunityMeta kind="reply" className="font-bold">{reply}</CommunityMeta>}
          <CommunityMeta kind="organiser" colour={colour}>{host}</CommunityMeta>
          {!event.virtual && event.location && <CommunityMeta kind="place">{event.location.city}</CommunityMeta>}
          {distance && <CommunityMeta kind="distance" className="whitespace-nowrap font-semibold">{distance}</CommunityMeta>}
          {(event.virtual || !event.location) && <CommunityMeta kind="online">Online</CommunityMeta>}
          {event.hybrid && !event.virtual && event.location && <CommunityMeta kind="online">Or online</CommunityMeta>}
        </>
      }
    />
  )
}

/** A group's tile: what kind of group it is, as one icon. The name beside it says which. */
export const KIND_ICON: Record<PlaceKind, LucideIcon> = {
  forum: MessagesSquare,
  social: Users,
  society: Landmark,
  'regional-affiliate': MapPinned,
  'local-club': Coffee,
  student: GraduationCap,
  chat: MessageCircle,
  section: Layers,
  affinity: HeartHandshake,
  media: Newspaper,
  webinars: Video,
  volunteer: HandHelping,
}

export function GroupRow({
  place,
  kind,
  km,
  highlight,
  onOpen,
}: {
  place: CommunityPlace
  kind: string
  km: number | null
  /** Its one figure (`groupHighlight`), when its source gives any. */
  highlight?: { value: string; label: string } | null
  onOpen: () => void
}) {
  const Icon = KIND_ICON[place.kind]
  const distance = place.location ? kmLabel(km) : null
  const serves = place.covers?.split(',') ?? []
  return (
    <Row
      testId="community-group"
      onClick={onOpen}
      leading={
        place.logo ? (
          <PlaceLogo src={place.logo} />
        ) : (
          <Tile colour={kindColour(place.kind)}>
            <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
          </Tile>
        )
      }
      title={place.name}
      meta={
        <>
          {/* The tile is the kind's icon already; a group with a logo has it here. */}
          {place.logo ? <CommunityMeta kind="kind" icon={Icon} colour={kindColour(place.kind)}>{kind}</CommunityMeta> : <span>{kind}</span>}
          {place.location ? (
            <CommunityMeta kind="place">{place.location.city}</CommunityMeta>
          ) : place.country ? (
            <CommunityMeta kind="country">{countryName(place.country)}</CommunityMeta>
          ) : serves.length > 0 ? (
            <CommunityMeta kind="serves">{serves.length > 1 ? `Serves ${serves[0].trim()} and more` : `Serves ${serves[0].trim()}`}</CommunityMeta>
          ) : null}
          {distance && <CommunityMeta kind="distance" className="whitespace-nowrap font-semibold">{distance}</CommunityMeta>}
        </>
      }
      aside={highlight}
    />
  )
}

export function PostRow({ post, now, sort, onOpen }: { post: CommunityPost; now: Date; sort: PostSort; onOpen: () => void }) {
  const meta = postDetails(post, now, sort).map(d => <CommunityMeta key={d.kind} kind={d.kind}>{d.text}</CommunityMeta>)
  // The author's pattern: the archive gives no picture, and a pattern says nothing about the person.
  return <Row testId="community-post" onClick={onOpen} leading={<AuthorPattern name={post.author ?? post.id} />} title={post.title} detail={post.excerpt} meta={meta} />
}

/**
 * A row that does something or goes somewhere, led by a 22px icon: the
 * actions of a popup, and the way out at the foot of a list. With `href` it
 * leaves the app, and its mark says so.
 */
export function ActionRow({ icon: Icon, title, detail, href, onClick, mark, testId }: {
  icon: LucideIcon
  title: string
  detail?: string
  href?: string
  onClick?: () => void
  /** At the end of the row, in place of the chevron or the way out's arrow. */
  mark?: ReactNode
  testId?: string
}) {
  const body = (
    <>
      <Icon className="h-[22px] w-[22px] shrink-0" strokeWidth={2} aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block text-body font-semibold leading-snug">{title}</span>
        {detail && <span className="block text-footnote leading-snug">{detail}</span>}
      </span>
      {mark !== undefined ? mark : (href ? <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden /> : <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />)}
    </>
  )
  const classes = cn(
    'relative flex min-h-[56px] w-full items-center gap-3.5 py-2 pl-4 pr-3 text-left text-foreground transition-colors duration-150 hover:bg-foreground/5 active:bg-foreground/10',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
    ROW_LINE,
    'before:left-[52px]',
  )
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes} data-testid={testId}>{body}</a>
  ) : (
    <button type="button" onClick={onClick} className={classes} data-testid={testId}>{body}</button>
  )
}
