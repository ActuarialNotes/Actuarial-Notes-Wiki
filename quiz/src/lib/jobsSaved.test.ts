import { describe, expect, it } from 'vitest'
import { fromRows, mergeSavedJobs, newerThan, parseSavedJobs, savedAsPosting, savedList, savedStatus, toRow, toggleSaved, withStatus, type SavedJob } from './jobsSaved'

const posting = (id: string) => ({ id, title: `Actuary ${id}`, employer: 'Acme', location: 'Toronto, ON', url: `https://jobs.test/${id}` })

describe('jobsSaved', () => {
  it('the bookmark saves, then removes, and never takes a posting off Applied', () => {
    let s = toggleSaved({}, posting('a'), 1000)
    expect(savedStatus(s, 'a')).toBe('saved')
    s = toggleSaved(s, posting('a'), 2000)
    expect(savedStatus(s, 'a')).toBeNull()
    expect(s.a.status).toBe('removed')
    s = withStatus(s, posting('a'), 'applied', 3000)
    expect(savedStatus(toggleSaved(s, posting('a'), 4000), 'a')).toBe('applied')
  })

  it('a change is never older than the one it replaces', () => {
    const s = withStatus({}, posting('a'), 'saved', 5000)
    expect(withStatus(s, posting('a'), 'applied', 1000).a.at).toBe(5001)
  })

  it('joins two copies posting by posting, the later change winning, a removal included', () => {
    const local = withStatus(withStatus({}, posting('a'), 'removed', 200), posting('b'), 'saved', 100)
    const remote = withStatus(withStatus({}, posting('a'), 'saved', 100), posting('c'), 'applied', 50)
    const joined = mergeSavedJobs(remote, local)
    expect(joined.a.status).toBe('removed')
    expect(Object.keys(joined).sort()).toEqual(['a', 'b', 'c'])
    expect(newerThan(local, remote).map(j => j.id).sort()).toEqual(['a', 'b'])
  })

  it('lists a tab latest first', () => {
    let s = withStatus({}, posting('a'), 'saved', 1)
    s = withStatus(s, posting('b'), 'saved', 3)
    s = withStatus(s, posting('c'), 'applied', 2)
    expect(savedList(s, 'saved').map(j => j.id)).toEqual(['b', 'a'])
    expect(savedList(s, 'applied').map(j => j.id)).toEqual(['c'])
  })

  it('reads only real records, keeping the latest of a repeated id', () => {
    const ok: SavedJob = { id: 'a', status: 'saved', at: 1, title: 'T', employer: null, location: null, url: 'https://x.test' }
    const out = parseSavedJobs([ok, { ...ok, at: 2, status: 'applied' }, { ...ok, id: 'b', url: 'javascript:alert(1)' }, { ...ok, id: 'c', status: 'gone' }, null, 'x'])
    expect(Object.keys(out)).toEqual(['a'])
    expect(out.a.status).toBe('applied')
    expect(parseSavedJobs('nope')).toEqual({})
  })

  it('goes to a row and back unchanged', () => {
    const s = withStatus({}, posting('a'), 'applied', Date.parse('2026-12-20T10:00:00Z'))
    const row = toRow(s.a)
    expect(row.updated_at).toBe('2026-12-20T10:00:00.000Z')
    expect(fromRows([row])).toEqual(s)
  })

  it('a record that left the feed is still a posting that opens', () => {
    const p = savedAsPosting(withStatus({}, posting('a'), 'saved', 1).a)
    expect(p).toMatchObject({ id: 'a', url: 'https://jobs.test/a', places: [] })
  })
})
