import { create } from 'zustand'
import { parseHome, type Home } from '@/lib/community/places'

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
 * The key is the one the topic and place follows were kept under before the
 * redesign; those are dropped the first time anything is saved.
 */

const STORAGE_KEY = 'community.v1'

interface Persisted {
  home: Home | null
  radiusKm: number | null
  tab: string | null
  topic: string | null
}

const EMPTY: Persisted = { home: null, radiusKm: 250, tab: null, topic: null }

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
  setHome: (home: Home | null) => void
  setRadius: (km: number | null) => void
  setTab: (tab: string) => void
  setTopic: (topic: string) => void
}

export const useCommunity = create<CommunityState>((set, get) => {
  const commit = (patch: Partial<Persisted>) => {
    const { home, radiusKm, tab, topic } = { ...get(), ...patch }
    persist({ home, radiusKm, tab, topic })
    set(patch)
  }
  return {
    ...load(),
    setHome: home => commit({ home }),
    setRadius: radiusKm => commit({ radiusKm }),
    setTab: tab => commit({ tab }),
    setTopic: topic => commit({ topic }),
  }
})
