// A posting's tags (api/_jobs/tags.js): read off its own words, never guessed.
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { DESIGNATIONS, EXAM_PATTERNS, examCount, jobArea, jobLevel, jobTags, plainText } from '../../api/_jobs/tags.js'
import { JOB_DESIGNATIONS, JOB_EXAMS } from './jobs'

describe('jobLevel', () => {
  it('reads a co-op or internship, an entry-level role and an experienced one', () => {
    expect(jobLevel('Actuarial Analyst - 4 Month Co-Op/Internship (Summer 2027 & Fall 2027)')).toBe('student')
    expect(jobLevel('Stagiaire en Actuariat - Co-op/ Stage 4 mois')).toBe('student')
    expect(jobLevel('Summer Intern - Actuarial')).toBe('student')
    expect(jobLevel('Actuarial Analyst')).toBe('entry')
    expect(jobLevel('Actuarial Associate, Car')).toBe('entry')
    expect(jobLevel('Senior Actuarial Analyst')).toBe('experienced')
    expect(jobLevel('Consultant, Actuarial')).toBe('experienced')
    expect(jobLevel('Director, Actuarial, Personal Lines')).toBe('experienced')
    expect(jobLevel('Pricing Actuary')).toBe('experienced')
    expect(jobLevel('Actuarial Data Scientist', 'Open to new graduates')).toBe('entry')
  })
})

describe('jobArea', () => {
  it('reads the title first, then the employer’s line, then a clear majority of the text', () => {
    expect(jobArea('Director, Actuarial, Personal Lines', '', 'life')).toBe('pc')
    expect(jobArea('Senior Analyst, Actuarial', '', 'pc')).toBe('pc')
    expect(jobArea('Actuarial Analyst', 'Our group health and medical pricing team supports health plans.')).toBe('health')
    expect(jobArea('Actuarial Analyst', 'life insurance and property insurance')).toBeNull()
    expect(jobArea('Actuary')).toBeNull()
  })
})

describe('jobTags', () => {
  it('reads exams, designations and how many exams, from the title and the description', () => {
    const tags = jobTags({
      title: 'Actuarial Analyst',
      description: '<p>Candidates should have passed <b>2+ actuarial exams</b>, such as Exam P and FM, or MAS-I. Working toward ACAS or FCAS.</p>',
      employerArea: 'pc',
    })
    expect(tags).toEqual({ level: 'entry', area: 'pc', exams: ['P', 'FM', 'MAS-I'], designations: ['ACAS', 'FCAS'], examCount: 2 })
  })
  it('reads the CAS’s numbered exams and number words', () => {
    expect(jobTags({ title: 'Actuary', description: 'Progress through CAS Exams 5, 6 and 7. At least three exams passed.' }))
      .toMatchObject({ exams: ['5', '6', '7'], examCount: 3 })
  })
  it('marks a posting written in French, and says nothing it can’t read', () => {
    expect(jobTags({ title: 'Analyste principal(e) - Actuariat' })).toEqual({ level: 'experienced', french: true })
    expect(jobTags({ title: 'Actuary', description: 'MAS-II is not on this team. FSA preferred.' })).toEqual({ level: 'experienced', exams: ['MAS-II'], designations: ['FSA'] })
    expect(jobTags({ title: 'Actuary', description: 'Located in PA. We value FAMily.' })).toEqual({ level: 'experienced' })
  })
  it('reads words out of HTML', () => {
    expect(plainText('<p>A&amp;B&nbsp;<i>c</i></p>')).toBe('A&B c')
    expect(examCount('two or more SOA exams')).toBe(2)
    expect(examCount('no exams required')).toBeNull()
  })
})

describe('the tables', () => {
  it('give every exam and designation a tag can carry a name and a page in the vault', () => {
    const ids = [...EXAM_PATTERNS.map(([id]) => id), '5', '6', '7', '8', '9']
    for (const id of ids) {
      expect(JOB_EXAMS[id], id).toBeDefined()
      const page = JOB_EXAMS[id].page
      if (page) expect(existsSync(`../${page}.md`), page).toBe(true)
    }
    expect(Object.keys(JOB_DESIGNATIONS).sort()).toEqual([...DESIGNATIONS].sort())
    for (const page of Object.values(JOB_DESIGNATIONS)) expect(existsSync(`../Concepts/${page}.md`), page).toBe(true)
  })
})
