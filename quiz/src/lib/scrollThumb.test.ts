import { describe, expect, it } from 'vitest'
import { scrollThumb } from './scrollThumb'

describe('scrollThumb', () => {
  it('draws nothing when the strip fits', () => {
    expect(scrollThumb(0, 300, 300)).toBeNull()
    expect(scrollThumb(0, 300, 0)).toBeNull()
  })
  it('sizes the thumb by the share on screen and moves it with the scroll', () => {
    expect(scrollThumb(0, 400, 200)).toEqual({ left: 0, width: 50 })
    expect(scrollThumb(100, 400, 200)).toEqual({ left: 25, width: 50 })
    expect(scrollThumb(200, 400, 200)).toEqual({ left: 50, width: 50 })
  })
  it('clamps an overscroll and keeps a thumb wide enough to see', () => {
    expect(scrollThumb(-20, 400, 200)!.left).toBe(0)
    expect(scrollThumb(999, 400, 200)!.left).toBe(50)
    expect(scrollThumb(0, 10000, 100)!.width).toBe(12)
  })
})
