import { describe, expect, it } from 'vitest'
import { canUseProjects, isProjectsApproved, PROJECTS_APPROVED_EMAILS } from './projectsAccess'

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
