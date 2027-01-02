import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import {
  MIN_HOLD_MS,
  PRESS_SLOP_PX,
  isSoundEvent,
  zoomCue,
  pressActivates,
  pressCues,
  releaseDelay,
  resolveInteractionSound,
  routeCue,
  type InteractionTarget,
} from './soundInteractions'

function target(partial: Partial<InteractionTarget> & { tag: string }): InteractionTarget {
  return partial
}

describe('resolveInteractionSound', () => {
  it('folds a disclosure open and shut by the state it is leaving', () => {
    expect(resolveInteractionSound(target({ tag: 'button', expanded: false }))).toBe('unfold')
    expect(resolveInteractionSound(target({ tag: 'button', expanded: true }))).toBe('fold')
    expect(resolveInteractionSound(target({ tag: 'summary', expanded: false }))).toBe('unfold')
    expect(resolveInteractionSound(target({ tag: 'summary', expanded: true }))).toBe('fold')
  })

  it("leaves a menu's or a dialog's trigger to the overlay it opens", () => {
    // `aria-expanded` on a menu trigger is not a fold: the menu is heard
    // lifting (components/OverlaySound.tsx), and the trigger keeps its press.
    expect(resolveInteractionSound(target({ tag: 'button', expanded: false, popup: true }))).toBe('click')
    expect(resolveInteractionSound(target({ tag: 'button', expanded: true, popup: true }))).toBe('click')
  })

  it("is silent for an overlay's Close button, which the overlay's leaving sounds", () => {
    expect(resolveInteractionSound(target({ tag: 'button', closesOverlay: true }))).toBeNull()
    // …unless the button names a cue of its own.
    expect(resolveInteractionSound(target({ tag: 'button', closesOverlay: true, explicit: 'discard' }))).toBe('discard')
  })

  it('lets an explicit cue beat a fold', () => {
    expect(resolveInteractionSound(target({ tag: 'button', expanded: false, explicit: 'open' }))).toBe('open')
  })

  it('clicks for the ordinary controls', () => {
    expect(resolveInteractionSound(target({ tag: 'BUTTON' }))).toBe('click')
    expect(resolveInteractionSound(target({ tag: 'a' }))).toBe('click')
    expect(resolveInteractionSound(target({ tag: 'summary' }))).toBe('click')
    expect(resolveInteractionSound(target({ tag: 'div', role: 'button' }))).toBe('click')
    expect(resolveInteractionSound(target({ tag: 'li', role: 'menuitem' }))).toBe('click')
  })

  it('stays silent for text entry and for anything unrecognised', () => {
    expect(resolveInteractionSound(target({ tag: 'input', type: 'text' }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'textarea' }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'select' }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'input', type: 'range' }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'div' }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'p' }))).toBeNull()
    expect(resolveInteractionSound(null)).toBeNull()
  })

  it('says which way a switch just flipped', () => {
    expect(resolveInteractionSound(target({ tag: 'button', role: 'switch', checked: true }))).toBe('toggleOff')
    expect(resolveInteractionSound(target({ tag: 'button', role: 'switch', checked: false }))).toBe('toggleOn')
  })

  it('ticks a box in pencil and rubs it out with the eraser', () => {
    // `checked` is the state before the press: an empty box is being ticked,
    // a ticked one is being unticked.
    expect(resolveInteractionSound(target({ tag: 'input', type: 'checkbox', checked: false }))).toBe('tick')
    expect(resolveInteractionSound(target({ tag: 'input', type: 'checkbox', checked: true }))).toBe('untick')
    expect(resolveInteractionSound(target({ tag: 'div', role: 'checkbox', checked: false }))).toBe('tick')
    expect(resolveInteractionSound(target({ tag: 'div', role: 'menuitemcheckbox', checked: true }))).toBe('untick')
    // A partly ticked box (`mixed`, read as no state) is being ticked through.
    expect(resolveInteractionSound(target({ tag: 'div', role: 'checkbox', checked: null }))).toBe('tick')
  })

  it('rubs out a tick named on a row that is ticked', () => {
    // A question row in the one search, a filter in a dropdown (`aria-pressed`).
    expect(resolveInteractionSound(target({ tag: 'button', explicit: 'tick' }))).toBe('tick')
    expect(resolveInteractionSound(target({ tag: 'button', role: 'checkbox', explicit: 'tick', checked: false }))).toBe('tick')
    expect(resolveInteractionSound(target({ tag: 'button', role: 'checkbox', explicit: 'tick', checked: true }))).toBe('untick')
    expect(resolveInteractionSound(target({ tag: 'div', explicit: 'tick', checked: true }))).toBe('untick')
    // A topic ticks its whole column, and clears it the same way.
    expect(resolveInteractionSound(target({ tag: 'button', role: 'checkbox', explicit: 'tickAll', checked: null }))).toBe('tickAll')
    expect(resolveInteractionSound(target({ tag: 'button', role: 'checkbox', explicit: 'tickAll', checked: true }))).toBe('untickAll')
    // Another explicit cue is left as it is, ticked or not.
    expect(resolveInteractionSound(target({ tag: 'button', explicit: 'press', checked: true }))).toBe('press')
  })

  it('never rubs out a pick of one of several', () => {
    // Pressing the chosen tab or radio again takes nothing back.
    expect(resolveInteractionSound(target({ tag: 'button', role: 'tab', explicit: 'tick', checked: true }))).toBe('tick')
    expect(resolveInteractionSound(target({ tag: 'button', role: 'radio', explicit: 'tick', checked: true }))).toBe('tick')
    expect(resolveInteractionSound(target({ tag: 'input', type: 'radio', checked: true }))).toBe('select')
  })

  it('clicks anything drawn as pressable, whatever its tag', () => {
    expect(resolveInteractionSound(target({ tag: 'div', pointer: true }))).toBe('click')
    expect(resolveInteractionSound(target({ tag: 'li', role: 'listitem', pointer: true }))).toBe('click')
    expect(resolveInteractionSound(target({ tag: 'div' }))).toBeNull()
    // …but the drawing never overrides silence or a field.
    expect(resolveInteractionSound(target({ tag: 'div', pointer: true, explicit: 'none' }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'input', type: 'text', pointer: true }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'button', pointer: true, disabled: true }))).toBeNull()
  })

  it('uses the softer cue for picking one of several', () => {
    expect(resolveInteractionSound(target({ tag: 'input', type: 'radio' }))).toBe('select')
    expect(resolveInteractionSound(target({ tag: 'div', role: 'tab' }))).toBe('select')
    expect(resolveInteractionSound(target({ tag: 'div', role: 'option' }))).toBe('select')
  })

  it('leaves the ordinary button on the light click, thump only on request', () => {
    // "Not every click is thumpy": the default is the light cue, and the low
    // body is something a control has to ask for (the solid `Button` variants
    // set `data-sound="press"` for their consumers).
    expect(resolveInteractionSound(target({ tag: 'button' }))).toBe('click')
    expect(resolveInteractionSound(target({ tag: 'button', explicit: 'press' }))).toBe('press')
  })

  it('lets data-sound override the default', () => {
    expect(resolveInteractionSound(target({ tag: 'button', explicit: 'open' }))).toBe('open')
    expect(resolveInteractionSound(target({ tag: 'div', explicit: 'page' }))).toBe('page')
    expect(resolveInteractionSound(target({ tag: 'input', type: 'text', explicit: 'correct' }))).toBe('correct')
  })

  it('lets data-sound="none" silence a control that would otherwise click', () => {
    expect(resolveInteractionSound(target({ tag: 'button', explicit: 'none' }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'div', role: 'button', explicit: ' none ' }))).toBeNull()
  })

  it('ignores a data-sound naming a cue that does not exist', () => {
    expect(resolveInteractionSound(target({ tag: 'button', explicit: 'kaboom' }))).toBeNull()
  })

  it('never makes a sound for a disabled control, whatever it asks for', () => {
    expect(resolveInteractionSound(target({ tag: 'button', disabled: true }))).toBeNull()
    expect(resolveInteractionSound(target({ tag: 'div', role: 'button', disabled: true, explicit: 'correct' }))).toBeNull()
  })
})

describe('isSoundEvent', () => {
  it('recognises catalogue names only', () => {
    expect(isSoundEvent('correct')).toBe(true)
    expect(isSoundEvent('open')).toBe(true)
    expect(isSoundEvent('wrong')).toBe(false)
    expect(isSoundEvent('none')).toBe(false)
    expect(isSoundEvent('')).toBe(false)
  })
})

describe('pressActivates', () => {
  it('sounds a tap: released on what it pressed, having barely moved', () => {
    expect(pressActivates({ movedPx: 0, onTarget: true })).toBe(true)
    expect(pressActivates({ movedPx: PRESS_SLOP_PX, onTarget: true })).toBe(true)
  })

  it('stays silent for a scroll that started on a control', () => {
    // The whole point of the release check: a finger that lands on a link and
    // drags the page is never activating the link, so it must not sound. The
    // content scrolls *with* the finger, so the link is still underneath it —
    // only the distance gives the gesture away.
    expect(pressActivates({ movedPx: 40, onTarget: true })).toBe(false)
    expect(pressActivates({ movedPx: PRESS_SLOP_PX + 1, onTarget: true })).toBe(false)
  })

  it('stays silent when the release lands somewhere else', () => {
    // No click fires either — the finger slid off the control, or what was
    // under it moved away.
    expect(pressActivates({ movedPx: 0, onTarget: false })).toBe(false)
    expect(pressActivates({ movedPx: 60, onTarget: false })).toBe(false)
  })
})

describe('routeCue', () => {
  it('follows the shape of the page move', () => {
    expect(routeCue('push')).toBe('navigate')
    expect(routeCue('pop')).toBe('back')
    expect(routeCue('next')).toBe('slide')
    expect(routeCue('prev')).toBe('slide')
  })

  it('plays nothing for a redirect or a turn within a page', () => {
    expect(routeCue(null)).toBeNull()
    // A question turning is the quiz's own `page`, not a change of page.
    expect(routeCue('turn')).toBeNull()
    expect(routeCue('return')).toBeNull()
  })
})

describe('zoomCue', () => {
  it('is heard only where a zoom crosses a half-octave step', () => {
    expect(zoomCue(1, 1.2)).toBeNull()
    expect(zoomCue(1.2, 1.5)).toBe('lensIn')
    expect(zoomCue(1.5, 1.2)).toBe('lensOut')
    expect(zoomCue(1, 2)).toBe('lensIn')
    expect(zoomCue(4, 1)).toBe('lensOut')
  })

  it('hears a zoom back to exactly where it started as a step out', () => {
    expect(zoomCue(1.5, 1)).toBe('lensOut')
  })

  it('counts steps from the base, so a page fitted at 0.6× zooms like a picture at 1×', () => {
    expect(zoomCue(0.6, 0.6 * 1.3, 0.6)).toBeNull()
    expect(zoomCue(0.6, 0.6 * 1.5, 0.6)).toBe('lensIn')
  })

  it('says nothing for no change or a zoom that makes no sense', () => {
    expect(zoomCue(2, 2)).toBeNull()
    expect(zoomCue(0, 2)).toBeNull()
    expect(zoomCue(1, 2, 0)).toBeNull()
  })
})

describe('every data-sound in the app', () => {
  // A `data-sound` naming no cue is silent: the control plays nothing at all.
  // Nineteen controls once said `tap`, a cue since removed, and made no sound.
  const SRC = join(__dirname, '..')
  const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? files(join(dir, entry.name)) : /\.tsx?$/.test(entry.name) ? [join(dir, entry.name)] : [])

  it('names a cue, or none', () => {
    const wrong: string[] = []
    for (const file of files(SRC)) {
      if (file.endsWith('.test.ts') || file.endsWith('.test.tsx')) continue
      for (const [, name] of readFileSync(file, 'utf8').matchAll(/data-sound=(?:\{)?["'`]([a-zA-Z]+)["'`]/g)) {
        if (name !== 'none' && !isSoundEvent(name)) wrong.push(`${file.slice(SRC.length)}: ${name}`)
      }
    }
    expect(wrong).toEqual([])
  })
})

describe('pressCues', () => {
  it('puts the one click under every layer', () => {
    for (const cue of ['check', 'press', 'begin', 'gradeFull', 'gradeNone', 'cardAgain', 'select', 'tick']) {
      expect(pressCues(target({ tag: 'button', explicit: cue }))).toEqual(['click', cue])
    }
  })

  it('puts the layer on the up beat of a mouse', () => {
    expect(pressCues(target({ tag: 'button', explicit: 'check' }), 'clickUp')).toEqual(['clickUp', 'check'])
    expect(pressCues(target({ tag: 'button' }), 'clickUp')).toEqual(['clickUp'])
  })

  it('keeps the two beats apart when the button is let go at once', () => {
    expect(releaseDelay(0)).toBe(MIN_HOLD_MS)
    expect(releaseDelay(MIN_HOLD_MS + 40)).toBe(0)
  })

  it('plays a plain button once, not twice', () => {
    expect(pressCues(target({ tag: 'button' }))).toEqual(['click'])
    expect(pressCues(target({ tag: 'button', explicit: 'click' }))).toEqual(['click'])
  })

  it('stays silent where the control says so, or is disabled', () => {
    expect(pressCues(target({ tag: 'button', explicit: 'none' }))).toEqual([])
    expect(pressCues(target({ tag: 'button', disabled: true }))).toEqual([])
    expect(pressCues(null)).toEqual([])
  })
})
