import { beforeEach, describe, expect, it, vi } from 'vitest'
import { appendLocalHistory, clearLocalHistory, readLocalHistory } from './localHistory'

const store = new Map<string, string>()
beforeEach(() => {
  store.clear()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => { store.set(k, v) },
    removeItem: (k: string) => { store.delete(k) },
  })
})

const at = '2026-12-22T12:00:00.000Z'
const answer = (question_id: string, exam_id: string) => ({ question_id, exam_id, is_correct: true, answered_at: at })
const level = (exam_id: string) => ({ exam_id, concept_slug: 'Materiality', from_state: 'new' as const, to_state: 'level1' as const, at })

describe('localHistory', () => {
  it('keeps answers and level changes in the order they came', () => {
    appendLocalHistory([answer('a', 'P')], [level('P')])
    appendLocalHistory([answer('b', 'FM')], [])
    expect(readLocalHistory().answers.map(a => a.question_id)).toEqual(['a', 'b'])
    expect(readLocalHistory().levels).toEqual([level('P')])
  })

  it('clears one exam or everything', () => {
    appendLocalHistory([answer('a', 'P'), answer('b', 'FM')], [level('P'), level('FM')])
    clearLocalHistory('P')
    expect(readLocalHistory()).toEqual({ answers: [answer('b', 'FM')], levels: [level('FM')] })
    clearLocalHistory()
    expect(readLocalHistory()).toEqual({ answers: [], levels: [] })
  })

  it('reads a damaged record as empty', () => {
    store.set('actuarial_local_history_v1', '{oops')
    expect(readLocalHistory()).toEqual({ answers: [], levels: [] })
    store.set('actuarial_local_history_v1', 'null')
    expect(readLocalHistory()).toEqual({ answers: [], levels: [] })
  })
})
