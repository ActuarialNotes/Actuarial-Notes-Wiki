// The client half of the Community tab's group figures (docs/community.md,
// "Group figures"): reads what `quiz/api/community-stats.js` returns, refuses
// anything malformed, and says what a group's row and popup show.
//
// A figure is shown as the source stated it or not at all. A group with no
// figures (SOA Engage, the CAS's community, the CIA) keeps its row and popup
// as they were.

import { agoLabel } from './feed'

export const STATS_ENDPOINT = '/api/community-stats'

export interface GroupStats {
  members: number | null
  online: number | null
  topics: number | null
  posts: number | null
  comments: number | null
  /** People active in the last 30 days, where the source counts them. */
  activeMonth: number | null
  /** Posts in the last 30 days. */
  postsMonth: number | null
  lastPost: { title: string; url: string; at: Date } | null
  /** Where the figures were read. */
  from: { name: string; url: string }
  /** When the endpoint read them (its `asOf`). */
  readAt: Date | null
}

export interface CommunityStats {
  groups: Record<string, GroupStats>
  asOf: Date | null
}

const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.round(v) : null)

function httpsUrl(v: unknown): string | null {
  if (typeof v !== 'string') return null
  try {
    return new URL(v).protocol === 'https:' ? v : null
  } catch {
    return null
  }
}

function date(v: unknown): Date | null {
  if (typeof v !== 'string') return null
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? null : d
}

/** One group's figures off the wire, or null when they aren't any. */
export function parseGroupStats(raw: unknown): GroupStats | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const from = r.from as Record<string, unknown> | undefined
  const fromUrl = from && httpsUrl(from.url)
  if (!from || typeof from.name !== 'string' || !from.name.trim() || !fromUrl) return null
  const lp = r.lastPost as Record<string, unknown> | null | undefined
  const lpUrl = lp && httpsUrl(lp.url)
  const lpAt = lp && date(lp.at)
  const lastPost = lp && typeof lp.title === 'string' && lp.title.trim() && lpUrl && lpAt ? { title: lp.title.trim(), url: lpUrl, at: lpAt } : null
  const stats: GroupStats = {
    members: count(r.members),
    online: count(r.online),
    topics: count(r.topics),
    posts: count(r.posts),
    comments: count(r.comments),
    activeMonth: count(r.activeMonth),
    postsMonth: count(r.postsMonth),
    lastPost,
    from: { name: from.name.trim(), url: fromUrl },
    readAt: null,
  }
  return groupFacts(stats, new Date()).length ? stats : null
}

/** The endpoint's answer, group by group. */
export function parseStats(payload: unknown): CommunityStats {
  if (!payload || typeof payload !== 'object') return { groups: {}, asOf: null }
  const p = payload as Record<string, unknown>
  const groups: Record<string, GroupStats> = {}
  const asOf = date(p.asOf)
  if (p.groups && typeof p.groups === 'object') {
    for (const [id, raw] of Object.entries(p.groups as Record<string, unknown>)) {
      const stats = parseGroupStats(raw)
      if (stats) groups[id] = { ...stats, readAt: asOf }
    }
  }
  return { groups, asOf }
}

/** "940", "4,278", "77.5k", "588k": a count as short as a row can hold it. */
export function shortCount(n: number): string {
  if (n < 10_000) return n.toLocaleString('en-US')
  if (n < 100_000) return `${(Math.floor(n / 100) / 10).toString()}k`
  if (n < 1_000_000) return `${Math.floor(n / 1000)}k`
  return `${(Math.floor(n / 100_000) / 10).toString()}M`
}

/**
 * The one figure a group's row shows beside its name: its members, or for a
 * group that doesn't count them, how long since its last post, or its posts.
 */
export function groupHighlight(stats: GroupStats | null | undefined, now: Date): { value: string; label: string } | null {
  if (!stats) return null
  if (stats.members !== null) return { value: shortCount(stats.members), label: stats.members === 1 ? 'member' : 'members' }
  if (stats.lastPost) return { value: agoText(stats.lastPost.at, now), label: 'last post' }
  if (stats.posts !== null) return { value: shortCount(stats.posts), label: stats.posts === 1 ? 'post' : 'posts' }
  return null
}

/** "now", "5 min ago", "7 h ago", "3 days ago", "on Oct 3". */
export function agoText(at: Date, now: Date): string {
  const short = agoLabel(at, now)
  if (short === 'now') return 'just now'
  const m = short.match(/^(\d+)([mhd])$/)
  if (!m) return `on ${short}`
  const n = Number(m[1])
  if (m[2] === 'm') return `${n} min ago`
  if (m[2] === 'h') return `${n} h ago`
  return `${n} ${n === 1 ? 'day' : 'days'} ago`
}

export interface GroupFact {
  label: string
  value: string
}

/** The popup's figures, in reading order, each one the source gave. */
export function groupFacts(stats: GroupStats, now: Date): GroupFact[] {
  const n = (v: number) => v.toLocaleString('en-US')
  const facts: (GroupFact | null)[] = [
    stats.members !== null ? { label: 'Members', value: n(stats.members) } : null,
    stats.online !== null ? { label: 'Online now', value: n(stats.online) } : null,
    stats.activeMonth !== null ? { label: 'Active in the last 30 days', value: n(stats.activeMonth) } : null,
    stats.topics !== null ? { label: 'Topics', value: n(stats.topics) } : null,
    stats.posts !== null ? { label: 'Posts', value: n(stats.posts) } : null,
    stats.comments !== null ? { label: 'Comments', value: n(stats.comments) } : null,
    stats.postsMonth !== null ? { label: 'Posts in the last 30 days', value: n(stats.postsMonth) } : null,
    stats.lastPost ? { label: 'Last post', value: agoText(stats.lastPost.at, now) } : null,
  ]
  return facts.filter((f): f is GroupFact => f !== null)
}
