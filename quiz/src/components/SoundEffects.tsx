import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { followUpsHeld, holdFollowUps, msSinceSound, playSound, prepareSound, setSecondBeat, unlockSound } from '@/lib/soundEngine'
import { pressActivates, pressCues, releaseDelay, routeCue, type InteractionTarget } from '@/lib/soundInteractions'
import { effectiveAction, paperMove } from '@/lib/viewTransition'
import { OVERLAY_SELECTOR } from '@/lib/overlaySound'

/**
 * Mounted once at the app root. Gives *every* interaction a sound without
 * touching every component:
 *
 *   • one delegated pointer listener plays the press cue for whatever
 *     interactive element was hit (see `lib/soundInteractions.ts` for the
 *     mapping, and `data-sound` to override or silence it per element)
 *   • keyboard activation (Enter/Space on a focused control) gets the same cue
 *   • the first gesture unlocks the AudioContext, so a cue fired later from a
 *     timer — a level-up ceremony, say — isn't eaten by the autoplay policy
 *
 * Renders nothing.
 */

/** Elements that are interactive enough to deserve a cue. */
const INTERACTIVE_SELECTOR = 'a, button, summary, input, textarea, select, [role], [data-sound]'

/**
 * How long a quiz launch keeps the route-change whoosh quiet. Long enough to
 * cover `begin`'s run-up and the note it lands on (~1s), short enough that a
 * navigation a user makes *after* the quiz has opened still sounds.
 */
const LAUNCH_COVERS_NAVIGATION_MS = 1400

/**
 * The cues that launch a quiz: `begin`, and the desk's own launches that
 * stand in for it — a past paper's seal broken, questions drawn at random,
 * the hand-picked ones squared and banded. Each covers the move it causes.
 */
const LAUNCH_CUES = ['begin', 'paperSeal', 'diceDraw', 'cardsBanded'] as const

/**
 * How long after a touch press the click it produces is ignored. The pointer
 * pass already sounded that press; browsers disagree about the `detail` on a
 * click synthesised from a tap, so the keyboard path is closed for a moment
 * rather than trusted to tell them apart.
 */
const CLICK_ECHO_MS = 700

/**
 * How long a cue that is the whole of a moment (`discard`) keeps the `close`,
 * `lay` and page-move cues it causes quiet: long enough for the sheet it was
 * pressed in to go, short enough that a press after it still sounds.
 */
const MOMENT_COVERS_MS = 500

// The last route we made a sound for. Module-level rather than a ref so
// StrictMode's mount → unmount → remount doesn't read as a navigation and fire
// a cue before the user has touched anything.
let lastSoundedPath: string | null = null

/**
 * Roles that describe what something *is* rather than make it a control: a
 * level square drawn as `role="img"` inside a button is part of the button's
 * face, and a press on it is a press on the button.
 */
const PICTURE_ROLES = new Set(['img', 'presentation', 'none', 'status', 'progressbar', 'meter', 'note', 'tooltip', 'separator'])

/** How far up from a press to look for the element drawn as pressable. */
const POINTER_DEPTH = 6

/**
 * Whether the pressed element is drawn as something to press: the pointer
 * cursor, which the stylesheet gives every button and which a row with its
 * own click handler sets for itself. The cursor is inherited, so anything
 * inside such a row reports it too.
 */
function drawnPressable(node: Element): boolean {
  try { return getComputedStyle(node).cursor === 'pointer' } catch { return false }
}

/** The nearest element up from `node` that sets the pointer cursor itself. */
function pointerHost(node: Element): HTMLElement | null {
  let el: Element | null = node
  let host: HTMLElement | null = null
  for (let i = 0; el && el !== document.body && i < POINTER_DEPTH; i++, el = el.parentElement) {
    if (!drawnPressable(el)) break
    if (el instanceof HTMLElement) host = el
  }
  return host
}

/**
 * The nearest element around `node` that is worth a cue, and whether it was
 * reached through a `<label>` (whose press the browser repeats as a click on
 * its control).
 */
function findTarget(node: EventTarget | null): { el: HTMLElement | null; viaLabel: boolean } {
  if (!(node instanceof Element)) return { el: null, viaLabel: false }
  // Nearest wins: the selector matches both real controls and `data-sound`
  // wrappers, so a button inside a `data-sound="none"` card still clicks, while
  // a press on the card itself takes the card's cue. A picture inside a
  // control is passed over, unless it names a cue of its own.
  let el = node.closest<HTMLElement>(INTERACTIVE_SELECTOR)
  while (el && el.dataset.sound === undefined && PICTURE_ROLES.has(el.getAttribute('role') ?? '')) {
    el = el.parentElement?.closest<HTMLElement>(INTERACTIVE_SELECTOR) ?? null
  }
  // A label's text is its control: a press on it ticks the box it names.
  const label = node.closest('label')
  const control = label?.control
  if (label && control instanceof HTMLElement && (!el || label.contains(el)) && !(el && el.dataset.sound !== undefined)) {
    return { el: control, viaLabel: true }
  }
  // Nothing that is a control by its tag or role: a row that is pressable
  // only by its own click handler still clicks, found by its cursor.
  if (!el) el = pointerHost(node)
  return { el, viaLabel: false }
}

/** Ticked or pressed in, read before the press changes it; `null` for a control that is neither. */
function checkedState(target: HTMLElement): boolean | null {
  if (target instanceof HTMLInputElement && (target.type === 'checkbox' || target.type === 'radio')) return target.checked
  const state = target.getAttribute('aria-checked') ?? target.getAttribute('aria-pressed') ?? target.dataset.checked
  return state === 'true' ? true : state === 'false' ? false : null
}

/**
 * Whether the control shows something folded open, read before the press
 * changes it: `aria-expanded` on a disclosure button, the `open` of the
 * `<details>` a `<summary>` belongs to. `null` for a control that folds nothing.
 */
function expandedState(target: HTMLElement): boolean | null {
  if (target.tagName === 'SUMMARY') {
    const details = target.parentElement
    return details instanceof HTMLDetailsElement ? details.open : null
  }
  const expanded = target.getAttribute('aria-expanded')
  return expanded === null ? null : expanded === 'true'
}

function describe(target: HTMLElement | null, pressed?: EventTarget | null): InteractionTarget | null {
  if (!target) return null

  const input = target instanceof HTMLInputElement ? target : null
  const from = pressed instanceof Element ? pressed : target
  return {
    tag: target.tagName,
    explicit: target.dataset.sound,
    role: target.getAttribute('role'),
    type: input?.type ?? target.getAttribute('type'),
    disabled:
      (target as HTMLButtonElement).disabled === true ||
      target.getAttribute('aria-disabled') === 'true',
    checked: checkedState(target),
    expanded: expandedState(target),
    closesOverlay: /^close\b/i.test(target.getAttribute('aria-label') ?? '') && !!target.closest(OVERLAY_SELECTOR),
    popup: !!target.getAttribute('aria-haspopup') && target.getAttribute('aria-haspopup') !== 'false',
    pointer: drawnPressable(from),
  }
}

export default function SoundEffects() {
  const location = useLocation()

  // The noise and the room are worked out while the page is idle, so the first
  // press and the first right answer don't wait for them.
  useEffect(() => prepareSound(), [])

  useEffect(() => {
    // A touch press in flight: where it started and what it landed on. Only one
    // is tracked — a second finger during a press isn't a press of its own.
    let pending: { id: number; x: number; y: number; target: HTMLElement; area: Element; node: EventTarget | null } | null = null
    let clickEchoUntil = 0
    // A sounded mouse button that is down, until it comes back up.
    let held: { at: number; viaLabel: boolean; target: HTMLElement; area: Element; node: EventTarget | null } | null = null

    function sound(target: HTMLElement | null, pressed?: EventTarget | null, strike?: 'clickUp') {
      const cues = pressCues(describe(target, pressed), strike)
      for (const cue of cues) playSound(cue)
      const event = cues[cues.length - 1] ?? null
      // Removing something is the moment: the menu or sheet it closes and the
      // page it leaves don't need a cue of their own.
      if (event === 'discard') holdFollowUps(MOMENT_COVERS_MS)
      // So is a press marked `data-sound-covers`: its own cue stands for the
      // sheet or reader it opens (a binder opened, a ledger laid open), so
      // that overlay's arrival stays quiet.
      else if (event && target?.closest('[data-sound-covers]')) holdFollowUps(MOMENT_COVERS_MS)
      return event !== null
    }

    function onPointerDown(e: PointerEvent) {
      unlockSound()
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const { el: target, viaLabel } = findTarget(e.target)

      // A mouse button going down is heard the instant it happens, which is
      // what makes it feel like a physical button. What the press does is
      // heard when it does it: with the button coming back up.
      if (e.pointerType === 'mouse') {
        pending = null
        held = null
        if (!target || pressCues(describe(target, e.target)).length === 0) return
        playSound('clickDown')
        held = { at: performance.now(), viaLabel, target, area: viaLabel ? (e.target as Element).closest('label') ?? target : target, node: e.target }
        return
      }

      // A finger is different. The same touch-down starts a scroll, and the
      // control it happened to land on is never activated — so hold the cue
      // until the release says the press was really a press.
      // A press through a label counts where the label is drawn.
      const area = (viaLabel && e.target instanceof Element ? e.target.closest('label') : null) ?? target
      pending = target && area ? { id: e.pointerId, x: e.clientX, y: e.clientY, target, area, node: e.target } : null
    }

    function onPointerUp(e: PointerEvent) {
      // The up beat, wherever the pointer has got to: a button held and let go
      // elsewhere still comes up.
      if (e.pointerType === 'mouse') {
        if (!held || e.button !== 0) return
        const { at, viaLabel, target, area, node } = held
        held = null
        setSecondBeat(releaseDelay(performance.now() - at))
        const over = document.elementFromPoint(e.clientX, e.clientY)
        // Let go elsewhere, it did nothing: the button alone.
        if (!(over && area.contains(over)) || !sound(target, node, 'clickUp')) playSound('clickUp')
        // A label's press comes back as a click on its control: heard once.
        else if (viaLabel) clickEchoUntil = performance.now() + CLICK_ECHO_MS
        return
      }
      const press = pending
      pending = null
      if (!press || press.id !== e.pointerId) return

      const released = document.elementFromPoint(e.clientX, e.clientY)
      const activated = pressActivates({
        movedPx: Math.hypot(e.clientX - press.x, e.clientY - press.y),
        onTarget: released instanceof Node && press.area.contains(released),
      })
      if (!activated) return

      // `checked` is still the pre-press state here — the browser applies the
      // change on click, which comes after — so a switch's cue keeps describing
      // the state being entered.
      if (sound(press.target, press.node)) clickEchoUntil = performance.now() + CLICK_ECHO_MS
    }

    // The browser takes the gesture over — a scroll, a pull-to-refresh, a
    // system edge swipe. Whatever it became, it wasn't a press.
    function onPointerCancel() { pending = null }

    // Keyboard activation synthesises a click with `detail === 0`; pointer
    // clicks always report a positive detail, so this only fires for the cases
    // the pointer pass missed.
    function onClick(e: MouseEvent) {
      if (e.detail !== 0) return
      if (performance.now() < clickEchoUntil) return
      sound(findTarget(e.target).el, e.target)
    }

    // Every key, not the first alone: a tab put away is suspended again.
    function onKeyDown() { unlockSound() }

    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('pointerup', onPointerUp, true)
    document.addEventListener('pointercancel', onPointerCancel, true)
    document.addEventListener('click', onClick, true)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('pointerup', onPointerUp, true)
      document.removeEventListener('pointercancel', onPointerCancel, true)
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [])

  // A route change is a bigger movement than the link press that caused it, so
  // it is an event of its own, silent since the whooshes went (the soundtrack
  // hears it). The very first route is silent — nothing has
  // moved yet, and playing here would try to open an AudioContext before the
  // page has seen a gesture.
  //
  // Except behind a launch: pressing "Start Quiz" navigates, and the movement
  // it caused doesn't need announcing over `begin`.
  //
  // Which cue is the page move's own shape (`paperMove`): a sheet laid over is
  // `navigate`, Back lifting it off is `back`, and a move between the four
  // places is `slide`. A redirect (`REPLACE`) draws nothing and plays nothing.
  const path = location.pathname
  const action = useNavigationType()
  useEffect(() => {
    if (lastSoundedPath === path) return
    const from = lastSoundedPath
    lastSoundedPath = path
    if (from === null) return
    if (LAUNCH_CUES.some(cue => msSinceSound(cue) < LAUNCH_COVERS_NAVIGATION_MS)) return
    if (followUpsHeld()) return
    const cue = routeCue(paperMove(from, path, effectiveAction(action, location.state)))
    if (cue) playSound(cue)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the state is read for the move that changed the path
  }, [path, action])

  return null
}
