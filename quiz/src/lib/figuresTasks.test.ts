import { describe, expect, it } from 'vitest'
import { EXAM_FM_CASES } from '@/data/examFMProjects'
import { EXAM_P_CASES } from '@/data/examPProjects'
import { MAS_I_CASES } from '@/data/masIProjects'
import { figuresFilled, figuresTasks, nextFiguresTask, taskTally } from './figuresTasks'
import { newAttempt, type ProjectAttempt } from './pcpaAttempt'

const fraud = EXAM_P_CASES[0]
const attempt = (patch: Partial<ProjectAttempt> = {}): ProjectAttempt =>
  ({ ...newAttempt({ id: 'a', caseId: fraud.id, seed: 1, mode: 'practice', language: 'r', now: 0 }), ...patch })
const flat = (a: ProjectAttempt, sorted = 0) => figuresTasks(a, fraud, sorted).flatMap(g => g.tasks)

describe('figuresTasks', () => {
  it('lists the work in order, a task a figure', () => {
    expect(figuresTasks(attempt(), fraud, 0).map(g => g.title)).toEqual(['Understand the question', 'Work out the figures', 'Deliver'])
    expect(flat(attempt()).map(t => t.id)).toEqual(['brief', 'notes', 'ppv-model', 'fraud-cleared', 'ppv-both', 'note', 'deliver'])
    expect(taskTally(flat(attempt()))).toEqual({ done: 0, total: 7 })
  })

  it('reads where each stands off the attempt', () => {
    const tasks = flat(attempt({ briefReadAt: 1, answers: { 'ppv-model': '0.25', 'fraud-cleared': 'lots', note: ' ' } }), 2)
    const status = Object.fromEntries(tasks.map(t => [t.id, t.status]))
    expect(status).toEqual({
      brief: 'done', notes: 'in-progress', 'ppv-model': 'done', 'fraud-cleared': 'in-progress', 'ppv-both': 'not-started', note: 'not-started', deliver: 'not-started',
    })
    expect(tasks.find(t => t.id === 'notes')!.note).toBe('2 of 4 sorted')
    expect(tasks.find(t => t.id === 'fraud-cleared')!.note).toMatch(/can’t be read/)
  })

  it('names what is next, and nothing once delivered', () => {
    expect(nextFiguresTask(figuresTasks(attempt(), fraud, 0))!.id).toBe('brief')
    const answers = { 'ppv-model': '0.25', 'fraud-cleared': '0.01', 'ppv-both': '0.6', note: 'Words.' }
    const ready = attempt({ briefReadAt: 1, answers })
    expect(nextFiguresTask(figuresTasks(ready, fraud, 4))!.id).toBe('deliver')
    expect(nextFiguresTask(figuresTasks({ ...ready, submittedAt: 5 }, fraud, 4))).toBeNull()
  })

  it('counts only the figures Deliver will take', () => {
    expect(figuresFilled(attempt({ answers: { 'ppv-model': '0.25', 'ppv-both': '-1' } }), fraud)).toEqual({ done: 1, total: 3 })
  })
})

describe('the figures briefs', () => {
  it('give every figure concepts of its own, all of them the brief\'s, and use every one', () => {
    for (const brief of [...EXAM_P_CASES, ...EXAM_FM_CASES, ...MAS_I_CASES]) {
      const used = new Set<string>()
      for (const q of brief.questions.filter(q => q.figure)) {
        expect(q.concepts?.length, `${brief.id} ${q.id}`).toBeGreaterThan(0)
        for (const c of q.concepts!) {
          expect(brief.concepts, `${brief.id} ${q.id} ${c}`).toContain(c)
          used.add(c)
        }
      }
      expect([...used].sort(), brief.id).toEqual([...brief.concepts!].sort())
    }
  })
})
