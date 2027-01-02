import { describe, expect, it } from 'vitest'
import { editPlan, planChangeRows, type PlanSettings } from './planChange'
import { planLineKey } from './studyPlan'

const TODAY = '2026-11-07'
const before: PlanSettings = {
  examDate: '2027-01-14',
  config: { targetReadyDate: '2026-12-15', targetStrengthLevel: 'strong_all', planStartDate: '2026-10-20' },
}
const rows = (edit: Parameters<typeof editPlan>[1], from = before) =>
  planChangeRows(from, editPlan(from, edit, TODAY), TODAY)

describe('planChangeRows', () => {
  it('is empty when the same answers are saved again', () => {
    expect(rows({ examDate: '2027-01-14' })).toEqual([])
    expect(rows({ config: { targetReadyDate: '2026-12-15' } })).toEqual([])
    expect(rows({ config: { targetStrengthLevel: 'strong_all' } })).toEqual([])
    expect(rows({ config: { vacationDays: [], restWeekdays: [] } })).toEqual([])
  })

  it('names the one setting that changed', () => {
    expect(rows({ examDate: '2027-01-20' })).toEqual([{ label: 'Exam date', from: 'Thu, Jan 14', to: 'Wed, Jan 20' }])
    expect(rows({ config: { targetStrengthLevel: 'strong_key' } }))
      .toEqual([{ label: 'Order', from: 'Syllabus order', to: 'Heaviest topics first' }])
    expect(rows({ config: { restWeekdays: [0] } })).toEqual([{ label: 'Study vacation', from: 'None', to: 'Sundays' }])
  })

  it('says when a new exam date takes the ready date with it', () => {
    expect(rows({ examDate: '2026-12-10' })).toEqual([
      { label: 'Exam date', from: 'Thu, Jan 14, 2027', to: 'Thu, Dec 10, 2026' },
      { label: 'Ready by', from: 'Tue, Dec 15', to: 'Exam date' },
    ])
  })

  it('leaves Ready by out when it only follows the exam date', () => {
    const free = { ...before, config: { ...before.config, targetReadyDate: null } }
    expect(rows({ examDate: null }, free).map(r => r.label)).toEqual(['Exam date'])
  })

  it('tells swapped days off apart, and ignores a dropped past one', () => {
    const off = (days: string[]) => ({ ...before, config: { ...before.config, vacationDays: days } })
    expect(rows({ config: { vacationDays: ['2026-11-21'] } }, off(['2026-11-20'])))
      .toEqual([{ label: 'Study vacation', from: '1 day', to: 'Different dates' }])
    expect(rows({ config: { vacationDays: [] } }, off(['2026-11-01']))).toEqual([])
  })
})

describe('editPlan', () => {
  it('starts the line again today, for a config saved before the line was kept too', () => {
    const after = editPlan(before, { config: { targetReadyDate: '2026-12-20' } }, TODAY)
    expect(after.config.planStartDate).toBe(TODAY)
    expect(after.config.planLine).toBe(planLineKey(after.config, after.examDate))
  })

  it('keeps the settings the edit does not name', () => {
    const from = { ...before, config: { ...before.config, restWeekdays: [0], examVariant: 'x' } }
    const after = editPlan(from, { examDate: '2027-02-01' }, TODAY)
    expect(after.config).toMatchObject({ targetReadyDate: '2026-12-15', restWeekdays: [0], examVariant: 'x' })
  })
})
