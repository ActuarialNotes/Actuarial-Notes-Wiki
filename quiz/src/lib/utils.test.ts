import { describe, expect, it } from 'vitest'
import config from '../../tailwind.config'
import { TYPE_RAMP, cn } from './utils'

describe('cn and the type ramp', () => {
  it('keeps a ramp size beside a text colour', () => {
    expect(cn('text-title', 'text-foreground')).toBe('text-title text-foreground')
  })

  it('lets a later size replace an earlier one, named or not', () => {
    expect(cn('text-body', 'text-title')).toBe('text-title')
    expect(cn('text-[15px]', 'text-display')).toBe('text-display')
    expect(cn('text-hero', 'text-sm')).toBe('text-sm')
  })

  it('names every size the Tailwind config adds', () => {
    expect(Object.keys(config.theme?.extend?.fontSize ?? {}).sort()).toEqual([...TYPE_RAMP].sort())
  })
})
