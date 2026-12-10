import { describe, expect, it, vi } from 'vitest'
import { entryScriptOf, lazyRoute, loadChunk, retryFailedChunks } from './lazyRoute'

describe('loadChunk', () => {
  it('tries once more when the first load fails', async () => {
    const load = vi.fn()
      .mockRejectedValueOnce(new TypeError('Failed to fetch dynamically imported module'))
      .mockResolvedValueOnce('chunk')
    await expect(loadChunk(load, 0)).resolves.toBe('chunk')
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('gives up after the second failure', async () => {
    const load = vi.fn().mockRejectedValue(new TypeError('offline'))
    await expect(loadChunk(load, 0)).rejects.toThrow('offline')
    expect(load).toHaveBeenCalledTimes(2)
  })
})

describe('lazyRoute', () => {
  it('loads again after a failure, so Try again can succeed', async () => {
    const Page = () => null
    const load = vi.fn()
      .mockRejectedValueOnce(new Error('a'))
      .mockRejectedValueOnce(new Error('b'))
      .mockResolvedValueOnce({ default: Page })
    const { preload } = lazyRoute(load, { retryDelayMs: 0 })
    await expect(preload()).rejects.toThrow('b')
    retryFailedChunks()
    await expect(preload()).resolves.toEqual({ default: Page })
  })
})

describe('entryScriptOf', () => {
  it('reads the entry script a build names', () => {
    expect(entryScriptOf('<head><script type="module" crossorigin src="/assets/index-DQ0ROwFJ.js"></script>')).toBe('/assets/index-DQ0ROwFJ.js')
    expect(entryScriptOf('<p>no script</p>')).toBeNull()
  })
})
