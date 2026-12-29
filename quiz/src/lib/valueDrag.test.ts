import { describe, expect, it } from 'vitest'
import { toolById, type NumberField } from './tools'
import { cellScale, dragIntent, dragSteps, draggedValue, fieldScale } from './valueDrag'

const field = (tool: string, key: string) => toolById(tool)!.fields.find(f => f.key === key) as NumberField

describe('dragIntent', () => {
  it('is a tap until it moves, a drag sideways and a scroll up or down', () => {
    expect(dragIntent(3, -4)).toBeNull()
    expect(dragIntent(-9, 4)).toBe('drag')
    expect(dragIntent(5, 12)).toBe('scroll')
  })
})

describe('dragSteps', () => {
  it('starts at none, is the same both ways and quickens further out', () => {
    expect(dragSteps(6)).toBe(0)
    expect(dragSteps(12)).toBe(1)
    expect(dragSteps(-12)).toBe(-1)
    expect(dragSteps(54)).toBe(8)
    expect(dragSteps(74)).toBe(18)
  })
})

describe('fieldScale', () => {
  it('moves an amount by its size and a rate or a term by its own step', () => {
    const payment = field('finance.annuity', 'payment')
    expect(fieldScale(payment, 50).step).toBe(1)
    expect(fieldScale(payment, 5000).step).toBe(10)
    expect(fieldScale(payment, 0).step).toBe(10)
    expect(fieldScale(field('finance.annuity', 'i'), 0.05).step).toBe(0.0025)
    expect(fieldScale(field('finance.annuity', 'n'), 20).step).toBe(1)
    expect(fieldScale(field('ratemaking.trend_factor', 'year'), 2023).step).toBe(1)
  })
})

describe('draggedValue', () => {
  const open = { step: 10, min: -Infinity, max: Infinity }
  it('lands on round numbers, and is exactly the start at none', () => {
    expect(draggedValue(772.1735, 0, open)).toBe(772.1735)
    expect(draggedValue(772.1735, 1, open)).toBe(780)
    expect(draggedValue(772.1735, -1, open)).toBe(770)
    expect(draggedValue(0.05, 3, { step: 0.0025, min: 0, max: 1 })).toBe(0.0575)
    expect(draggedValue(1.5, 1, cellScale('factor', 1.5))).toBe(1.501)
  })
  it('stops at the field’s ends', () => {
    expect(draggedValue(20, -40, { step: 1, min: 1, max: 1200 })).toBe(1)
    expect(draggedValue(0.95, 40, { step: 0.0025, min: 0, max: 1 })).toBe(1)
    expect(draggedValue(5, -40, { step: 1, min: 10, max: 20 })).toBe(5)
  })
  it('keeps an amount on its own side of zero, and lets a rate cross it', () => {
    expect(draggedValue(3, -9, cellScale('money', 3))).toBe(0)
    expect(draggedValue(-3, 9, cellScale('money', -3))).toBe(0)
    expect(draggedValue(0.005, -4, cellScale('percent', 0.005))).toBe(-0.005)
  })
})
