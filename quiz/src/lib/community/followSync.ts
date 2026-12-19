// A signed-in reader's replies and group follows, kept with the account
// (`community_rsvps`, `community_group_follows`), so they reach their other
// devices and, for a live profile, the face piles on an event and a group.
// The rule is flashcardSync's: what the browser holds is joined into the
// account once per device per account (a visitor's replies survive signing
// in), and after that the account wins. Pure and tested; the reads and writes
// are hooks/useCommunityFollowSync.ts.

import { isRsvp, type Follows, type Rsvp } from './calendar'

export interface RsvpRow {
  event_id: string
  reply: string
}

export interface GroupRow {
  group_id: string
}

/** The account's rows as follows; a reply the app doesn't know is dropped. */
export function followsFromRows(rsvps: readonly RsvpRow[], groups: readonly GroupRow[]): Follows {
  const rsvp: Record<string, Rsvp> = {}
  for (const r of rsvps) if (typeof r.event_id === 'string' && isRsvp(r.reply)) rsvp[r.event_id] = r.reply
  const ids = [...new Set(groups.map(g => g.group_id).filter((id): id is string => typeof id === 'string'))]
  return { rsvp, groups: ids }
}

/** The browser's follows joined into the account's: every follow kept, the account's reply where both replied. */
export function unionFollows(local: Follows, server: Follows): Follows {
  return {
    rsvp: { ...local.rsvp, ...server.rsvp },
    groups: [...server.groups, ...local.groups.filter(g => !server.groups.includes(g))],
  }
}

export interface FollowWrites {
  upsertRsvps: RsvpRow[]
  deleteRsvps: string[]
  addGroups: string[]
  removeGroups: string[]
}

/** What to write to move the account from `before` to `after`. */
export function followWrites(before: Follows, after: Follows): FollowWrites {
  return {
    upsertRsvps: Object.entries(after.rsvp)
      .filter(([id, reply]) => before.rsvp[id] !== reply)
      .map(([event_id, reply]) => ({ event_id, reply })),
    deleteRsvps: Object.keys(before.rsvp).filter(id => !(id in after.rsvp)),
    addGroups: after.groups.filter(g => !before.groups.includes(g)),
    removeGroups: before.groups.filter(g => !after.groups.includes(g)),
  }
}

export function hasWrites(w: FollowWrites): boolean {
  return w.upsertRsvps.length + w.deleteRsvps.length + w.addGroups.length + w.removeGroups.length > 0
}

/** The localStorage key that says this device has joined its follows into the account. */
export function joinedKey(userId: string): string {
  return `community.follows-joined.${userId}`
}
