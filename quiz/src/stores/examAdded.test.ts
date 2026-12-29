import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { EXAM_ADDED_MS, EXAM_ADDED_OUT_MS, useExamAdded } from './examAdded'

const EXAM_5 = { key: 'CAS-5', name: 'Exam 5' }
const state = () => useExamAdded.getState()

beforeEach(() => {
  vi.useFakeTimers()
  useExamAdded.setState({ exam: null, leaving: false })
})
afterEach(() => {
  vi.runAllTimers()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('the exam-added cover', () => {
  it('lets the flow go on while the art still covers the screen, then clears itself', async () => {
    const done = vi.fn()
    void state().play(EXAM_5).then(done)
    expect(state()).toMatchObject({ exam: EXAM_5, leaving: false })

    await vi.advanceTimersByTimeAsync(EXAM_ADDED_MS - 1)
    expect(done).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    expect(done).toHaveBeenCalledOnce()
    expect(state()).toMatchObject({ exam: EXAM_5, leaving: true })

    await vi.advanceTimersByTimeAsync(EXAM_ADDED_OUT_MS)
    expect(state()).toMatchObject({ exam: null, leaving: false })
  })

  it('clears as soon as the way out is drawn, and not before it starts', async () => {
    void state().play(EXAM_5, 'popup')
    state().done()
    expect(state()).toMatchObject({ exam: EXAM_5, onto: 'popup' })
    state().skip()
    state().done()
    expect(state().exam).toBeNull()
  })

  it('leaves at once when skipped, and only once', async () => {
    const done = vi.fn()
    void state().play(EXAM_5).then(done)
    state().skip()
    state().skip()
    await vi.advanceTimersByTimeAsync(0)
    expect(done).toHaveBeenCalledOnce()
    expect(state().leaving).toBe(true)
  })

  it('a second exam takes over, and the first one\'s end does not clear it', async () => {
    const first = vi.fn()
    void state().play(EXAM_5).then(first)
    void state().play({ key: 'P', name: 'Exam P' })
    await vi.advanceTimersByTimeAsync(EXAM_ADDED_OUT_MS)
    expect(first).toHaveBeenCalledOnce()
    expect(state()).toMatchObject({ exam: { key: 'P' } })
  })

  it('shows nothing to a reader who asked for less motion', async () => {
    vi.stubGlobal('window', { matchMedia: () => ({ matches: true }) })
    await state().play(EXAM_5)
    expect(state().exam).toBeNull()
  })
})
