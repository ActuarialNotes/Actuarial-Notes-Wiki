import { describe, expect, it } from 'vitest'
import data from '@/data/ciaPrograms.json'
import { foldCode, isCourse, searchCiaCourses, type CiaPrograms } from './ciaCourses'

const programs = data as CiaPrograms

describe('ciaCourses', () => {
  it('reads the committed data', () => {
    expect(programs.source.url).toMatch(/^https:\/\/www\.cia-ica\.ca\//)
    expect(programs.source.sha256).toMatch(/^[0-9a-f]{64}$/)
    expect(programs.universities.length).toBeGreaterThanOrEqual(10)
    for (const u of programs.universities) {
      expect(u.programs.length, u.name).toBeGreaterThan(0)
      for (const s of u.sections) for (const r of s.rows) if (isCourse(r)) expect(r.codes.length).toBeGreaterThan(0)
    }
  })

  it('folds a code however it is typed', () => {
    expect(foldCode('act-1002')).toBe('ACT1002')
    expect(foldCode('STAT 330')).toBe('STAT330')
  })

  it('finds a course by its exact code, spaced or not', () => {
    for (const q of ['STAT 330', 'stat330', 'Stat-330']) {
      const { courses } = searchCiaCourses(programs, q)
      expect(courses[0].by).toBe('code')
      expect(courses[0].row.codes).toContain('STAT330')
    }
  })

  it('finds both prefixes of a cross-listed course', () => {
    const regina = (q: string) => searchCiaCourses(programs, q).courses.filter((c) => c.university.name === 'University of Regina')
    expect(regina('STAT 116')[0].row.number).toEqual(['ACSC/STAT 116'])
    expect(regina('ACSC 116')[0].row.number).toEqual(['ACSC/STAT 116'])
  })

  it('puts exact codes before codes that only start with the query', () => {
    const { courses } = searchCiaCourses(programs, 'ACT2242')
    expect(courses[0].by).toBe('code')
    const prefix = searchCiaCourses(programs, 'ACTSC 2')
    expect(prefix.courses.length).toBeGreaterThan(1)
    expect(prefix.courses.every((c) => c.by === 'code-prefix')).toBe(true)
  })

  it('finds a course by the words of its title, accents ignored', () => {
    const { courses } = searchCiaCourses(programs, 'corporate finance')
    expect(courses.length).toBeGreaterThan(0)
    expect(courses.every((c) => c.by === 'title')).toBe(true)
    expect(searchCiaCourses(programs, 'probabilites').courses.length).toBeGreaterThan(0)
  })

  it('finds a university by its name', () => {
    expect(searchCiaCourses(programs, 'waterloo').universities.map((u) => u.name)).toEqual([
      'University of Waterloo – Undergraduate Program',
      'University of Waterloo – Graduate Program',
    ])
    expect(searchCiaCourses(programs, 'universite laval').universities.map((u) => u.name)).toEqual(['Université Laval'])
  })

  it('answers nothing to an empty or one-letter query', () => {
    expect(searchCiaCourses(programs, '')).toEqual({ universities: [], courses: [] })
    expect(searchCiaCourses(programs, 'a')).toEqual({ universities: [], courses: [] })
  })
})
