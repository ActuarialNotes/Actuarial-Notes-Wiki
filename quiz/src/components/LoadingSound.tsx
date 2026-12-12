import { useEffect } from 'react'
import { followUpsHeld, msSinceSound, playSound, soundAudible } from '@/lib/soundEngine'
import { LOADING_HEARD_MS, LOADING_SELECTOR, isWait, waitStep, type Wait } from '@/lib/loadingSound'

// Every wait the reader is shown, heard as it shows and as it ends
// (docs/sound-design.md, "Waiting"). One observer for all of them, the way
// `OverlaySound` hears every popup: a surface wires none of it. The decision is
// `lib/loadingSound.ts`; this only counts what is loading. Mounted once, in `App`.

/**
 * How long a quiz launch keeps a wait quiet: `begin`'s run-up and its note,
 * which a drawer rolling out under it would smear (the same window
 * `SoundEffects` keeps the page move quiet for).
 */
const LAUNCH_COVERS_MS = 1400

function classesOf(el: Element): string {
  return el.getAttribute('class') ?? ''
}

function showsWait(el: Element): boolean {
  if (el instanceof HTMLElement && el.dataset.paperLeaving === 'true') return false
  if (el.closest('[data-paper-leaving="true"]')) return false
  return isWait({
    explicit: el.closest('[data-loading-sound]')?.getAttribute('data-loading-sound'),
    classes: classesOf(el),
    inControl: !!el.parentElement?.closest('button, a, [role="button"]'),
  })
}

function busy(): boolean {
  return Array.from(document.querySelectorAll(LOADING_SELECTOR)).some(showsWait)
}

export default function LoadingSound() {
  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return
    let gestured = false
    const onGesture = () => { gestured = true }
    document.addEventListener('pointerdown', onGesture, { capture: true, once: true })
    document.addEventListener('keydown', onGesture, { capture: true, once: true })

    let wait: Wait | null = null
    let timer: ReturnType<typeof setTimeout> | undefined
    let queued = false

    const mayPlay = () => gestured && !followUpsHeld() && msSinceSound('begin') >= LAUNCH_COVERS_MS

    function check() {
      queued = false
      const step = waitStep(wait, busy(), Date.now(), location.pathname, mayPlay())
      const began = !!step.wait && step.wait.since !== wait?.since
      wait = step.wait
      if (step.cue) playSound(step.cue)
      if (began || !wait) clearTimeout(timer)
      // The wait is heard once it has shown for as long as the mark takes to
      // fade in, which no DOM change marks: look again then.
      if (began) timer = setTimeout(check, LOADING_HEARD_MS + 20)
    }

    // A batch of changes is read once, after it has all landed, so a page that
    // swaps one loading line for another isn't heard as a wait ending and a
    // new one beginning.
    const observer = new MutationObserver(() => {
      // Silent: no wait to hear, so no reason to look through the page on
      // every change. A wait already begun is forgotten.
      if (!soundAudible()) {
        wait = null
        clearTimeout(timer)
        return
      }
      if (queued) return
      queued = true
      queueMicrotask(check)
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      clearTimeout(timer)
      document.removeEventListener('pointerdown', onGesture, true)
      document.removeEventListener('keydown', onGesture, true)
    }
  }, [])
  return null
}
