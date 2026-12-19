import { create } from 'zustand'
import { NO_FOLLOWS, parseFollows, toggled, withRsvp, type Follows, type Rsvp } from '@/lib/community/calendar'
import { DEFAULT_RADIUS_KM, parseHome, reachForCity, type Home } from '@/lib/community/places'

/**
 * The reader's own corner of the Community screen: their city and how far
 * "near" reaches, and the tab and Posts filter they last used, so the screen
 * opens where they left it.
 *
 * localStorage only while the screen is in Preview. A city is one the reader
 * chose, or the city nearest where their browser said they were, never the
 * raw fix. The tab and filter are kept as written and checked when read
 * (`resolveTab`, `resolvePostFilter` in lib/community/screen.ts).
 *
 * And what they follow: their replies to events (going, interested, not
 * going), and groups whose meetings then join the Following list and the
 * reader's calendar (`lib/community/calendar.ts`). An event followed before
 * replies existed reads as interested. The topic and place follows
 * kept under this key before the 2026-11-30 redesign read as nothing
 * (`parseFollows` keeps only event and group ids) and are dropped the first
 * time anything is saved.
 */

const STORAGE_KEY = 'community.v1'

interface Persisted {
  home: Home | null
  radiusKm: number | null
  tab: string | null
  topic: string | null
  /** The Groups tab's kind filter, last chosen. */
  kind: string | null
  /** The reader shrank the map to its tile; it opens grown until they do. */
  mapShrunk: boolean
  follows: Follows
  /** The media feeds followed (a podcast, a channel): their items join Your exams in the Feed. This browser only for now. */
  feeds: string[]
  /** Nearby's layers, last chosen, as `layersParam` writes them. */
  layers: string | null
  /** Nearby lists only the next three months' events (on until the reader turns it off). */
  soon: boolean
  /** The Feed's filter, last chosen. */
  feed: string | null
}

const EMPTY: Persisted = {
  home: null,
  radiusKm: DEFAULT_RADIUS_KM,
  tab: null,
  topic: null,
  kind: null,
  mapShrunk: false,
  follows: NO_FOLLOWS,
  feeds: [],
  layers: null,
  soon: true,
  feed: null,
}

function load(): Persisted {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<Persisted>
    return {
      home: parseHome(parsed.home),
      radiusKm: parsed.radiusKm === null || (typeof parsed.radiusKm === 'number' && parsed.radiusKm > 0) ? (parsed.radiusKm ?? null) : EMPTY.radiusKm,
      tab: typeof parsed.tab === 'string' ? parsed.tab : null,
      topic: typeof parsed.topic === 'string' ? parsed.topic : null,
      kind: typeof parsed.kind === 'string' ? parsed.kind : null,
      mapShrunk: parsed.mapShrunk === true,
      follows: parseFollows(parsed.follows),
      feeds: Array.isArray(parsed.feeds) ? [...new Set(parsed.feeds.filter((x): x is string => typeof x === 'string'))] : [],
      layers: typeof parsed.layers === 'string' ? parsed.layers : null,
      soon: parsed.soon !== false,
      feed: typeof parsed.feed === 'string' ? parsed.feed : null,
    }
  } catch {
    return EMPTY
  }
}

function persist(state: Persisted) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch { /* ignore quota errors */ }
}

interface CommunityState extends Persisted {
  /**
   * Choose the city. The list refilters to it: a reach of Anywhere drops to the
   * default (`reachForCity`) unless `keepReach` says the reader just chose it.
   */
  setHome: (home: Home | null, opts?: { keepReach?: boolean }) => void
  setRadius: (km: number | null) => void
  setTab: (tab: string) => void
  setTopic: (topic: string) => void
  setKind: (kind: string) => void
  /** Shrink the map to its tile (true) or grow it again (false), remembered. */
  setMapShrunk: (shrunk: boolean) => void
  /** Reply to an event, or clear the reply (null, or the reply already given). */
  setRsvp: (id: string, reply: Rsvp | null) => void
  /** Follow a group, or stop. */
  toggleGroup: (id: string) => void
  /** Replace every reply and group follow: the account's, once they are read (hooks/useCommunityFollowSync.ts). */
  replaceFollows: (follows: Follows) => void
  /** Follow a media feed, or stop. */
  toggleFeed: (id: string) => void
  setLayers: (layers: string | null) => void
  setSoon: (soon: boolean) => void
  setFeed: (feed: string) => void
}

export const useCommunity = create<CommunityState>((set, get) => {
  const commit = (patch: Partial<Persisted>) => {
    const { home, radiusKm, tab, topic, kind, mapShrunk, follows, feeds, layers, soon, feed } = { ...get(), ...patch }
    persist({ home, radiusKm, tab, topic, kind, mapShrunk, follows, feeds, layers, soon, feed })
    set(patch)
  }
  return {
    ...load(),
    setHome: (home, opts) =>
      commit(home ? { home, radiusKm: reachForCity(get().radiusKm, opts?.keepReach) } : { home }),
    setRadius: radiusKm => commit({ radiusKm }),
    setTab: tab => commit({ tab }),
    setTopic: topic => commit({ topic }),
    setKind: kind => commit({ kind }),
    setMapShrunk: mapShrunk => commit({ mapShrunk }),
    setRsvp: (id, reply) => {
      const { follows } = get()
      commit({ follows: { ...follows, rsvp: withRsvp(follows.rsvp, id, reply) } })
    },
    toggleGroup: id => {
      const { follows } = get()
      commit({ follows: { ...follows, groups: toggled(follows.groups, id) } })
    },
    replaceFollows: follows => commit({ follows }),
    toggleFeed: id => commit({ feeds: toggled(get().feeds, id) }),
    setLayers: layers => commit({ layers }),
    setSoon: soon => commit({ soon }),
    setFeed: feed => commit({ feed }),
  }
})
