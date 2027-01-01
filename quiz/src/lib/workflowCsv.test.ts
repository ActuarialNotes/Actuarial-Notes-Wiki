import { describe, expect, it } from 'vitest'
import { toolById } from './tools'
import {
  CSV_LIMITS,
  columnKind,
  csvInput,
  csvText,
  guessMapping,
  mappedFields,
  parseCsv,
  parseCsvTable,
  parseMapping,
  putBack,
  putTitleBack,
  readCsvFile,
  triangleShaped,
  type CsvTable,
} from './workflowCsv'

const table = (text: string, name = 'data.csv'): CsvTable => {
  const read = parseCsv(text, name)
  if (!read.ok) throw new Error(read.error)
  return read.table
}

describe('reading a CSV', () => {
  it('reads a header and rows, quoted cells and all', () => {
    const t = table('Year,"Premium, written",Note\n2021,"1,200","said ""hi""\nthere"\n2022,1300,\n')
    expect(t.columns).toEqual(['Year', 'Premium, written', 'Note'])
    expect(t.rows).toEqual([['2021', '1,200', 'said "hi"\nthere'], ['2022', '1300', '']])
  })

  it('takes a semicolon or a tab between cells, CRLF lines, and drops a byte-order mark and blank rows', () => {
    expect(table('﻿a;b\r\n1;2\r\n\r\n3;4').rows).toEqual([['1', '2'], ['3', '4']])
    expect(table('a\tb\n1\t2').columns).toEqual(['a', 'b'])
  })

  it('pads a short row and names a blank header', () => {
    const t = table('a,\n1,2,3')
    expect(t.columns).toEqual(['a', 'Column 2', 'Column 3'])
    expect(t.rows[0]).toEqual(['1', '2', '3'])
  })

  it('says why a file can’t be read rather than cutting it', () => {
    expect(parseCsv('just a header')).toMatchObject({ ok: false })
    const big = 'a\n' + Array.from({ length: CSV_LIMITS.rows + 1 }, (_, i) => i).join('\n')
    expect(parseCsv(big)).toMatchObject({ ok: false, error: expect.stringMatching(/rows/) })
  })

  it('reads a chosen file', async () => {
    expect(await readCsvFile({ name: 'x.csv', text: async () => 'a\n1' })).toMatchObject({ ok: true, table: { name: 'x.csv' } })
    expect(await readCsvFile({ name: 'x.csv', text: async () => { throw new Error('gone') } })).toMatchObject({ ok: false })
  })
})

describe('a total row in a file', () => {
  const clean = 'Accident Year,12,24,36\n2021,300,550,1050\n2022,400,950,\n2023,550,,'

  it('is left out, said, and can be put back', () => {
    const t = table(`${clean}\nTotal,1250,1500,1050`)
    expect(t.rows.map(r => r[0])).toEqual(['2021', '2022', '2023'])
    expect(t.left).toEqual([['Total', '1250', '1500', '1050']])
    expect(putBack(t)).toEqual({ name: 'data.csv', columns: t.columns, rows: [...t.rows, ['Total', '1250', '1500', '1050']] })
    expect(parseCsvTable(JSON.parse(JSON.stringify(t)))).toEqual(t)
  })

  it('is told from a name that only starts with the word, and “All” is one only beside years', () => {
    expect(table('Peril,Paid\nTotal loss,5\nAll,6\nGrand total,11').rows.map(r => r[0])).toEqual(['Total loss', 'All'])
    expect(table(`${clean}\nAll,1250,1500,1050`).rows).toHaveLength(3)
    expect(table('Item,Paid\nTotal,11').rows).toEqual([['Total', '11']])
    expect(table(clean).left).toBeUndefined()
  })
})

describe('a file with a title over it', () => {
  const body = 'Accident Year,12,24,36\n2021,300,550,1050\n2022,400,950,\n2023,550,,'

  it('finds the headers under a title, a blank line and a spreadsheet’s empty margin', () => {
    const t = table(`Auto liability,,,,\n"Paid claims, in dollars",,,,\n,,,,\n${body.replace(/$/gm, ',')}`)
    expect(t.columns).toEqual(['Accident Year', '12', '24', '36'])
    expect(t.above?.map(r => r[0])).toEqual(['Auto liability', 'Paid claims, in dollars'])
    expect(t.rows).toHaveLength(3)
    expect(parseCsvTable(JSON.parse(JSON.stringify(t)))).toEqual(t)
  })

  it('takes rows with a label and a value for a title too, when ages are under them', () => {
    const t = table(`Line of business,Auto\nValued,2023-12-31\n${body}`)
    expect(t.columns[1]).toBe('12')
    expect(t.above).toHaveLength(2)
  })

  it('isn’t split by a comma in a title over tabs', () => {
    expect(table('Paid claims, by year\nYear\tAmount\n2021\t5\n2022\t6').columns).toEqual(['Year', 'Amount'])
  })

  it('never takes a table’s own headers for a title', () => {
    expect(table('Line,Small,Large\nAuto,12,24\nHome,30,40').above).toBeUndefined()
    expect(table('Year,A,B\n2021,12,24\n2022,13,25').columns).toEqual(['Year', 'A', 'B'])
    expect(table('Amount\n5\n6').columns).toEqual(['Amount'])
  })

  it('can have its title put back as the headers', () => {
    const t = putTitleBack(table(`Paid claims\n${body}`))
    expect(t.columns).toEqual(['Paid claims', 'Column 2', 'Column 3', 'Column 4'])
    expect(t.rows[0]).toEqual(['Accident Year', '12', '24', '36'])
  })
})

describe('a file that isn’t a CSV', () => {
  const read = (name: string, text: string) => readCsvFile({ name, text: async () => text })

  it('is refused, with what to do for a spreadsheet, whatever its size', async () => {
    expect(await read('book.xlsx', `PK\u0003\u0004${'x,y\n'.repeat(100_000)}`)).toEqual({ ok: false, error: 'book.xlsx is a spreadsheet file, which can’t be read here yet. Save the sheet as a CSV and choose that, or copy its cells and paste them.' })
    expect(await read('old.xls', '\uFFFD\uFFFD\u0011\uFFFD\u0000\n1')).toMatchObject({ ok: false, error: expect.stringMatching(/spreadsheet file/) })
    expect(await read('scan.txt', 'a,b\n\u0000\u0001,2')).toEqual({ ok: false, error: 'scan.txt can’t be read as a CSV. Choose a .csv, .tsv or .txt file.' })
  })

  it('isn’t one with an accent the file was saved oddly with', async () => {
    expect(await read('qc.csv', 'Province,Paid\nQu\uFFFDbec,5')).toMatchObject({ ok: true })
  })
})

describe('what a column holds', () => {
  const t = table('Date,Quarter,Year,Value,Name\n2023-01-01,2023Q1,2021,1.5%,a\n2023-04-01,2023Q2,2022,"1,200",b')
  it('tells dates and periods from values and text', () => {
    expect([0, 1, 2, 3, 4].map(j => columnKind(t, j))).toEqual(['date', 'date', 'date', 'number', 'text'])
  })
})

describe('connecting a CSV to a tool', () => {
  const trendFit = toolById('ratemaking.trend_fit')!
  const points = table('Quarter,Index\n2022Q1,100\n2022Q2,101.5\n2022Q3,103\n2022Q4,104.2')

  it('guesses a table’s columns by kind when no header names them', () => {
    expect(guessMapping(points, trendFit)).toEqual({ points: { kind: 'columns', columns: { period: 0, value: 1 } } })
  })

  it('takes a number by its name, and never by being a number', () => {
    const cl = toolById('reserving.chain_ladder')!
    // Ages as claims and claims as factors made an ultimate of 88,800.
    expect(guessMapping(table('Accident Year,Age,Paid\n2021,12,300\n2021,24,550\n2022,12,400'), cl)).toEqual({})
    expect(guessMapping(table('AY,Latest paid,CDF to ultimate\n2021,1050,1\n2022,950,1.91'), cl)).toEqual({ rows: { kind: 'columns', columns: { origin: 0, latest: 1, cdf: 2 } } })
    // "Average" doesn't hold "age".
    const dtu = toolById('reserving.development_to_ultimate')!
    expect(guessMapping(table('Average,Paid\n1.2,300\n1.1,400'), dtu)).toEqual({})
    // "Paid" could be either column of a tool that takes two kinds of paid.
    const ulae = toolById('reserving.ulae_classical')!
    expect(guessMapping(table('Year,Paid,Notes\n2021,300,4\n2022,310,5'), ulae)).toEqual({})
    // Two numbers, and nothing to say which is the value.
    expect(guessMapping(table('Quarter,Claims,Exposure\n2022Q1,1,2\n2022Q2,3,4'), trendFit)).toEqual({})
  })

  it('guesses by name first', () => {
    const named = table('Value,Period\n100,2022Q1\n101,2022Q2')
    expect(guessMapping(named, trendFit)).toEqual({ points: { kind: 'columns', columns: { period: 1, value: 0 } } })
  })

  it('carries every row of the mapped columns, as the file has them', () => {
    const carried = csvInput(points, trendFit, guessMapping(points, trendFit))
    expect(carried.points).toEqual([
      { period: '2022Q1', value: '100' },
      { period: '2022Q2', value: '101.5' },
      { period: '2022Q3', value: '103' },
      { period: '2022Q4', value: '104.2' },
    ])
    expect(mappedFields(trendFit, points, guessMapping(points, trendFit))).toEqual(['points'])
  })

  it('carries one cell into a number or a date — first, last or the n-th row — and never guesses one', () => {
    const annuity = toolById('finance.present_value')!
    const rates = table('Date,Rate\n2023-01-01,4%\n2024-01-01,5%')
    expect(guessMapping(rates, annuity).i).toBeUndefined()
    expect(csvInput(rates, annuity, { i: { kind: 'cell', column: 1, row: -1 } })).toEqual({ i: '5%' })
    expect(csvInput(rates, annuity, { i: { kind: 'cell', column: 1, row: 0 } })).toEqual({ i: '4%' })
    const index = toolById('data.price_index')!
    expect(csvInput(rates, index, { start: { kind: 'cell', column: 0, row: 0 } })).toEqual({ start: '2023-01-01' })
  })

  it('reads a triangle-shaped file as a triangle', () => {
    const tri = table('AY,12,24,36\n2021,100,150,160\n2022,110,170,\n2023,120,,')
    expect(triangleShaped(tri)).toBe(true)
    const ata = toolById('reserving.age_to_age_factors')!
    expect(guessMapping(tri, ata)).toEqual({ triangle: { kind: 'triangle' } })
    expect(csvInput(tri, ata, { triangle: { kind: 'triangle' } }).triangle).toEqual({
      origins: ['2021', '2022', '2023'],
      ages: [12, 24, 36],
      values: [['100', '150', '160'], ['110', '170', null], ['120', null, null]],
    })
    expect(triangleShaped(points)).toBe(false)
  })

  it('reads ages with their unit, and carries them as months', () => {
    const ata = toolById('reserving.age_to_age_factors')!
    const ages = (header: string, more: Partial<CsvTable> = {}) => (csvInput({ ...table(`AY,${header}\n2021,1,2,3\n2022,1,2,\n2023,1,,`), ...more }, ata, { triangle: { kind: 'triangle' } }).triangle as { ages: number[] } | undefined)?.ages
    expect(ages('12 mo,24 mo,36 mo')).toEqual([12, 24, 36])
    expect(ages('Dev 1,Dev 2,Dev 3', { period: 12 })).toEqual([12, 24, 36])
    expect(ages('Line A,Line B,Line C')).toBeUndefined()
  })

  it('doesn’t take calendar years for ages', () => {
    expect(triangleShaped(table('Line,2021,2022,2023\nAuto,1,2,3\nHome,4,5,6'))).toBe(false)
  })

  it('skips a mapping to a column the file no longer has', () => {
    expect(csvInput(points, trendFit, { points: { kind: 'columns', columns: { period: 7 } } })).toEqual({})
  })
})

describe('reading a stored CSV and mapping back', () => {
  it('round-trips, and drops what it can’t read', () => {
    const t = table('a,b\n1,2')
    expect(parseCsvTable(JSON.parse(JSON.stringify(t)))).toEqual(t)
    expect(parseCsvTable({ columns: 'a' })).toBeNull()
    const map = { points: { kind: 'columns', columns: { period: 0, value: 'x' } }, i: { kind: 'cell', column: 1, row: -1 }, t: { kind: 'triangle' }, bad: { kind: 'wish' } }
    expect(parseMapping(map)).toEqual({ points: { kind: 'columns', columns: { period: 0 } }, i: { kind: 'cell', column: 1, row: -1 }, t: { kind: 'triangle' } })
    expect(parseMapping({})).toBeUndefined()
  })

  it('writes the file back out as text for the brief, the whole of a small one', () => {
    expect(csvText(table('a,b\n"x, y",2'))).toBe('a,b\n"x, y",2')
    expect(csvText(table('a\n1\n2\n3'), 2)).toBe('a\n1\n2\n… 1 more rows')
  })
})
