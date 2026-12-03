import { describe, expect, it } from 'vitest'
import { editsSinceCheck, frontmatterLines, readablePatch, sinceAfter, type RawCommit } from './pageEdits'

const commit = (sha: string, date: string, message: string, parents = 1): RawCommit => ({
  sha,
  html_url: `https://github.com/x/y/commit/${sha}`,
  parents: Array.from({ length: parents }, () => ({})),
  commit: { message, committer: { date: `${date}T12:00:00Z` } },
})

describe('editsSinceCheck', () => {
  it('keeps edits after the check day, newest first, and drops merges, syncs and the check day', () => {
    const edits = editsSinceCheck([
      commit('a', '2026-10-05', 'Correct the bootstrap example'),
      commit('b', '2026-11-07', 'Rewrite the MAS-I pages\n\nLong body'),
      commit('c', '2026-11-08', 'Sync validation record (hashes, stale downgrades, finding counts)'),
      commit('d', '2026-11-09', 'Merge pull request #1', 2),
      commit('e', '2026-10-20', 'Fix a link'),
    ], '2026-10-05')
    expect(edits.map((e) => [e.sha, e.date, e.summary])).toEqual([
      ['b', '2026-11-07', 'Rewrite the MAS-I pages'],
      ['e', '2026-10-20', 'Fix a link'],
    ])
  })
})

describe('sinceAfter', () => {
  it('is midnight UTC the day after the check', () => {
    expect(sinceAfter('2026-10-31')).toBe('2026-11-01T00:00:00Z')
  })
})

describe('frontmatterLines', () => {
  it('counts through the closing fence', () => {
    expect(frontmatterLines('---\na: 1\nb: 2\n---\nBody')).toBe(4)
    expect(frontmatterLines('Body only')).toBe(0)
  })
})

describe('readablePatch', () => {
  const patch = [
    '@@ -1,4 +1,4 @@',
    ' ---',
    '-  status: verified',
    '+  status: stale',
    ' ---',
    '@@ -10,4 +10,5 @@ heading',
    ' ',
    '-The old line.',
    '+The new line.',
    '+One more.',
    ' Kept.',
    '\\ No newline at end of file',
  ].join('\n')

  it('drops the frontmatter and keeps the body hunk', () => {
    expect(readablePatch(patch, 3)).toEqual([
      { kind: 'remove', text: 'The old line.' },
      { kind: 'add', text: 'The new line.' },
      { kind: 'add', text: 'One more.' },
      { kind: 'context', text: 'Kept.' },
    ])
  })

  it('puts a gap between hunks that both change the text', () => {
    const lines = readablePatch(patch, 0)
    expect(lines.filter((l) => l.kind === 'gap')).toHaveLength(1)
    expect(lines[0]).toEqual({ kind: 'context', text: '---' })
  })
})
