// Which concepts are in today's study plan, as the browser holds it: the
// Learn and Review steps of the session Today built for an exam today
// (`hooks/useTodaySession.ts` writes it). Every plan mark reads this — the
// outline on a level square, a pill's edge — so a concept in today's plan
// looks the same on every screen (style guide §13.2).
//
// Kept apart from `lib/todaySession.ts` so a level square anywhere in the app
// can ask without pulling the session's engine into its chunk.

export const TODAY_SESSION_KEY = 'actuarial_today_session_v1'

/** Where the day's session for one account and exam is kept. */
export function todaySessionKey(userId: string | null, examKey: string): string {
  return `${TODAY_SESSION_KEY}:${userId ?? 'visitor'}:${examKey}`
}

const EMPTY: ReadonlySet<string> = new Set()

/**
 * Today's concepts, lower-cased, from a kept session's raw JSON. Empty for a
 * session kept on another day, or one that can't be read.
 */
export function todayConceptsFromRaw(raw: string | null, day: string): ReadonlySet<string> {
  if (!raw) return EMPTY
  try {
    const v = JSON.parse(raw) as { day?: unknown; learn?: unknown; review?: unknown }
    if (v?.day !== day) return EMPTY
    const names = [v.learn, v.review].flatMap(list =>
      Array.isArray(list) ? list.filter((s): s is string => typeof s === 'string') : [],
    )
    return new Set(names.map(name => name.toLowerCase()))
  } catch {
    return EMPTY
  }
}

// One parse per change of what is stored: a list of squares asks once a row.
let cache: { key: string; day: string; raw: string | null; set: ReadonlySet<string> } | null = null

/** Today's concepts for an exam, read from the browser (cached until the stored session changes). */
export function readTodayConcepts(userId: string | null, examKey: string, day: string): ReadonlySet<string> {
  const key = todaySessionKey(userId, examKey)
  let raw: string | null = null
  try { raw = localStorage.getItem(key) } catch { /* private window */ }
  if (cache && cache.key === key && cache.day === day && cache.raw === raw) return cache.set
  const set = todayConceptsFromRaw(raw, day)
  cache = { key, day, raw, set }
  return set
}
