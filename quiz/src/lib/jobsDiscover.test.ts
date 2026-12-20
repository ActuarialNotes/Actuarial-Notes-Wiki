import { describe, expect, it } from 'vitest'
import type { JobCity, JobPosting, JobTags } from './jobs'
import { recommendJobs, readerLevels, readerAreas, fitLine, fittingJobs, hasReaderExams, jobExamId, jobFit, newJobs, readerExams, seenAfter, spinCity } from './jobsDiscover'

const job = (id: string, tags: Partial<JobTags> = {}): JobPosting => ({
  id, title: id, employer: 'Acme', source: 'x', url: 'https://x.test', posted: null, location: null, places: [],
  tags: { level: 'entry', ...tags },
})
const city = (label: string): JobCity => ({ home: { label, lat: 0, lng: 0 }, count: 1 })

describe('jobExamId', () => {
  it('maps progress keys to the ids a posting names', () => {
    expect(jobExamId('P')).toBe('P')
    expect(jobExamId('MAS-I')).toBe('MAS-I')
    expect(jobExamId('CAS-5')).toBe('5')
    expect(jobExamId('CAS-DA')).toBeNull()
    expect(jobExamId('CIA-F1PC')).toBeNull()
  })
})

describe('readerExams', () => {
  it('splits passed from studying and drops the rest', () => {
    const e = readerExams([{ exam_id: 'P', status: 'completed' }, { exam_id: 'FM', status: 'in_progress' }, { exam_id: 'SRM', status: 'not_started' }])
    expect([...e.passed]).toEqual(['P'])
    expect([...e.studying]).toEqual(['FM'])
    expect(hasReaderExams(e)).toBe(true)
    expect(hasReaderExams(readerExams([]))).toBe(false)
  })
})

describe('jobFit', () => {
  const exams = readerExams([{ exam_id: 'P', status: 'completed' }, { exam_id: 'FM', status: 'in_progress' }])
  it('is ready when every named exam is passed', () => {
    expect(jobFit(job('a', { exams: ['P'] }), exams)).toMatchObject({ kind: 'ready', have: 1, of: 1 })
  })
  it('is one to go when one named exam is left, saying whether it is being studied', () => {
    const fit = jobFit(job('a', { exams: ['P', 'FM'] }), exams)!
    expect(fit).toMatchObject({ kind: 'next', missing: 'FM', studyingMissing: true })
    expect(fitLine(fit)).toBe('One exam to go: Exam FM, which you’re studying')
  })
  it('is nothing when two or more are left, or nothing is named', () => {
    expect(jobFit(job('a', { exams: ['FM', 'SRM'] }), exams)).toBeNull()
    expect(jobFit(job('a'), exams)).toBeNull()
  })
  it('reads a count when no exam is named', () => {
    expect(jobFit(job('a', { examCount: 1 }), exams)?.kind).toBe('ready')
    expect(jobFit(job('a', { examCount: 2 }), exams)?.kind).toBe('next')
    expect(jobFit(job('a', { examCount: 3 }), exams)).toBeNull()
  })
  it('puts ready postings before one-to-go ones', () => {
    const jobs = [job('next', { exams: ['P', 'FM'] }), job('none'), job('ready', { exams: ['P'] })]
    expect(fittingJobs(jobs, exams).map(j => j.id)).toEqual(['ready', 'next'])
  })
})

describe('new since the last visit', () => {
  it('has nothing new on a first visit', () => {
    expect(newJobs([job('a')], null)).toEqual([])
  })
  it('marks what was not seen, and keeps old ids after the current ones', () => {
    const seen = new Set(['a', 'old'])
    expect(newJobs([job('a'), job('b')], seen).map(j => j.id)).toEqual(['b'])
    expect(seenAfter([job('a'), job('b')], seen)).toEqual(['a', 'b', 'old'])
    expect(seenAfter([job('a'), job('b')], seen, 2)).toEqual(['a', 'b'])
  })
})

describe('spinCity', () => {
  it('never lands on the city just shown while another is there', () => {
    const cities = [city('Boston'), city('Austin')]
    for (const r of [0, 0.5, 0.99]) expect(spinCity(cities, () => r, 'Boston')?.home.label).toBe('Austin')
    expect(spinCity([city('Boston')], () => 0.3, 'Boston')?.home.label).toBe('Boston')
    expect(spinCity([], () => 0)).toBeNull()
  })
})

describe('recommendJobs', () => {
  it('ranks by fit, then level and area, and needs a score of 2', () => {
    const exams = readerExams([{ exam_id: 'P', status: 'completed' }, { exam_id: 'MAS-I', status: 'in_progress' }])
    expect(readerLevels(exams)).toEqual(['student', 'entry'])
    expect(readerAreas(exams)).toEqual(['pc'])
    const jobs = [
      job('levelOnly', { level: 'entry', area: 'life' }),
      job('levelArea', { level: 'entry', area: 'pc' }),
      job('fit', { level: 'experienced', exams: ['P'] }),
      job('best', { level: 'entry', area: 'pc', exams: ['P'] }),
    ]
    const recs = recommendJobs(jobs, exams, new Set(['levelArea']))
    expect(recs.map(r => r.job.id)).toEqual(['best', 'fit', 'levelArea'])
    expect(recs[0].reasons).toEqual(['You have the exam it names', 'Entry level', 'P&C, like your exams'])
    expect(recs[2].reasons).toContain('New')
  })
  it('recommends nothing to a reader with no exams, and experienced roles to a designation holder', () => {
    expect(recommendJobs([job('a', { exams: ['P'] })], readerExams([]))).toEqual([])
    expect(readerLevels(readerExams([], ['ASA']))[0]).toBe('experienced')
  })
})
