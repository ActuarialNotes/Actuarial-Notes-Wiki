import { useEffect } from 'react'
import { followUpsHeld, playSound, soundAudible } from '@/lib/soundEngine'
import {
  OVERLAY_SELECTOR,
  PAGE_MOVE_QUIET_MS,
  overlayCue,
  overlayKind,
  type LeftOverlay,
  type OverlayKind,
} from '@/lib/overlaySound'

// Every dialog, sheet, menu and the reader's pane, heard arriving and leaving
// (docs/sound-design.md, "Windows, menus and folds"). One observer for all of
// them, the way `OverlayExit` draws their leaving: a surface doesn't wire its
// own `open` / `close`, so closing by Escape, a tap on the backdrop or the
// handle sounds the same as the close button. Mounted once, in `App`.
//
// Unlike `OverlayExit` it runs under reduced motion and during a page move:
// less motion is not less sound. It is quiet until the first gesture, so a
// popup restored from the address at load doesn't try to play before the page
// may, and for a moment after the address changes, since a page move takes
// its overlays with it and has a cue of its own.

/** Drawn leaving by `OverlayExit`: a picture of a closed overlay, not an overlay. */
function isPicture(el: Element): boolean {
  return el instanceof HTMLElement && el.dataset.paperLeaving === 'true'
}

/** The outermost overlays at or under `node`: a nested one is part of its host. */
function overlaysIn(node: Node): Element[] {
  if (!(node instanceof Element)) return []
  if (node.matches(OVERLAY_SELECTOR)) return [node]
  const found = Array.from(node.querySelectorAll(OVERLAY_SELECTOR))
  return found.filter(el => !found.some(other => other !== el && other.contains(el)))
}

/**
 * Was this removal an overlay closing? `OverlayExit` sees the same removal and
 * may already have put the element back as a picture of itself (connected
 * again, marked leaving) by the time this observer reads it, so both orders
 * count. What doesn't: an element moved elsewhere in the page (connected, not
 * leaving), and the picture taken away after its exit (gone, marked leaving).
 */
function closed(node: Node, el: Element): boolean {
  return node.isConnected === isPicture(el)
}

function kindOf(el: Element): OverlayKind {
  const classes = typeof el.className === 'string' ? el.className : ''
  return overlayKind(el.getAttribute('data-overlay-sound'), classes, el.getAttribute('role'))
}

/** Pulled down by its handle: `useDragToClose` left the sheet translated off screen. */
function dragged(el: Element): boolean {
  if (!(el instanceof HTMLElement)) return false
  if (el.style.transform) return true
  return Array.from(el.children).some(child => child instanceof HTMLElement && !!child.style.transform)
}

export default function OverlaySound() {
  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return
    let gestured = false
    const onGesture = () => { gestured = true }
    document.addEventListener('pointerdown', onGesture, { capture: true, once: true })
    document.addEventListener('keydown', onGesture, { capture: true, once: true })

    let path = location.pathname
    let movedAt = 0

    const observer = new MutationObserver(records => {
      if (location.pathname !== path) {
        path = location.pathname
        movedAt = Date.now()
      }
      if (!gestured || !soundAudible() || Date.now() - movedAt < PAGE_MOVE_QUIET_MS) return

      const arrived: OverlayKind[] = []
      const left: LeftOverlay[] = []
      for (const record of records) {
        for (const node of record.addedNodes) {
          for (const el of overlaysIn(node)) if (!isPicture(el)) arrived.push(kindOf(el))
        }
        for (const node of record.removedNodes) {
          for (const el of overlaysIn(node)) if (closed(node, el)) left.push({ kind: kindOf(el), dragged: dragged(el) })
        }
      }
      const cue = overlayCue(arrived, left)
      if (!cue) return
      // A moment with its own cue covers what it causes: a close after a
      // removal, an arrival after a press marked `data-sound-covers`.
      if (followUpsHeld()) return
      playSound(cue)
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      document.removeEventListener('pointerdown', onGesture, true)
      document.removeEventListener('keydown', onGesture, true)
    }
  }, [])
  return null
}
