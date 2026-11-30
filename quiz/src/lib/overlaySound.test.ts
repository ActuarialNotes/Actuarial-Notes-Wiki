import { describe, it, expect } from 'vitest'
import { overlayCue, overlayKind } from './overlaySound'

describe('overlayKind', () => {
  it('hears a popup, a sheet and the reader as sheets', () => {
    expect(overlayKind(null, 'fixed inset-0 paper-scrim')).toBe('sheet')
    expect(overlayKind(null, 'concept-popup-aside fixed')).toBe('sheet')
    expect(overlayKind(null, 'fixed paper-fade')).toBe('sheet')
  })

  it('hears a panel dropping from its control, and a menu or listbox, as a menu', () => {
    expect(overlayKind(null, 'paper-drop absolute')).toBe('menu')
    expect(overlayKind(null, 'py-1', 'menu')).toBe('menu')
    expect(overlayKind(null, 'fixed w-64', 'listbox')).toBe('menu')
  })

  it('lets data-overlay-sound name it, or opt it out', () => {
    expect(overlayKind('menu', 'fixed inset-0 paper-scrim')).toBe('menu')
    expect(overlayKind('sheet', 'paper-drop')).toBe('sheet')
    expect(overlayKind('none', 'paper-scrim', 'menu')).toBe('none')
    // A name it doesn't know falls back to the class.
    expect(overlayKind('drawer', 'paper-drop')).toBe('menu')
  })
})

describe('overlayCue', () => {
  it('sets a loupe down and lifts it off for an image or an equation up close', () => {
    expect(overlayKind('lens', 'fixed inset-0')).toBe('lens')
    expect(overlayCue(['lens'], [])).toBe('focusOpen')
    expect(overlayCue([], [{ kind: 'lens' }])).toBe('focusClose')
    // A sheet over the loupe, or the loupe over a sheet, is heard as the sheet.
    expect(overlayCue(['sheet', 'lens'], [])).toBe('open')
    expect(overlayCue([], [{ kind: 'lens' }, { kind: 'sheet' }])).toBe('close')
  })

  it('opens and closes a sheet', () => {
    expect(overlayCue(['sheet'], [])).toBe('open')
    expect(overlayCue([], [{ kind: 'sheet' }])).toBe('close')
  })

  it('flicks a sheet off when its handle pulled it away', () => {
    expect(overlayCue([], [{ kind: 'sheet', dragged: true }])).toBe('dismiss')
    // Two sheets going, one by the handle: the other still lands.
    expect(overlayCue([], [{ kind: 'sheet', dragged: true }, { kind: 'sheet' }])).toBe('close')
  })

  it('lifts and lays a menu, smaller than a sheet', () => {
    expect(overlayCue(['menu'], [])).toBe('lift')
    expect(overlayCue([], [{ kind: 'menu' }])).toBe('lay')
  })

  it('plays one cue a batch: arriving beats leaving, a sheet beats a menu', () => {
    // A menu row that opens a popup is heard as the popup opening.
    expect(overlayCue(['sheet'], [{ kind: 'menu' }])).toBe('open')
    // A popup's backdrop and its panel arriving together are one popup.
    expect(overlayCue(['sheet', 'menu'], [])).toBe('open')
    expect(overlayCue([], [{ kind: 'sheet' }, { kind: 'menu' }])).toBe('close')
  })

  it('stays quiet for content changing in place', () => {
    // The exam switcher stepping to its next question; a menu to its next level.
    expect(overlayCue(['sheet'], [{ kind: 'sheet' }])).toBeNull()
    expect(overlayCue(['menu'], [{ kind: 'menu' }])).toBeNull()
  })

  it('stays quiet for an overlay that opted out, and for nothing at all', () => {
    expect(overlayCue(['none'], [{ kind: 'none' }])).toBeNull()
    expect(overlayCue([], [])).toBeNull()
  })
})
