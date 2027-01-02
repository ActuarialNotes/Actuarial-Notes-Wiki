import { describe, expect, it } from 'vitest'
import { buildCoverage, checkedPercent, coverageColumn, coverageKind, coverageTotal, verificationStatusOf } from './factCheckCoverage'

const page = (status: string) => `---\ntitle: x\nverification:\n  status: ${status}\n  confidence: high\n  sources:\n    - "a"\n---\nBody\n`

describe('factCheckCoverage', () => {
  it('reads the status off the verification block', () => {
    expect(verificationStatusOf(page('verified'))).toBe('verified')
    expect(verificationStatusOf(page('stale'))).toBe('stale')
    expect(verificationStatusOf(page('nonsense'))).toBe('unverified')
    expect(verificationStatusOf('No frontmatter')).toBe('unverified')
    expect(verificationStatusOf('---\nstatus: verified\n---\n')).toBe('unverified')
  })

  it('stops at the end of the block', () => {
    expect(verificationStatusOf('---\nverification:\n  confidence: low\nother:\n  status: verified\n---\n')).toBe('unverified')
  })

  it('counts each status in the column its badge names', () => {
    expect(coverageColumn('verified')).toBe('checked')
    expect(coverageColumn('stale')).toBe('recheck')
    expect(coverageColumn('disputed')).toBe('recheck')
    expect(coverageColumn('unverified')).toBe('unchecked')
    expect(coverageColumn('in_review')).toBe('unchecked')
  })

  it('files a path under its kind', () => {
    expect(coverageKind('questions/exam-p/p-1.md')).toBe('questions')
    expect(coverageKind('comprehension-questions/exam-p/p-cq-001.md')).toBe('comprehension')
    expect(coverageKind('Concepts/Probability.md')).toBe('concepts')
    expect(coverageKind('Resources/Books/X.md')).toBe('resources')
    expect(coverageKind('Assumptions/X.md')).toBe('assumptions')
    expect(coverageKind('Exam P (SOA).md')).toBe('exams')
    expect(coverageKind('Guides/X.md')).toBeNull()
  })

  it('builds the rows and their total, leaving out a kind with no files', () => {
    const rows = buildCoverage([
      { path: 'questions/exam-p/a.md', status: 'verified' },
      { path: 'questions/exam-p/b.md', status: 'stale' },
      { path: 'Concepts/A.md', status: 'unverified' },
    ])
    expect(rows.map(r => r.kind)).toEqual(['questions', 'concepts'])
    expect(rows[0]).toMatchObject({ total: 2, checked: 1, recheck: 1, unchecked: 0 })
    expect(coverageTotal(rows)).toEqual({ total: 3, checked: 1, recheck: 1, unchecked: 1 })
  })

  it('rounds the share down', () => {
    expect(checkedPercent({ total: 1000, checked: 996 })).toBe(99)
    expect(checkedPercent({ total: 0, checked: 0 })).toBe(0)
  })
})
