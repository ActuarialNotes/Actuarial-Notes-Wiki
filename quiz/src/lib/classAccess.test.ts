import { describe, expect, it } from 'vitest'
import { canUseClasses, isClassesApproved } from './classAccess'

describe('who may use Classes', () => {
  it('is open to the approved account alone, case-insensitively', () => {
    expect(isClassesApproved(' Jordan@ActuarialNotes.com ')).toBe(true)
    expect(canUseClasses({ signedIn: true, email: 'jordan@actuarialnotes.com' })).toBe(true)
    expect(canUseClasses({ signedIn: true, email: 'someone@example.com' })).toBe(false)
    expect(canUseClasses({ signedIn: false, email: null })).toBe(false)
  })

  it('is open to everyone in the e2e build', () => {
    expect(canUseClasses({ signedIn: false }, true)).toBe(true)
  })
})
