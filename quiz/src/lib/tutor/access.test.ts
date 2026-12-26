import { describe, expect, it } from 'vitest'
import { TUTOR_APPROVED_EMAILS, TUTOR_STAGE, canUseTutor, isTutorApproved, tutorPreviewRequested } from './access'

const LIST = ['jordan@actuarialnotes.com']

describe('who gets the Tutor', () => {
  it('is in Preview, off for every account for now', () => {
    expect(TUTOR_STAGE).toBe('preview')
    expect(TUTOR_APPROVED_EMAILS).toEqual([])
    expect(canUseTutor({ signedIn: true, email: 'jordan@actuarialnotes.com' })).toBe(false)
  })

  it('in Preview: the approved account, signed in, and nobody else — Pro or not', () => {
    expect(canUseTutor({ signedIn: true, email: 'jordan@actuarialnotes.com' }, 'preview', LIST)).toBe(true)
    expect(canUseTutor({ signedIn: true, email: 'someone@example.com', isPro: true }, 'preview', LIST)).toBe(false)
    expect(canUseTutor({ signedIn: false, email: 'jordan@actuarialnotes.com' }, 'preview', LIST)).toBe(false)
  })

  it('in Beta: the approved accounts and every Pro subscriber', () => {
    expect(canUseTutor({ signedIn: true, email: 'someone@example.com', isPro: true }, 'beta', LIST)).toBe(true)
    expect(canUseTutor({ signedIn: true, email: 'someone@example.com', isPro: false }, 'beta', LIST)).toBe(false)
    expect(canUseTutor({ signedIn: true, email: 'jordan@actuarialnotes.com', isPro: false }, 'beta', LIST)).toBe(true)
  })

  it('when open: every signed-in account, never a signed-out one', () => {
    expect(canUseTutor({ signedIn: true, email: 'someone@example.com' }, 'open')).toBe(true)
    expect(canUseTutor({ signedIn: false }, 'open')).toBe(false)
  })

  it('matches the email case-insensitively and nothing near it', () => {
    expect(isTutorApproved('  Jordan@ActuarialNotes.com ', LIST)).toBe(true)
    expect(isTutorApproved('jordan@actuarialnotes.co', LIST)).toBe(false)
    expect(isTutorApproved(null)).toBe(false)
  })
})

describe('the preview build’s request', () => {
  it('is a page asking by name, and nothing else', () => {
    expect(tutorPreviewRequested({ getItem: k => (k === 'actuarial_tutor_preview' ? 'on' : null) })).toBe(true)
    expect(tutorPreviewRequested({ getItem: () => null })).toBe(false)
    expect(tutorPreviewRequested({ getItem: () => { throw new Error('blocked') } })).toBe(false)
    expect(tutorPreviewRequested(null)).toBe(false)
  })
})
