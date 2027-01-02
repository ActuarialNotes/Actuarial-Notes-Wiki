// Community (docs/community.md): where actuaries gather, map first. One map
// fills the screen (on a wide screen, the right of it) and a sheet over it
// carries three tabs, one question each (lib/community/hub.ts):
//
//   Nearby     what is near the reader's city: events, groups and the readers on
//              their own exam and sitting, each a layer of the map and of the list
//              under it. A city on the map narrows the list to it; a row pointed
//              at rings its city.
//   Following  everything the reader follows in one place, counted by kind
//              (events, groups, people, feeds), each stopped in place; the events
//              also as a month (components/community/CommunityCalendar.tsx).
//   Feed       r/actuary's posts and the bodies' podcasts, videos and articles as
//              one list, newest first, opening on the reader's own exams.
//
// A row opens a popup (components/community/CommunityPopups.tsx); an event and
// a group have addresses of their own (`/community/event/<id>`,
// `/community/group/<id>`) that open the screen with the popup up. The city is
// guessed from the browser's time zone until the reader chooses one, and a
// chosen city is kept on the account. A screen of You, opened from the account
// menu's Community row; Preview, approved accounts (lib/community/access.ts).

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, List, MapPin, Search, ShieldCheck, UserRound, X } from 'lucide-react'
import { CitySheet } from '@/components/community/CitySheet'
import { CommunityCalendar } from '@/components/community/CommunityCalendar'
import { FacePile, ReaderAvatar } from '@/components/community/People'
import { ProfileSheet, type ProfileSnapshot } from '@/components/community/ProfileSheet'
import { ReaderPopup } from '@/components/community/ReaderPopup'
import { CommunityMap } from '@/components/community/CommunityMap'
import { EventPopup, GroupPopup, PostPopup } from '@/components/community/CommunityPopups'
import { GroupMedia, MediaPopup, MediaRow } from '@/components/community/Media'
import { EventRow, GroupRow, KindDot, PostRow } from '@/components/community/CommunityRows'
import { LoadingMark } from '@/components/LoadingMark'
import { ShowMore } from '@/components/ShowMore'
import { Fold } from '@/components/ui/Fold'
import { ListPanel } from '@/components/ui/ListPanel'
import { GROUND } from '@/components/ui/OutlineCard'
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
import { useStreak } from '@/hooks/useStreak'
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
import { crowdMarks, mapCities, mapMarks } from '@/lib/community/map'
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
import { homeCities, localDay, PLACE_KIND_LABEL, RADIUS_OPTIONS, type Home } from '@/lib/community/places'
import { eventColour, eventLists, examTopics, groupLists, hostName, hostOf, nextMeeting, type Placed } from '@/lib/community/screen'
import { isTopicId, topicById } from '@/lib/community/topics'
import { quizExamFor } from '@/lib/quizBuilder'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import type { PageHead } from '@/lib/seoHead'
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

  // ---------------------------------------------------------------- the address

  const oldTab = params.get('tab')
  const tab = resolveHubTab(oldTab, store.tab)
  const layers = resolveLayers(params.get('layers'), oldTab, store.layers)
  const soon = store.soon
  const at = params.get('at')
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
  }
  const chooseLayers = (l: Layers) => {
    const p = layersParam(l)
    store.setLayers(p)
    set({ layers: p, tab: 'nearby' })
  }
  const chooseFeedFilter = (f: string) => {
    store.setFeed(f)
    set({ feed: f, topic: null, media: null })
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

  const sheetRef = useRef<HTMLDivElement>(null)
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
  // A city on the map narrows Nearby's lists to it; tapped again, it lets go.
  const pickMark = (label: string) => {
    store.setTab('nearby')
    set({ at: at === label ? null : label, tab: 'nearby', kind: null, view: null })
  }
  const onlineCount = (layers.events ? withinMonths(events.online, today, months).length : 0) + (layers.groups ? groups.online.length : 0)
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
  const reach = radiusKm == null ? 'anywhere' : `within ${RADIUS_OPTIONS.find(o => o.km === radiusKm)?.label ?? `${radiusKm.toLocaleString('en-CA')} km`}`

  return (
    <div className={cn(GROUND, 'min-h-dvh lg:grid lg:grid-cols-[minmax(380px,460px)_1fr] lg:grid-rows-[auto_1fr]')} data-testid="community">
      {/* The top row: the way back to You, the title, Preview. */}
      <div className="flex items-center gap-2 pb-2 pl-2 pr-5 pt-3 lg:col-start-1 lg:row-start-1 lg:pt-6">
        <Link
          to={back.to}
          state={RESTORE_SCROLL}
          onClick={back.onLinkClick}
          aria-label={`Back to ${back.label}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
        </Link>
        <h1 className="min-w-0 flex-1 truncate text-title font-bold">Community</h1>
        <span className="rounded-full border-[1.5px] border-border px-2 text-[13px] font-semibold leading-[22px]">Preview</span>
      </div>

      {/* The map: under the sheet on a phone, the right of the screen on a wide one. */}
      <div className="sticky top-0 z-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-dvh lg:self-start">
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
          controlsClassName="bottom-9 lg:bottom-2.5"
          className="h-[46dvh] rounded-none border-x-0 border-b-0 sm:h-[46dvh] lg:h-dvh lg:border-y-0 lg:border-l"
        />
        <MapEdge
          sitting={layers.sitting && signedIn && examKey && crowd.total != null ? `${crowd.total} on ${sittingName}` : null}
          online={tab === 'nearby' ? onlineCount : 0}
          onOnline={() => {
            if (at) set({ at: null })
            window.setTimeout(() => document.getElementById('community-online')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
          }}
        />
      </div>

      {/* The sheet: pulled up over the map as the page scrolls. */}
      <div
        ref={sheetRef}
        className="relative z-10 -mt-6 flex min-h-[60dvh] flex-col rounded-t-[28px] border-t border-border bg-ground shadow-[0_-8px_24px_rgba(0,0,0,0.06)] lg:col-start-1 lg:row-start-2 lg:mt-0 lg:rounded-none lg:border-0 lg:shadow-none"
        data-testid="community-sheet"
      >
        <div className="sticky top-0 z-20 rounded-t-[28px] bg-ground lg:rounded-none">
          <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-border lg:hidden" aria-hidden />
          <div role="tablist" aria-label="Show" className="flex gap-6 px-5 pt-1" data-pick-slide="none">
            {HUB_TABS.map(t => {
              const on = t.value === tab
              return (
                <button
                  key={t.value}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  data-sound="tick"
                  onClick={() => chooseTab(t.value)}
                  className={cn(
                    'relative h-11 shrink-0 whitespace-nowrap text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                    "after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:content-['']",
                    on ? 'font-bold text-foreground after:bg-foreground' : 'font-semibold text-muted-foreground hover:text-foreground',
                  )}
                >
                  {t.label}
                  {t.value === 'following' && followsAnything(counts) && (
                    <span className="ml-1.5 tabular-nums text-muted-foreground">{counts.events + counts.groups + counts.people + counts.feeds}</span>
                  )}
                </button>
              )
            })}
          </div>
          <div className="h-px bg-border" aria-hidden />
        </div>

        <div role="tabpanel" className="flex flex-col gap-6 px-5 pb-10 pt-4">
          {tab === 'nearby' && (
            <>
              <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="On the map" data-no-swipe data-testid="community-layers">
                {(Object.keys(LAYER_LABEL) as (keyof Layers)[])
                  .filter(k => k !== 'sitting' || (signedIn && !!examKey))
                  .map(k => (
                    <Toggle key={k} on={layers[k]} onClick={() => chooseLayers(toggleLayer(layers, k))} dot={k === 'sitting' ? PRESENCE : undefined} testId={`community-layer-${k}`}>
                      {LAYER_LABEL[k]}
                    </Toggle>
                  ))}
                {layers.events && (
                  <Toggle on={soon} onClick={() => store.setSoon(!soon)} testId="community-soon">
                    Next {SOON_MONTHS} months
                  </Toggle>
                )}
              </div>

              {home ? (
                <section className="flex flex-col gap-2" aria-label={`Near ${home.label}`}>
                  <div className="flex items-end justify-between gap-3">
                    <CityHeading
                      title={`Near ${home.label}`}
                      line={homeGuessed ? 'From your time zone · tap to change' : reach}
                      onClick={() => setOpen({ kind: 'city' })}
                    />
                    {at && (
                      <button
                        type="button"
                        onClick={() => set({ at: null })}
                        data-testid="community-at"
                        aria-label={`Showing ${at} only. Show every city`}
                        className="mb-0.5 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-foreground pl-3.5 pr-2.5 text-sm font-semibold text-ground"
                      >
                        {at}
                        <X className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                      </button>
                    )}
                  </div>
                  {layers.sitting && signedIn && examKey && (
                    <SittingLine total={crowd.total} exam={sittingName} counted={!!presence.cityKey} onCount={() => setOpen({ kind: 'city' })} />
                  )}
                  {layers.events && (
                    <SubList
                      title="Events"
                      rows={nearEvents.map(eventRow)}
                      cities={nearEvents.map(n => n.item.location?.city ?? null)}
                      hovering={hovering}
                      empty={at ? `No event in ${at}${soon ? ' in the next three months' : ''}.` : soon ? 'Nothing in person in the next three months within this distance.' : 'Nothing in person within this distance.'}
                    />
                  )}
                  {layers.groups && (
                    <PagedGroups
                      title="Groups"
                      rows={nearGroups}
                      pageKey={`community-near-${home.label}-${radiusKm}-${at ?? ''}`}
                      row={groupRow}
                      hovering={hovering}
                      empty={at ? `No group meets in ${at}.` : 'No group within this distance. Tap the city to look farther.'}
                    />
                  )}
                </section>
              ) : (
                <AskCity onChoose={() => setOpen({ kind: 'city' })} />
              )}

              {(onlineEvents.length > 0 || onlineGroups.length > 0) && (
                <section id="community-online" className="flex scroll-mt-16 flex-col gap-2" aria-label="Online">
                  <h2 className="flex items-baseline justify-between gap-3 text-[17px] font-bold">
                    Online
                    <span className="text-[15px] font-semibold tabular-nums">{onlineEvents.length + onlineGroups.length}</span>
                  </h2>
                  {onlineEvents.length > 0 && <ListPanel>{onlineEvents.map(eventRow)}</ListPanel>}
                  {onlineGroups.length > 0 && <PagedGroups rows={onlineGroups} pageKey="community-online-groups" row={groupRow} empty="" />}
                </section>
              )}
              {fartherEvents.length > 0 && (
                <FoldRow title={home ? 'Events farther away' : 'Events in person'} count={fartherEvents.length}>
                  <ListPanel>{fartherEvents.map(eventRow)}</ListPanel>
                </FoldRow>
              )}
              {layers.groups && !at && groups.elsewhere.length > 0 && (
                <FoldRow title={home ? 'Groups everywhere else' : 'Groups in person and national'} count={groups.elsewhere.length}>
                  <PagedGroups rows={rankGroups(groups.elsewhere, body)} pageKey="community-elsewhere" row={groupRow} empty="" />
                </FoldRow>
              )}
            </>
          )}

          {tab === 'following' && (
            <>
              <div role="radiogroup" aria-label="Following" className="grid grid-cols-4 gap-2" data-testid="community-follow-kinds">
                {FOLLOW_KINDS.map(k => {
                  const on = k.value === followKind
                  return (
                    <button
                      key={k.value}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => set({ kind: k.value, view: null })}
                      data-testid={`community-follow-${k.value}`}
                      className={cn(
                        'flex flex-col items-start rounded-2xl border-[1.5px] px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        on ? 'border-foreground bg-foreground text-ground' : 'border-border hover:bg-foreground/5',
                      )}
                    >
                      <span className="text-xl font-bold tabular-nums">{counts[k.value]}</span>
                      <span className="text-sm font-semibold">{k.label}</span>
                    </button>
                  )
                })}
              </div>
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
                <Link to="/community/moderate" className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')} data-testid="community-moderate-link">
                  <ShieldCheck className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                  Reports and hidden profiles
                </Link>
              )}
            </>
          )}

          {tab === 'feed' && (
            <>
              <label className="relative block">
                <span className="sr-only">Search the feed</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" strokeWidth={2.5} aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={e => set({ q: e.target.value || null })}
                  placeholder="Search posts, episodes and videos"
                  data-testid="community-feed-search"
                  className="h-12 w-full rounded-full border-[1.5px] border-border bg-ground pl-10 pr-4 text-base text-foreground placeholder:text-foreground/60 focus-visible:border-foreground focus-visible:outline-none"
                />
              </label>
              <ChipRow label="Show" options={feedFilterOptions(mine)} value={feedFilter} onChoose={chooseFeedFilter} testId="community-feed-filter" />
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
              <a href={FEED_SOURCES.reddit.home} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')}>
                More on {FEED_SOURCES.reddit.name}
                <ExternalLink className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              </a>
            </>
          )}
        </div>
      </div>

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

/** What sits on the map's lower edge: the readers on the sitting, and the way to what is online. */
function MapEdge({ sitting, online, onOnline }: { sitting: string | null; online: number; onOnline: () => void }) {
  if (!sitting && !online) return null
  return (
    <div className="pointer-events-none absolute bottom-9 left-2.5 flex flex-col items-start gap-2 lg:bottom-3" data-testid="community-map-edge">
      {sitting && (
        <span className="inline-flex h-9 items-center gap-2 rounded-full border-[1.5px] border-foreground bg-background px-3 text-sm font-bold" data-testid="community-sitting-total">
          <KindDot colour={PRESENCE} />
          {sitting}
        </span>
      )}
      {online > 0 && (
        <button
          type="button"
          onClick={onOnline}
          data-testid="community-online-strip"
          className="pointer-events-auto inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] border-foreground bg-background px-3 text-sm font-bold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {online} online
          <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        </button>
      )}
    </div>
  )
}

/** The readers on the reader's sitting, under the city: how many, or how to be counted. */
function SittingLine({ total, exam, counted, onCount }: { total: number | null; exam: string; counted: boolean; onCount: () => void }) {
  return (
    <div className="flex items-center gap-2.5 rounded-[18px] border border-border px-4 py-3 text-[15px]" data-testid="community-sitting-line">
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

/** A filter that is on or off, as a chip. */
function Toggle({ on, onClick, dot, testId, children }: { on: boolean; onClick: () => void; dot?: string; testId: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      data-testid={testId}
      className={cn(
        'inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] px-3.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        on ? 'border-foreground bg-foreground text-ground' : 'border-border',
      )}
    >
      {dot && <KindDot colour={dot} />}
      {children}
    </button>
  )
}

/** The Near heading as the city's button: the place, a chevron, and a line under it. */
function CityHeading({ title, line, onClick }: { title: string; line: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid="community-city-button"
      aria-label={`${title}, ${line}. Change the city`}
      className="group -ml-1 min-w-0 rounded-xl px-1 py-0.5 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <h2 className="flex min-w-0 items-center gap-1 text-[17px] font-bold">
        <MapPin className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
        <span className="truncate">{title}</span>
        <ChevronDown className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
      </h2>
      <p className="text-[15px] font-semibold">{line}</p>
    </button>
  )
}

function SubHeading({ title, count }: { title: string; count: number }) {
  return (
    <h3 className="mt-2 flex items-baseline justify-between text-[15px] font-bold">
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
        "before:pointer-events-none before:absolute before:right-0 before:top-0 before:h-px before:bg-border before:content-['']",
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
        <div role="radiogroup" aria-label="Show as" className="grid grid-cols-2 gap-1.5" data-testid="community-follow-view">
          {(['list', 'month'] as const).map(v => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={props.view === v}
              onClick={() => props.onView(v)}
              className={cn(
                'inline-flex h-10 items-center justify-center gap-2 rounded-full border-[1.5px] text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                props.view === v ? 'border-foreground bg-foreground text-ground' : 'border-border',
              )}
            >
              {v === 'list' ? <List className="h-4 w-4" strokeWidth={2.5} aria-hidden /> : <CalendarDays className="h-4 w-4" strokeWidth={2.5} aria-hidden />}
              {v === 'list' ? 'List' : 'Month'}
            </button>
          ))}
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
            <p className="text-sm leading-normal">The events you replied Going or Interested to, and the meetings of the groups you follow.</p>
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
                    <span className="block truncate text-base font-semibold">{r.handle}</span>
                    <span className="block truncate text-sm font-medium">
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
        <button type="button" onClick={props.onProfile} className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')} data-testid="community-own-profile">
          <UserRound className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          {props.profileLive ? 'Your profile' : 'Set up your profile'}
        </button>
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
                <span className="block truncate text-base font-semibold">{f.title}</span>
                <span className="block text-sm font-medium">{FEED_KIND_WORD[f.kind]}</span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
            </a>
          </Followed>
        ))}
      </ListPanel>
      <p className="text-sm leading-normal">Their new episodes, videos and articles are in the Feed under Your exams.</p>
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
    <section className="flex flex-col gap-3 surface-card corner-card rounded-[22px] p-5" data-testid="community-ask-city">
      <h2 className="text-xl font-bold">Where are you?</h2>
      <p className="text-[15px] leading-normal">Events and groups are sorted by how far they are from your city. Choose one here, or tap a city on the globe.</p>
      <button type="button" onClick={onChoose} data-testid="community-city-button" className={cn(buttonVariants({ size: 'main' }), 'w-full')}>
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
        className="flex h-[52px] w-full items-center justify-between rounded-[18px] border border-border px-4 text-base font-bold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
  return <p className="text-[15px] leading-normal">{children}</p>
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

/** A row of filter chips, one chosen, scrolling sideways on a phone. */
function ChipRow<V extends string>({
  label,
  options,
  value,
  onChoose,
  testId,
}: {
  label: string
  options: readonly { value: V; label: string; count?: number; colour?: string }[]
  value: V
  onChoose: (v: V) => void
  testId?: string
}) {
  const row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const on = row.current?.querySelector<HTMLElement>('[aria-checked="true"]')
    const box = row.current
    if (!on || !box) return
    const a = on.getBoundingClientRect()
    const b = box.getBoundingClientRect()
    box.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2)
  }, [value])
  return (
    <div ref={row} role="radiogroup" aria-label={label} className="-mx-5 -mb-2 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" data-no-swipe data-testid={testId}>
      {options.map(o => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChoose(o.value)}
            className={cn(
              'inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full border-[1.5px] px-3.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              on ? 'border-foreground bg-foreground text-ground' : 'border-border',
            )}
          >
            {o.colour && <KindDot colour={o.colour} className="mr-1.5" />}
            {o.label}
            {o.count !== undefined && <span className={cn('ml-1.5 tabular-nums', on ? 'opacity-70' : 'text-muted-foreground')}>{o.count}</span>}
          </button>
        )
      })}
    </div>
  )
}
