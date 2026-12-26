// The Community screen's rows (docs/community.md, "The screen"): an event, a
// group and a post, each one row of an outlined list (`ListPanel`). A row
// opens its popup (`CommunityPopups.tsx`); nothing leaves the app on the
// first tap. A 48px tile leads every row: an event's date in solid ink, a
// group's own logo where the catalogue keeps one, else its kind's icon washed
// in the kind's colour, and a post its author's pattern (lib/community/identicon.ts).
// Colour is used with intention (docs/community-makeover.md §2): a kind's
// colour says what kind of group it is, and nothing else.

import type { ReactNode } from 'react'
import { ChevronRight, Coffee, GraduationCap, HandHelping, HeartHandshake, Landmark, Layers, MapPinned, MessageCircle, MessagesSquare, Newspaper, Users, Video, type LucideIcon } from 'lucide-react'
import { postMeta, type CommunityPost, type PostSort } from '@/lib/community/feed'
import { countryName, eventTile, isHappening, type CommunityEvent, type CommunityPlace, type PlaceKind } from '@/lib/community/places'
import { kindColour, kmLabel } from '@/lib/community/screen'
import { cn } from '@/lib/utils'
import { AuthorPattern } from './People'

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
        "before:pointer-events-none before:absolute before:right-0 before:top-0 before:h-px before:bg-border before:content-['']",
        leading ? 'before:left-[76px]' : 'before:left-4',
      )}
    >
      {leading}
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 text-base font-semibold leading-snug">{title}</span>
        {detail && <span className="mt-0.5 line-clamp-2 text-[15px] leading-snug">{detail}</span>}
        <span className="mt-0.5 block text-sm font-medium tabular-nums">{meta}</span>
      </span>
      {aside && (
        <span className="flex shrink-0 flex-col items-end leading-tight" data-testid="community-group-highlight">
          <span className="text-base font-bold tabular-nums">{aside.value}</span>
          <span className="text-[13px] font-medium">{aside.label}</span>
        </span>
      )}
      <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
    </button>
  )
}

/** The 48px outlined tile a row leads with. A group with no logo is washed in its kind's colour. */
export function Tile({ children, solid = false, colour }: { children: ReactNode; solid?: boolean; colour?: string }) {
  return (
    <span
      aria-hidden
      data-testid={colour ? 'community-kind-tile' : undefined}
      className={cn(
        'flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[14px] border-[1.5px] leading-none',
        // An event's date is solid ink, so the day reads first down the list.
        solid ? 'border-foreground bg-foreground text-background' : 'border-border',
      )}
      style={colour ? { borderColor: colour, backgroundColor: `${colour}1f`, color: colour } : undefined}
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
      className={cn('h-12 w-12 shrink-0 rounded-[14px] border-[1.5px] border-border bg-white object-contain', className)}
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

/** A row's line led by its kind's dot, inline so a wrapped line keeps it on its first word. */
function DotLine({ colour, children }: { colour: string | null; children: ReactNode }) {
  if (!colour) return <>{children}</>
  return (
    <>
      <KindDot colour={colour} className="mr-1.5 align-[0.05em]" />
      {children}
    </>
  )
}

/** "Toronto · 540 km", "Online", "Chicago · or online". */
function eventPlaceLine(event: CommunityEvent, km: number | null): string {
  if (event.virtual || !event.location) return 'Online'
  return [event.location.city, kmLabel(km), event.hybrid ? 'or online' : null].filter(Boolean).join(' · ')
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
  /** Its organiser's kind's colour (`eventColour`), when the organiser is in the catalogue. */
  colour?: string | null
  today: string
  /** The reader's reply, said first on the row ("Going"). */
  reply?: string | null
  onOpen: () => void
}) {
  const tile = eventTile(event.start)
  return (
    <Row
      testId="community-event"
      onClick={onOpen}
      leading={
        <Tile solid>
          {isHappening(event, today) ? (
            <span className="text-[13px] font-bold">Now</span>
          ) : (
            <>
              <span className="text-[13px] font-bold uppercase tracking-wide">{tile.month}</span>
              <span className="mt-0.5 text-xl font-bold">{tile.day}</span>
            </>
          )}
        </Tile>
      }
      title={event.title}
      meta={<DotLine colour={colour}>{[reply, host, eventPlaceLine(event, km)].filter(Boolean).join(' · ')}</DotLine>}
    />
  )
}

/** A group's tile: what kind of group it is, as one icon. The name beside it says which. */
const KIND_ICON: Record<PlaceKind, LucideIcon> = {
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

/** "Local club · Toronto", "CAS regional affiliate · Serves Ontario", "Society · Germany", "Forum". */
function groupLine(place: CommunityPlace, kind: string, km: number | null): string {
  if (place.location) return [kind, place.location.city, kmLabel(km)].filter(Boolean).join(' · ')
  if (place.country) return `${kind} · ${countryName(place.country)}`
  if (place.covers) {
    const first = place.covers.split(',')[0].trim()
    return `${kind} · Serves ${first}${place.covers.includes(',') ? ' and more' : ''}`
  }
  return kind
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
      meta={<DotLine colour={kindColour(place.kind)}>{groupLine(place, kind, km)}</DotLine>}
      aside={highlight}
    />
  )
}

export function PostRow({ post, now, sort, onOpen }: { post: CommunityPost; now: Date; sort: PostSort; onOpen: () => void }) {
  const meta = postMeta(post, now, sort)
  // The author's pattern: the archive gives no picture, and a pattern says nothing about the person.
  return <Row testId="community-post" onClick={onOpen} leading={<AuthorPattern name={post.author ?? post.id} />} title={post.title} detail={post.excerpt} meta={meta} />
}
