import { useEffect, useLayoutEffect } from 'react'
import { motionAllowed } from '@/lib/viewTransition'
import { SMEAR_EASING } from '@/lib/motion'
import { ARRIVE_MS, arriveKeyframes, planArrivals, type Arrival, type ArriveKind } from '@/lib/arrive'

// Arriving (lib/arrive.ts): one observer for the whole app. Nothing animates
// unless it asks to:
//   data-arrive            the element rises into place when it is added.
//   data-arrive="cascade"  a frame: it fades in, and each of its children
//                          rises in its own turn, whenever it is added, so a
//                          loading placeholder swapped for its card is an arrival.
// What is on the page as it is drawn rides its sheet (§9.1): nothing arrives
// while a page move is drawing, only what comes after it, and the app's first
// draw, which has no sheet to ride.

const isCascade = (el: Element) => (el as HTMLElement).dataset?.arrive === 'cascade'
const asks = (el: Element) =>
  (el as HTMLElement).dataset?.arrive !== undefined || (el.parentElement !== null && isCascade(el.parentElement))

/** A placeholder holding a place for something still loading: nothing to see arrive. */
const isEmpty = (el: Element) => el.childNodes.length === 0 || (el.children.length === 0 && !el.textContent?.trim())

/** A frame and its children, in the order they are seen. */
function expand(el: Element, out: { el: Element; kind: ArriveKind }[], risen: Set<Element>) {
  if (isEmpty(el)) return
  if (isCascade(el)) {
    out.push({ el, kind: 'fade' })
    for (const child of Array.from(el.children)) expand(child, out, risen)
  } else {
    out.push({ el, kind: 'rise' })
    risen.add(el)
  }
}

/** When the queue is next free, as a `performance.now()` time. */
let freeUntil = 0
/** The first draw arrives once a load, however often this mounts. */
let drawn = false

/** Draw one batch: `candidates` are the elements asking to arrive, in any order. */
function arriveAll(candidates: Element[]) {
  if (!candidates.length) return
  // Document order, so an outer arrival is met before the ones inside it.
  candidates.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
  const risen = new Set<Element>()
  const items: { el: Element; kind: ArriveKind }[] = []
  const seen = new Set<Element>()
  for (const el of candidates) {
    if (seen.has(el) || typeof (el as HTMLElement).animate !== 'function') continue
    // Inside something already rising: it rides along rather than rising twice.
    let inside = false
    for (const r of risen) if (r !== el && r.contains(el)) { inside = true; break }
    if (inside) continue
    const before = items.length
    expand(el, items, risen)
    for (let i = before; i < items.length; i++) seen.add(items[i].el)
  }

  const arrivals: Arrival<Element>[] = items.map(({ el, kind }) => {
    const rect = el.getBoundingClientRect()
    return { item: el, kind, top: rect.top, bottom: rect.bottom }
  })
  const now = performance.now()
  const { scheduled, freeIn } = planArrivals(arrivals, window.innerHeight, freeUntil - now)
  freeUntil = now + freeIn
  for (const { item, kind, delay } of scheduled) {
    item.getAnimations?.().forEach(a => { if (a.id === 'arrive') a.cancel() })
    const animation = item.animate(arriveKeyframes(kind), {
      duration: ARRIVE_MS,
      delay,
      easing: SMEAR_EASING,
      fill: 'backwards',
    })
    animation.id = 'arrive'
  }
}

const quiet = () => !motionAllowed() || document.hidden || !!document.documentElement.dataset.paper

export default function ArriveIn() {
  // The app's first draw (the page after the start-up screen) is an arrival
  // too: nothing was on screen before it. Run before it is painted, so
  // nothing shows and then hides.
  useLayoutEffect(() => {
    if (drawn || typeof document === 'undefined') return
    drawn = true
    if (quiet()) return
    // The outermost ones only: a frame takes its children with it.
    arriveAll(Array.from(document.querySelectorAll('[data-arrive]')).filter(el => !el.parentElement?.closest('[data-arrive]')))
  }, [])

  useEffect(() => {
    if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') return
    const observer = new MutationObserver(records => {
      if (quiet()) return
      const candidates: Element[] = []
      for (const record of records) {
        for (const node of Array.from(record.addedNodes)) {
          if (!(node instanceof Element) || !node.isConnected) continue
          if (asks(node)) candidates.push(node)
          if (node.firstElementChild) candidates.push(...Array.from(node.querySelectorAll('[data-arrive]')))
        }
      }
      arriveAll(candidates)
    })
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])
  return null
}
