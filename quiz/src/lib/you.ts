// You (docs/redesign-spec.md §7b): the profile, the league and Settings as
// data. What each row says, and how a league's table is cut by its promotion
// and relegation lines. Pure and tested; the screens are pages/You.tsx,
// pages/League.tsx and pages/Settings.tsx.

import { UPDATES_PATH } from './updatesPath'
import { timeUntilWeekEnd, zoneForRank } from './leagues'

export const YOU_PATH = '/you'
export const LEAGUE_PATH = '/you/league'
export const STICKERS_PATH = '/you/stickers'
export const SETTINGS_PATH = '/settings'
export const ABOUT_PATH = '/you/about'
/** Your reports and, for an admin, the Reports inbox under it (lib/reportReplies.ts). */
export const REPORTS_PATH = '/you/reports'
export const NOTIFICATIONS_PATH = '/you/notifications'

/** The league's address for one exam (an exam_progress key). */
export function leaguePath(examKey?: string | null): string {
  return examKey ? `${LEAGUE_PATH}?exam=${encodeURIComponent(examKey)}` : LEAGUE_PATH
}

/** The sticker book, opened on one sticker when given its id. */
export function stickerPath(id?: string | null): string {
  return id ? `${STICKERS_PATH}?sticker=${encodeURIComponent(id)}` : STICKERS_PATH
}

/** The notifications, opened on one item when given its id. */
export function notificationPath(id?: string | null): string {
  return id ? `${NOTIFICATIONS_PATH}?item=${encodeURIComponent(id)}` : NOTIFICATIONS_PATH
}

/** Whether a path is one of You's screens, which draw their own top row. */
export function isYouRoute(pathname: string): boolean {
  return pathname === YOU_PATH || pathname === LEAGUE_PATH || pathname === STICKERS_PATH || pathname === SETTINGS_PATH
    || pathname === NOTIFICATIONS_PATH
    || pathname === UPDATES_PATH || pathname.startsWith(`${UPDATES_PATH}/`)
    || pathname === ABOUT_PATH || pathname.startsWith(`${ABOUT_PATH}/`)
    || pathname === REPORTS_PATH || pathname.startsWith(`${REPORTS_PATH}/`)
}

/** 1st, 2nd, 3rd, 4th … 11th, 12th, 13th … 21st. */
export function ordinal(n: number): string {
  const whole = Math.max(0, Math.floor(n))
  const teens = whole % 100
  if (teens >= 11 && teens <= 13) return `${whole}th`
  const last = whole % 10
  return `${whole}${last === 1 ? 'st' : last === 2 ? 'nd' : last === 3 ? 'rd' : 'th'}`
}

/** The name an account goes by: its display name, else the email's first part. */
export function readerName(user: { email?: string | null; user_metadata?: Record<string, unknown> | null } | null): string {
  const named = user?.user_metadata?.display_name
  if (typeof named === 'string' && named.trim()) return named.trim()
  return user?.email?.split('@')[0] || 'You'
}

/**
 * The initials a reader with no character is drawn as: the first letter of the
 * first and last words of their name ("Jordan Thiessen" → "JT"), one letter for
 * a one-word name. An email's first part splits at dots, dashes and underscores
 * too ("jordan.thiessen" → "JT").
 */
export function readerInitials(name: string): string {
  const words = name.trim().split(/[\s._-]+/).filter(w => /\p{L}|\p{N}/u.test(w))
  if (words.length === 0) return '?'
  const first = [...words[0]][0]
  const last = words.length > 1 ? [...words[words.length - 1]][0] : ''
  return (first + last).toUpperCase()
}

/** What the profile's League row says: the tier and rank, or the way in. */
export function leagueRowValue(league: { optedIn: boolean; tierLabel: string; rank: number | null }): string {
  if (!league.optedIn) return 'Join'
  return league.rank ? `${league.tierLabel} · ${ordinal(league.rank)}` : league.tierLabel
}

/** How long the league's week has left, for the header: "4 days left". */
export function weekLeftLabel(now: Date): string {
  const { days, hours } = timeUntilWeekEnd(now)
  if (days > 0) return `${days} ${days === 1 ? 'day' : 'days'} left`
  if (hours > 0) return `${hours} ${hours === 1 ? 'hour' : 'hours'} left`
  return 'Under an hour left'
}

export type LeagueTableEntry<Row> =
  | { kind: 'row'; row: Row }
  /** `promoted` closes the rows that move up; `relegated` opens the rows that move down. */
  | { kind: 'line'; line: 'promoted' | 'relegated' }

/**
 * The week's table with its two lines: one under the last row that moves up,
 * one above the first row that moves down. A tier with no move in a direction
 * (Diamond up, Bronze down) has no line for it.
 */
export function leagueTable<Row extends { rank: number }>(board: readonly Row[], tierIndex: number): LeagueTableEntry<Row>[] {
  const out: LeagueTableEntry<Row>[] = []
  const zones = board.map(row => zoneForRank(row.rank, board.length, tierIndex))
  board.forEach((row, i) => {
    if (zones[i] === 'demotion' && zones[i - 1] !== 'demotion') out.push({ kind: 'line', line: 'relegated' })
    out.push({ kind: 'row', row })
    if (zones[i] === 'promotion' && zones[i + 1] !== 'promotion') out.push({ kind: 'line', line: 'promoted' })
  })
  return out
}

/** Last week's result, as one sentence. */
export function leagueResultLine(result: 'promoted' | 'demoted' | 'stayed', tierLabel: string, rank: number | null): string {
  const moved = result === 'promoted'
    ? `You moved up to ${tierLabel}`
    : result === 'demoted'
      ? `You moved down to ${tierLabel}`
      : `You stayed in ${tierLabel}`
  return rank ? `${moved}, finishing ${ordinal(rank)}.` : `${moved}.`
}

// ── Settings: the value each row shows ───────────────────────────────────────

/** An exam's date on its row: "Jan 14", with the year when it isn't this one. */
export function examDateValue(iso: string | null | undefined, now: Date): string {
  if (!iso) return 'No date'
  const d = new Date(`${iso}T00:00:00`)
  if (isNaN(d.getTime())) return 'No date'
  const sameYear = d.getFullYear() === now.getFullYear()
  return d.toLocaleDateString('en-US', sameYear
    ? { month: 'short', day: 'numeric' }
    : { month: 'short', day: 'numeric', year: 'numeric' })
}

/** The hour as the daily email's row shows it: "7:00 am". */
export function hourValue(hour: number): string {
  const h = ((Math.floor(hour) % 24) + 24) % 24
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:00 ${h < 12 ? 'am' : 'pm'}`
}

/** The daily email's row: the hour it is sent, Off, or that it comes with Pro. */
export function dailyEmailValue(prefs: { dailyPlanEmail: boolean; sendHourLocal: number }, isPro: boolean): string {
  if (!isPro) return 'Pro'
  return prefs.dailyPlanEmail ? hourValue(prefs.sendHourLocal) : 'Off'
}

/** The Sound row: Off, or the volume. */
export function soundValue(sound: { enabled: boolean; volume: number }): string {
  return sound.enabled ? `${Math.round(sound.volume * 100)}%` : 'Off'
}

/** What the Pro row says, which is also what pressing it does. */
export type ProRowValue = 'Get Pro' | 'Manage' | 'Payment failed' | 'Beta tester' | 'From a code' | 'Pass'

/**
 * The Pro row, by plan. An account that pays through Stripe always gets a way
 * to the billing page (Manage, or Payment failed when a payment didn't go
 * through), even if it also redeemed a beta code: that page is where a reader
 * cancels. A failed payment is never "Get Pro", which would start a second
 * subscription beside the first. Pro from a code has no bill, so it says so.
 */
export function proRowValue(plan: { isPro: boolean; isBetaTester: boolean; hasBilling?: boolean; hasPass?: boolean; paymentDue?: boolean }): ProRowValue {
  if (plan.paymentDue) return 'Payment failed'
  if (!plan.isPro) return 'Get Pro'
  if (plan.hasBilling) return 'Manage'
  if (plan.hasPass) return 'Pass'
  return plan.isBetaTester ? 'Beta tester' : 'From a code'
}

/**
 * What the Pro row prints: Pro from a code (or extended by hand) shows the
 * day it ends, "Until Feb 15, 2027", since nothing renews it. `ends` is that
 * day already printed, null when the row has no end.
 */
export function proRowText(value: ProRowValue, ends: string | null): string {
  return (value === 'From a code' || value === 'Pass') && ends ? `Until ${ends}` : value
}

/**
 * What the Pro sheet says, and whether it has the billing page's button.
 * `date` is the period's end, already printed (null when the row has none).
 */
export function proSheetText(plan: {
  isPro: boolean
  hasBilling: boolean
  paymentDue: boolean
  endsAtPeriodEnd: boolean
  /** Pro is from a one-time pass: the sheet offers the next one. */
  hasPass?: boolean
  date: string | null
  /**
   * Set when the end is an extension the maintainer gave
   * (docs/pro-extensions.md): the line saying what it was for.
   */
  extended?: string | null
}): { lines: string[]; manage: boolean; another?: boolean } {
  const { date } = plan
  if (plan.paymentDue) {
    return {
      lines: plan.isPro
        ? ['Your last payment didn’t go through. Update your card on the billing page to keep Pro.']
        : ['Your last payment didn’t go through, so Pro is off. Pay or update your card on the billing page to turn it back on.'],
      manage: true,
    }
  }
  if (plan.hasBilling && plan.endsAtPeriodEnd) {
    return {
      lines: [
        date ? `Pro ends ${date}. You won’t be charged again.` : 'Your Pro is cancelled. You won’t be charged again.',
        'To keep Pro, renew it on the billing page.',
      ],
      manage: true,
    }
  }
  if (plan.hasBilling) {
    return {
      lines: [
        ...(date ? [`Renews ${date}.`] : []),
        'Change your card or cancel on the billing page.',
      ],
      manage: true,
    }
  }
  if (plan.hasPass) {
    return {
      lines: [`Your pass ends ${date}. It won’t renew.`, 'Get another one now and it starts that day.'],
      manage: false,
      another: true,
    }
  }
  if (plan.extended) {
    return {
      lines: [...(date ? [`Expires ${date}.`] : []), plan.extended],
      manage: false,
    }
  }
  return {
    lines: [
      ...(date ? [`Pro ends ${date}.`] : []),
      'It came from a code, so it doesn’t renew and you won’t be charged.',
    ],
    manage: false,
  }
}

/**
 * Whole calendar months from `since` to `now`: Jan 31 to Feb 28 is not yet a
 * month, Jan 15 to Feb 15 is one. Null for a date that can't be read or is
 * still to come.
 */
export function monthsBetween(since: string | null, now: Date = new Date()): number | null {
  if (!since) return null
  const start = new Date(since)
  if (Number.isNaN(start.getTime()) || start.getTime() > now.getTime()) return null
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
  if (now.getDate() < start.getDate()) months -= 1
  return Math.max(0, months)
}

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

/** How long, in words: "3 months", "1 year", "2 years and 5 months". */
export function proLength(months: number): string {
  const years = Math.floor(months / 12)
  const rest = months % 12
  if (years === 0) return count(rest, 'month')
  return rest === 0 ? count(years, 'year') : `${count(years, 'year')} and ${count(rest, 'month')}`
}

/**
 * What the Pro tag's popup says: thanks, for as long as the reader has had
 * Pro when the account knows (`proSince`), and the day it began.
 */
export function proThanks(proSince: string | null, now: Date = new Date()): { thanks: string; since: string | null } {
  const months = monthsBetween(proSince, now)
  const since = months === null || !proSince
    ? null
    : `Pro since ${new Date(proSince).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`
  if (months === null || months < 1) return { thanks: 'Thank you for having Pro.', since }
  return { thanks: `Thank you for having Pro for ${proLength(months)}.`, since }
}

/** Who signs an account in, when it isn't a password: "Google", else null. */
export function signInProvider(user: { app_metadata?: Record<string, unknown> | null } | null): string | null {
  const provider = user?.app_metadata?.provider
  if (typeof provider !== 'string' || provider === 'email') return null
  return provider.charAt(0).toUpperCase() + provider.slice(1)
}
