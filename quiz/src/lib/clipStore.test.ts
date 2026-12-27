import { describe, expect, it } from 'vitest'
import { clipFigures, CLIPS_MAX, IMAGE_MAX, parseClips, renamed, withClip, withoutClip, type Clip } from './clipStore'

const clip = (id: string, at: number, text = ''): Clip => ({
  id,
  at,
  name: `Clip ${id}`,
  source: { title: 'Page', path: '/wiki' },
  text,
  table: null,
  image: null,
})

describe('the stored clips', () => {
  it('reads back what was written, newest first, and drops what it cannot read', () => {
    const text = JSON.stringify([clip('a', 1), { id: 3 }, clip('b', 2), 'junk'])
    expect(parseClips(text).map(c => c.id)).toEqual(['b', 'a'])
    expect(parseClips('not json')).toEqual([])
    expect(parseClips(null)).toEqual([])
  })

  it('keeps a picture only if it is one', () => {
    const [c] = parseClips(JSON.stringify([{ ...clip('a', 1), image: 'javascript:alert(1)' }]))
    expect(c.image).toBeNull()
  })

  it('adds at the front, replaces by id and keeps at most the limit', () => {
    let list: Clip[] = []
    for (let i = 0; i < CLIPS_MAX + 3; i++) list = withClip(list, clip(String(i), i))
    expect(list).toHaveLength(CLIPS_MAX)
    expect(list[0].id).toBe(String(CLIPS_MAX + 2))
    expect(withClip(list, clip('5', 99)).filter(c => c.id === '5')).toHaveLength(1)
  })

  it('drops a picture too large to keep, not the clip', () => {
    const big = { ...clip('a', 1), image: `data:image/png;base64,${'A'.repeat(IMAGE_MAX)}` }
    expect(withClip([], big)[0].image).toBeNull()
  })

  it('removes and renames', () => {
    const list = [clip('a', 1), clip('b', 2)]
    expect(withoutClip(list, 'a').map(c => c.id)).toEqual(['b'])
    expect(renamed(list, 'a', '  ')[0].name).toBe('Page')
    expect(renamed(list, 'a', 'Loss trend')[0].name).toBe('Loss trend')
  })
})

describe('figures from clips', () => {
  it('offers each clip’s figures once, newest clip first, percents first for a percent', () => {
    const list = [clip('new', 2, 'Trend 5% and 5% again, 1,200'), clip('old', 1, 'Count 30')]
    expect(clipFigures(list).map(f => [f.clipId, f.value])).toEqual([['new', 5], ['new', 1200], ['old', 30]])
    expect(clipFigures([clip('x', 1, 'Count 30, rate 4%')], { percent: true })[0].value).toBe(4)
  })
})
