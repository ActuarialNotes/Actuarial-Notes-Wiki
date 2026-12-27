import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { extractSyllabusAssignments } from './resourceMeta'
import { readSyllabusReading } from './syllabusReading'

describe('readSyllabusReading', () => {
  it('gives each chapter a line, its remarks beside it and the closing sentence under the list', () => {
    expect(readSyllabusReading('Chapter 3 (Sections 4 and 10); Chapter 8; Chapter 11 (except section 12); Chapter 18 (Sections 5 and 6) [Note: sections 1 through 3 are background only]. Exercises are considered part of the required readings.')).toEqual({
      lines: [
        { lead: 'Chapter 3', text: ['Sections 4 and 10'] },
        { lead: 'Chapter 8', text: [] },
        { lead: 'Chapter 11', text: ['Except section 12'] },
        { lead: 'Chapter 18', text: ['Sections 5 and 6', 'Note: sections 1 through 3 are background only'] },
      ],
      note: 'Exercises are considered part of the required readings.',
    })
  })

  it('reads the other ways a chapter is written', () => {
    expect(readSyllabusReading('Ch. 2: Automatic Reinsurance (1b, 1c); Chapter 1, all sections; Chapter 5 – Sections 1-7').lines).toEqual([
      { lead: 'Ch. 2', text: ['Automatic Reinsurance (1b, 1c)'] },
      { lead: 'Chapter 1', text: ['All sections'] },
      { lead: 'Chapter 5', text: ['Sections 1-7'] },
    ])
  })

  it('leaves what it can’t split as written', () => {
    const mixed = 'Chapters 1, 2 (excluding Section 2.2.3), 3 (Sections 3.1 through 3.3), 5, 6 and 7'
    expect(readSyllabusReading(`objectives C1–C9; ${mixed}.`).lines).toEqual([{ text: ['Objectives C1–C9'] }, { text: [mixed] }])
    expect(readSyllabusReading('Outcomes 2a, 2d; 3b').lines).toEqual([{ text: ['Outcomes 2a, 2d; 3b'] }])
    const domains = 'Domain A: Chapter 1; Chapter 2, including errata. Domain B: Chapter 3; Chapter 4'
    expect(readSyllabusReading(domains)).toEqual({ lines: [{ text: [domains] }] })
    expect(readSyllabusReading('pp. 9-26; outcomes 4a, 4b.').lines).toEqual([{ text: ['pp. 9-26'] }, { text: ['Outcomes 4a, 4b'] }])
  })

  it('keeps every word of every assignment in the vault', () => {
    const root = resolve(__dirname, '../../../Resources')
    const words = (s: string) => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []
    let read = 0
    for (const file of readdirSync(root, { recursive: true, encoding: 'utf8' })) {
      if (!file.endsWith('.md')) continue
      for (const { detail } of extractSyllabusAssignments(readFileSync(join(root, file), 'utf8')).assignments) {
        if (!detail) continue
        const r = readSyllabusReading(detail)
        const shown = [...r.lines.flatMap(l => [l.lead ?? '', ...l.text]), r.note ?? ''].join(' ')
        expect(words(shown), file).toEqual(words(detail))
        read++
      }
    }
    expect(read).toBeGreaterThan(500)
  })
})
