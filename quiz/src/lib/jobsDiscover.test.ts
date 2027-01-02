import { describe, expect, it } from 'vitest'
import type { JobPosting, JobTags } from './jobs'
import { recommendJobs, readerLevels, readerAreas, fitLine, fittingJobs, hasReaderExams, jobExamId, jobFit, matchJobs, newJobs, readJobList, readerExams, readyJobs, seenAfter, sortChoices, sortJobs, writeJobList, distanceLabel, isHere, isNearby, jobDistance, parseNear, postedShort, rowTags, splitNearby } from './jobsDiscover'

const job = (id: string, tags: Partial<JobTags> = {}): JobPosting => ({
  id, title: id, employer: 'Acme', source: 'x', url: 'https://x.test', posted: null, location: null, places: [], remote: false,
  tags: { level: 'entry', ...tags },
})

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

describe('set for you', () => {
  const at = (label: string, lat: number, lng: number) => ({ label, lat, lng, country: 'CA' })
  const placed = (id: string, tags: Partial<JobTags>, places: JobPosting['places'] = []): JobPosting => ({ ...job(id, tags), places })

  it('suggests the level and the one area the exams point to, letting go of what would empty the map', async () => {
    const { suggestedFilter } = await import('./jobsDiscover')
    const pc = readerExams([{ exam_id: 'P', status: 'completed' }, { exam_id: 'FM', status: 'completed' }, { exam_id: 'MAS-I', status: 'in_progress' }])
    const jobs = [placed('a', { level: 'entry', area: 'pc' }), placed('b', { level: 'student', area: 'life' })]
    expect(suggestedFilter(jobs, pc)).toEqual({ level: 'entry', area: 'pc', region: null })
    expect(suggestedFilter([placed('b', { level: 'entry', area: 'life' })], pc)).toEqual({ level: 'entry', area: null, region: null })
    expect(suggestedFilter([placed('c', { level: 'experienced', area: 'pc' })], pc)).toEqual({ level: null, area: 'pc', region: null })
    expect(suggestedFilter(jobs, readerExams([]))).toBeNull()
  })

  it('measures a posting from the reader’s city by its nearest city, and a remote one not at all', () => {
    const toronto = at('Toronto, ON', 43.65, -79.38)
    const vancouver = at('Vancouver, BC', 49.28, -123.12)
    const near = { lat: 43.65, lng: -79.38 }
    expect(jobDistance(placed('t', {}, [vancouver, toronto]), near)).toBeCloseTo(0)
    expect(Math.round(jobDistance(placed('v', {}, [vancouver]), near)! / 10)).toBe(336)
    expect(jobDistance(placed('r', {}), near)).toBeNull()
    expect(jobDistance({ ...placed('o', {}, [toronto]), remote: true }, near)).toBeNull()
    expect([distanceLabel(2), distanceLabel(42.4), distanceLabel(1234)]).toEqual(['Here', '42 km', '1,230 km'])
    expect([isHere(0), isHere(4.9), isHere(5), isHere(null)]).toEqual([true, true, false, false])
    expect([isNearby(0), isNearby(6), isNearby(25), isNearby(26), isNearby(null)]).toEqual([true, true, true, false, false])
  })

  it('splits the list into the reader’s city and the rest, each in its order', () => {
    const km = (n: number | null) => n
    expect(splitNearby([3, 40, null, 25, 900], km)).toEqual({ near: [3, 25], far: [40, null, 900] })
    expect(splitNearby([], km)).toEqual({ near: [], far: [] })
  })

  it('leaves the exam the fit line names out of a row’s tags', () => {
    const tags: JobTags = { level: 'experienced', area: 'pc', exams: ['5'], designations: ['ACAS'] }
    const texts = (fit: Parameters<typeof rowTags>[1]) => rowTags(tags, fit).map(p => p.text)
    expect(texts(null)).toEqual(['Experienced', 'Property and casualty', 'Exam 5', 'ACAS'])
    expect(texts({ kind: 'next', have: 0, of: 1, missing: '5', studyingMissing: false })).toEqual(['Experienced', 'Property and casualty', 'ACAS'])
    expect(texts({ kind: 'ready', have: 1, of: 1, missing: null, studyingMissing: false })).toEqual(['Experienced', 'Property and casualty', 'Exam 5', 'ACAS'])
  })

  it('prints a row’s posted day without the word', () => {
    const now = new Date(2026, 11, 30)
    expect([postedShort('2026-12-28', now), postedShort('2026-12-30', now), postedShort('2026-12-29', now), postedShort('2025-11-02', now), postedShort(null, now)])
      .toEqual(['Dec 28', 'Today', 'Yesterday', 'Nov 2, 2025', ''])
  })

  it('reads the city kept on the browser, an older record with a reach included', () => {
    expect(parseNear({ label: 'Toronto, ON', lat: 43.65, lng: -79.38, km: 250 })).toEqual({ label: 'Toronto, ON', lat: 43.65, lng: -79.38 })
    expect(parseNear({ label: 'Toronto, ON', lat: 43.65, lng: -79.38, country: 'CA' })?.country).toBe('CA')
    expect(parseNear({ label: '', lat: 1, lng: 2 })).toBeNull()
    expect(parseNear({ label: 'X', lat: 'a', lng: 2 })).toBeNull()
  })
})

describe('the list: search, sort and address', () => {
  const at = (id: string, posted: string | null, more: Partial<JobPosting> = {}, tags: Partial<JobTags> = {}): JobPosting => ({ ...job(id, tags), posted, ...more })
  const exams = readerExams([{ exam_id: 'P', status: 'completed' }, { exam_id: 'FM', status: 'completed' }])

  it('matchJobs finds every word, accents and case aside, across title, employer and place', () => {
    const jobs = [at('a', null, { title: 'Pricing Actuary', employer: 'Intact', location: 'Montréal, QC' }), at('b', null, { title: 'Reserving Analyst', employer: 'Aviva' })]
    expect(matchJobs(jobs, 'pricing montreal').map(j => j.id)).toEqual(['a'])
    expect(matchJobs(jobs, 'AVIVA').map(j => j.id)).toEqual(['b'])
    expect(matchJobs(jobs, '  ').map(j => j.id)).toEqual(['a', 'b'])
    expect(matchJobs(jobs, 'pricing aviva')).toEqual([])
  })

  it('readyJobs keeps the postings every named exam of which is passed', () => {
    const jobs = [at('a', null, {}, { exams: ['P'] }), at('b', null, {}, { exams: ['P', 'MAS-I'] }), at('c', null)]
    expect(readyJobs(jobs, exams).map(j => j.id)).toEqual(['a'])
  })

  it('sortChoices offers For you only with exams, and Nearest first once a city is chosen', () => {
    expect(sortChoices(true, true)).toEqual(['near', 'fit', 'new'])
    expect(sortChoices(true, false)).toEqual(['fit', 'new'])
    expect(sortChoices(false, false)).toEqual(['new'])
    expect(sortChoices(false, true)).toEqual(['near', 'new'])
  })

  it('sortJobs orders newest first, nearest with the remote ones last, and For you by fit', () => {
    const near = { lat: 43.65, lng: -79.38 }
    const toronto = { label: 'Toronto, ON', lat: 43.65, lng: -79.38 }
    const vancouver = { label: 'Vancouver, BC', lat: 49.28, lng: -123.12 }
    const jobs = [
      at('old', '2026-11-01', { places: [vancouver] }),
      at('new', '2026-12-10', { places: [toronto] }),
      at('none', null),
      at('fit', '2026-11-20', { places: [vancouver] }, { exams: ['P', 'FM'] }),
    ]
    expect(sortJobs(jobs, 'new', { exams }).map(j => j.id)).toEqual(['new', 'fit', 'old', 'none'])
    expect(sortJobs(jobs, 'near', { exams, near }).map(j => j.id)).toEqual(['new', 'old', 'fit', 'none'])
    expect(sortJobs(jobs, 'fit', { exams })[0].id).toBe('fit')
    expect(sortJobs(jobs, 'fit', { exams: readerExams([]) }).map(j => j.id)).toEqual(['new', 'fit', 'old', 'none'])
  })

  it('reads and writes the list state in the address, leaving out the defaults', () => {
    const p = writeJobList(new URLSearchParams('level=entry'), { q: 'pricing', remote: true, sort: 'new', tab: 'saved' })
    expect(p.toString()).toBe('level=entry&q=pricing&remote=1&sort=new&list=saved')
    expect(readJobList(p)).toEqual({ q: 'pricing', remote: true, sort: 'new', tab: 'saved' })
    const back = writeJobList(p, { q: '', remote: false, sort: null, tab: 'all' })
    expect(back.toString()).toBe('level=entry')
    expect(readJobList(new URLSearchParams('sort=bogus&list=x'))).toEqual({ q: '', remote: false, sort: null, tab: 'all' })
  })
})
