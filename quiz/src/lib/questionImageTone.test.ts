import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import tones from '@/data/questionImageTones.json'
import { questionImageTone } from './questionImageTone'

describe('questionImageTone', () => {
  it('inverts a listed greyscale scan', () => {
    expect(questionImageTone('/Media/Attachments/srm-q48-tree.png')).toBe('invert')
  })

  it('puts a colour scan on a plate', () => {
    expect(questionImageTone('/Media/Attachments/cas7-2015-q3-sample-1-residual-plot.png')).toBe('plate')
  })

  it('leaves a generated figure and an outside image alone', () => {
    expect(questionImageTone('/Media/Figures/Pure_Premium.svg')).toBeNull()
    expect(questionImageTone('https://example.com/a.png')).toBeNull()
    expect(questionImageTone(undefined)).toBeNull()
  })

  it('lists only images the vault has', () => {
    for (const name of tones.invert) {
      expect(existsSync(resolve(__dirname, '../../../Media/Attachments', name)), name).toBe(true)
    }
  })
})
