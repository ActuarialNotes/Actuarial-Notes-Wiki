import { describe, it, expect, vi } from 'vitest'
import {
  viewTransitionsSupported,
  motionAllowed,
  startViewTransition,
  steppedMove,
  STEP_NEXT,
  STEP_PREV,
  canTransition,
  deskPlace,
  paperMove,
  coverHeld,
  coverMove,
  isPageMove,
  sheetInset,
  moveScreen,
} from './viewTransition'

describe('viewTransitionsSupported', () => {
  it('reads the API off the document', () => {
    expect(viewTransitionsSupported({ startViewTransition: () => {} } as unknown as Document)).toBe(true)
    expect(viewTransitionsSupported({} as Document)).toBe(false)
    expect(viewTransitionsSupported(null)).toBe(false)
  })
})

describe('motionAllowed', () => {
  function win(matches: boolean): Window {
    return { matchMedia: () => ({ matches }) } as unknown as Window
  }

  it('is false when the reader asked for reduced motion', () => {
    expect(motionAllowed(win(true))).toBe(false)
    expect(motionAllowed(win(false))).toBe(true)
  })

  it('assumes motion is fine where the query cannot be asked', () => {
    expect(motionAllowed(null)).toBe(true)
    expect(motionAllowed({ matchMedia: () => { throw new Error('nope') } } as unknown as Window)).toBe(true)
  })
})

describe('startViewTransition', () => {
  const allowsMotion = { matchMedia: () => ({ matches: false }) } as unknown as Window

  it('runs the update inside a transition when it can', () => {
    const update = vi.fn()
    const startVT = vi.fn((cb: () => void) => { cb(); return { finished: Promise.resolve() } })
    startViewTransition(update, {
      doc: { startViewTransition: startVT } as unknown as Document,
      win: allowsMotion,
    })
    expect(startVT).toHaveBeenCalledOnce()
    expect(update).toHaveBeenCalledOnce()
  })

  it('still updates when the browser has no API', () => {
    const update = vi.fn()
    startViewTransition(update, { doc: {} as Document, win: allowsMotion })
    expect(update).toHaveBeenCalledOnce()
  })

  it('still updates, without a transition, under reduced motion', () => {
    const update = vi.fn()
    const startVT = vi.fn()
    startViewTransition(update, {
      doc: { startViewTransition: startVT } as unknown as Document,
      win: { matchMedia: () => ({ matches: true }) } as unknown as Window,
    })
    expect(startVT).not.toHaveBeenCalled()
    expect(update).toHaveBeenCalledOnce()
  })

  it('falls back to a plain update when starting one throws', () => {
    const update = vi.fn()
    startViewTransition(update, {
      doc: { startViewTransition: () => { throw new Error('nope') } } as unknown as Document,
      win: allowsMotion,
    })
    expect(update).toHaveBeenCalledOnce()
  })

  it('runs the fallback, not the update, when no transition can run', () => {
    const update = vi.fn()
    const fallback = vi.fn()
    startViewTransition(update, { doc: {} as Document, win: allowsMotion, fallback })
    expect(fallback).toHaveBeenCalledOnce()
    expect(update).not.toHaveBeenCalled()
  })

  it('writes the move and the sheet inset to the root, and clears the move when it lands', async () => {
    const dataset: Record<string, string> = {}
    const props: Record<string, string> = {}
    let finish!: () => void
    const finished = new Promise<void>(resolve => { finish = resolve })
    const doc = {
      documentElement: { dataset, style: { setProperty: (k: string, v: string) => { props[k] = v } } },
      startViewTransition: (cb: () => void) => { cb(); return { finished, ready: Promise.resolve() } },
    } as unknown as Document
    startViewTransition(() => {}, { doc, win: allowsMotion, paper: 'push', inset: 255.6 })
    expect(dataset.paper).toBe('push')
    expect(props['--paper-inset']).toBe('256px')
    finish()
    await finished
    await Promise.resolve()
    expect(dataset.paper).toBeUndefined()
  })

  it('leaves a newer transition\'s move in place when an older one lands', async () => {
    const dataset: Record<string, string> = {}
    const resolvers: (() => void)[] = []
    const doc = {
      documentElement: { dataset, style: { setProperty: () => {} } },
      startViewTransition: (cb: () => void) => {
        cb()
        return { finished: new Promise<void>(r => resolvers.push(r)), ready: Promise.resolve() }
      },
    } as unknown as Document
    startViewTransition(() => {}, { doc, win: allowsMotion, paper: 'next' })
    startViewTransition(() => {}, { doc, win: allowsMotion, paper: 'turn' })
    resolvers[0]()
    await Promise.resolve()
    await Promise.resolve()
    expect(dataset.paper).toBe('turn')
  })

  it('lands a move asked for inside another\'s update in that update, rather than starting its own', () => {
    const startVT = vi.fn((cb: () => void) => { cb(); return { finished: Promise.resolve() } })
    const doc = { startViewTransition: startVT } as unknown as Document
    const inner = vi.fn()
    const innerFallback = vi.fn()
    startViewTransition(() => {
      // A page mounting inside a page move, changing its screen as it does.
      startViewTransition(inner, { doc, win: allowsMotion, fallback: innerFallback })
    }, { doc, win: allowsMotion })
    expect(startVT).toHaveBeenCalledOnce()
    expect(innerFallback).toHaveBeenCalledOnce()
    expect(inner).not.toHaveBeenCalled()
    // And once that update is done, the next move is a move of its own.
    startViewTransition(() => {}, { doc, win: allowsMotion })
    expect(startVT).toHaveBeenCalledTimes(2)
  })

  it('swallows a skipped transition rather than surfacing an unhandled rejection', () => {
    const update = vi.fn()
    expect(() => startViewTransition(update, {
      doc: {
        startViewTransition: (cb: () => void) => {
          cb()
          return { finished: Promise.reject(new Error('skipped')) }
        },
      } as unknown as Document,
      win: allowsMotion,
    })).not.toThrow()
  })
})

describe('sheetInset', () => {
  it('starts the sheet at the left edge of <main>', () => {
    const doc = {
      querySelector: (sel: string) => (sel === 'main' ? { getBoundingClientRect: () => ({ left: 256 }) } : null),
    } as unknown as Document
    expect(sheetInset(doc)).toBe(256)
  })

  it('is the whole width where there is no <main> or no document', () => {
    expect(sheetInset({ querySelector: () => null } as unknown as Document)).toBe(0)
    expect(sheetInset(null)).toBe(0)
  })
})

describe('moveScreen', () => {
  const allowsMotion = { matchMedia: () => ({ matches: false }) } as unknown as Window

  function desk(left: number) {
    const dataset: Record<string, string> = {}
    const props: Record<string, string> = {}
    const startVT = vi.fn((cb: () => void) => { cb(); return { finished: new Promise<void>(() => {}), ready: Promise.resolve() } })
    const doc = {
      documentElement: { dataset, style: { setProperty: (k: string, v: string) => { props[k] = v } } },
      querySelector: () => ({ getBoundingClientRect: () => ({ left }) }),
      startViewTransition: startVT,
    } as unknown as Document
    return { doc, dataset, props, startVT }
  }

  it('draws a change of screen as the page move it names, cut to the page\'s sheet', () => {
    const { doc, dataset, props, startVT } = desk(240)
    const update = vi.fn()
    moveScreen('push', update, { doc, win: allowsMotion })
    expect(startVT).toHaveBeenCalledOnce()
    expect(update).toHaveBeenCalledOnce()
    expect(dataset.paper).toBe('push')
    expect(props['--paper-inset']).toBe('240px')
  })

  it('turns a sheet within a page without cutting it', () => {
    const { doc, dataset, props } = desk(240)
    moveScreen('turn', () => {}, { doc, win: allowsMotion })
    expect(dataset.paper).toBe('turn')
    expect(props['--paper-inset']).toBe('0px')
  })

  it('still changes the screen, at once, where no transition can run', () => {
    const update = vi.fn()
    moveScreen('pop', update, { doc: {} as Document, win: allowsMotion })
    expect(update).toHaveBeenCalledOnce()
  })
})

describe('canTransition', () => {
  it('needs both the API and a reader who is fine with motion', () => {
    const doc = { startViewTransition: () => {} } as unknown as Document
    const win = (matches: boolean) => ({ matchMedia: () => ({ matches }) }) as unknown as Window
    expect(canTransition({ doc, win: win(false) })).toBe(true)
    expect(canTransition({ doc, win: win(true) })).toBe(false)
    expect(canTransition({ doc: {} as Document, win: win(false) })).toBe(false)
  })
})

describe('deskPlace', () => {
  it('lays the four places out left to right in the navigation\'s order, then You', () => {
    const order = ['/dashboard', '/wiki', '/', '/apply', '/you'].map(p => deskPlace(p).tab)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
    expect(new Set(order).size).toBe(order.length)
  })

  it("lays Practice's own screens over it: the Quiz screen, past papers, flashcards and the search", () => {
    for (const path of ['/practice/quiz', '/papers', '/flashcards', '/search']) {
      expect(deskPlace(path)).toEqual({ tab: deskPlace('/').tab, depth: 1 })
      expect(paperMove('/', path, 'PUSH')).toBe('push')
      expect(paperMove(path, '/', 'POP')).toBe('pop')
    }
  })

  it('puts a tab\'s deeper pages on the same tab, further down', () => {
    expect(deskPlace('/wiki')).toEqual({ tab: deskPlace('/wiki').tab, depth: 0 })
    expect(deskPlace('/wiki/exam/Exam%20P-1').tab).toBe(deskPlace('/wiki').tab)
    expect(deskPlace('/wiki/exam/Exam%20P-1').depth).toBe(1)
    expect(deskPlace('/wiki/concept/Bayes').depth).toBe(2)
    expect(deskPlace('/quiz').tab).toBe(deskPlace('/').tab)
    expect(deskPlace('/quiz').depth).toBeGreaterThan(deskPlace('/').depth)
    // Games lies over the Quiz tab's exam list, as a quiz does.
    expect(deskPlace('/games')).toEqual({ tab: deskPlace('/').tab, depth: deskPlace('/quiz').depth })
    // Quiz Battle and Concept Craft lie over Games.
    expect(deskPlace('/battle')).toEqual({ tab: deskPlace('/').tab, depth: 2 })
    expect(deskPlace('/craft')).toEqual({ tab: deskPlace('/').tab, depth: 2 })
    expect(deskPlace('/craft/exam-p-general-probability')).toEqual({ tab: deskPlace('/').tab, depth: 2 })
    expect(deskPlace('/review').depth).toBeGreaterThan(deskPlace('/quiz').depth)
  })

  it('lays Resources over Study Guides, with a resource page a sheet over the shelf', () => {
    const shelf = deskPlace('/wiki/resources')
    expect(shelf).toEqual({ tab: deskPlace('/wiki').tab, depth: 1 })
    expect(deskPlace('/wiki/resource/Werner')).toEqual({ tab: shelf.tab, depth: 2 })
    expect(paperMove('/wiki', '/wiki/resources', 'PUSH')).toBe('push')
    expect(paperMove('/wiki/resources', '/wiki', 'PUSH')).toBe('pop')
    expect(paperMove('/wiki/resources', '/wiki/resource/Werner', 'PUSH')).toBe('push')
    expect(paperMove('/wiki/resource/Werner', '/wiki/resources', 'PUSH')).toBe('pop')
    expect(paperMove('/wiki/resources', '/wiki/resources?exam=Exam+7', 'PUSH')).toBeNull()
  })

  it('lays Projects over Apply, with an attempt a sheet over the list', () => {
    expect(deskPlace('/project')).toEqual({ tab: deskPlace('/apply').tab, depth: 1 })
    expect(deskPlace('/project/pcpa/p-123')).toEqual({ tab: deskPlace('/apply').tab, depth: 2 })
    // Team projects: Apply, a cohort over it, a project's workspace over the cohort.
    expect(deskPlace('/apply/team')).toEqual({ tab: deskPlace('/apply').tab, depth: 1 })
    expect(deskPlace('/apply/team/care-w27')).toEqual({ tab: deskPlace('/apply').tab, depth: 2 })
    expect(deskPlace('/apply/team/care-w27/flood')).toEqual({ tab: deskPlace('/apply').tab, depth: 3 })
    expect(paperMove('/apply/team/care-w27/flood', '/apply/team/care-w27', 'PUSH')).toBe('pop')
    expect(paperMove('/apply', '/project', 'PUSH')).toBe('push')
    expect(paperMove('/project', '/apply', 'PUSH')).toBe('pop')
    expect(paperMove('/project', '/project/pcpa/p-123', 'PUSH')).toBe('push')
    expect(paperMove('/project/pcpa/p-123', '/project/pcpa/p-123?view=report', 'PUSH')).toBeNull()
  })

  it('ignores the query, the hash and a trailing slash', () => {
    expect(deskPlace('/wiki/?q=x#top')).toEqual(deskPlace('/wiki'))
    expect(deskPlace('/quiz?exam=P')).toEqual(deskPlace('/quiz'))
  })

  it('keeps the quiz builder at `/` from swallowing every other path', () => {
    expect(deskPlace('/settings').tab).not.toBe(deskPlace('/').tab)
    expect(deskPlace('/nowhere').tab).not.toBe(deskPlace('/').tab)
  })

  it('lays Tools and Workflows over Apply, Data Sources over Tools, and each page a sheet over its list', () => {
    const apply = deskPlace('/apply').tab
    expect(deskPlace('/tools')).toEqual({ tab: apply, depth: 1 })
    expect(deskPlace('/workflows')).toEqual({ tab: apply, depth: 1 })
    expect(deskPlace('/data-sources')).toEqual({ tab: apply, depth: 2 })
    expect(deskPlace('/tools/chain-ladder')).toEqual({ tab: apply, depth: 2 })
    expect(deskPlace('/workflows/wf-1')).toEqual({ tab: apply, depth: 2 })
    expect(deskPlace('/data-sources/osfi')).toEqual({ tab: apply, depth: 3 })
    expect(paperMove('/tools', '/data-sources', 'PUSH')).toBe('push')
    expect(paperMove('/tools', '/apply', 'PUSH')).toBe('pop')
  })

  it('lays the league, Settings, the Store, Community and Upgrade over You', () => {
    const you = deskPlace('/you').tab
    for (const path of ['/you/league', '/settings', '/store', '/community', '/upgrade']) {
      expect(deskPlace(path)).toEqual({ tab: you, depth: 1 })
      expect(paperMove('/you', path, 'PUSH')).toBe('push')
    }
    expect(deskPlace('/store/gems')).toEqual({ tab: you, depth: 2 })
    expect(paperMove('/dashboard', '/you', 'PUSH')).toBe('next')
  })
})

describe('paperMove', () => {
  it('slides the desk between tabs, toward the tab it is going to', () => {
    expect(paperMove('/dashboard', '/', 'PUSH')).toBe('next')
    expect(paperMove('/', '/wiki', 'PUSH')).toBe('prev')
    expect(paperMove('/wiki/concept/Bayes', '/flashcards', 'PUSH')).toBe('next')
  })

  it('slides the same way on Back as a click would', () => {
    expect(paperMove('/', '/dashboard', 'POP', -1)).toBe('prev')
    expect(paperMove('/dashboard', '/', 'POP', 1)).toBe('next')
  })

  it('lays a sheet over for a link deeper into a tab, and swipes it off coming up', () => {
    expect(paperMove('/wiki', '/wiki/exam/Exam%20P-1', 'PUSH')).toBe('push')
    expect(paperMove('/', '/quiz?exam=P', 'PUSH')).toBe('push')
    expect(paperMove('/quiz', '/review', 'PUSH')).toBe('push')
    expect(paperMove('/review', '/', 'PUSH')).toBe('pop')
    expect(paperMove('/wiki/concept/A', '/wiki/concept/B', 'PUSH')).toBe('push')
  })

  it('swipes the top sheet off on Back within a tab, and lays it back on Forward', () => {
    expect(paperMove('/wiki/exam/Exam%20P-1', '/wiki', 'POP', -1)).toBe('pop')
    expect(paperMove('/wiki/concept/A', '/wiki/concept/B', 'POP', -1)).toBe('pop')
    expect(paperMove('/wiki', '/wiki/exam/Exam%20P-1', 'POP', 1)).toBe('push')
  })

  it('falls back on depth when the history cannot say which way it moved', () => {
    expect(paperMove('/wiki/exam/Exam%20P-1', '/wiki', 'POP', null)).toBe('pop')
    expect(paperMove('/wiki', '/wiki/exam/Exam%20P-1', 'POP')).toBe('push')
  })

  it('leaves the same page showing something else where it is', () => {
    expect(paperMove('/search?q=a', '/search?q=ab', 'PUSH')).toBeNull()
    expect(paperMove('/wiki', '/wiki#top', 'PUSH')).toBeNull()
    expect(paperMove('/wiki', '/wiki/', 'PUSH')).toBeNull()
  })

  it('lands a redirect at once', () => {
    expect(paperMove('/browse', '/search', 'REPLACE')).toBeNull()
    expect(paperMove('/auth', '/dashboard', 'REPLACE')).toBeNull()
  })
})

describe('coverMove', () => {
  it('opens the cover from Study Guides to an exam, and shuts it on the way back', () => {
    expect(coverMove('/wiki', '/wiki/exam/Exam+P-1+(SOA)', 'push')).toBe('open')
    expect(coverMove('/wiki/exam/Exam+P-1+(SOA)', '/wiki', 'pop')).toBe('shut')
  })
  it('does the same between Practice and the Quiz screen', () => {
    expect(coverMove('/', '/practice/quiz', 'push')).toBe('open')
    expect(coverMove('/practice/quiz', '/', 'pop')).toBe('shut')
    expect(coverMove('/', '/flashcards', 'push')).toBeNull()
    expect(coverMove('/practice/quiz', '/papers', 'push')).toBeNull()
  })
  it('leaves every other move as it was', () => {
    expect(coverMove('/wiki', '/wiki/resources', 'push')).toBeNull()
    expect(coverMove('/wiki/exam/A', '/wiki/exam/B', 'push')).toBeNull()
    expect(coverMove('/', '/wiki/exam/A', 'prev')).toBeNull()
    expect(coverMove('/wiki/concept/A', '/wiki', 'pop')).toBeNull()
  })
})

describe('coverHeld', () => {
  it('holds the cover between two pages that open on one', () => {
    for (const [from, to] of [['/wiki', '/wiki/resources'], ['/', '/apply'], ['/dashboard', '/wiki/exam/A'], ['/wiki/exam/A', '/wiki/exam/B'], ['/apply', '/tools']]) {
      expect(coverHeld(from!, to!), `${from} → ${to}`).toBe(true)
      expect(coverHeld(to!, from!), `${to} → ${from}`).toBe(true)
    }
  })
  it('lets it go with its page where the other has none', () => {
    expect(coverHeld('/wiki', '/wiki/graph')).toBe(false)
    expect(coverHeld('/wiki/concept/A', '/wiki')).toBe(false)
    expect(coverHeld('/tools', '/tools/chain-ladder')).toBe(false)
  })
})

describe('a move under one cover', () => {
  const win = { matchMedia: () => ({ matches: false }) } as unknown as Window
  function run(feet: (number | null)[]) {
    const dataset: Record<string, string> = {}
    const props: Record<string, string> = {}
    const doc = {
      documentElement: { dataset, style: { setProperty: (k: string, v: string) => { props[k] = v } } },
      querySelector: () => {
        const bottom = feet.shift() ?? null
        return bottom === null ? null : { getBoundingClientRect: () => ({ bottom }) }
      },
      startViewTransition: (cb: () => void) => { cb(); return { finished: new Promise<void>(() => {}), ready: Promise.resolve() } },
    } as unknown as Document
    startViewTransition(() => {}, { doc, win, paper: 'push', cover: 'open' })
    return { paper: dataset.paper, travel: props['--paper-cover-travel'] }
  }
  it('measures how far the foot of the cover travels, from the top edge when it is scrolled away', () => {
    expect(run([120, 330])).toEqual({ paper: 'open', travel: '210px' })
    expect(run([-400, 330])).toEqual({ paper: 'open', travel: '330px' })
  })
  it('is an ordinary page move where either page has no cover', () => {
    expect(run([null])).toEqual({ paper: 'push', travel: undefined })
    expect(run([120, null])).toEqual({ paper: 'push', travel: undefined })
  })
})

describe('isPageMove', () => {
  it('tells a page move from a turn within a page', () => {
    for (const move of ['next', 'prev', 'push', 'pop'] as const) expect(isPageMove(move)).toBe(true)
    for (const move of ['turn', 'return'] as const) expect(isPageMove(move)).toBe(false)
  })
})


describe('steppedMove', () => {
  it('slides a step the way it goes', () => {
    expect(steppedMove('PUSH', null, STEP_NEXT)).toBe('next')
    expect(steppedMove('PUSH', null, STEP_PREV)).toBe('prev')
  })
  it('reverses the step on Back and repeats it on Forward', () => {
    expect(steppedMove('POP', STEP_NEXT, null, -1)).toBe('prev')
    expect(steppedMove('POP', STEP_PREV, null, -1)).toBe('next')
    expect(steppedMove('POP', null, STEP_NEXT, 1)).toBe('next')
  })
  it('leaves any other move to paperMove', () => {
    expect(steppedMove('PUSH', null, null)).toBeNull()
    expect(steppedMove('POP', null, null, -1)).toBeNull()
    expect(steppedMove('REPLACE', null, STEP_NEXT)).toBeNull()
  })
})
