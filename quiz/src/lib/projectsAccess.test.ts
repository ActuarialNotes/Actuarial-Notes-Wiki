import { describe, expect, it } from 'vitest'
import { PROJECT_PROGRAMMES } from '@/data/projects'
import { canUseProjects, isProjectsApproved, OPEN_PROGRAMMES, PROJECT_PROGRAMME_IDS, PROJECTS_APPROVED_EMAILS, visibleProgrammes } from './projectsAccess'

describe('projects access', () => {
  it('is open to the approved account alone', () => {
    expect(PROJECTS_APPROVED_EMAILS).toEqual(['jordan@actuarialnotes.com'])
    expect(isProjectsApproved('jordan@actuarialnotes.com')).toBe(true)
    expect(isProjectsApproved('  Jordan@ActuarialNotes.com ')).toBe(true)
    expect(isProjectsApproved('someone@example.com')).toBe(false)
    expect(isProjectsApproved(null)).toBe(false)
  })

  it('needs a signed-in approved viewer, unless the e2e build opens it', () => {
    expect(canUseProjects({ signedIn: true, email: 'jordan@actuarialnotes.com' })).toBe(true)
    expect(canUseProjects({ signedIn: false, email: 'jordan@actuarialnotes.com' })).toBe(false)
    expect(canUseProjects({ signedIn: true, email: 'reader@example.com' })).toBe(false)
    expect(canUseProjects({ signedIn: false }, true)).toBe(true)
  })
})

describe('the launch switch', () => {
  const reader = { signedIn: true, email: 'reader@example.com' }
  const visitor = { signedIn: false }

  it('names every programme the catalogue has', () => {
    expect(PROJECT_PROGRAMMES.map(p => p.id)).toEqual([...PROJECT_PROGRAMME_IDS])
  })

  it('has Exam P and FM open to everyone, and nothing else', () => {
    expect(OPEN_PROGRAMMES).toEqual(['exam-p', 'exam-fm'])
    expect(visibleProgrammes(reader)).toEqual(['exam-p', 'exam-fm'])
    expect(visibleProgrammes(visitor)).toEqual(['exam-p', 'exam-fm'])
    expect(visibleProgrammes(reader, false, [])).toEqual([])
  })

  it('opens an exam to everyone, and only that exam', () => {
    expect(visibleProgrammes(reader, false, ['exam-fm', 'exam-p'])).toEqual(['exam-p', 'exam-fm'])
    expect(visibleProgrammes(visitor, false, ['exam-p'])).toEqual(['exam-p'])
  })

  it('leaves the Preview with every programme', () => {
    expect(visibleProgrammes({ signedIn: true, email: PROJECTS_APPROVED_EMAILS[0] }, false, ['exam-p'])).toEqual([...PROJECT_PROGRAMME_IDS])
    expect(visibleProgrammes(visitor, true)).toEqual([...PROJECT_PROGRAMME_IDS])
  })
})
