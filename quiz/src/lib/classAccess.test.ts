import { describe, expect, it } from 'vitest'
import { CLASSES_APPROVED_EMAILS, canUseClasses, isClassesApproved } from './classAccess'

const LIST = ['jordan@actuarialnotes.com']

describe('who may use Classes', () => {
  it('is off for every account for now', () => {
    expect(CLASSES_APPROVED_EMAILS).toEqual([])
    expect(canUseClasses({ signedIn: true, email: 'jordan@actuarialnotes.com' })).toBe(false)
  })

  it('is open to an approved account alone, case-insensitively', () => {
    expect(isClassesApproved(' Jordan@ActuarialNotes.com ', LIST)).toBe(true)
    expect(canUseClasses({ signedIn: true, email: 'jordan@actuarialnotes.com' }, false, LIST)).toBe(true)
    expect(canUseClasses({ signedIn: true, email: 'someone@example.com' }, false, LIST)).toBe(false)
    expect(canUseClasses({ signedIn: false, email: null }, false, LIST)).toBe(false)
  })

  it('is open to everyone in the e2e build', () => {
    expect(canUseClasses({ signedIn: false }, true)).toBe(true)
  })
})
