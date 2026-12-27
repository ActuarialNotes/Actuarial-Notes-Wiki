import { describe, expect, it } from 'vitest'
import { bigEnough, clipFigures, clipNumbers, clipTable, clipText, pdfItemBox, rectFrom, splitRun, tableCsvText, tableToCsv, wordInside, wordsToLines, type ClipWord } from './clip'
import { csvInput, guessMapping } from './workflowCsv'
import { toolById } from './tools'

/** Words laid out as a grid: each row a line 20px apart, each cell at its column's x. */
function grid(rows: string[][], xs: number[]): ClipWord[] {
  return rows.flatMap((row, i) =>
    row.flatMap((cell, j) => {
      let x = xs[j]
      return cell.split(' ').filter(Boolean).map(word => {
        const w = { text: word, x, y: 100 + i * 20, w: word.length * 7, h: 12 }
        x += w.w + 4
        return w
      })
    }),
  )
}

describe('the box', () => {
  it('is drawn either way round', () => {
    expect(rectFrom({ x: 50, y: 80 }, { x: 10, y: 20 })).toEqual({ x: 10, y: 20, w: 40, h: 60 })
  })
  it('ignores a tap', () => {
    expect(bigEnough({ x: 0, y: 0, w: 3, h: 40 })).toBe(false)
    expect(bigEnough({ x: 0, y: 0, w: 30, h: 40 })).toBe(true)
  })
  it('takes a word by its middle', () => {
    const box = { x: 0, y: 0, w: 100, h: 100 }
    expect(wordInside({ x: 90, y: 10, w: 30, h: 10 }, box)).toBe(false)
    expect(wordInside({ x: 80, y: 10, w: 30, h: 10 }, box)).toBe(true)
  })
})

describe('text', () => {
  it('reads lines top to bottom, words left to right, whatever order they came in', () => {
    const words: ClipWord[] = [
      { text: 'world', x: 60, y: 10, w: 40, h: 12 },
      { text: 'second', x: 10, y: 30, w: 50, h: 12 },
      { text: 'hello', x: 10, y: 11, w: 40, h: 12 },
    ]
    expect(wordsToLines(words)).toHaveLength(2)
    expect(clipText(words)).toBe('hello world\nsecond')
  })
})

describe('tables', () => {
  const rows = [
    ['Accident Year', 'Paid 12', 'Paid 24'],
    ['2019', '1,200', '1,850'],
    ['2020', '1,350', ''],
  ]
  const words = grid(rows, [10, 160, 260])

  it('cuts lines into cells at wide gaps and lines the cells up in columns', () => {
    expect(clipTable(words)).toEqual(rows)
  })

  it('says a paragraph is not a table', () => {
    expect(clipTable(grid([['The effect of excess of loss reinsurance'], ['is that it truncates the loss']], [10]))).toBeNull()
  })

  it('leaves a title above and a sentence below out of the table', () => {
    const withProse = grid([['Exhibit 3: Loss development by year'], ...rows, ['The selected trend is 4.5% a year']], [10, 160, 260])
    expect(clipTable(withProse)).toEqual(rows)
  })

  it('labels a table’s figures by row and column, the sentence’s by its words', () => {
    const f = clipFigures('Paid 12 Paid 24\n2019 1,200 1,850\nThe trend is 4.5% a year', rows)
    expect(f.map(n => [n.label, n.shown])).toEqual([
      ['The trend is', '4.5%'],
      ['2019 · Paid 12', '1,200'],
      ['2019 · Paid 24', '1,850'],
      ['2020 · Paid 12', '1,350'],
    ])
  })

  it('becomes a CSV a tool can read', () => {
    const csv = tableToCsv(rows)
    expect(csv.columns).toEqual(['Accident Year', 'Paid 12', 'Paid 24'])
    expect(csv.rows).toEqual([['2019', '1,200', '1,850'], ['2020', '1,350', '']])
    expect(tableCsvText([['a', 'b,c'], ['1', '"2"']])).toBe('a,"b,c"\n1,"""2"""')
  })

  it('opens a clipped triangle in a tool that takes one', () => {
    const triangle = [
      ['AY', '12', '24', '36'],
      ['2019', '1000', '1500', '1650'],
      ['2020', '1100', '1700', ''],
      ['2021', '1200', '', ''],
    ]
    const spec = toolById('reserving.age_to_age_factors')!
    const csv = tableToCsv(triangle)
    const input = csvInput(csv, spec, guessMapping(csv, spec))
    expect(Object.keys(input)).toContain('triangle')
  })
})

describe('figures', () => {
  it('reads figures as printed, with the words before them', () => {
    const n = clipNumbers('The XL attaches in excess of 50 million.\nLoss ratio 62.5% and expenses (1,250)')
    expect(n.map(f => [f.value, f.percent, f.label])).toEqual([
      [50_000_000, false, 'XL attaches in excess of'],
      [62.5, true, 'Loss ratio'],
      [-1250, false, 'expenses'],
    ])
    expect(n[2].shown).toBe('(1,250)')
  })

  it('leaves out ordinals and codes', () => {
    expect(clipNumbers('a 99th percentile at about 85 million on Exam 5C').map(f => f.value)).toEqual([85_000_000])
  })

  it('reads money', () => {
    expect(clipNumbers('Premium $400 per policy').map(f => [f.value, f.shown])).toEqual([[400, '$400']])
  })
})

describe('PDF text', () => {
  it('places a run where the page draws it', () => {
    // A page at scale 2, y flipped (pdf.js's viewport for an 800pt-high page),
    // a 10pt run at (100, 700) in PDF space.
    const box = pdfItemBox([2, 0, 0, -2, 0, 1600], [10, 0, 0, 10, 100, 700], 50)
    expect(box).toEqual({ x: 200, y: 180, w: 100, h: 20 })
  })

  it('splits a run into its words', () => {
    const words = splitRun('Gross 85', { x: 0, y: 0, w: 80, h: 10 })
    expect(words.map(w => [w.text, w.x, w.w])).toEqual([['Gross', 0, 50], ['85', 60, 20]])
  })
})
