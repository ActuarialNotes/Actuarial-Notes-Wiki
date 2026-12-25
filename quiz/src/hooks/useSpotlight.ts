import { useEffect, useSyncExternalStore, type RefObject } from 'react'
import { ARTICLE_SECTION_CLASS } from '@/lib/articleSections'
import {
  companions,
  DEFAULT_STRENGTH,
  parseStrength,
  pickFocus,
  SPOTLIGHT_DIM,
  type BlockBox,
  type SpotlightStrength,
} from '@/lib/spotlight'

/**
 * Spotlight (lib/spotlight.ts): the reader's choice, and the layer that marks
 * an article's blocks.
 *
 * The choice is one for the whole app, like the figures' Hide
 * (`useFiguresCollapsed`): off by default, and Strong until another strength
 * is picked. It is kept in the browser.
 */

const ON_KEY = 'spotlight'
const STRENGTH_KEY = 'spotlight-strength'

interface SpotlightPref {
  on: boolean
  strength: SpotlightStrength
}

function readStored(): SpotlightPref {
  try {
    return { on: localStorage.getItem(ON_KEY) === '1', strength: parseStrength(localStorage.getItem(STRENGTH_KEY)) }
  } catch {
    return { on: false, strength: DEFAULT_STRENGTH }
  }
}

let pref = readStored()
const listeners = new Set<() => void>()

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
  }
}

function setPref(next: SpotlightPref): void {
  if (next.on === pref.on && next.strength === pref.strength) return
  pref = next
  try {
    localStorage.setItem(ON_KEY, next.on ? '1' : '0')
    localStorage.setItem(STRENGTH_KEY, next.strength)
  } catch {
    /* the choice just won't outlive the session */
  }
  listeners.forEach(listener => listener())
}

export function setSpotlightOn(on: boolean): void {
  setPref({ ...pref, on })
}

export function setSpotlightStrength(strength: SpotlightStrength): void {
  setPref({ ...pref, strength })
}

export function useSpotlightPref(): SpotlightPref {
  return useSyncExternalStore(subscribe, () => pref, () => pref)
}

type Kind = 'block' | 'heading' | 'picture'

const HEADING = /^H[1-6]$/

/**
 * An article's blocks in reading order: its children, and those of each `##`
 * section. Only the article's own section wrappers are opened: a trap or idea
 * card is a <section> too, and it is one block.
 */
function collectBlocks(article: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = []
  const walk = (parent: Element) => {
    for (const child of Array.from(parent.children)) {
      if (!(child instanceof HTMLElement)) continue
      if (child.classList.contains(ARTICLE_SECTION_CLASS)) walk(child)
      else out.push(child)
    }
  }
  walk(article)
  return out
}

function wordsOutsideControls(el: HTMLElement): boolean {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.textContent?.trim() && !n.parentElement?.closest('button')) return true
  }
  return false
}

function kindOf(el: HTMLElement): Kind {
  if (HEADING.test(el.tagName)) return 'heading'
  // A paragraph holding only a picture (the vault's `![[figure]]`), whose only
  // words are its controls (the figure's Hide).
  // A block with no words of its own (a picture, or a figure the reader hides)
  // is never in focus itself.
  if (!wordsOutsideControls(el)) return 'picture'
  return 'block'
}

/**
 * Marks the block of `articleRef` the reader is on (`data-spotlight="on"`), its
 * companions (`"near"`) and dims the rest through `.spotlight` in index.css.
 * `scrollRef` is the element that scrolls (the reader's body); without it the
 * window does (a concept's own page).
 */
export function useSpotlight(
  articleRef: RefObject<HTMLElement | null>,
  scrollRef: RefObject<HTMLElement | null> | undefined,
  enabled: boolean,
): void {
  const { on, strength } = useSpotlightPref()
  const active = enabled && on

  useEffect(() => {
    const article = articleRef.current
    if (!active || !article) return
    const scroller: HTMLElement | Window = scrollRef?.current ?? window

    let blocks: HTMLElement[] = []
    let kinds: Kind[] = []
    let pinned: number | null = null
    let hovered: number | null = null
    let pointerX = NaN
    let pointerY = NaN
    let frame = 0

    article.classList.add('spotlight')

    const collect = () => {
      for (const b of blocks) delete b.dataset.spotlight
      blocks = collectBlocks(article)
      kinds = blocks.map(kindOf)
      pinned = null
      hovered = null
    }

    // Where the readable view starts: the top of the scroller (or, on the
    // window, under the floating bar), pushed down by a section heading
    // pinned there.
    const viewEdges = (): { edge: number; viewBottom: number } => {
      let top = 0
      let bottom = window.innerHeight
      if (scroller instanceof Window) {
        top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--floating-search-height')) || 0
      } else {
        const r = scroller.getBoundingClientRect()
        top = r.top
        bottom = r.bottom
      }
      let edge = top
      for (let i = 0; i < blocks.length; i++) {
        if (kinds[i] !== 'heading') continue
        const h = blocks[i]
        if (getComputedStyle(h).position !== 'sticky') continue
        const r = h.getBoundingClientRect()
        if (r.top <= top + 1 + Math.max(0, parseFloat(getComputedStyle(h).top) || 0) && r.bottom > edge) edge = r.bottom
      }
      return { edge, viewBottom: bottom }
    }

    const update = () => {
      frame = 0
      if (!blocks.length) return
      const boxes: BlockBox[] = blocks.map((el, i) => {
        const r = el.getBoundingClientRect()
        return { top: r.top, bottom: r.bottom, candidate: kinds[i] === 'block' }
      })
      const pick = pickFocus(boxes, { ...viewEdges(), pinned, hovered })
      pinned = pick.pinned
      const near = new Set(companions(kinds, pick.active))
      blocks.forEach((el, i) => {
        const state = i === pick.active ? 'on' : near.has(i) ? 'near' : undefined
        if (el.dataset.spotlight !== state) {
          if (state) el.dataset.spotlight = state
          else delete el.dataset.spotlight
        }
      })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    // A scroll hands the focus to the top block in view, whatever the pointer
    // rests on, until the mouse moves again.
    const onScroll = () => {
      hovered = null
      schedule()
    }

    // With a mouse (desktop), the block under the pointer is in focus. A
    // pointer event with no movement (a browser's synthetic one after a
    // scroll) changes nothing, so the wheel keeps the top-block rule.
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (e.clientX === pointerX && e.clientY === pointerY) return
      pointerX = e.clientX
      pointerY = e.clientY
      const i = blocks.findIndex(b => b.contains(e.target as Node))
      const next = i >= 0 && kinds[i] === 'block' ? i : hovered
      if (next === hovered) return
      hovered = next
      schedule()
    }
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || hovered == null) return
      hovered = null
      schedule()
    }

    // A click or tap holds the focus on its block while it is on screen.
    const onClick = (e: MouseEvent) => {
      const i = blocks.findIndex(b => b.contains(e.target as Node))
      if (i < 0 || kinds[i] !== 'block') return
      pinned = i
      schedule()
    }

    // The markdown re-renders (Fact Check marks, a heading's anchor): take the
    // blocks again.
    const observer = new MutationObserver(records => {
      if (records.some(r => r.type === 'childList')) {
        collect()
        schedule()
      }
    })

    collect()
    update()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', schedule)
    article.addEventListener('click', onClick)
    article.addEventListener('pointermove', onPointerMove)
    article.addEventListener('pointerleave', onPointerLeave)
    observer.observe(article, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', schedule)
      article.removeEventListener('click', onClick)
      article.removeEventListener('pointermove', onPointerMove)
      article.removeEventListener('pointerleave', onPointerLeave)
      article.classList.remove('spotlight')
      for (const b of blocks) delete b.dataset.spotlight
    }
  }, [active, articleRef, scrollRef])

  useEffect(() => {
    const article = articleRef.current
    if (!active || !article) return
    article.style.setProperty('--spotlight-dim', String(SPOTLIGHT_DIM[strength]))
    return () => {
      article.style.removeProperty('--spotlight-dim')
    }
  }, [active, strength, articleRef])
}
