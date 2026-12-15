// **Arriving**: what a page loads after it has been drawn settles in, one
// thing after another, rather than popping in all at once. A page is never
// ready in one piece — the session is built, the subscription is read, a lazy
// card's chunk lands — and each piece that comes late rises into its place in
// its own turn, top to bottom. This is the pure half: who goes when.
// `components/ArriveIn.tsx` watches the page and draws it. docs/style-guide.md §9.2.

/** How long one arrival takes. */
export const ARRIVE_MS = 340
/** The gap between one arrival starting and the next. */
export const STAGGER_MS = 70
/** The longest anything is held back: a long queue squeezes rather than waits. */
export const MAX_DELAY_MS = 420
/** How far below its place a rising piece starts, in pixels. */
export const RISE_PX = 10

/** `rise`: fades and lifts into place. `fade`: only fades (a frame whose children rise). */
export type ArriveKind = 'rise' | 'fade'

export interface Arrival<T> {
  item: T
  kind: ArriveKind
  /** Where its top is, relative to the viewport. */
  top: number
  /** Where its bottom is, relative to the viewport. */
  bottom: number
}

export interface Scheduled<T> {
  item: T
  kind: ArriveKind
  delay: number
}

/**
 * The delays for one batch of arrivals, given when the queue is next free
 * (`freeIn`, ms from now; 0 or less when it is idle). Anything outside the
 * viewport arrives without a turn — nobody sees it come, and it must not hold
 * up what they do see. The rest go top to bottom, one `STAGGER_MS` apart, a
 * frame (`fade`) taking no turn of its own so its first child isn't kept
 * waiting behind it. Returns the schedule and how long until the queue is free
 * again.
 */
export function planArrivals<T>(
  arrivals: readonly Arrival<T>[],
  viewportHeight: number,
  freeIn = 0,
): { scheduled: Scheduled<T>[]; freeIn: number } {
  const visible = arrivals
    .map((a, index) => ({ ...a, index }))
    .filter(a => a.bottom > 0 && a.top < viewportHeight && a.bottom > a.top)
    // Top to bottom; ties (a frame and its first child) keep document order.
    .sort((a, b) => a.top - b.top || a.index - b.index)

  let next = Math.max(0, freeIn)
  let last = -STAGGER_MS
  const scheduled: Scheduled<T>[] = []
  for (const a of visible) {
    const delay = Math.min(MAX_DELAY_MS, Math.max(next, 0))
    scheduled.push({ item: a.item, kind: a.kind, delay })
    if (a.kind === 'rise') {
      last = delay
      // Once the queue is squeezed against the cap, keep the order but stop adding.
      next = delay + STAGGER_MS
    }
  }
  return { scheduled, freeIn: scheduled.length ? last + STAGGER_MS : Math.max(0, freeIn) }
}

/** The keyframes of each kind. */
export function arriveKeyframes(kind: ArriveKind): Keyframe[] {
  return kind === 'rise'
    ? [{ opacity: 0, transform: `translateY(${RISE_PX}px)` }, { opacity: 1, transform: 'none' }]
    : [{ opacity: 0 }, { opacity: 1 }]
}
