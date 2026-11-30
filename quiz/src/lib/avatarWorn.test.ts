import { describe, expect, it } from 'vitest'
import { parseAvatarUrl, serializeAvatar, type AvatarData } from './avatar'

describe('an avatar with accessories', () => {
  it('round-trips what is worn', () => {
    const avatar: AvatarData = { type: 'animal', value: 'fox', variant: 'arctic', worn: { hat: 'mortarboard', glasses: 'round', necklace: 'medal' } }
    const url = serializeAvatar(avatar)
    expect(JSON.parse(url)).toEqual({ type: 'animal', value: 'fox', variant: 'arctic', hat: 'mortarboard', glasses: 'round', necklace: 'medal' })
    expect(parseAvatarUrl(url)).toEqual(avatar)
  })

  it('keeps one slot alone', () => {
    const avatar: AvatarData = { type: 'animal', value: 'owl', worn: { glasses: 'monocle' } }
    expect(parseAvatarUrl(serializeAvatar(avatar))).toEqual(avatar)
  })

  it('serialises an avatar without them exactly as before', () => {
    expect(serializeAvatar({ type: 'animal', value: 'cat' })).toBe('{"type":"animal","value":"cat"}')
    expect(serializeAvatar({ type: 'animal', value: 'cat', variant: 'tabby' })).toBe('{"type":"animal","value":"cat","variant":"tabby"}')
    expect(serializeAvatar({ type: 'animal', value: 'cat', worn: {} })).toBe('{"type":"animal","value":"cat"}')
    expect(parseAvatarUrl('{"type":"animal","value":"cat"}')).toEqual({ type: 'animal', value: 'cat', variant: undefined })
  })

  it('drops keys it does not know', () => {
    const parsed = parseAvatarUrl('{"type":"animal","value":"cat","hat":"fez","glasses":"round"}')
    expect(parsed).toEqual({ type: 'animal', value: 'cat', variant: undefined, worn: { glasses: 'round' } })
  })
})
