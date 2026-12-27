import { describe, expect, it } from 'vitest'
import { BA_READY } from './ba2plus'
import { replay, sequenceOf } from './replay'

const steps = [{ label: 'Clear', keys: '2nd FV' }, { label: 'Periods', keys: '20 N' }]
const run = (...pressed: string[]) => replay('ba', BA_READY, steps, pressed)

describe('following an example’s keys', () => {
  it('lists the keys with a number digit by digit', () => {
    expect(sequenceOf('ba', steps).map(k => k.key)).toEqual(['2nd', 'FV', '2', '0', 'N'])
  })

  it('says which key and step come next, and what each step left on the screen', () => {
    expect(run()).toMatchObject({ matched: 0, next: '2nd', step: 0, screens: [null, null] })
    expect(run('2nd', 'FV')).toMatchObject({ matched: 2, next: '2', step: 1, screens: ['0', null] })
    expect(run('2nd', 'FV', '2', '0', 'N')).toMatchObject({ finished: true, next: null, step: 1, screens: ['0', 'N= 20'] })
  })

  it('notices a wrong key, and is back on course without it', () => {
    expect(run('2nd', 'PV')).toMatchObject({ matched: 1, strayed: true, next: null, finished: false })
    expect(run('2nd')).toMatchObject({ matched: 1, strayed: false, next: 'FV' })
  })

  it('leaves the calculator to the reader once the keys are done', () => {
    const after = run('2nd', 'FV', '2', '0', 'N', '7')
    expect(after).toMatchObject({ finished: true, strayed: false })
    expect(after.calculator.text()).toBe('7')
  })
})
