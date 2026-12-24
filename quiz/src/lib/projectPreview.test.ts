import { describe, expect, it } from 'vitest'
import { PROJECT_LOOP, projectPreview } from './projectPreview'

describe('projectPreview', () => {
  it('fits each exam to the kind of project the plan gives it', () => {
    expect(projectPreview('P').kind).toBe('simulation')
    expect(projectPreview('MAS-I').kind).toBe('model')
    expect(projectPreview('CAS-9').kind).toBe('engagement')
    expect(projectPreview('CAS-DA').kind).toBe('memo')
  })

  it('falls back to an audit, which fits any exam', () => {
    expect(projectPreview('FSA-GH101').kind).toBe('audit')
  })

  it('puts the triangle workbench first on the reserving exams', () => {
    expect(projectPreview('CAS-5').workspaces[0]).toBe('Triangle workbench')
    expect(projectPreview('CAS-7').workspaces[0]).toBe('Triangle workbench')
    expect(projectPreview('CAS-9').workspaces).not.toContain('Triangle workbench')
  })

  it('lists the four steps every project is played in', () => {
    expect(PROJECT_LOOP.map(s => s.title)).toEqual(['Brief', 'Work', 'Deliver', 'Results'])
  })
})
