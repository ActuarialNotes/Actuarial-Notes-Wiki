import { describe, expect, it } from 'vitest'
import { canUseTools, isToolsApproved, TOOLS_APPROVED_EMAILS } from './toolsAccess'
import { PREVIEW_APPROVED_EMAILS } from './workflowsAccess'

describe('tools access', () => {
  it('is open to the approved account alone, as Workflows is', () => {
    expect(TOOLS_APPROVED_EMAILS).toEqual(['jordan@actuarialnotes.com'])
    expect(PREVIEW_APPROVED_EMAILS).toEqual(['jordan@actuarialnotes.com'])
    expect(isToolsApproved(' JORDAN@actuarialnotes.com')).toBe(true)
    expect(isToolsApproved('reader@example.com')).toBe(false)
    expect(isToolsApproved(undefined)).toBe(false)
  })

  it('needs a signed-in approved viewer, unless the e2e build opens it', () => {
    expect(canUseTools({ signedIn: true, email: 'jordan@actuarialnotes.com' })).toBe(true)
    expect(canUseTools({ signedIn: false, email: 'jordan@actuarialnotes.com' })).toBe(false)
    expect(canUseTools({ signedIn: true, email: 'reader@example.com' })).toBe(false)
    expect(canUseTools({ signedIn: false }, true)).toBe(true)
  })
})
