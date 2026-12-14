import { describe, expect, it } from 'vitest'
import {
  OWN_WORK,
  SOURCES_LOG_HEADER,
  appendSourcesLog,
  freePath,
  importChoices,
  importKind,
  maxImportBytes,
  neverImported,
  planImport,
  teamProjectOfWorkspace,
  teamSeedFiles,
  teamWorkspaceId,
} from './teamWorkspace'
import type { TeamDataSource } from './teamProjects'

const sources: TeamDataSource[] = [
  { id: 'census', name: 'Census tables', tier: 'public', url: 'https://example.org/census' },
  { id: 'claims', name: 'Partner claims', tier: 'shared-agreement' },
  { id: 'parcels', name: 'City parcels', tier: 'city' },
  { id: 'maybe', name: 'Unconfirmed', tier: 'to-confirm' },
]

describe('team workspace ids', () => {
  it('round-trips a project id', () => {
    expect(teamWorkspaceId('demo')).toBe('team:demo')
    expect(teamProjectOfWorkspace('team:demo')).toBe('demo')
    expect(teamProjectOfWorkspace('2f1c-uuid')).toBeNull()
    expect(teamProjectOfWorkspace('team:')).toBeNull()
  })
})

describe('import rules', () => {
  it('sends scripts and notes to code/ and everything else to data', () => {
    expect(importKind('model.R')).toBe('code')
    expect(importKind('fit.py')).toBe('code')
    expect(importKind('notes.md')).toBe('code')
    expect(importKind('rates.csv')).toBe('data')
    expect(importKind('book.xlsx')).toBe('data')
    expect(importKind('chart.png')).toBe('data')
  })

  it('offers only public sources and the team’s own work', () => {
    expect(importChoices(sources).map(c => c.id)).toEqual(['census', OWN_WORK])
    expect(neverImported(sources).map(s => s.id)).toEqual(['claims', 'parcels', 'maybe'])
  })

  it('names a free path', () => {
    const taken = new Set(['code/fit.py', 'code/fit-2.py'])
    expect(freePath('code', 'fit.py', p => taken.has(p))).toBe('code/fit-3.py')
    expect(freePath('code', 'model.R', () => false)).toBe('code/model.R')
    expect(freePath('public/census', '../../etc/My File (1).CSV', () => false)).toBe('public/census/My_File_1.CSV')
  })

  it('plans a batch', () => {
    const files = [
      { name: 'fit.py', size: 100, isText: true },
      { name: 'rates.csv', size: 100, isText: true },
      { name: 'rates.csv', size: 100, isText: true },
      { name: 'huge.xlsx', size: maxImportBytes(false) + 1, isText: false },
    ]
    const plan = planImport(files, 'census', sources, () => false)
    expect(plan.map(r => (r.ok ? r.path : null))).toEqual(['code/fit.py', 'public/census/rates.csv', 'public/census/rates-2.csv', null])
    expect(plan[3].ok).toBe(false)
  })

  it('refuses data with no source, or a source that is not public', () => {
    const files = [{ name: 'claims.csv', size: 10, isText: true }, { name: 'a.R', size: 10, isText: true }]
    expect(planImport(files, null, sources, () => false).map(r => r.ok)).toEqual([false, true])
    expect(planImport(files, 'claims', sources, () => false).map(r => r.ok)).toEqual([false, true])
  })
})

describe('the sources log', () => {
  it('starts with its header and adds one row a file', () => {
    const once = appendSourcesLog(null, [{ path: 'public/census/a.csv' }], { label: 'Census tables', url: 'https://example.org/census' }, 'Sam', '2027-02-20')
    expect(once.startsWith(SOURCES_LOG_HEADER)).toBe(true)
    expect(once).toContain('| public/census/a.csv | [Census tables](https://example.org/census) | Sam | 2027-02-20 |')
    const twice = appendSourcesLog(once, [{ path: 'public/own-work/b.png' }], { label: 'Our own | work' }, '', '2027-02-21')
    expect(twice.split('\n').filter(l => l.startsWith('| public/')).length).toBe(2)
    expect(twice).toContain('| public/own-work/b.png | Our own \\| work | A member | 2027-02-21 |')
  })

  it('seeds a README that states the data rule', () => {
    const [readme] = teamSeedFiles('Demo project')
    expect(readme.path).toBe('code/README.md')
    expect(readme.text).toContain('never goes here')
  })
})
