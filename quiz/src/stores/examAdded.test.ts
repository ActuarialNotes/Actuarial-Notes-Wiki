import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { EXAM_ADDED_OUT_MS, EXAM_ADDED_WAIT_MS, useExamAdded } from './examAdded'

const EXAM_5 = { key: 'CAS-5', name: 'Exam 5' }
const state = () => useExamAdded.getState()

beforeEach(() => {
  vi.useFakeTimers()
  useExamAdded.setState({ exam: null, leaving: false })
})
afterEach(() => {
  state().choose('stay')
  vi.runAllTimers()
  vi.useRealTimers()
})

describe('the exam-added cover', () => {
  it('holds until the reader picks, then clears itself', async () => {
    const picked = vi.fn()
    void state().play(EXAM_5).then(picked)
    state().shown()
    await vi.advanceTimersByTimeAsync(10 * 60_000)
    expect(picked).not.toHaveBeenCalled()
    expect(state()).toMatchObject({ exam: EXAM_5, leaving: false })

    state().choose('stay')
    await vi.advanceTimersByTimeAsync(0)
    expect(picked).toHaveBeenCalledExactlyOnceWith('stay')
    // Still over the screen, for the page to change under it.
    expect(state()).toMatchObject({ exam: EXAM_5, leaving: true, onto: 'page' })

    await vi.advanceTimersByTimeAsync(EXAM_ADDED_OUT_MS)
    expect(state()).toMatchObject({ exam: null, leaving: false })
  })

  it('gives way to the plan\'s questions in the popup, or to the page it was added from', async () => {
    const first = state().play(EXAM_5, 'here')
    state().choose('plan')
    expect(await first).toBe('plan')
    expect(state().onto).toBe('popup')

    const second = state().play(EXAM_5, 'here')
    state().choose('stay')
    expect(await second).toBe('stay')
    expect(state().onto).toBe('here')
  })

  it('goes on without the picture when it never draws', async () => {
    const picked = vi.fn()
    void state().play(EXAM_5).then(picked)
    await vi.advanceTimersByTimeAsync(EXAM_ADDED_WAIT_MS)
    expect(picked).toHaveBeenCalledExactlyOnceWith('stay')
  })

  it('clears as soon as the way out is drawn, and not before it starts', () => {
    void state().play(EXAM_5)
    state().done()
    expect(state().exam).toEqual(EXAM_5)
    state().choose('stay')
    state().done()
    expect(state().exam).toBeNull()
  })

  it('takes the first choice only', async () => {
    const choice = state().play(EXAM_5)
    state().choose('plan')
    state().choose('stay')
    expect(await choice).toBe('plan')
    expect(state().onto).toBe('popup')
  })

  it('a second exam takes over, and the first one\'s end does not clear it', async () => {
    const first = state().play(EXAM_5)
    void state().play({ key: 'P', name: 'Exam P' })
    expect(await first).toBe('stay')
    await vi.advanceTimersByTimeAsync(EXAM_ADDED_OUT_MS)
    expect(state()).toMatchObject({ exam: { key: 'P' }, leaving: false })
  })
})
