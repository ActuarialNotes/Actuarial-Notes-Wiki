import { useLayoutEffect, useRef, type RefObject } from 'react'
import { motionAllowed } from '@/lib/viewTransition'
import { flipPlan, type Box } from '@/lib/flipList'
import { SMEAR_EASING } from '@/lib/motion'

const MOVE_MS = 320
const ENTER_MS = 220
/** Past this many items the list is redrawn plainly: measuring them all costs more than it shows. */
const MAX_ITEMS = 120

/** The flip each item is running, so a quick second change takes over from it rather than stacking. */
const running = new WeakMap<Element, Animation>()

/** Where an item lies, without the translate and scale a running flip is drawing it at. */
function layoutBox(el: HTMLElement): { left: number; top: number } {
  const box = el.getBoundingClientRect()
  if (!running.has(el)) return box
  const look = getComputedStyle(el)
  const [tx = 0, ty = 0] = (look.translate === 'none' ? '' : look.translate).split(' ').map(v => parseFloat(v) || 0)
  const scale = look.scale === 'none' ? 1 : parseFloat(look.scale) || 1
  // A scale is drawn about the centre: grow the box back to its own size around it.
  const width = box.width / scale
  const height = box.height / scale
  return {
    left: box.left - tx - (width - box.width) / 2,
    top: box.top - ty - (height - box.height) / 2,
  }
}

function play(el: HTMLElement | undefined, keyframes: Keyframe[], duration: number) {
  if (!el || typeof el.animate !== 'function') return
  running.get(el)?.cancel()
  const animation = el.animate(keyframes, { duration, easing: SMEAR_EASING })
  running.set(el, animation)
  animation.onfinish = () => { if (running.get(el) === animation) running.delete(el) }
}

/**
 * **A list that rearranges** (lib/flipList.ts). Give the list's element this
 * ref and mark each item `data-flip="<its key>"`. Whenever `signature` changes
 * (the filter, the sort), the items that stay slide to their new places and
 * the new ones fade in, on the smear cut (lib/motion.ts). Positions are
 * measured from the list itself, so a scroll between two changes moves
 * nothing, whether the page scrolls or a panel the list sits in does. A
 * change that lands mid-move (a query typed a letter at a time) reads where
 * each row really lies, with the move it is making taken out, and the new
 * move takes over from the old.
 *
 * Every list a reader filters uses it: the one search and Practice's, the
 * Resources shelf and an exam's readings, the Store, the Tools screen, Data
 * Sources and All exams. A key need only be unique within the list.
 */
export function useFlipList<T extends HTMLElement>(signature: unknown): RefObject<T> {
  const ref = useRef<T>(null)
  const before = useRef(new Map<string, Box>())
  const last = useRef(signature)

  useLayoutEffect(() => {
    const list = ref.current
    if (!list) return
    const items = Array.from(list.querySelectorAll<HTMLElement>('[data-flip]'))
    const after = new Map<string, Box>()
    const byKey = new Map<string, HTMLElement>()
    if (items.length <= MAX_ITEMS) {
      const origin = list.getBoundingClientRect()
      for (const item of items) {
        const box = layoutBox(item)
        const key = item.dataset.flip!
        after.set(key, { left: box.left - origin.left, top: box.top - origin.top })
        byKey.set(key, item)
      }
    }
    const changed = last.current !== signature
    last.current = signature
    const was = before.current
    before.current = after
    if (!changed || !motionAllowed()) return

    const plan = flipPlan(was, after, window.innerHeight * 1.2)
    for (const { key, dx, dy } of plan.moved) {
      play(byKey.get(key), [{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], MOVE_MS)
    }
    for (const key of plan.entered) {
      play(byKey.get(key), [{ opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1 }], ENTER_MS)
    }
  })

  return ref
}
