import { describe, expect, it } from 'vitest'
import { registerResourcePaths } from './resourceFolders'
import { readerRef } from './readerRef'
import { entryRefToRepoPath, hrefToEntryRef } from './wikiRoutes'

describe('readerRef', () => {
  const open = (link: string) => entryRefToRepoPath(readerRef(hrefToEntryRef(link)!))

  it('opens a dated reading as a resource before the bundle is installed', () => {
    expect(open('ASOP 23 - Data Quality (ASB - 2016)')).toBe('Resources/Books/ASOP 23 - Data Quality (ASB - 2016).md')
    expect(open('Data Quality')).toBe('Concepts/Data Quality.md')
  })

  it('knows an undated reading once the bundle is, and keeps a concept of the same name', () => {
    expect(open('ASOP 45')).toBe('Concepts/ASOP 45.md')
    registerResourcePaths(['Resources/Books/ASOP 45.md', 'Resources/Books/PACICC.md', 'Concepts/PACICC.md'])
    expect(open('ASOP 45')).toBe('Resources/Books/ASOP 45.md')
    expect(open('PACICC')).toBe('Concepts/PACICC.md')
  })

  it('keeps the heading a link names', () => {
    expect(readerRef(hrefToEntryRef('Werner (CAS - 2016)#Trend')!)).toEqual({ kind: 'resource', name: 'Werner (CAS - 2016)', heading: 'trend' })
  })
})
