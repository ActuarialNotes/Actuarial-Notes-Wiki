import { describe, expect, it } from 'vitest'
import { parseCsv, parseCsvTable, triangleShaped, type CsvTable } from './workflowCsv'
import { answer, answersText, carryAnswers, interpret, notesOf, questionsFor, readDataFile, readingOf, unanswered, undoNote, whyNoTriangle } from './workflowRead'

const read = (text: string, name = 'data.csv'): CsvTable => {
  const parsed = parseCsv(text, name)
  if (!parsed.ok) throw new Error(parsed.error)
  return interpret(parsed.table)
}
const CLEAN = 'Accident Year,12,24,36\n2021,300,550,1050\n2022,400,950,\n2023,550,,'
const LIST = 'Accident Year,Age,Paid\n2021,12,300\n2021,24,550\n2021,36,1050\n2022,12,400\n2022,24,950\n2023,12,550'
const ROWS = [['2021', '300', '550', '1050'], ['2022', '400', '950', ''], ['2023', '550', '', '']]

describe('what a file was read as', () => {
  it('says a triangle’s years and ages', () => {
    expect(readingOf(read(CLEAN))).toEqual({ title: 'A claims triangle', detail: '3 accident years, ages 12 to 36 months' })
    expect(readingOf(read(CLEAN.replace('Accident Year', 'AY'))).detail).toBe('3 accident years, ages 12 to 36 months')
    expect(readingOf(read(CLEAN.replace('Accident Year', ''))).detail).toBe('3 rows, ages 12 to 36 months')
    expect(readingOf(read('Quarter,Index\n2022Q1,1\n2022Q2,2'))).toEqual({ title: 'A table', detail: '2 rows, 2 columns' })
  })

  it('says what was left out, and puts each back', () => {
    const t = read(`Auto liability\n${CLEAN}\nTotal,1250,1500,1050`)
    expect(notesOf(t).map(n => n.text)).toEqual(['Left out the title, “Auto liability”.', 'Left out the Total row, so it isn’t counted with the others.'])
    expect(undoNote(t, 'total').rows).toHaveLength(4)
    expect(undoNote(t, 'title').columns[0]).toBe('Auto liability')
    expect(notesOf(read(CLEAN))).toEqual([])
  })
})

describe('a triangle kept as a list', () => {
  it('becomes one, says so, and can be kept as the list', () => {
    const t = read(LIST)
    expect(t.columns).toEqual(['Accident Year', '12', '24', '36'])
    expect(t.rows).toEqual(ROWS)
    expect(t.claims).toBe('paid')
    expect(notesOf(t).map(n => n.text)).toEqual(['Turned 6 rows of Accident Year, Age and Paid into a triangle.'])
    expect(undoNote(t, 'list').rows).toHaveLength(6)
    expect(triangleShaped(undoNote(t, 'list'))).toBe(false)
    expect(parseCsvTable(JSON.parse(JSON.stringify(t)))).toEqual(t)
  })

  it('is in order whatever order its rows were in, with its total left out', () => {
    const [head, ...rows] = LIST.split('\n')
    const t = read([head, ...rows.reverse(), 'Total,,3800'].join('\n'))
    expect(t.rows).toEqual(ROWS)
    // With the total back it has a row with no age, so it is a list again.
    expect(triangleShaped(undoNote(t, 'total'))).toBe(false)
    expect(undoNote(t, 'total').rows).toHaveLength(7)
  })

  it('asks how long a period is when its ages are counts, and reads the unit in the column’s name', () => {
    const counts = LIST.replace(/,12,/g, ',1,').replace(/,24,/g, ',2,').replace(/,36,/g, ',3,')
    expect(unanswered(read(counts))).toEqual(['period'])
    expect(readingOf(read(counts.replace('Age', 'Development Year'))).detail).toBe('3 accident years, ages 12 to 36 months')
  })

  it('asks which amount, and takes paid or reported from the one chosen', () => {
    const two = LIST.split('\n').map((l, i) => `${l},${i ? Number(l.split(',')[2]) + 50 : 'Reported'}`).join('\n')
    const t = read(two)
    expect(triangleShaped(t)).toBe(false)
    expect(unanswered(t)).toEqual(['amount'])
    const reported = answer(t, { amount: 3 })
    expect(reported.rows[0]).toEqual(['2021', '350', '600', '1100'])
    expect(reported.claims).toBe('reported')
    expect(answer(reported, { amount: 2 })).toMatchObject({ rows: ROWS, claims: 'paid' })
  })

  it('leaves a full table by year and age as it is', () => {
    expect(triangleShaped(read('Year,Age,Deaths\n2021,60,5\n2021,61,6\n2022,60,4\n2022,61,7'))).toBe(false)
  })

  it('stays a list, and says why, with two rows for one year and age', () => {
    const t = read(`${LIST}\n2023,12,10`)
    expect(t.list).toBeUndefined()
    expect(whyNoTriangle(t)).toBe('It has more than one row for 2023 at 12, so it can’t be read as one triangle.')
    expect(whyNoTriangle(read('Quarter,Index\n2022Q1,1\n2022Q2,2'))).toBeNull()
  })
})

describe('what a file leaves open', () => {
  it('asks paid or reported unless the file says', () => {
    expect(unanswered(read(CLEAN))).toEqual(['claims'])
    expect(read(CLEAN, 'paid_q3.csv').claims).toBe('paid')
    expect(read(`Incurred losses\n${CLEAN}`).claims).toBe('reported')
    expect(read(`Paid and incurred\n${CLEAN}`).claims).toBeUndefined()
    expect(read(CLEAN, 'reported counts.csv').claims).toBeUndefined()
    expect(read(CLEAN, 'unpaid.csv').claims).toBeUndefined()
  })

  it('asks whether amounts that fall are running totals, and adds them up when they aren’t', () => {
    const t = read('Accident Year,12,24,36\n2021,300,250,500\n2022,400,550,\n2023,550,,')
    expect(unanswered(t)).toEqual(['running', 'claims'])
    const added = answer(t, { running: false })
    expect(added.rows).toEqual(ROWS)
    expect(questionsFor(added)).toContain('running')
    expect(answer(added, { running: true }).rows).toEqual(t.rows)
    expect(parseCsvTable(JSON.parse(JSON.stringify(added)))).toEqual(added)
  })

  it('stops a row’s sum at a blank', () => {
    const t = read('AY,12,24,36\n2021,5,,4\n2022,9,3,\n2023,1,,')
    expect(answer(t, { running: false }).rows).toEqual([['2021', '5', '', ''], ['2022', '9', '12', ''], ['2023', '1', '', '']])
  })

  it('says the answers for the brief', () => {
    const t = answer(answer(read(CLEAN.replace('12,24,36', 'Dev 1,Dev 2,Dev 3')), { period: 12 }), { claims: 'paid' })
    expect(answersText(t)).toBe('The claims are paid. Each development period is a year.')
  })
})

describe('a file in another’s place', () => {
  it('keeps the answers given for the last one, and not over what the new one says', () => {
    const was = answer(answer(read(CLEAN.replace('12,24,36', 'Dev 1,Dev 2,Dev 3')), { period: 12 }), { claims: 'paid' })
    const next = read('Accident Year,Dev 1,Dev 2\n2022,5,6\n2023,7,')
    expect(unanswered(carryAnswers(was, next))).toEqual([])
    expect(carryAnswers(was, read(CLEAN, 'reported.csv')).claims).toBe('reported')
  })

  it('keeps the amount chosen from a list, by its name', () => {
    const two = (names: string) => read(`AY,Age,${names}\n2021,12,1,2\n2021,24,3,4\n2022,12,5,6`)
    const was = answer(two('Paid,Reported'), { amount: 3 })
    expect(carryAnswers(was, two('Reported,Paid')).rows[0]).toEqual(['2021', '1', '3'])
    expect(unanswered(carryAnswers(was, two('Gross,Net')))).toEqual(['amount'])
  })
})

it('reads a chosen file as what it is', async () => {
  expect(await readDataFile({ name: 'x.csv', text: async () => LIST })).toMatchObject({ ok: true, table: { rows: ROWS } })
  expect(await readDataFile({ name: 'x.xlsx', text: async () => 'PK\u0003\u0004' })).toMatchObject({ ok: false })
})
