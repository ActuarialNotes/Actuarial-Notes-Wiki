// Community (docs/community.md): where actuaries gather, on the globe Jobs
// stands on (docs/community.md, "The look"; `components/community/MapScreen.tsx`
// is what the two share). The map is the screen; the title and the reader's
// city lie over it, and the list beside it on a wide screen, or in a sheet over
// its foot on a phone (hooks/useStopSheet.ts), carries three tabs, one question
// each (lib/community/hub.ts):
//
//   Nearby     what is near the reader's city: events, groups and the readers on
//              their own exam and sitting, each a layer of the map and of the
//              list. A city tapped on the map turns the map to it, with its
//              photo, and narrows the list to it; a row pointed at rings its
//              city. Online shows only what is held online.
//   Following  everything followed in one list, by kind, each with the way to
//              stop following it there.
//   Feed       posts on r/actuary and the bodies' podcasts, videos and articles
//              in one list, newest first, with one search and one filter.
//
// The city is the reader's choice, else a guess from the time zone, said as one.
// The tab, the layers, the city, the kind and the search ride the address.
// Every event and group has an address of its own, and rows open popups over
// the screen. Preview, approved accounts (lib/community/access.ts).

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { CalendarDays, CalendarRange, ChevronRight, ExternalLink, List, MessagesSquare, Search, ShieldCheck, UserRound, Users, Video, X } from 'lucide-react'
import { CitySheet } from '@/components/community/CitySheet'
import { CommunityCalendar } from '@/components/community/CommunityCalendar'
import { FacePile, ReaderAvatar } from '@/components/community/People'
import { ProfileSheet, type ProfileSnapshot } from '@/components/community/ProfileSheet'
import { ReaderPopup } from '@/components/community/ReaderPopup'
import { CommunityMap, type MapFocus } from '@/components/community/CommunityMap'
import { EventPopup, GroupPopup, PostPopup } from '@/components/community/CommunityPopups'
import { GroupMedia, MediaPopup, MediaRow } from '@/components/community/Media'
import { ActionRow, EventRow, GroupRow, KindDot, PostRow, ROW_LINE } from '@/components/community/CommunityRows'
import { CityPhotoCard, MAP_BEHIND, MAP_FRAME, MAP_SEARCH, MapCityButton, SheetHandleButton, mapChip, mapPanel, mapTab } from '@/components/community/MapScreen'
import { HeaderBack } from '@/components/nav/Places'
import { useExamFamily } from '@/components/nav/PlaceCover'
import { LoadingMark } from '@/components/LoadingMark'
import { ShowMore } from '@/components/ShowMore'
import { COVER_GLASS } from '@/components/ui/Cover'
import { PARAMETER } from '@/components/ui/ink'
import { Fold } from '@/components/ui/Fold'
import { ListPanel } from '@/components/ui/ListPanel'
import { OUTLINE_CARD, OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { COMMUNITY_EVENTS } from '@/data/communityEvents'
import { COMMUNITY_PLACES } from '@/data/communityPlaces'
import { useCommunity } from '@/hooks/useCommunity'
import { useCommunityFeed } from '@/hooks/useCommunityFeed'
import { useCommunityMedia } from '@/hooks/useCommunityMedia'
import { useCommunityFollowSync } from '@/hooks/useCommunityFollowSync'
import { useIsCommunityModerator, useOwnCommunityProfile, useReaderPiles } from '@/hooks/useCommunityProfile'
import { useEventGoing, useFollowedReaders, useOwnPresence, useSittingCrowd } from '@/hooks/useCommunityPresence'
import { useCommunityStats } from '@/hooks/useCommunityStats'
import { useAuth } from '@/hooks/useAuth'
import { useBack, usePageLabel } from '@/hooks/useBack'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { usePagedList } from '@/hooks/usePagedList'
import { usePageHead } from '@/hooks/usePageHead'
import { useStopSheet } from '@/hooks/useStopSheet'
import { useStreak } from '@/hooks/useStreak'
import { useWide } from '@/hooks/useWide'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { useExamProgress } from '@/contexts/examProgress'
import { EXAM_ID_TO_LABEL } from '@/lib/examIds'
import { EXAM_BODIES } from '@/lib/questionPublisher'
import { communityAvatar, examShort, pathFromProgress, sittingLabel, sittingOf } from '@/lib/community/profile'
import { groupHighlight } from '@/lib/community/stats'
import { followedEvents, followedGroups, groupEvents, RSVPS } from '@/lib/community/calendar'
import { resolveRsvpFilter, resolveSource } from '@/lib/community/calendarView'
import { FEED_SOURCES } from '@/lib/community/feed'
import { mediaForPlace, placesWithMedia, type MediaFeed } from '@/lib/community/media'
import { conceptNames, studyLinks } from '@/lib/community/studyLinks'
import { countLine, crowdMarks, mapCities, mapMarks } from '@/lib/community/map'
import { cityPhoto, photoCredit } from '@/lib/community/photos'
import {
  cityFromKey,
  cityFromTimeZone,
  cityKey,
  FEED_FILTER_HINT,
  feedEntries,
  feedFilterOptions,
  filterFeed,
  FOLLOW_KINDS,
  followsAnything,
  HUB_TABS,
  inCity,
  itemPath,
  LAYER_LABEL,
  layersParam,
  onlineStrip,
  rankGroups,
  reachWords,
  resolveFeedFilter,
  resolveFollowKind,
  resolveHubTab,
  resolveLayers,
  searchFeed,
  SOON_MONTHS,
  toggleLayer,
  withinMonths,
  type Body,
  type FeedEntry,
  type FollowKind,
  type HubTab,
  type Layers,
} from '@/lib/community/hub'
import { homeCities, localDay, PLACE_KIND_LABEL, type Home, type PlaceLocation } from '@/lib/community/places'
import { eventColour, eventLists, examTopics, groupLists, hostName, hostOf, nextMeeting, type Placed } from '@/lib/community/screen'
import { isTopicId, topicById } from '@/lib/community/topics'
import { quizExamFor } from '@/lib/quizBuilder'
import type { PageHead } from '@/lib/seoHead'
import type { SheetStop } from '@/lib/sheetDrag'
import { supabase } from '@/lib/supabase'
import { YOU_PATH } from '@/lib/you'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { cn } from '@/lib/utils'

const HEAD: PageHead = {
  title: 'Community | Actuarial Notes',
  description: 'Actuarial meetings and groups near you on a map, the readers on your sitting, what you follow, and the profession’s posts, podcasts and videos.',
  noindex: true,
}

const CITIES = homeCities(COMMUNITY_PLACES, COMMUNITY_EVENTS)
const MAP_CITIES = mapCities(COMMUNITY_PLACES, COMMUNITY_EVENTS)
const PLACE_BY_ID = new Map(COMMUNITY_PLACES.map(p => [p.id, p]))
const EVENT_BY_ID = new Map(COMMUNITY_EVENTS.map(e => [e.id, e]))
/** Where each city the map names is, by the city's name alone, which is what a mark carries. */
const CITY_AT = new Map<string, PlaceLocation>()
for (const loc of [...COMMUNITY_PLACES.map(p => p.location), ...COMMUNITY_EVENTS.map(e => (e.virtual ? null : e.location))]) {
  if (loc && !CITY_AT.has(loc.city)) CITY_AT.set(loc.city, loc)
}
const REPLY_LABEL = Object.fromEntries(RSVPS.map(r => [r.value, r.label])) as Record<string, string>
/** Presence blue: other readers, never a verdict (docs/community-makeover.md §2). */
const PRESENCE = '#3b82f6'

type CommunityEvent = (typeof COMMUNITY_EVENTS)[number]
type CommunityPlace = (typeof COMMUNITY_PLACES)[number]
type Hovering = (cities: readonly (string | null)[]) => { onMouseOver: (e: React.MouseEvent<HTMLDivElement>) => void; onMouseLeave: () => void }

/** What is open over the screen: one popup at a time, the last on top. */
type Open =
  | { kind: 'event'; id: string }
  | { kind: 'group'; id: string }
  | { kind: 'post'; id: string }
  | { kind: 'media'; id: string }
  | { kind: 'reader'; handle: string }
  | { kind: 'profile' }
  | { kind: 'city' }

/** An exam's name by its progress key. Exam 6's variants share a key, so it is just Exam 6 here. */
function examName(key: string): string {
  if (key === 'CAS-6') return 'Exam 6'
  return EXAM_ID_TO_LABEL[key] ?? `Exam ${examShort(key)}`
}

/** The browser's time zone, or null. */
function timeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone ?? null
  } catch {
    return null
  }
}

export default function Community() {
  const { topicId, itemKind, itemId } = useParams()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const store = useCommunity()
  const feed = useCommunityFeed()
  const stats = useCommunityStats()
  const focus = useExamInFocus()
  const { user } = useAuth()
  const { progress, targetDates } = useExamProgress()
  const streak = useStreak()
  const own = useOwnCommunityProfile()
  const moderator = useIsCommunityModerator()
  const presence = useOwnPresence()
  const back = useBack({ to: YOU_PATH, label: 'You' })
  useCommunityFollowSync()
  usePageHead(HEAD)
  usePageLabel('Community')

  // "Now" is read once per mount, so the lists don't re-sort under the reader's finger.
  const [now] = useState(() => new Date())
  const today = localDay(now)
  const signedIn = !!user

  // The popups: a row of the page opens one on its own, a row inside a popup lays the next over it.
  const [stack, setStack] = useState<Open[]>(() =>
    itemKind === 'event' && itemId && EVENT_BY_ID.has(itemId) ? [{ kind: 'event', id: itemId }]
    : itemKind === 'group' && itemId && PLACE_BY_ID.has(itemId) ? [{ kind: 'group', id: itemId }]
    : [],
  )
  const open: Open | null = stack.length > 0 ? stack[stack.length - 1] : null
  const setOpen = (o: Open | null) => setStack(o ? [o] : [])
  const push = (o: Open) => setStack(s => [...s, o])
  // An item's own address opened the popup: closing it leaves the screen at /community.
  const closeAll = () => {
    setStack([])
    if (itemKind) navigate({ pathname: '/community', search: params.toString() }, { replace: true })
  }

  // ---------------------------------------------------------------- the city

  // The city chosen, else the one the account kept, else a guess from the time zone.
  const kept = cityFromKey(user?.user_metadata?.community_city, CITIES)
  const guessed = useMemo(() => cityFromTimeZone(timeZone(), CITIES), [])
  const { radiusKm } = store
  const home: Home | null = store.home ?? kept ?? guessed
  const homeGuessed = !store.home && !kept && !!guessed
  const examKey = focus.activeKey
  const sitting = examKey ? sittingOf(targetDates[examKey]) : null
  const chooseHome = (h: Home, opts?: { keepReach?: boolean }) => {
    store.setHome(h, opts)
    if (user && user.user_metadata?.community_city !== cityKey(h)) void supabase.auth.updateUser({ data: { community_city: cityKey(h) } })
    // A reader counted on the map moves with their city.
    if (presence.cityKey && examKey && presence.cityKey !== cityKey(h)) void presence.set({ cityKey: cityKey(h), examKey, sitting })
  }

  // ---------------------------------------------------------------- the sheet

  // On a phone the list is a sheet over the globe's foot, at one of three stops, as in Jobs.
  const wide = useWide()
  const family = useExamFamily()
  const [sheet, setSheet] = useState<SheetStop>(() => (resolveHubTab(params.get('tab'), store.tab) === 'feed' ? 'full' : 'half'))
  const frameRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const toTop = () => listRef.current?.scrollTo({ top: 0 })

  // ---------------------------------------------------------------- the address

  const oldTab = params.get('tab')
  const tab = resolveHubTab(oldTab, store.tab)
  const layers = resolveLayers(params.get('layers'), oldTab, store.layers)
  const soon = store.soon
  const at = params.get('at')
  const onlineOnly = params.get('online') === '1' && !at
  const query = params.get('q') ?? ''
  const mine = useMemo(() => {
    const keys = focus.exams.map(s => wikiExamIdToProgressKey(s.examId))
    if (examKey) keys.unshift(examKey)
    return examTopics(keys)
  }, [focus.exams, examKey])
  const feedFilter = resolveFeedFilter(params.get('feed') ?? params.get('media'), store.feed, mine)

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }
  const chooseTab = (t: HubTab, extra: Record<string, string | null> = {}) => {
    store.setTab(t)
    set({ tab: t, kind: null, cal: null, rsvp: null, view: null, ...extra })
    // Nothing of the Feed is on the globe, so it is read on a full sheet; coming back, the globe is seen again.
    setSheet(now => (t === 'feed' ? 'full' : tab === 'feed' || now === 'peek' ? 'half' : now))
    toTop()
  }
  const chooseLayers = (l: Layers) => {
    const p = layersParam(l)
    store.setLayers(p)
    set({ layers: p, tab: 'nearby' })
    toTop()
  }
  const chooseFeedFilter = (f: string) => {
    store.setFeed(f)
    set({ feed: f, topic: null, media: null })
    toTop()
  }

  // ---------------------------------------------------------------- what the screen holds

  const media = useCommunityMedia(tab === 'feed' || tab === 'following' || open?.kind === 'group' || open?.kind === 'media')
  const crowd = useSittingCrowd(examKey, sitting, layers.sitting && signedIn, presence.version)
  const followed = useFollowedReaders(signedIn)
  const events = useMemo(() => eventLists(COMMUNITY_EVENTS, today, home, radiusKm), [today, home, radiusKm])
  const groups = useMemo(() => groupLists(COMMUNITY_PLACES, home, radiusKm), [home, radiusKm])
  const body: Body | null = examKey ? ((EXAM_BODIES[examKey] as Body | undefined) ?? null) : null
  const months = soon ? SOON_MONTHS : null
  const nearEvents = layers.events ? inCity(withinMonths(events.near, today, months), at) : []
  const nearGroups = layers.groups ? inCity(rankGroups(groups.near, body), at) : []
  const onlineEvents = layers.events && !at ? withinMonths(events.online, today, months) : []
  const onlineGroups = layers.groups && !at ? onlineStrip(groups.online) : []
  const fartherEvents = layers.events && !at ? withinMonths(events.farther, today, months) : []
  const followingEvents = useMemo(() => followedEvents(store.follows, COMMUNITY_EVENTS, COMMUNITY_PLACES, today), [store.follows, today])
  const followingGroups = useMemo(() => followedGroups(store.follows, COMMUNITY_PLACES), [store.follows])
  const followedFeeds = media.feeds.filter(f => store.feeds.includes(f.id))
  const counts = {
    events: followingEvents.length,
    groups: followingGroups.length,
    people: followed.readers.length,
    feeds: store.feeds.length,
  }
  const followKind = resolveFollowKind(params.get('kind'), counts)
  const followView = params.get('view') === 'month' ? 'month' : 'list'
  const { syllabi } = useWikiSyllabus()
  const names = useMemo(() => conceptNames(syllabi), [syllabi])
  const entries = useMemo(
    () => searchFeed(filterFeed(feedEntries(feed.posts, media.items), feedFilter, mine, store.feeds), query, media.feeds),
    [feed.posts, media.items, media.feeds, feedFilter, mine, store.feeds, query],
  )
  const going = useEventGoing(open?.kind === 'event' ? [open.id] : [], signedIn)
  const eventPiles = useReaderPiles('event', open?.kind === 'event' ? [open.id] : [], signedIn)
  const groupPiles = useReaderPiles('group', open?.kind === 'group' ? [open.id] : [], signedIn)

  // ---------------------------------------------------------------- the map

  const [hover, setHover] = useState<string | null>(null)
  const marks = useMemo(
    () =>
      mapMarks([
        ...(layers.events ? withinMonths(events.near, today, months).map(n => (n.item.virtual ? null : n.item.location)) : []),
        ...(layers.groups ? groups.near.map(n => n.item.location) : []),
      ]),
    [layers.events, layers.groups, events.near, groups.near, today, months],
  )
  const crowdOnMap = useMemo(() => (layers.sitting ? crowdMarks(crowd.cities, MAP_CITIES) : []), [layers.sitting, crowd.cities])
  const what = layers.events && layers.groups ? 'both' : layers.events ? 'events' : 'groups'
  // A city tapped on the map: the map turns to it, its photo comes up, and Nearby's lists are its own.
  const [photoClosed, setPhotoClosed] = useState(false)
  const pickMark = (label: string) => {
    store.setTab('nearby')
    setPhotoClosed(false)
    set({ at: label, online: null, tab: 'nearby', kind: null, view: null })
    setSheet(now => (now === 'peek' ? 'half' : now))
    toTop()
  }
  const leaveCity = () => {
    set({ at: null })
    toTop()
  }
  const atLoc = at && tab === 'nearby' ? CITY_AT.get(at) ?? null : null
  const mapFocus = useMemo<MapFocus | null>(() => (atLoc ? { lat: atLoc.lat, lng: atLoc.lng, label: atLoc.city } : null), [atLoc])
  const photo = atLoc && !photoClosed ? cityPhoto(atLoc) : null
  const online = (layers.events ? withinMonths(events.online, today, months).length : 0) + (layers.groups ? groups.online.length : 0)
  const foot = useStopSheet({
    enabled: !wide, frame: frameRef, panel: panelRef, behind: mapRef, top: titleRef, stop: sheet, onStop: setSheet, content: tab,
  })
  // The list a tab was left at is another list's place: each opens at its top.
  useLayoutEffect(() => { listRef.current?.scrollTo({ top: 0 }) }, [tab])
  const sittingName = examKey ? [examName(examKey), sittingLabel(sitting)].filter(Boolean).join(', ') : ''

  // ---------------------------------------------------------------- the reader's profile

  const snapshot = useMemo<ProfileSnapshot>(
    () => ({
      avatar: communityAvatar(user?.user_metadata?.avatar_url as string | undefined),
      examKey,
      sitting,
      city: home?.label ?? null,
      path: pathFromProgress(progress),
      streak: streak.currentStreak || null,
    }),
    [user, examKey, sitting, home, progress, streak.currentStreak],
  )
  const pileFor = (pile: (typeof eventPiles)[string] | undefined, verb: string) =>
    pile ? <FacePile pile={pile} verb={verb} selfHandle={own.profile?.live ? own.profile.handle : null} onOpenReader={handle => push({ kind: 'reader', handle })} /> : null

  // An old topic page's address opens the Feed searched for it.
  if (topicId) {
    const topic = isTopicId(topicId) ? topicById(topicId) : null
    return <Navigate to={topic ? `/community?tab=feed&feed=all&q=${encodeURIComponent(topic.label)}` : '/community'} replace />
  }

  // ---------------------------------------------------------------- rows

  const eventRow = ({ item, km }: Placed<CommunityEvent>) => (
    <EventRow
      key={item.id}
      event={item}
      km={km}
      host={hostName(item, COMMUNITY_PLACES)}
      colour={eventColour(item, COMMUNITY_PLACES)?.colour ?? null}
      today={today}
      reply={REPLY_LABEL[store.follows.rsvp[item.id]] ?? null}
      onOpen={() => setOpen({ kind: 'event', id: item.id })}
    />
  )
  const groupRow = ({ item, km }: Placed<CommunityPlace>) => (
    <GroupRow
      key={item.id}
      place={item}
      kind={PLACE_KIND_LABEL[item.kind]}
      km={km}
      highlight={groupHighlight(stats.groups[item.id], now)}
      onOpen={() => setOpen({ kind: 'group', id: item.id })}
    />
  )
  // A row pointed at rings its city on the map: the panel's rows, by index, to their cities.
  const hovering: Hovering = cities => ({
    onMouseOver: e => {
      const panel = e.currentTarget.firstElementChild
      const row = panel ? [...panel.children].findIndex(c => c.contains(e.target as Node)) : -1
      setHover(row >= 0 ? (cities[row] ?? null) : null)
    },
    onMouseLeave: () => setHover(null),
  })
  // A group's calendar, from its popup: Following's events as a month, on its meetings.
  const viewCalendar = (id: string) => {
    setStack([])
    chooseTab('following', { kind: 'events', view: 'month', cal: id })
  }
  const popupMap = (loc: { lat: number; lng: number; city: string } | null, mapWhat: 'events' | 'groups') =>
    loc ? (
      <CommunityMap cities={MAP_CITIES} home={home} radiusKm={radiusKm} marks={[]} what={mapWhat} onPickCity={chooseHome} focus={{ lat: loc.lat, lng: loc.lng, label: loc.city }} />
    ) : undefined

  const under = stack.length > 1 ? stack[stack.length - 2] : null
  const underTitle = !under ? null
    : under.kind === 'event' ? EVENT_BY_ID.get(under.id)?.title
    : under.kind === 'group' ? PLACE_BY_ID.get(under.id)?.name
    : under.kind === 'reader' ? under.handle
    : under.kind === 'media' ? media.items.find(i => i.id === under.id)?.title
    : under.kind === 'post' ? feed.posts.find(p => p.id === under.id)?.title
    : null
  const popupBack = under ? { label: underTitle ?? 'Back', onBack: () => setStack(s => s.slice(0, -1)) } : undefined
  const homeCountry = home ? home.country ?? CITIES.find(c => c.label === home.label)?.country ?? null : null
  const homeCity = home?.label.split(',')[0] ?? ''
  const nearCount = nearEvents.length + nearGroups.length

  const head = (
    <div className={cn('flex shrink-0 flex-col gap-2.5 px-3 pb-3', wide ? 'pt-4' : 'pt-1')} data-sheet-head>
      <div role="tablist" aria-label="Show" className="-mx-1 flex min-w-0 gap-1 overflow-x-auto px-1 [scrollbar-width:none]">
        {HUB_TABS.map(t => (
          <button key={t.value} type="button" role="tab" aria-selected={t.value === tab} data-sound="tick" onClick={() => chooseTab(t.value)} className={mapTab(t.value === tab)}>
            {t.label}
            {t.value === 'following' && followsAnything(counts) && <span className="tabular-nums">{counts.events + counts.groups + counts.people + counts.feeds}</span>}
          </button>
        ))}
      </div>
      {tab === 'nearby' && (
        <ChipScroll label="On the map" role="group" testId="community-layers">
          {(Object.keys(LAYER_LABEL) as (keyof Layers)[])
            .filter(k => k !== 'sitting' || (signedIn && !!examKey))
            .map(k => (
              <button key={k} type="button" aria-pressed={layers[k]} onClick={() => chooseLayers(toggleLayer(layers, k))} className={mapChip(layers[k])} data-testid={`community-layer-${k}`}>
                {k === 'sitting' ? <KindDot colour={PRESENCE} /> : k === 'events' ? <CalendarDays className="h-4 w-4" aria-hidden /> : <Users className="h-4 w-4" aria-hidden />}
                {LAYER_LABEL[k]}
              </button>
            ))}
          {(online > 0 || onlineOnly) && (
            <button
              type="button"
              aria-pressed={onlineOnly}
              onClick={() => {
                set({ online: onlineOnly ? null : '1', at: null })
                toTop()
              }}
              className={mapChip(onlineOnly)}
              data-testid="community-online-only"
            >
              <Video className="h-4 w-4" aria-hidden />
              Online <span className="tabular-nums">{online}</span>
            </button>
          )}
          {layers.events && (
            <button type="button" aria-pressed={soon} onClick={() => store.setSoon(!soon)} className={mapChip(soon)} data-testid="community-soon">
              <CalendarRange className="h-4 w-4" aria-hidden />
              Next {SOON_MONTHS} months
            </button>
          )}
        </ChipScroll>
      )}
      {tab === 'following' && (
        <ChipScroll label="Following" role="radiogroup" testId="community-follow-kinds" chosen={followKind}>
          {FOLLOW_KINDS.map(k => (
            <button
              key={k.value}
              type="button"
              role="radio"
              aria-checked={k.value === followKind}
              onClick={() => {
                set({ kind: k.value, view: null })
                toTop()
              }}
              className={mapChip(k.value === followKind)}
              data-testid={`community-follow-${k.value}`}
            >
              {k.label} <span className="tabular-nums">{counts[k.value]}</span>
            </button>
          ))}
        </ChipScroll>
      )}
      {tab === 'feed' && <ChipRow label="Show" options={feedFilterOptions(mine)} value={feedFilter} onChoose={chooseFeedFilter} testId="community-feed-filter" />}
    </div>
  )

  const panel = (
    <aside ref={panelRef} aria-label="Community list" className={mapPanel(wide)} data-testid="community-sheet" data-sheet={wide ? undefined : sheet} data-no-swipe>
      {!wide && <SheetHandleButton sheet={sheet} onPress={() => setSheet(s => (s === 'half' ? 'full' : 'half'))} testId="community-sheet-handle" />}
      {head}
      <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-sheet-scroll data-testid="community-list">
        <div role="tabpanel" className="flex flex-col gap-5 px-3 pb-6">
          {tab === 'nearby' && (
            <>
              {onlineOnly ? null : home || at ? (
                <section className="flex flex-col gap-3" aria-label={at ? `In ${at}` : `Near ${home!.label}`}>
                  <div className="flex items-center justify-between gap-3 px-1">
                    <div className="min-w-0">
                      <h2 className="truncate text-title font-bold leading-tight">{at ?? `Near ${homeCity}`}</h2>
                      {at ? (
                        <p className="text-footnote">{nearCount > 0 ? countLine(nearCount, nearEvents.length === 0 ? 'groups' : nearGroups.length === 0 ? 'events' : 'both') : 'Nothing listed here'}</p>
                      ) : homeGuessed ? (
                        <p className="text-footnote" data-testid="community-city-guessed">Guessed from your time zone</p>
                      ) : null}
                    </div>
                    {at ? (
                      <button type="button" onClick={leaveCity} className={mapChip(false)} data-testid="community-at-clear">Every city</button>
                    ) : (
                      <button type="button" onClick={() => setOpen({ kind: 'city' })} className={cn(PARAMETER, 'h-11 shrink-0 text-subhead')} data-testid="community-reach" aria-label={`${reachWords(radiusKm)}. Change how far`}>
                        {reachWords(radiusKm)}
                      </button>
                    )}
                  </div>
                  {layers.sitting && signedIn && examKey && !at && (
                    <SittingLine total={crowd.total} exam={sittingName} counted={!!presence.cityKey} onCount={() => setOpen({ kind: 'city' })} />
                  )}
                  {layers.events && (!at || nearEvents.length > 0) && (
                    <SubList
                      title="Events"
                      rows={nearEvents.map(eventRow)}
                      cities={nearEvents.map(n => n.item.location?.city ?? null)}
                      hovering={hovering}
                      empty={soon ? 'Nothing in person in the next three months within this distance.' : 'Nothing in person within this distance.'}
                    />
                  )}
                  {layers.groups && (!at || nearGroups.length > 0) && (
                    <PagedGroups
                      title="Groups"
                      rows={nearGroups}
                      pageKey={`community-near-${home?.label ?? ''}-${radiusKm}-${at ?? ''}`}
                      row={groupRow}
                      hovering={hovering}
                      empty="No group within this distance. Change how far to look."
                    />
                  )}
                </section>
              ) : (
                <AskCity onChoose={() => setOpen({ kind: 'city' })} />
              )}

              {(onlineEvents.length > 0 || onlineGroups.length > 0) && (
                <section className="flex flex-col gap-3" aria-label="Online">
                  <h2 className="px-1 text-title font-bold leading-tight">Online</h2>
                  {onlineEvents.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <SubHeading title="Events" count={onlineEvents.length} />
                      <ListPanel>{onlineEvents.map(eventRow)}</ListPanel>
                    </div>
                  )}
                  {onlineGroups.length > 0 && <PagedGroups title="Groups" rows={onlineGroups} pageKey="community-online-groups" row={groupRow} empty="" />}
                </section>
              )}
              {!onlineOnly && fartherEvents.length > 0 && (
                <FoldRow title={home ? 'Events farther away' : 'Events in person'} count={fartherEvents.length}>
                  <ListPanel>{fartherEvents.map(eventRow)}</ListPanel>
                </FoldRow>
              )}
              {!onlineOnly && layers.groups && !at && groups.elsewhere.length > 0 && (
                <FoldRow title={home ? 'Groups everywhere else' : 'Groups in person and national'} count={groups.elsewhere.length}>
                  <PagedGroups rows={rankGroups(groups.elsewhere, body)} pageKey="community-elsewhere" row={groupRow} empty="" />
                </FoldRow>
              )}
            </>
          )}

          {tab === 'following' && (
            <>
              <FollowingList
                kind={followKind}
                view={followView}
                onView={v => set({ view: v === 'month' ? 'month' : null })}
                events={followingEvents.map(f => f.event)}
                eventRow={e => eventRow({ item: e, km: null })}
                onStopEvent={id => store.setRsvp(id, null)}
                groups={followingGroups}
                groupRow={g => groupRow({ item: g, km: null })}
                onStopGroup={id => store.toggleGroup(id)}
                readers={followed}
                signedIn={signedIn}
                onOpenReader={handle => setOpen({ kind: 'reader', handle })}
                onProfile={() => setOpen({ kind: 'profile' })}
                profileLive={!!own.profile?.live}
                feeds={followedFeeds}
                feedsLoading={media.status !== 'ready' && media.status !== 'unavailable' && store.feeds.length > 0}
                onStopFeed={id => store.toggleFeed(id)}
                onFindFeeds={() => {
                  store.setFeed('watch')
                  chooseTab('feed', { feed: 'watch' })
                }}
                onFindNearby={() => chooseTab('nearby')}
                month={
                  <CommunityCalendar
                    key={params.get('cal') ?? 'mine'}
                    source={resolveSource(params.get('cal'), store.follows, COMMUNITY_PLACES)}
                    rsvp={resolveRsvpFilter(params.get('rsvp'))}
                    follows={store.follows}
                    events={COMMUNITY_EVENTS}
                    places={COMMUNITY_PLACES}
                    today={today}
                    hostName={e => hostName(e, COMMUNITY_PLACES)}
                    onSource={v => set({ cal: v === 'mine' ? null : v })}
                    onRsvp={v => set({ rsvp: v === 'any' ? null : v })}
                    onOpenEvent={id => setOpen({ kind: 'event', id })}
                    chipRow={props => <ChipRow {...props} />}
                  />
                }
              />
              {moderator && (
                <ListPanel>
                  <ActionRow icon={ShieldCheck} title="Reports and hidden profiles" onClick={() => navigate('/community/moderate')} testId="community-moderate-link" />
                </ListPanel>
              )}
            </>
          )}

          {tab === 'feed' && (
            <>
              <label className="relative block">
                <span className="sr-only">Search the feed</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={e => set({ q: e.target.value || null })}
                  onFocus={() => setSheet('full')}
                  placeholder="Search posts, episodes and videos"
                  data-testid="community-feed-search"
                  className={MAP_SEARCH}
                />
              </label>
              <FeedList
                entries={entries}
                pageKey={`community-feed-${feedFilter}-${query}`}
                loading={feed.status === 'loading' && media.status !== 'ready'}
                unavailable={feed.status === 'unavailable' && media.status === 'unavailable'}
                hint={FEED_FILTER_HINT[feedFilter]}
                onAll={() => chooseFeedFilter('all')}
                now={now}
                feeds={media.feeds}
                onOpen={e => setOpen(e.kind === 'post' ? { kind: 'post', id: e.post.id } : { kind: 'media', id: e.item.id })}
              />
              <ListPanel>
                <ActionRow icon={MessagesSquare} title={`More on ${FEED_SOURCES.reddit.name}`} href={FEED_SOURCES.reddit.home} />
              </ListPanel>
            </>
          )}
        </div>
      </div>
    </aside>
  )

  return (
    <div ref={frameRef} className={cn(MAP_FRAME, family.className)} style={{ ...family.style, bottom: 'var(--place-bar-height, 0px)' }} data-testid="community">
      {/* On a phone the globe is the whole screen, under the sheet; what floats over its foot stands on the sheet's edge (`--sheet-foot`). */}
      <div ref={mapRef} className={MAP_BEHIND}>
        <CommunityMap
          cities={MAP_CITIES}
          home={home}
          radiusKm={radiusKm}
          marks={marks}
          what={what}
          crowd={crowdOnMap}
          selected={at ?? hover}
          onPickMark={pickMark}
          onPickCity={h => chooseHome(h)}
          focus={mapFocus}
          onClearFocus={leaveCity}
          card={photo && at ? { content: <CityPhotoCard key={at} photo={photo} credit={photoCredit(photo)} city={at} onClose={() => setPhotoClosed(true)} testId="community-city-photo" />, top: wide ? 16 : 106, maxWidth: wide ? 340 : 440 } : null}
          foot={foot}
          controlsClassName="bottom-[calc(var(--sheet-foot,0px)+10px)]"
          backClassName={wide ? undefined : 'left-5 top-[calc(max(12px,env(safe-area-inset-top))+48px)] h-10 text-[15px]'}
          glass
          className="h-full rounded-none border-0 sm:h-full"
        />

        {/* Top left, over the globe: the way back and the title, then the reader's city. While the globe is on one city its own Back takes the city's place on a phone, and stands above the title on a wide screen. */}
        <div className={cn('pointer-events-none absolute left-0 top-0 flex flex-col items-start gap-1 px-5', mapFocus && wide ? 'pt-[max(56px,calc(env(safe-area-inset-top)+44px))]' : 'pt-[max(12px,env(safe-area-inset-top))]')}>
          <div ref={titleRef} className="pointer-events-auto flex items-center gap-1">
            <HeaderBack back={back} restoreScroll testId="community-back" />
            <h1 className="text-figure font-bold leading-none">Community</h1>
            <span className={cn(COVER_GLASS, 'ml-1.5 rounded-full px-2 text-footnote font-semibold leading-[22px]')}>Preview</span>
          </div>
          <MapCityButton city={home?.label ?? null} country={homeCountry} onClick={() => setOpen({ kind: 'city' })} className={mapFocus && !wide ? 'invisible' : undefined} testId="community-city-button" />
        </div>

        {/* On the globe: how many readers are on the reader's own sitting, and what a blue dot is. */}
        {layers.sitting && signedIn && examKey && crowd.total != null && (
          <span className="pointer-events-none absolute bottom-[calc(var(--sheet-foot,0px)+12px)] left-4 flex items-center gap-1.5 whitespace-nowrap text-sm font-medium" data-testid="community-sitting-total">
            <KindDot colour={PRESENCE} />
            {crowd.total} on {sittingName}
          </span>
        )}
      </div>

      {panel}

      {open?.kind === 'city' && (
        <CitySheet
          cities={CITIES}
          home={home}
          radiusKm={radiusKm}
          onHome={chooseHome}
          onRadius={store.setRadius}
          counted={
            signedIn && examKey && home
              ? {
                  on: !!presence.cityKey,
                  examName: sittingName,
                  onChange: on => void presence.set(on ? { cityKey: cityKey(home), examKey, sitting } : null),
                }
              : undefined
          }
          onClose={() => setOpen(null)}
        />
      )}
      {open?.kind === 'event' && EVENT_BY_ID.get(open.id) && (() => {
        const event = EVENT_BY_ID.get(open.id)!
        const host = hostOf(event, COMMUNITY_PLACES)
        const km = [...events.near, ...events.farther].find(n => n.item.id === event.id)?.km ?? null
        return (
          <EventPopup
            key={event.id}
            event={event}
            host={host}
            home={home}
            km={km}
            today={today}
            reply={store.follows.rsvp[event.id] ?? null}
            onReply={r => store.setRsvp(event.id, r)}
            onOpenHost={() => host && push({ kind: 'group', id: host.id })}
            map={event.virtual ? undefined : popupMap(event.location, 'events')}
            people={pileFor(eventPiles[event.id], 'going')}
            going={going[event.id] ?? null}
            link={itemPath('event', event.id)}
            back={popupBack}
            onClose={closeAll}
          />
        )
      })()}
      {open?.kind === 'group' && PLACE_BY_ID.get(open.id) && (() => {
        const place = PLACE_BY_ID.get(open.id)!
        const next = nextMeeting(place, COMMUNITY_EVENTS, today)
        return (
          <GroupPopup
            key={place.id}
            place={place}
            next={next}
            stats={stats.groups[place.id]}
            now={now}
            following={store.follows.groups.includes(place.id)}
            onFollow={() => store.toggleGroup(place.id)}
            meetings={groupEvents(place, COMMUNITY_EVENTS, today)}
            onOpenNext={() => next && push({ kind: 'event', id: next.id })}
            map={popupMap(place.location, 'groups')}
            onViewCalendar={() => viewCalendar(place.id)}
            people={pileFor(groupPiles[place.id], 'following')}
            media={
              placesWithMedia(media.feeds).has(place.id) && (
                <GroupMedia items={mediaForPlace(media, place.id)} feeds={media.feeds} now={now} onOpen={id => push({ kind: 'media', id })} />
              )
            }
            link={itemPath('group', place.id)}
            back={popupBack}
            onClose={closeAll}
          />
        )
      })()}
      {open?.kind === 'reader' && (
        <ReaderPopup
          key={open.handle}
          handle={open.handle}
          examName={examName}
          eventTitle={id => EVENT_BY_ID.get(id)?.title ?? null}
          groupName={id => PLACE_BY_ID.get(id)?.name ?? null}
          onOpenEvent={id => push({ kind: 'event', id })}
          onOpenGroup={id => push({ kind: 'group', id })}
          onEditOwn={() => setOpen({ kind: 'profile' })}
          onBlocked={() => void followed.reload()}
          back={popupBack}
          onClose={() => {
            closeAll()
            void followed.reload()
          }}
        />
      )}
      {open?.kind === 'profile' && (
        <ProfileSheet
          own={own.profile}
          snapshot={snapshot}
          examName={examName}
          onSave={own.save}
          onPause={own.pause}
          onDelete={own.remove}
          onClose={() => setOpen(null)}
        />
      )}
      {open?.kind === 'media' && (() => {
        const item = media.items.find(i => i.id === open.id)
        if (!item) return null
        const itemFeed = media.feeds.find(f => f.id === item.feed)
        const place = itemFeed?.place ? PLACE_BY_ID.get(itemFeed.place) : undefined
        return (
          <MediaPopup
            key={item.id}
            item={item}
            feed={itemFeed}
            now={now}
            asOf={media.asOf}
            placeName={place ? (place.short ?? place.name) : null}
            onOpenPlace={place ? () => push({ kind: 'group', id: place.id }) : undefined}
            following={store.feeds.includes(item.feed)}
            onFollow={() => store.toggleFeed(item.feed)}
            back={popupBack}
            onClose={closeAll}
          />
        )
      })()}
      {open?.kind === 'post' && (() => {
        const post = feed.posts.find(p => p.id === open.id)
        if (!post) return null
        const links = studyLinks(post, syllabi, names, focus.exams.map(x => x.examId), bank => !!quizExamFor(bank))
        return <PostPopup post={post} now={now} links={links} onClose={closeAll} />
      })()}
    </div>
  )
}

// ---------------------------------------------------------------- pieces

/** The readers on the reader's sitting, under the city: how many, or how to be counted. */
function SittingLine({ total, exam, counted, onCount }: { total: number | null; exam: string; counted: boolean; onCount: () => void }) {
  return (
    <div className={cn(OUTLINE_TILE, 'flex items-center gap-2.5 px-4 py-3 text-subhead')} data-testid="community-sitting-line">
      <KindDot colour={PRESENCE} />
      <span className="min-w-0 flex-1">
        {total != null ? (
          <>
            <span className="font-bold tabular-nums">{total} readers</span> counted on {exam}
          </>
        ) : (
          <>Fewer than three readers counted on {exam} so far</>
        )}
      </span>
      {!counted && (
        <button type="button" onClick={onCount} className="shrink-0 text-sm font-bold underline underline-offset-2" data-testid="community-count-me-open">
          Count me
        </button>
      )}
    </div>
  )
}

function SubHeading({ title, count }: { title: string; count: number }) {
  return (
    <h3 className="flex items-baseline gap-1.5 px-1 text-subhead font-bold">
      {title}
      <span className="font-semibold tabular-nums">{count}</span>
    </h3>
  )
}

/** A list under the city, its rows ringing their city on the map when pointed at. */
function SubList({ title, rows, cities, hovering, empty }: { title: string; rows: ReactNode[]; cities: readonly (string | null)[]; hovering: Hovering; empty: string }) {
  return (
    <div className="flex flex-col gap-2" data-testid={`community-near-${title.toLowerCase()}`}>
      <SubHeading title={title} count={rows.length} />
      {rows.length ? (
        <div {...hovering(cities)}>
          <ListPanel>{rows}</ListPanel>
        </div>
      ) : (
        <Empty>{empty}</Empty>
      )}
    </div>
  )
}

/** Groups a page at a time: there are many. */
function PagedGroups({
  title,
  rows,
  pageKey,
  row,
  hovering,
  empty,
}: {
  title?: string
  rows: readonly Placed<CommunityPlace>[]
  pageKey: string
  row: (p: Placed<CommunityPlace>) => ReactNode
  hovering?: Hovering
  empty: string
}) {
  const paged = usePagedList(rows, pageKey)
  const panel = <ListPanel>{paged.shown.map(row)}</ListPanel>
  return (
    <div className="flex flex-col gap-2" data-testid="community-groups">
      {title && <SubHeading title={title} count={rows.length} />}
      {rows.length === 0 ? (
        empty && <Empty>{empty}</Empty>
      ) : hovering ? (
        <div {...hovering(paged.shown.map(p => p.item.location?.city ?? null))}>{panel}</div>
      ) : (
        panel
      )}
      {paged.remaining > 0 && <ShowMore nextSize={paged.nextSize} remaining={paged.remaining} noun="groups" onShowMore={paged.showMore} />}
    </div>
  )
}

/** A followed row with its way to stop following, in place. */
function Followed({ label, onStop, leadingInset = false, children }: { label: string; onStop: () => void; leadingInset?: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        'relative flex items-stretch [&>*:first-child]:min-w-0 [&>*:first-child]:flex-1 [&>*:first-child]:before:hidden',
        ROW_LINE,
        leadingInset ? 'before:left-[76px]' : 'before:left-4',
      )}
    >
      {children}
      <button
        type="button"
        onClick={onStop}
        aria-label={`Stop following ${label}`}
        title="Stop following"
        data-testid="community-unfollow"
        className="flex w-12 shrink-0 items-center justify-center hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <X className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden />
      </button>
    </div>
  )
}

const FEED_KIND_WORD: Record<MediaFeed['kind'], string> = { podcast: 'Podcast', video: 'YouTube channel', article: 'Magazine' }

/** The Following tab under its four counts: the one kind chosen. */
function FollowingList(props: {
  kind: FollowKind
  view: 'list' | 'month'
  onView: (v: 'list' | 'month') => void
  events: readonly CommunityEvent[]
  eventRow: (e: CommunityEvent) => ReactNode
  onStopEvent: (id: string) => void
  groups: readonly CommunityPlace[]
  groupRow: (g: CommunityPlace) => ReactNode
  onStopGroup: (id: string) => void
  readers: ReturnType<typeof useFollowedReaders>
  signedIn: boolean
  onOpenReader: (handle: string) => void
  onProfile: () => void
  profileLive: boolean
  feeds: readonly MediaFeed[]
  feedsLoading: boolean
  onStopFeed: (id: string) => void
  onFindFeeds: () => void
  onFindNearby: () => void
  month: ReactNode
}) {
  const { kind } = props
  if (kind === 'events') {
    return (
      <section className="flex flex-col gap-3" aria-label="Events you follow">
        <div data-testid="community-follow-view">
          <SegmentedControl
            label="Show as"
            value={props.view}
            onChange={props.onView}
            size="md"
            className="surface-card rounded-full p-1"
            options={[
              { value: 'list', label: <><List className="h-4 w-4" strokeWidth={2.5} aria-hidden />List</>, ariaLabel: 'List' },
              { value: 'month', label: <><CalendarDays className="h-4 w-4" strokeWidth={2.5} aria-hidden />Month</>, ariaLabel: 'Month' },
            ]}
          />
        </div>
        {props.view === 'month' ? (
          props.month
        ) : props.events.length ? (
          <>
            <ListPanel>
              {props.events.map(e => (
                <Followed key={e.id} label={e.title} onStop={() => props.onStopEvent(e.id)}>
                  {props.eventRow(e)}
                </Followed>
              ))}
            </ListPanel>
            <p className="px-1 text-footnote leading-normal">The events you replied Going or Interested to, and the meetings of the groups you follow.</p>
          </>
        ) : (
          <EmptyAction action="Find events nearby" onAction={props.onFindNearby}>
            Reply Going or Interested to an event, or follow a group, and its meetings are listed here.
          </EmptyAction>
        )}
      </section>
    )
  }
  if (kind === 'groups') {
    return props.groups.length ? (
      <ListPanel>
        {props.groups.map(g => (
          <Followed key={g.id} label={g.name} onStop={() => props.onStopGroup(g.id)} leadingInset>
            {props.groupRow(g)}
          </Followed>
        ))}
      </ListPanel>
    ) : (
      <EmptyAction action="Find groups nearby" onAction={props.onFindNearby}>
        Follow a group from its page and it is listed here, with its meetings under Events.
      </EmptyAction>
    )
  }
  if (kind === 'people') {
    if (!props.signedIn) {
      return (
        <div className="flex flex-col gap-3">
          <Empty>Sign in to follow other readers.</Empty>
          <Link to="/auth" state={{ from: '/community?tab=following&kind=people' }} className={cn(buttonVariants({ size: 'main' }), 'w-full')}>
            Sign in
          </Link>
        </div>
      )
    }
    const { readers } = props
    return (
      <div className="flex flex-col gap-3">
        {readers.status === 'loading' ? (
          <LoadingMark className="flex justify-center py-8" />
        ) : readers.readers.length ? (
          <ListPanel>
            {readers.readers.map(r => (
              <Followed key={r.handle} label={r.handle} onStop={() => void readers.unfollow(r.handle)} leadingInset>
                <button
                  type="button"
                  onClick={() => props.onOpenReader(r.handle)}
                  data-testid="community-followed-reader"
                  className="relative flex w-full items-center gap-3 py-3 pl-4 pr-3 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <ReaderAvatar avatar={r.avatar} size={48} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-body font-semibold leading-snug">{r.handle}</span>
                    <span className="block truncate text-footnote">
                      {[r.examKey ? examName(r.examKey) : null, sittingLabel(r.sitting), r.city].filter(Boolean).join(' · ') || 'Shows no details'}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                </button>
              </Followed>
            ))}
          </ListPanel>
        ) : (
          <Empty>No one yet. Open a reader from the faces on an event or a group, and follow them from their profile.</Empty>
        )}
        <ListPanel>
          <ActionRow icon={UserRound} title={props.profileLive ? 'Your profile' : 'Set up your profile'} onClick={props.onProfile} testId="community-own-profile" />
        </ListPanel>
      </div>
    )
  }
  if (props.feedsLoading) return <LoadingMark className="flex justify-center py-8" />
  return props.feeds.length ? (
    <>
      <ListPanel>
        {props.feeds.map(f => (
          <Followed key={f.id} label={f.title} onStop={() => props.onStopFeed(f.id)}>
            <a
              href={f.home}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="community-followed-feed"
              className="relative flex w-full items-center gap-3 py-3 pl-4 pr-3 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body font-semibold leading-snug">{f.title}</span>
                <span className="block text-footnote">{FEED_KIND_WORD[f.kind]}</span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
            </a>
          </Followed>
        ))}
      </ListPanel>
      <p className="px-1 text-footnote leading-normal">Their new episodes, videos and articles are in the Feed under Your exams.</p>
    </>
  ) : (
    <EmptyAction action="Find podcasts and videos" onAction={props.onFindFeeds}>
      Follow a podcast, channel or magazine from any of its items in the Feed.
    </EmptyAction>
  )
}

/** The Feed: posts and media in one list, a page at a time. */
function FeedList({
  entries,
  pageKey,
  loading,
  unavailable,
  hint,
  onAll,
  now,
  feeds,
  onOpen,
}: {
  entries: readonly FeedEntry[]
  pageKey: string
  loading: boolean
  unavailable: boolean
  hint: string
  onAll: () => void
  now: Date
  feeds: readonly MediaFeed[]
  onOpen: (e: FeedEntry) => void
}) {
  const paged = usePagedList(entries, pageKey)
  if (loading) return <LoadingMark className="flex justify-center py-12" />
  if (unavailable) return <Empty>The feed couldn’t be read just now. The posts are on {FEED_SOURCES.reddit.name} itself.</Empty>
  if (!entries.length) {
    return (
      <Empty>
        {hint}{' '}
        <button type="button" onClick={onAll} className="font-bold underline underline-offset-2">
          Show everything
        </button>
      </Empty>
    )
  }
  return (
    <div className="flex flex-col gap-2" data-testid="community-feed">
      <ListPanel>
        {paged.shown.map(e =>
          e.kind === 'post' ? (
            <PostRow key={e.id} post={e.post} now={now} sort="new" onOpen={() => onOpen(e)} />
          ) : (
            <MediaRow key={e.id} item={e.item} feed={feeds.find(f => f.id === e.item.feed)} now={now} onOpen={() => onOpen(e)} />
          ),
        )}
      </ListPanel>
      {paged.remaining > 0 && <ShowMore nextSize={paged.nextSize} remaining={paged.remaining} noun="items" onShowMore={paged.showMore} auto />}
    </div>
  )
}

/** Asked where no city can be guessed and none has been chosen. */
function AskCity({ onChoose }: { onChoose: () => void }) {
  return (
    <section className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-5')} data-testid="community-ask-city">
      <h2 className="text-title font-bold leading-tight">Where are you?</h2>
      <p className="text-[15px] leading-normal">Events and groups are sorted by how far they are from your city. Choose one here, or tap a city on the globe.</p>
      <button type="button" onClick={onChoose} data-testid="community-ask-city-choose" className={cn(buttonVariants({ size: 'main' }), 'w-full')}>
        Choose a city
      </button>
    </section>
  )
}

/** What is out of reach, folded under one row with its count. */
function FoldRow({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  const [unfolded, setUnfolded] = useState(false)
  return (
    <section className="flex flex-col" aria-label={title}>
      <button
        type="button"
        aria-expanded={unfolded}
        onClick={() => setUnfolded(u => !u)}
        className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'flex h-14 w-full items-center justify-between px-4 text-body font-semibold')}
      >
        {title}
        <span className="flex items-center gap-1.5 text-[15px] font-semibold tabular-nums">
          {count}
          <ChevronRight className={cn('h-4 w-4 transition-transform', unfolded && 'rotate-90')} strokeWidth={2.5} aria-hidden />
        </span>
      </button>
      <Fold open={unfolded}><div className="pt-2">{children}</div></Fold>
    </section>
  )
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="px-1 text-subhead leading-normal">{children}</p>
}

function EmptyAction({ action, onAction, children }: { action: string; onAction: () => void; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <Empty>{children}</Empty>
      <button type="button" onClick={onAction} className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full')}>
        {action}
      </button>
    </div>
  )
}

/** A row of chips that scrolls sideways when it is longer than the sheet, the chosen one brought into view. */
function ChipScroll({ label, role, testId, chosen, children }: { label: string; role: 'group' | 'radiogroup'; testId?: string; chosen?: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const on = row.current?.querySelector<HTMLElement>('[aria-checked="true"]')
    const box = row.current
    if (!on || !box) return
    const a = on.getBoundingClientRect()
    const b = box.getBoundingClientRect()
    box.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2)
  }, [chosen])
  return (
    <div ref={row} role={role} aria-label={label} className="-mx-3 flex gap-2 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" data-no-swipe data-testid={testId}>
      {children}
    </div>
  )
}

/** Filter chips, one chosen. */
function ChipRow<V extends string>({ label, options, value, onChoose, testId }: {
  label: string
  options: readonly { value: V; label: string; count?: number; colour?: string }[]
  value: V
  onChoose: (v: V) => void
  testId?: string
}) {
  return (
    <ChipScroll label={label} role="radiogroup" testId={testId} chosen={value}>
      {options.map(o => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChoose(o.value)}
            className={mapChip(on)}
          >
            {o.colour && <KindDot colour={o.colour} />}
            {o.label}
            {o.count !== undefined && <span className="tabular-nums">{o.count}</span>}
          </button>
        )
      })}
    </ChipScroll>
  )
}
