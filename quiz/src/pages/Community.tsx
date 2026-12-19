// Community (docs/community.md): where actuaries gather, as tabs, one
// question each. Events: what is coming up. Groups: where to join. Calendar:
// the reader's own calendar, the groups they follow, or one group's, as a
// month (components/community/CommunityCalendar.tsx). Posts: what people are
// saying on r/actuary. Media: the profession’s podcasts, videos and articles,
// played and read in place (components/community/Media.tsx). A screen of You, opened from its
// Community row; Preview, approved accounts (lib/community/access.ts).
//
// One city, changed from the Near heading itself, measures "near" for Events and Groups. Posts is
// the one list with a filter, and opens on the reader's own exams. A row
// opens a popup (components/community/CommunityPopups.tsx) whose one filled
// button goes out to where the thing lives. What each tab lists is
// lib/community/screen.ts.
//
// Events and Groups open on what is near the reader's city, then what they
// follow under **Following**: the events they replied Going or Interested to
// and the meetings of the groups followed, with one row to put them all on a
// calendar (lib/community/calendar.ts).
//
// The map is never open on arrival. With no city it is a small globe in the
// corner of the Where are you? card; with one, a small tile in the corner of
// the list's heading (Near on Events and Groups, the day or month on Calendar). Tapping it, or a popup's View in map, grows it
// in place above the same list, so planning never leaves the screen: a View in
// map flies it to the place and pins it, a day picked on the calendar pins that
// day's events, and its shrink button puts the tile back.

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowDownUp, CalendarPlus, ChevronDown, ChevronRight, ExternalLink, MapPin, ShieldCheck } from 'lucide-react'
import { CitySheet } from '@/components/community/CitySheet'
import { CommunityCalendar } from '@/components/community/CommunityCalendar'
import { FacePile, PeopleTab } from '@/components/community/People'
import { ProfileSheet, type ProfileSnapshot } from '@/components/community/ProfileSheet'
import { ReaderPopup } from '@/components/community/ReaderPopup'
import { CommunityMap, type MapFocus } from '@/components/community/CommunityMap'
import { EventPopup, GroupPopup, PostPopup } from '@/components/community/CommunityPopups'
import { GroupMedia, MediaPopup, MediaTab } from '@/components/community/Media'
import { EventRow, GroupRow, KindDot, PostRow } from '@/components/community/CommunityRows'
import { LoadingMark } from '@/components/LoadingMark'
import { ListPanel } from '@/components/ui/ListPanel'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { YouScreen } from '@/components/you/rows'
import { COMMUNITY_EVENTS } from '@/data/communityEvents'
import { COMMUNITY_PLACES } from '@/data/communityPlaces'
import { useCommunity } from '@/hooks/useCommunity'
import { useCommunityFeed } from '@/hooks/useCommunityFeed'
import { useCommunityMedia } from '@/hooks/useCommunityMedia'
import { mediaForPlace, mediaSourcesParam, placesWithMedia, resolveMediaFilter, resolveMediaSources } from '@/lib/community/media'
import { useCommunityFollowSync } from '@/hooks/useCommunityFollowSync'
import { useCommunityPeople, useIsCommunityModerator, useOwnCommunityProfile, useReaderPiles } from '@/hooks/useCommunityProfile'
import { useAuth } from '@/hooks/useAuth'
import { useStreak } from '@/hooks/useStreak'
import { useExamProgress } from '@/contexts/examProgress'
import { EXAM_ID_TO_LABEL } from '@/lib/examIds'
import { communityAvatar, examShort, pathFromProgress, sittingOf } from '@/lib/community/profile'
import { useCommunityStats } from '@/hooks/useCommunityStats'
import { groupHighlight } from '@/lib/community/stats'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { usePageLabel } from '@/hooks/useBack'
import { usePageHead } from '@/hooks/usePageHead'
import { followedEvents, followedGroups, groupEvents, RSVPS } from '@/lib/community/calendar'
import { resolveRsvpFilter, resolveSource, sourceParam } from '@/lib/community/calendarView'
import { downloadIcs } from '@/lib/community/downloadIcs'
import { FEED_SOURCES, nextPostSort, POST_SORTS, resolvePostSort, sortPosts } from '@/lib/community/feed'
import { conceptNames, studyLinks } from '@/lib/community/studyLinks'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { quizExamFor } from '@/lib/quizBuilder'
import { mapCities, mapMarks, type MapMark } from '@/lib/community/map'
import { homeCities, localDay, PLACE_KIND_LABEL, RADIUS_OPTIONS, type PlaceLocation } from '@/lib/community/places'
import {
  COMMUNITY_TABS,
  eventLists,
  examTopics,
  filterPosts,
  eventColour,
  groupFilterOptions,
  groupLists,
  inGroupFilter,
  hostName,
  hostOf,
  nextMeeting,
  postFilterOptions,
  resolveGroupFilter,
  resolvePostFilter,
  resolveTab,
  type CommunityTab,
  type Placed,
} from '@/lib/community/screen'
import { isTopicId, topicById } from '@/lib/community/topics'
import type { PageHead } from '@/lib/seoHead'
import { YOU_PATH } from '@/lib/you'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { cn } from '@/lib/utils'

const HEAD: PageHead = {
  title: 'Community | Actuarial Notes',
  description: 'Actuarial meetings near you, the groups you can join, the profession’s podcasts, videos and articles, and r/actuary’s latest posts.',
  noindex: true,
}

const CITIES = homeCities(COMMUNITY_PLACES, COMMUNITY_EVENTS)
const MAP_CITIES = mapCities(COMMUNITY_PLACES, COMMUNITY_EVENTS)
const PLACE_BY_ID = new Map(COMMUNITY_PLACES.map(p => [p.id, p]))
const EVENT_BY_ID = new Map(COMMUNITY_EVENTS.map(e => [e.id, e]))
const REPLY_LABEL = Object.fromEntries(RSVPS.map(r => [r.value, r.label])) as Record<string, string>

/** What is open over the screen: one popup at a time. */
type Open =
  | { kind: 'event'; id: string }
  | { kind: 'group'; id: string }
  | { kind: 'post'; id: string }
  | { kind: 'media'; id: string }
  | { kind: 'reader'; handle: string }
  | { kind: 'profile' }
  | { kind: 'city' }
  | null

/** An exam's name by its progress key. Exam 6's variants share a key, so it is just Exam 6 here. */
function examName(key: string): string {
  if (key === 'CAS-6') return 'Exam 6'
  return EXAM_ID_TO_LABEL[key] ?? `Exam ${examShort(key)}`
}

export default function Community() {
  const { topicId } = useParams()
  const [params, setParams] = useSearchParams()
  const store = useCommunity()
  const feed = useCommunityFeed()
  const stats = useCommunityStats()
  const focus = useExamInFocus()
  const { user, loading: authLoading } = useAuth()
  const { progress, targetDates } = useExamProgress()
  const streak = useStreak()
  const own = useOwnCommunityProfile()
  const moderator = useIsCommunityModerator()
  useCommunityFollowSync()
  usePageHead(HEAD)
  usePageLabel('Community')

  // "Now" is read once per mount, so the lists don't re-sort under the reader's finger.
  const [now] = useState(() => new Date())
  const today = localDay(now)
  // The popups open, the last on top. A row of the page opens one on its own
  // (`setOpen`); a row inside a popup lays the next over it (`push`), and the
  // one on top has a row back to the one under it, so nothing is lost on the way.
  const [stack, setStack] = useState<NonNullable<Open>[]>([])
  const open: Open = stack.length > 0 ? stack[stack.length - 1] : null
  const setOpen = (o: Open) => setStack(o ? [o] : [])
  const push = (o: NonNullable<Open>) => setStack(s => [...s, o])
  const closeAll = () => setStack([])

  // The exam in focus first, then the reader's other exams.
  const mine = useMemo(() => {
    const keys = focus.exams.map(s => wikiExamIdToProgressKey(s.examId))
    if (focus.activeKey) keys.unshift(focus.activeKey)
    return examTopics(keys)
  }, [focus.exams, focus.activeKey])

  const tab = resolveTab(params.get('tab'), store.tab)
  const filter = resolvePostFilter(params.get('topic'), store.topic, mine)
  const groupFilter = resolveGroupFilter(params.get('kind'), store.kind)
  const sort = resolvePostSort(params.get('sort'))
  const mediaFilter = resolveMediaFilter(params.get('media'), null)
  // Read the first time the Media tab or a group's popup is open.
  const media = useCommunityMedia(tab === 'media' || open?.kind === 'group' || open?.kind === 'media')
  const calSource = resolveSource(params.get('cal'), store.follows, COMMUNITY_PLACES)
  const calRsvp = resolveRsvpFilter(params.get('rsvp'))
  const sortLabel = POST_SORTS.find(o => o.value === sort)!.label
  const { home, radiusKm } = store
  // The map opens grown above the lists until the reader shrinks it to its tile, and stays as they left it.
  const mapOpen = !store.mapShrunk
  const setMapOpen = (grown: boolean) => store.setMapShrunk(!grown)
  const events = useMemo(() => eventLists(COMMUNITY_EVENTS, today, home, radiusKm), [today, home, radiusKm])
  const groups = useMemo(
    () => groupLists(COMMUNITY_PLACES.filter(p => inGroupFilter(p, groupFilter)), home, radiusKm),
    [home, radiusKm, groupFilter],
  )
  const following = useMemo(() => followedEvents(store.follows, COMMUNITY_EVENTS, COMMUNITY_PLACES, today), [store.follows, today])
  const followingGroups = useMemo(() => followedGroups(store.follows, COMMUNITY_PLACES), [store.follows])
  const { syllabi } = useWikiSyllabus()
  const names = useMemo(() => conceptNames(syllabi), [syllabi])
  const posts = useMemo(() => sortPosts(filterPosts(feed.posts, filter, mine), sort), [feed.posts, filter, mine, sort])
  const signedIn = !!user
  const people = useCommunityPeople(focus.activeKey, signedIn && tab === 'people')
  // The readers going to an open event, or following an open group (none under three).
  const eventPiles = useReaderPiles('event', open?.kind === 'event' ? [open.id] : [], signedIn)
  const groupPiles = useReaderPiles('group', open?.kind === 'group' ? [open.id] : [], signedIn)
  // What the profile would show, copied from the account when it is saved.
  const snapshot = useMemo<ProfileSnapshot>(
    () => ({
      avatar: communityAvatar(user?.user_metadata?.avatar_url as string | undefined),
      examKey: focus.activeKey,
      sitting: focus.activeKey ? sittingOf(targetDates[focus.activeKey]) : null,
      city: home?.label ?? null,
      path: pathFromProgress(progress),
      streak: streak.currentStreak || null,
    }),
    [user, focus.activeKey, targetDates, home, progress, streak.currentStreak],
  )
  const openReader = (handle: string) => setOpen({ kind: 'reader', handle })
  const pileFor = (pile: (typeof eventPiles)[string] | undefined, verb: string) =>
    pile ? <FacePile pile={pile} verb={verb} selfHandle={own.profile?.live ? own.profile.handle : null} onOpenReader={handle => push({ kind: 'reader', handle })} /> : null

  // Six tabs scroll sideways on a phone: the chosen one is brought into view.
  const tabRow = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const box = tabRow.current
    const on = box?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!box || !on) return
    const a = on.getBoundingClientRect()
    const b = box.getBoundingClientRect()
    if (a.left < b.left || a.right > b.right) box.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2)
  }, [tab])

  // An old topic page's address opens Posts on that topic.
  if (topicId) {
    return <Navigate to={isTopicId(topicId) ? `/community?tab=posts&topic=${topicId}` : '/community'} replace />
  }

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }
  const chooseTab = (t: CommunityTab) => {
    store.setTab(t)
    set({ tab: t })
  }
  const chooseFilter = (f: string) => {
    store.setTopic(f)
    set({ topic: f })
  }
  const chooseGroupFilter = (f: string) => {
    store.setKind(f)
    set({ kind: f === 'all' ? null : f })
  }

  const eventRow = ({ item, km }: Placed<(typeof COMMUNITY_EVENTS)[number]>) => (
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
  // A group's calendar, from its popup: the Calendar tab, on its meetings.
  const viewCalendar = (id: string) => {
    setOpen(null)
    store.setTab('calendar')
    set({ tab: 'calendar', cal: id, rsvp: null })
  }
  const groupRow = ({ item, km }: Placed<(typeof COMMUNITY_PLACES)[number]>) => (
    <GroupRow
      key={item.id}
      place={item}
      kind={PLACE_KIND_LABEL[item.kind]}
      km={km}
      highlight={groupHighlight(stats.groups[item.id], now)}
      onOpen={() => setOpen({ kind: 'group', id: item.id })} />
  )
  // A popup's map: the place pinned, inside the popup, so the reader stays where they were.
  const popupMap = (loc: PlaceLocation | null, mapWhat: 'events' | 'groups') =>
    loc ? (
      <CommunityMap
        cities={MAP_CITIES}
        home={home}
        radiusKm={radiusKm}
        marks={[]}
        what={mapWhat}
        onPickCity={store.setHome}
        focus={{ lat: loc.lat, lng: loc.lng, label: loc.city }}
      />
    ) : undefined
  // The map: a turning globe with no city, the city and what is in reach with one.
  const what = tab === 'events' ? 'events' : 'groups'
  const marks = tab === 'events'
    ? mapMarks(events.near.map(n => (n.item.virtual ? null : n.item.location)))
    : mapMarks(groups.near.map(n => n.item.location))
  const fullMap = (opts: { marks?: readonly MapMark[]; focus?: MapFocus | null; collapse?: boolean } = {}) => (
    <CommunityMap
      cities={MAP_CITIES}
      home={home}
      radiusKm={radiusKm}
      marks={opts.marks ?? marks}
      what={what}
      onPickCity={store.setHome}
      focus={opts.focus ?? null}
      onCollapse={opts.collapse === false ? undefined : () => setMapOpen(false)}
    />
  )
  const tile = (label: string, m: readonly MapMark[], f: MapFocus | null) => (
    <MapTile label={label} onOpen={() => setMapOpen(true)}>
      <CommunityMap cities={MAP_CITIES} home={home} radiusKm={radiusKm} marks={m} what={what} focus={f} onPickCity={store.setHome} mini />
    </MapTile>
  )
  // No city: the question leads, the globe a tile in its corner, grown above it by a tap.
  const map = !home && mapOpen && (tab === 'events' || tab === 'groups') && fullMap()
  const askCity = !home && (
    <AskCity onChoose={() => setOpen({ kind: 'city' })} aside={mapOpen ? null : tile('Show the globe', [], null)} />
  )
  // A city: the map is a tile in the corner of the Near heading, or grown above its list.
  const nearMap = home && (mapOpen ? { open: fullMap() } : { aside: tile(`Show ${what} near ${home.label} on the map`, marks, null) })
  // Calendar: the events listed for the day or month, the first in person pinned.
  const calendarMap = (listed: readonly (typeof COMMUNITY_EVENTS)[number][]) => {
    const inPerson = listed.filter(e => !e.virtual && e.location)
    if (!inPerson.length) return null
    const m = mapMarks(inPerson.map(e => e.location))
    const first = inPerson[0].location!
    const f: MapFocus = { lat: first.lat, lng: first.lng, label: first.city }
    return mapOpen
      ? { open: fullMap({ marks: m, focus: f }) }
      : { aside: tile(`Show ${inPerson.length === 1 ? 'this event' : `these ${inPerson.length} events`} on the map`, m, f) }
  }
  // The row back to the popup under the one on top, named by its title.
  const under = stack.length > 1 ? stack[stack.length - 2] : null
  const underTitle = !under ? null
    : under.kind === 'event' ? EVENT_BY_ID.get(under.id)?.title
    : under.kind === 'group' ? PLACE_BY_ID.get(under.id)?.name
    : under.kind === 'reader' ? under.handle
    : under.kind === 'media' ? media.items.find(i => i.id === under.id)?.title
    : under.kind === 'post' ? feed.posts.find(p => p.id === under.id)?.title
    : null
  const back = under ? { label: underTitle ?? 'Back', onBack: () => setStack(s => s.slice(0, -1)) } : undefined
  const nearHeading = home ? `Near ${home.label}` : ''
  // The city is changed where it is used: the Near heading is its button.
  const reach = radiusKm == null ? 'anywhere' : `within ${RADIUS_OPTIONS.find(o => o.km === radiusKm)?.label ?? `${radiusKm.toLocaleString('en-CA')} km`}`
  const cityControl = { onCity: () => setOpen({ kind: 'city' }), reach }

  return (
    <YouScreen
      way="back"
      to={YOU_PATH}
      label="You"
      title="Community"
      testId="community"
      trailing={<span className="rounded-full border-[1.5px] border-border px-2 text-[13px] font-semibold leading-[22px]">Preview</span>}
    >
      {/* The tabs: one line under the title, held at the top while the list scrolls. */}
      <div className="sticky top-0 z-20 bg-ground pt-1">
        <div
          ref={tabRow}
          role="tablist"
          aria-label="Show"
          className="relative flex gap-5 overflow-x-auto pl-5 pr-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          data-no-swipe
          data-pick-slide="none"
        >
          {COMMUNITY_TABS.map(t => {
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
              </button>
            )
          })}
        </div>
        {/* More tabs than a phone is wide: the row fades at its end to say it scrolls. */}
        <div className="pointer-events-none absolute bottom-px right-0 top-1 w-10 bg-gradient-to-l from-ground to-transparent" aria-hidden />
        <div className="h-px bg-border" aria-hidden />
      </div>

      <div className="flex flex-col gap-5 px-5 pb-10 pt-4">

        <div role="tabpanel" className="flex flex-col gap-6">
          {map}
          {tab === 'events' && (
            <>
              {askCity}
              {home && (
                <Group title={nearHeading} count={events.near.length} {...(nearMap || {})} city={cityControl} what={events.near.length === 1 ? 'event' : 'events'}>
                  {events.near.length ? <ListPanel>{events.near.map(eventRow)}</ListPanel> : <Empty>Nothing in person within this distance. Tap the city above to look farther.</Empty>}
                </Group>
              )}
              {following.length > 0 && (
                <Group title="Following" count={following.length}>
                  <ListPanel>
                    {following.map(f => eventRow({ item: f.event, km: null }))}
                    <AddAllRow count={following.length} onAdd={() => downloadIcs(following.map(f => f.event), 'Actuarial events I follow')} />
                  </ListPanel>
                </Group>
              )}
              <Group title="Online" count={events.online.length}>
                {events.online.length ? <ListPanel>{events.online.map(eventRow)}</ListPanel> : <Empty>No online events coming up.</Empty>}
              </Group>
              {events.farther.length > 0 && (
                <Fold title={home ? 'Farther away' : 'In person'} count={events.farther.length}>
                  <ListPanel>{events.farther.map(eventRow)}</ListPanel>
                </Fold>
              )}
            </>
          )}

          {tab === 'people' && (
            <PeopleTab
              status={authLoading ? 'loading' : own.status}
              own={own.profile}
              people={people.people}
              peopleStatus={people.status}
              examKey={focus.activeKey}
              examName={examName}
              onOpenReader={openReader}
              onSetUp={() => setOpen({ kind: 'profile' })}
              onRequestReview={() => void own.requestReview('')}
              signIn={
                <Link to="/auth" state={{ from: '/community?tab=people' }} className={cn(buttonVariants({ size: 'main' }), 'w-full')}>
                  Sign in
                </Link>
              }
            />
          )}

          {moderator && tab === 'people' && (
            <Link to="/community/moderate" className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')} data-testid="community-moderate-link">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              Reports and hidden profiles
            </Link>
          )}

          {tab === 'groups' && (
            <>
              <ChipRow label="Kind of group" options={groupFilterOptions(COMMUNITY_PLACES)} value={groupFilter} onChoose={chooseGroupFilter} testId="community-group-filter" />
              {askCity}
              {home && (
                <Group title={nearHeading} count={groups.near.length} {...(nearMap || {})} city={cityControl} what={groups.near.length === 1 ? 'group' : 'groups'}>
                  {groups.near.length ? <ListPanel>{groups.near.map(groupRow)}</ListPanel> : <Empty>No group within this distance. Tap the city above to look farther.</Empty>}
                </Group>
              )}
              {followingGroups.length > 0 && groupFilter === 'all' && (
                <Group title="Following" count={followingGroups.length}>
                  <ListPanel>{followingGroups.map(item => groupRow({ item, km: null }))}</ListPanel>
                </Group>
              )}
              {groups.online.length > 0 && (
                <Group title="Online" count={groups.online.length}>
                  <ListPanel>{groups.online.map(groupRow)}</ListPanel>
                </Group>
              )}
              {groups.elsewhere.length > 0 && (
                <Fold title={home ? 'Everywhere else' : 'In person and national'} count={groups.elsewhere.length}>
                  <ListPanel>{groups.elsewhere.map(groupRow)}</ListPanel>
                </Fold>
              )}
            </>
          )}

          {tab === 'calendar' && (
            <CommunityCalendar
              key={sourceParam(calSource)}
              source={calSource}
              rsvp={calRsvp}
              follows={store.follows}
              events={COMMUNITY_EVENTS}
              places={COMMUNITY_PLACES}
              today={today}
              hostName={e => hostName(e, COMMUNITY_PLACES)}
              onSource={v => set({ cal: v === 'mine' ? null : v })}
              onRsvp={v => set({ rsvp: v === 'any' ? null : v })}
              onOpenEvent={id => setOpen({ kind: 'event', id })}
              mapFor={calendarMap}
              chipRow={props => <ChipRow {...props} />}
            />
          )}

          {tab === 'media' && (
            <MediaTab
              media={media}
              status={media.status}
              filter={mediaFilter}
              query={params.get('q') ?? ''}
              sources={resolveMediaSources(params.get('source'), media.feeds)}
              now={now}
              onFilter={f => set({ media: f === 'all' ? null : f })}
              onQuery={q => set({ q: q || null })}
              onSources={s => set({ source: mediaSourcesParam(s) })}
              onOpen={id => setOpen({ kind: 'media', id })}
              chipRow={props => <ChipRow {...props} />}
            />
          )}

          {tab === 'posts' && (
            <>
              <ChipRow label="Topic" options={postFilterOptions(mine)} value={filter} onChoose={chooseFilter} />
              <section className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[17px] font-bold">{FEED_SOURCES.reddit.name}</h2>
                  {feed.status === 'ready' && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = nextPostSort(sort)
                        set({ sort: next === 'new' ? null : next })
                      }}
                      className="-mr-2 inline-flex h-10 items-center gap-1.5 rounded-full px-2 text-sm font-bold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-label={`Sorted by ${sortLabel.toLowerCase()}. Change`}
                    >
                      <ArrowDownUp className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                      {sortLabel}
                    </button>
                  )}
                </div>
                {feed.status === 'loading' ? (
                  <LoadingMark className="flex justify-center py-12" />
                ) : feed.status === 'unavailable' ? (
                  <Empty>The feed couldn’t be read just now. The posts are on {FEED_SOURCES.reddit.name} itself.</Empty>
                ) : posts.length ? (
                  <ListPanel>
                    {posts.map(p => (
                      <PostRow key={p.id} post={p} now={now} sort={sort} onOpen={() => setOpen({ kind: 'post', id: p.id })} />
                    ))}
                  </ListPanel>
                ) : (
                  <Empty>
                    No recent post mentions {filter === 'mine' ? 'your exams' : topicById(filter)?.label ?? 'this'}.{' '}
                    <button type="button" onClick={() => chooseFilter('all')} className="font-bold underline underline-offset-2">
                      Show every post
                    </button>
                  </Empty>
                )}
              </section>
              <a
                href={FEED_SOURCES.reddit.home}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: 'edge', size: 'lg' }), 'w-full gap-2')}
              >
                More on {FEED_SOURCES.reddit.name}
                <ExternalLink className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              </a>
            </>
          )}
        </div>
      </div>

      {open?.kind === 'city' && (
        <CitySheet cities={CITIES} home={home} radiusKm={radiusKm} onHome={store.setHome} onRadius={store.setRadius} onClose={() => setOpen(null)} />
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
            back={back}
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
            back={back}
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
          onBlocked={people.reload}
          back={back}
          onClose={closeAll}
        />
      )}
      {open?.kind === 'profile' && (
        <ProfileSheet
          own={own.profile}
          snapshot={snapshot}
          examName={examName}
          onSave={async input => {
            const answer = await own.save(input)
            if (answer === 'saved') people.reload()
            return answer
          }}
          onPause={own.pause}
          onDelete={own.remove}
          onClose={() => setOpen(null)}
        />
      )}
      {open?.kind === 'media' && (() => {
        const item = media.items.find(i => i.id === open.id)
        if (!item) return null
        const feed = media.feeds.find(f => f.id === item.feed)
        const place = feed?.place ? PLACE_BY_ID.get(feed.place) : undefined
        return (
          <MediaPopup
            key={item.id}
            item={item}
            feed={feed}
            now={now}
            asOf={media.asOf}
            placeName={place ? (place.short ?? place.name) : null}
            onOpenPlace={place ? () => push({ kind: 'group', id: place.id }) : undefined}
            back={back}
            onClose={closeAll}
          />
        )
      })()}
      {open?.kind === 'post' && (() => {
        const post = feed.posts.find(p => p.id === open.id)
        if (!post) return null
        const links = studyLinks(post, syllabi, names, focus.exams.map(x => x.examId), bank => !!quizExamFor(bank))
        return <PostPopup post={post} now={now} links={links} onClose={() => setOpen(null)} />
      })()}
    </YouScreen>
  )
}

/** The city, as the top row's one control. */
/** The Near heading as the city's button: the place, a chevron, and how far "near" reaches. */
function CityHeading({ title, count, what, reach, onClick }: { title: string; count: number; what?: string; reach: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid="community-city-button"
      aria-label={`${title}, ${reach}. Change the city`}
      className="group -ml-1 min-w-0 rounded-xl px-1 py-0.5 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <h2 className="flex min-w-0 items-center gap-1 text-[17px] font-bold">
        <MapPin className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
        <span className="truncate">{title}</span>
        <ChevronDown className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
      </h2>
      <p className="text-[15px] font-semibold tabular-nums">
        {count} {what} <span className="font-medium text-muted-foreground">· {reach}</span>
      </p>
    </button>
  )
}

/** The last row of Following: every event on it, as one calendar file. */
function AddAllRow({ count, onAdd }: { count: number; onAdd: () => void }) {
  return (
    <button
      type="button"
      onClick={onAdd}
      data-testid="community-following-calendar"
      className="relative flex min-h-[56px] w-full items-center gap-3 py-2 pl-4 pr-3 text-left text-base font-semibold hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring before:pointer-events-none before:absolute before:left-4 before:right-0 before:top-0 before:h-px before:bg-border before:content-['']"
    >
      <CalendarPlus className="h-[22px] w-[22px] shrink-0" strokeWidth={2} aria-hidden />
      <span className="flex-1">{count === 1 ? 'Add it to your calendar' : `Add all ${count} to your calendar`}</span>
    </button>
  )
}

/** Asked once, where a tab measures distance and no city has been chosen. */
function AskCity({ onChoose, aside }: { onChoose: () => void; aside: ReactNode }) {
  return (
    <section className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-5')} data-testid="community-ask-city">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-bold">Where are you?</h2>
        {aside}
      </div>
      <p className="text-[15px] leading-normal">Events and groups are sorted by how far they are from your city. Choose one here, or tap a city on the map.</p>
      <button type="button" onClick={onChoose} data-testid="community-city-button" className={cn(buttonVariants({ size: 'main' }), 'w-full')}>
        Choose a city
      </button>
    </section>
  )
}

/** The map shrunk to a tile in a heading's corner; a tap grows it in place. */
function MapTile({ label, onOpen, children }: { label: string; onOpen: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      title={label}
      data-testid="community-map-open"
      className="h-[72px] w-[104px] shrink-0 overflow-hidden rounded-2xl border-[1.5px] border-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </button>
  )
}

function Group({
  title,
  count,
  aside,
  open,
  what,
  city,
  children,
}: {
  title: string
  count: number
  /** The Near heading: tapped to change the city. */
  city?: { onCity: () => void; reach: string }
  /** The map's tile, in the heading's corner. */
  aside?: ReactNode
  /** The map grown, above the list. */
  open?: ReactNode
  what?: string
  children: ReactNode
}) {
  return (
    <section className="flex flex-col gap-2" aria-label={title}>
      {aside || open || city ? (
        // The map's tile in the heading's corner, the count under the title.
        <div className="flex items-end justify-between gap-3">
          {city ? (
            <CityHeading title={title} count={count} what={what} reach={city.reach} onClick={city.onCity} />
          ) : (
            <div className="min-w-0">
              <h2 className="text-[17px] font-bold">{title}</h2>
              <p className="text-[15px] font-semibold tabular-nums">
                {count} {what}
              </p>
            </div>
          )}
          {aside}
        </div>
      ) : (
        <h2 className="flex items-baseline justify-between gap-3 text-[17px] font-bold">
          {title}
          <span className="text-[15px] font-semibold tabular-nums">{count}</span>
        </h2>
      )}
      {open && <div className="mb-1">{open}</div>}
      {children}
    </section>
  )
}

/** What is out of reach, folded under one row with its count. */
function Fold({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  const [unfolded, setUnfolded] = useState(false)
  return (
    <section className="flex flex-col gap-2" aria-label={title}>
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
      {unfolded && children}
    </section>
  )
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-normal">{children}</p>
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
  // The chosen chip is brought into view, so a filter opened from an address shows which it is.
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
