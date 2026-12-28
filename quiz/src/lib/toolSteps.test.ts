import { describe, expect, it } from 'vitest'
import { toolById } from './tools'
import { shownValue } from './toolTemplate'
import { defaultsLine, isAlone, keepSteps, keptSteps, pageTitle, pageWorkflowId, savedTitle, startSteps, toolsToUseIn } from './toolSteps'
import { addStep, kindOfTool, stepTool } from './workflow'

const ata = toolById('reserving.age_to_age_factors')!
const dev = toolById('reserving.development_to_ultimate')!
const trend = toolById('ratemaking.trend_factor')!

/** The page with the next tool added below its first step, as *Use in* does. */
function used(spec = ata, next = dev) {
  const start = startSteps(spec, null, 1)
  return addStep(start, { kind: kindOfTool(next), ref: next.id }, 2, start.steps[0].id).workflow
}

describe('a tool’s page as steps', () => {
  it('opens as the tool alone, on its defaults', () => {
    const wf = startSteps(ata, null, 1)
    expect(wf.id).toBe(pageWorkflowId(ata))
    expect(isAlone(wf)).toBe(true)
    expect(stepTool(wf.steps[0])).toBe(ata)
    expect(wf.steps[0].input).toBeUndefined()
    expect(pageTitle(wf, true)).toBe(ata.name)
  })

  it('holds a run link’s numbers as the step’s own, and only the ones it moves', () => {
    const number = trend.fields.find(f => f.kind === 'number')!
    const wf = startSteps(trend, { [number.key]: 0.0123, nonsense: 4 }, 1)
    expect(wf.steps[0].input).toEqual({ [number.key]: 0.0123 })
    expect(startSteps(trend, 'not an input', 1).steps[0].input).toBeUndefined()
  })

  it('keeps its steps for the same run link only', () => {
    const wf = used()
    const raw = keepSteps({ run: '#input=abc', workflow: wf })
    expect(keptSteps(raw, ata, '#input=abc')?.steps).toHaveLength(2)
    expect(keptSteps(raw, ata, '')).toBeNull()
    expect(keptSteps(raw, dev, '#input=abc')).toBeNull()
    expect(keptSteps('{not json', ata, '')).toBeNull()
    expect(keptSteps(null, ata, '')).toBeNull()
  })

  it('names the page without the word workflow for an account without Workflows', () => {
    const wf = used()
    expect(isAlone(wf)).toBe(false)
    expect(pageTitle(wf, true)).toBe('Unsaved workflow')
    expect(pageTitle(wf, false)).toBe(`${ata.name} + 1 more`)
    expect(pageTitle(wf, false)).not.toMatch(/workflow/i)
    expect(savedTitle(wf)).toBe(`${ata.name} to ${dev.name}`)
    expect(savedTitle(startSteps(ata, null, 1))).toBe(ata.name)
  })

  it('offers the tools that take a step’s result, less the ones already there', () => {
    const start = startSteps(ata, null, 1)
    expect(toolsToUseIn(start, start.steps[0]).map(n => n.tool.id)).toContain(dev.id)
    const wf = used()
    expect(toolsToUseIn(wf, wf.steps[0]).map(n => n.tool.id)).not.toContain(dev.id)
  })
})

describe('the one line for numbers still the tool’s own', () => {
  const keys = trend.fields.filter(f => f.kind === 'number').map(f => f.key)
  it('says so once when none has been changed', () => {
    const status = Object.fromEntries(keys.map(k => [k, 'default' as const]))
    expect(defaultsLine(trend, status)).toBe(keys.length === 1 ? 'This is still the tool’s default.' : 'Every number here is still the tool’s default.')
  })
  it('names the ones left, and says nothing when all are the reader’s', () => {
    const yours = Object.fromEntries(keys.map(k => [k, 'yours' as const]))
    expect(defaultsLine(trend, yours)).toBeNull()
    if (keys.length > 1) expect(defaultsLine(trend, { ...yours, [keys[0]]: 'default' })).toMatch(/ is still the tool’s default\.$/)
  })
})

describe('a figure as a step prints it', () => {
  it('rounds to two decimals, and to none for a whole number', () => {
    expect(shownValue(1.5152, 'factor')).toBe('1.52')
    expect(shownValue(1, 'factor')).toBe('1')
    expect(shownValue(1.0004, 'factor')).toBe('1')
    expect(shownValue(7854.114, 'money')).toBe('7,854.11')
    expect(shownValue(17290, 'money')).toBe('17,290')
    expect(shownValue(0.065, 'percent')).toBe('6.5%'.replace('6.5', '6.50'))
    expect(shownValue(0.65, 'percent')).toBe('65%')
    expect(shownValue(2.5, 'plain')).toBe('2.50')
  })
  it('keeps two digits of a figure too small for two decimals, and never prints minus zero', () => {
    expect(shownValue(0.00132, 'plain')).toBe('0.0013')
    expect(shownValue(-0.0000001, 'money')).not.toBe('-0')
    expect(shownValue(0, 'factor')).toBe('0')
    expect(shownValue(-12.345, 'money')).toBe('-12.35')
    expect(shownValue(Number.NaN, 'plain')).toBe('—')
  })
})
