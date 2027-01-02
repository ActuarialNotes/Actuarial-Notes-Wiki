import { describe, expect, it } from 'vitest'
import { foldMs, foldRise, foldTravel } from './fold'

describe('foldTravel', () => {
  it('moves a short fold its whole height', () => {
    expect(foldTravel(0, 120, 300, 800)).toEqual({ from: 0, to: 120, hold: 'start' })
    expect(foldTravel(120, 0, 300, 800)).toEqual({ from: 120, to: 0, hold: 'start' })
  })
  it('moves only what is on screen of a tall one', () => {
    expect(foldTravel(0, 3000, 300, 800)).toEqual({ from: 0, to: 500, hold: 'start' })
    expect(foldTravel(3000, 0, 300, 800)).toEqual({ from: 500, to: 0, hold: 'start' })
  })
  it('keeps the last lines still when the top is above the screen', () => {
    expect(foldTravel(3000, 0, -2600, 800)).toEqual({ from: 400, to: 0, hold: 'end' })
  })
  it('opens as much as will be on screen once the fold above has shut', () => {
    expect(foldTravel(0, 3000, 700, 800, foldRise(500, 0))).toEqual({ from: 0, to: 600, hold: 'start' })
    expect(foldRise(500, 200)).toBe(300)
    expect(foldRise(500, 900)).toBe(0)
  })
  it('takes one wholly off screen away at once', () => {
    expect(foldTravel(900, 0, -1200, 800).from).toBe(0)
    expect(foldTravel(900, 0, 1000, 800).from).toBe(0)
  })
  it('turns round from where it is', () => {
    expect(foldTravel(210, 0, 300, 800).from).toBe(210)
    expect(foldTravel(210, 600, 300, 800)).toEqual({ from: 210, to: 500, hold: 'start' })
  })
  it('never shrinks a fold that is opening, even one already past the screen', () => {
    expect(foldTravel(600, 900, 700, 800)).toEqual({ from: 600, to: 600, hold: 'start' })
  })
})

describe('foldMs', () => {
  it('takes longer over a longer way, within bounds', () => {
    expect(foldMs(0)).toBe(0)
    expect(foldMs(40)).toBeLessThan(foldMs(300))
    expect(foldMs(-300)).toBe(foldMs(300))
    expect(foldMs(5000)).toBe(340)
  })
})
