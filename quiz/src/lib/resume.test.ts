import { describe, expect, it } from 'vitest'
import { deflateRawSync } from 'node:zlib'
import { buildZip } from './xlsx'
import { isLinkedInFile, linkedInAddUrl, mergeImport, examLines, examsForPosting, parseResume, postingExams, readLinkedInExport, resumeText, EMPTY_RESUME } from './resume'
import { isZip, readZip } from './zipRead'

const ROWS = [
  { exam_id: 'FM', status: 'in_progress', target_date: '2027-05-04' },
  { exam_id: 'P', status: 'completed', target_date: null },
  { exam_id: 'CAS-5', status: 'in_progress', target_date: null },
  { exam_id: 'SRM', status: 'not_started', target_date: null },
]

describe('examLines', () => {
  it('lists designations, then passed, then sitting or studying, from the reader’s own record', () => {
    const lines = examLines(ROWS, ['ASA'], '2026-12-20')
    expect(lines.map(l => [l.label, l.status])).toEqual([
      ['Associate of the Society of Actuaries (ASA)', 'Held'],
      ['Exam P-1 (SOA)', 'Passed'],
      ['Exam FM-2 (SOA)', 'Sitting May 2027'],
      ['Exam 5 (CAS)', 'Studying'],
    ])
    expect(lines[3].jobExam).toBe('5')
  })
  it('puts a posting’s exams first and says which are passed', () => {
    const lines = examLines(ROWS, [], '2026-12-20')
    expect(examsForPosting(lines, ['5'])[0].key).toBe('CAS-5')
    expect(postingExams(['P', 'FM'], lines)).toEqual([
      { exam: 'P', label: 'Exam P', passed: true },
      { exam: 'FM', label: 'Exam FM', passed: false },
    ])
  })
  it('links only what is passed or held to LinkedIn’s Add to profile form', () => {
    const [p, fm] = examLines(ROWS, [], '2026-12-20')
    const url = new URL(linkedInAddUrl(p)!)
    expect(url.host).toBe('www.linkedin.com')
    expect(url.searchParams.get('startTask')).toBe('CERTIFICATION_NAME')
    expect(url.searchParams.get('name')).toBe('Exam P-1 (SOA)')
    expect(url.searchParams.get('organizationName')).toBe('Society of Actuaries')
    expect(linkedInAddUrl(fm)).toBeNull()
  })
})

const PROFILE = 'First Name,Last Name,Maiden Name,Address,Birth Date,Headline,Summary,Industry,Zip Code,Geo Location\nAda,Lovelace,,,,Actuarial Analyst,"Pricing, reserving",Insurance,,"Toronto, Ontario, Canada"\n'
const POSITIONS = 'Company Name,Title,Description,Location,Started On,Finished On\nAcme Insurance,Actuarial Intern,Built a GLM,"Toronto, ON",May 2025,Aug 2025\n'
const SKILLS = 'Notes:\n"This file lists your skills"\n\nName\nR\nExcel\n'

describe('LinkedIn’s data export', () => {
  it('reads the profile, positions and skills, past any notes before a header', () => {
    const { resume, found } = readLinkedInExport([
      { name: 'Basic_LinkedInDataExport/Profile.csv', text: PROFILE },
      { name: 'Positions.csv', text: POSITIONS },
      { name: 'Skills.csv', text: SKILLS },
      { name: 'Connections.csv', text: 'x' },
    ])
    expect(found).toEqual(['profile.csv', 'positions.csv', 'skills.csv'])
    expect(resume.name).toBe('Ada Lovelace')
    expect(resume.city).toBe('Toronto, Ontario, Canada')
    expect(resume.experience).toEqual([{ title: 'Actuarial Intern', org: 'Acme Insurance', place: 'Toronto, ON', start: 'May 2025', end: 'Aug 2025', detail: 'Built a GLM' }])
    expect(resume.skills).toEqual(['R', 'Excel'])
    expect(isLinkedInFile('a/Education.csv')).toBe(true)
  })
  it('fills only empty fields and adds only new entries', () => {
    const mine = { ...EMPTY_RESUME, name: 'A. L.', skills: ['excel'] }
    const imported = readLinkedInExport([{ name: 'Profile.csv', text: PROFILE }, { name: 'Skills.csv', text: SKILLS }]).resume
    const merged = mergeImport(mine, imported)
    expect(merged.name).toBe('A. L.')
    expect(merged.headline).toBe('Actuarial Analyst')
    expect(merged.skills).toEqual(['excel', 'R'])
    expect(mergeImport(merged, imported)).toEqual(merged)
  })
  it('reads stored and deflated entries out of a ZIP', async () => {
    const enc = new TextEncoder()
    const stored = buildZip([{ name: 'Positions.csv', data: enc.encode(POSITIONS) }, { name: 'Other.txt', data: enc.encode('x') }])
    expect(isZip(stored)).toBe(true)
    const files = await readZip(stored, isLinkedInFile)
    expect(files.map(f => [f.name, new TextDecoder().decode(f.data)])).toEqual([['Positions.csv', POSITIONS]])

    // The same entry deflated: method 8 and the compressed size patched in.
    const raw = deflateRawSync(Buffer.from(POSITIONS))
    const one = buildZip([{ name: 'Positions.csv', data: new Uint8Array(raw) }])
    const view = new DataView(one.buffer)
    const central = one.length - 22 - (46 + 'Positions.csv'.length)
    view.setUint16(8, 8, true)
    view.setUint32(22, POSITIONS.length, true)
    view.setUint16(central + 10, 8, true)
    view.setUint32(central + 24, POSITIONS.length, true)
    const inflated = await readZip(one)
    expect(new TextDecoder().decode(inflated[0].data)).toBe(POSITIONS)
  })
})

describe('output and storage', () => {
  it('writes plain text in sections', () => {
    const r = { ...EMPTY_RESUME, name: 'Ada Lovelace', email: 'ada@example.com', skills: ['R', 'Excel'] }
    const text = resumeText(r, examLines(ROWS, [], '2026-12-20'))
    expect(text).toContain('ADA LOVELACE\nada@example.com')
    expect(text).toContain('ACTUARIAL EXAMS\nExam P-1 (SOA): Passed')
    expect(text).toContain('SKILLS\nR, Excel')
    expect(text).not.toContain('EXPERIENCE')
  })
  it('drops what a stored resume holds wrongly', () => {
    expect(parseResume({ name: 3, skills: ['R', 4], experience: [{ title: 'Analyst' }, null] })).toEqual({
      ...EMPTY_RESUME, skills: ['R'], experience: [{ title: 'Analyst', org: '', place: '', start: '', end: '', detail: '' }],
    })
  })
})
