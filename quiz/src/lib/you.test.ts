import { describe, expect, it } from 'vitest'
import { TOP_TIER_INDEX, demoteCount, promoteCount } from './leagues'
import {
  monthsBetween,
  readerInitials,
  proLength,
  proThanks,
  dailyEmailValue,
  examDateValue,
  hourValue,
  isYouRoute,
  leaguePath,
  leagueResultLine,
  leagueRowValue,
  leagueTable,
  ordinal,
  proRowValue,
  proRowText,
  proSheetText,
  readerName,
  signInProvider,
  soundValue,
  weekLeftLabel,
} from './you'

const board = (n: number) => Array.from({ length: n }, (_, i) => ({ rank: i + 1 }))
const shape = (n: number, tier: number) =>
  leagueTable(board(n), tier).map(e => (e.kind === 'row' ? e.row.rank : e.line))

describe('ordinal', () => {
  it('ends in st, nd, rd and th', () => {
    expect([1, 2, 3, 4, 10].map(ordinal)).toEqual(['1st', '2nd', '3rd', '4th', '10th'])
    expect([11, 12, 13, 21, 22, 23, 30].map(ordinal)).toEqual(['11th', '12th', '13th', '21st', '22nd', '23rd', '30th'])
    expect([111, 112, 113, 101].map(ordinal)).toEqual(['111th', '112th', '113th', '101st'])
  })
})

describe('readerName', () => {
  it('prefers the display name, then the email, then You', () => {
    expect(readerName({ email: 'ada@example.com', user_metadata: { display_name: ' Ada ' } })).toBe('Ada')
    expect(readerName({ email: 'ada@example.com', user_metadata: { display_name: '  ' } })).toBe('ada')
    expect(readerName({ email: null, user_metadata: null })).toBe('You')
    expect(readerName(null)).toBe('You')
  })
})

describe('the League row', () => {
  it('is the way in for a reader in no league', () => {
    expect(leagueRowValue({ optedIn: false, tierLabel: 'Bronze', rank: null })).toBe('Join')
  })
  it('is the tier and the rank', () => {
    expect(leagueRowValue({ optedIn: true, tierLabel: 'Silver', rank: 3 })).toBe('Silver · 3rd')
    expect(leagueRowValue({ optedIn: true, tierLabel: 'Silver', rank: null })).toBe('Silver')
  })
  it('carries the exam in its address', () => {
    expect(leaguePath('MAS-I')).toBe('/you/league?exam=MAS-I')
    expect(leaguePath(null)).toBe('/you/league')
  })
})

describe('weekLeftLabel', () => {
  it('counts days, then hours, to Monday 00:00 UTC', () => {
    expect(weekLeftLabel(new Date('2026-11-25T12:00:00Z'))).toBe('4 days left')
    expect(weekLeftLabel(new Date('2026-11-28T12:00:00Z'))).toBe('1 day left')
    expect(weekLeftLabel(new Date('2026-11-29T19:00:00Z'))).toBe('5 hours left')
    expect(weekLeftLabel(new Date('2026-11-29T22:30:00Z'))).toBe('1 hour left')
    expect(weekLeftLabel(new Date('2026-11-29T23:30:00Z'))).toBe('Under an hour left')
  })
})

describe('leagueTable', () => {
  it('puts four above the promotion line and two under the relegation line in a table of ten', () => {
    // promoteCount(10) = 4 and demoteCount(10) = 2 are the rules; the canvas's
    // split is sample data.
    expect(promoteCount(10)).toBe(4)
    expect(demoteCount(10)).toBe(2)
    expect(shape(10, 1)).toEqual([1, 2, 3, 4, 'promoted', 5, 6, 7, 8, 'relegated', 9, 10])
  })
  it('has no relegation line in Bronze and no promotion line at the top', () => {
    expect(shape(10, 0)).toEqual([1, 2, 3, 4, 'promoted', 5, 6, 7, 8, 9, 10])
    expect(shape(10, TOP_TIER_INDEX)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 'relegated', 9, 10])
  })
  it('keeps every row, in order, for any size', () => {
    for (let n = 0; n <= 30; n++) {
      for (let tier = 0; tier <= TOP_TIER_INDEX; tier++) {
        const entries = leagueTable(board(n), tier)
        expect(entries.filter(e => e.kind === 'row').map(e => (e.kind === 'row' ? e.row.rank : 0)))
          .toEqual(board(n).map(r => r.rank))
        const lines = entries.filter(e => e.kind === 'line')
        expect(lines.length).toBeLessThanOrEqual(2)
        expect(new Set(lines.map(l => (l.kind === 'line' ? l.line : ''))).size).toBe(lines.length)
      }
    }
  })
  it('is empty for an empty board', () => {
    expect(leagueTable([], 2)).toEqual([])
  })
})

describe('leagueResultLine', () => {
  it('says where the reader moved and finished', () => {
    expect(leagueResultLine('promoted', 'Gold', 2)).toBe('You moved up to Gold, finishing 2nd.')
    expect(leagueResultLine('demoted', 'Bronze', 28)).toBe('You moved down to Bronze, finishing 28th.')
    expect(leagueResultLine('stayed', 'Silver', null)).toBe('You stayed in Silver.')
  })
})

describe('the values on the Settings rows', () => {
  const now = new Date('2026-11-23T12:00:00')
  it('prints an exam date, with the year when it is another year', () => {
    expect(examDateValue('2026-12-04', now)).toBe('Dec 4')
    expect(examDateValue('2027-01-14', now)).toBe('Jan 14, 2027')
    expect(examDateValue(null, now)).toBe('No date')
    expect(examDateValue('nonsense', now)).toBe('No date')
  })
  it('prints the hour the email is sent', () => {
    expect([0, 7, 12, 19].map(hourValue)).toEqual(['12:00 am', '7:00 am', '12:00 pm', '7:00 pm'])
  })
  it('says Off, the hour, or Pro for the daily email', () => {
    expect(dailyEmailValue({ dailyPlanEmail: true, sendHourLocal: 7 }, true)).toBe('7:00 am')
    expect(dailyEmailValue({ dailyPlanEmail: false, sendHourLocal: 7 }, true)).toBe('Off')
    expect(dailyEmailValue({ dailyPlanEmail: true, sendHourLocal: 7 }, false)).toBe('Pro')
  })
  it('says the volume, or Off', () => {
    expect(soundValue({ enabled: true, volume: 0.6 })).toBe('60%')
    expect(soundValue({ enabled: false, volume: 0.6 })).toBe('Off')
  })
  it('names the Pro row by plan', () => {
    expect(proRowValue({ isPro: false, isBetaTester: false })).toBe('Get Pro')
    expect(proRowValue({ isPro: true, isBetaTester: false, hasBilling: true })).toBe('Manage')
    expect(proRowValue({ isPro: true, isBetaTester: true })).toBe('Beta tester')
    expect(proRowValue({ isPro: true, isBetaTester: false })).toBe('From a code')
  })
  it('lets a beta tester who pays reach the billing page', () => {
    expect(proRowValue({ isPro: true, isBetaTester: true, hasBilling: true })).toBe('Manage')
    expect(proRowValue({ isPro: false, isBetaTester: true, hasBilling: true })).toBe('Get Pro')
  })
  it('never offers Get Pro for a failed payment, which would start a second subscription', () => {
    expect(proRowValue({ isPro: true, isBetaTester: false, hasBilling: true, paymentDue: true })).toBe('Payment failed')
    expect(proRowValue({ isPro: false, isBetaTester: true, hasBilling: true, paymentDue: true })).toBe('Payment failed')
  })
  it('says what the Pro sheet says, by plan', () => {
    const base = { isPro: true, hasBilling: true, paymentDue: false, endsAtPeriodEnd: false, date: 'March 3, 2027' }
    expect(proSheetText(base)).toEqual({
      lines: ['Renews March 3, 2027.', 'Change your card or cancel on the billing page.'],
      manage: true,
    })
    const cancelled = proSheetText({ ...base, endsAtPeriodEnd: true })
    expect(cancelled.lines[0]).toBe('Pro ends March 3, 2027. You won’t be charged again.')
    expect(cancelled.lines.join(' ')).not.toMatch(/Renews/)
    expect(cancelled.manage).toBe(true)
    expect(proSheetText({ ...base, paymentDue: true }).lines[0]).toMatch(/Update your card .* to keep Pro/)
    expect(proSheetText({ ...base, isPro: false, paymentDue: true }).lines[0]).toMatch(/Pro is off/)
    expect(proSheetText({ ...base, hasBilling: false, hasPass: true })).toMatchObject({ lines: ['Your pass ends March 3, 2027. It won’t renew.', 'Get another one now and it starts that day.'], manage: false, another: true })
    const gift = proSheetText({ ...base, hasBilling: false })
    expect(gift.manage).toBe(false)
    expect(gift.lines).toEqual(['Pro ends March 3, 2027.', 'It came from a code, so it doesn’t renew and you won’t be charged.'])
    expect(proSheetText({ ...base, hasBilling: false, date: null }).lines).toHaveLength(1)
    expect(proSheetText({ ...base, hasBilling: false, extended: 'We extended it.' })).toEqual({
      lines: ['Expires March 3, 2027.', 'We extended it.'],
      manage: false,
    })
  })
  it('names who signs in an account that has no password', () => {
    expect(signInProvider({ app_metadata: { provider: 'google' } })).toBe('Google')
    expect(signInProvider({ app_metadata: { provider: 'email' } })).toBeNull()
    expect(signInProvider(null)).toBeNull()
  })
})

describe('isYouRoute', () => {
  it('is the three screens and nothing under them', () => {
    expect(['/you', '/you/league', '/you/stickers', '/settings'].every(isYouRoute)).toBe(true)
    expect(['/', '/dashboard', '/you/league/x', '/store'].some(isYouRoute)).toBe(false)
  })
})

describe('proRowText', () => {
  it('shows when Pro from a code ends', () => {
    expect(proRowText('From a code', 'Feb 15, 2027')).toBe('Until Feb 15, 2027')
    expect(proRowText(proRowValue({ isPro: true, isBetaTester: true, hasPass: true }), 'Jul 2, 2027')).toBe('Until Jul 2, 2027')
    expect(proRowText('From a code', null)).toBe('From a code')
    expect(proRowText('Manage', 'Feb 15, 2027')).toBe('Manage')
    expect(proRowText('Beta tester', 'Dec 31, 2099')).toBe('Beta tester')
  })
})

describe('the Pro tag\'s thanks', () => {
  const now = new Date(2026, 11, 19)
  it('counts whole calendar months', () => {
    expect(monthsBetween(new Date(2026, 8, 19).toISOString(), now)).toBe(3)
    expect(monthsBetween(new Date(2026, 8, 20).toISOString(), now)).toBe(2)
    expect(monthsBetween(new Date(2026, 11, 1).toISOString(), now)).toBe(0)
    expect(monthsBetween(null, now)).toBeNull()
    expect(monthsBetween('nonsense', now)).toBeNull()
    expect(monthsBetween(new Date(2027, 0, 1).toISOString(), now)).toBeNull()
  })
  it('says months and years', () => {
    expect(proLength(1)).toBe('1 month')
    expect(proLength(11)).toBe('11 months')
    expect(proLength(12)).toBe('1 year')
    expect(proLength(14)).toBe('1 year and 2 months')
    expect(proLength(25)).toBe('2 years and 1 month')
    expect(proLength(36)).toBe('3 years')
  })
  it('thanks for the length when it is known', () => {
    expect(proThanks(new Date(2025, 9, 2).toISOString(), now).thanks).toBe('Thank you for having Pro for 1 year and 2 months.')
    expect(proThanks(new Date(2026, 9, 2).toISOString(), now).since).toBe('Pro since October 2, 2026')
    expect(proThanks(new Date(2026, 11, 10).toISOString(), now).thanks).toBe('Thank you for having Pro.')
    expect(proThanks(null, now)).toEqual({ thanks: 'Thank you for having Pro.', since: null })
  })
})

describe('readerInitials', () => {
  it('takes the first and last words of a name', () => {
    expect(readerInitials('Jordan Thiessen')).toBe('JT')
    expect(readerInitials('ana maria de souza')).toBe('AS')
  })
  it('splits an email’s first part at dots, dashes and underscores', () => {
    expect(readerInitials('jordan.thiessen')).toBe('JT')
    expect(readerInitials('jordan_thiessen-2')).toBe('J2')
  })
  it('gives one letter for one word, and ? for none', () => {
    expect(readerInitials('jordan')).toBe('J')
    expect(readerInitials('  ')).toBe('?')
  })
})
