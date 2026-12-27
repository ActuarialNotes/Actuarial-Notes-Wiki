// The emails the app sends (docs/communications.md §5). The template and each
// email's words live with the edge functions, which are Deno; they are pure
// TypeScript, so they are run here.

import { describe, expect, it } from 'vitest'
import { resolve } from 'node:path'
import { escapeHtml, renderEmail, type RenderedEmail } from '../../../supabase/functions/_shared/emailTemplate.ts'
import { CONFIRM_EMAIL, RESET_EMAIL } from '../../../supabase/functions/_shared/authEmails.ts'
import { dailyPlanEmail, dailySubject, pacingSentence, type ExamSection } from '../../../supabase/functions/daily-plan-email/email.ts'
import { countdownEmail } from '../../../supabase/functions/exam-countdown-email/email.ts'
import { proExtendedEmail } from '../../../supabase/functions/extend-pro/email.ts'
import { reportReplyEmail } from '../../../supabase/functions/report-reply/email.ts'

const TEMPLATES = resolve(__dirname, '../../../supabase/templates')

const exam = (over: Partial<ExamSection> = {}): ExamSection => ({
  examId: 'CAS-5', label: 'Exam 5', concepts: ['Pure Premium', 'Exposure Base', 'Loss Ratio'], reviewConcepts: ['Trend'],
  pacing: { status: 'on_track', day: 12, total: 54, daysToReady: 42 }, catchUp: false, episode: { minutes: '4 min', concepts: 3 }, quizUrl: 'https://x.test/quiz?a=1&b=2', ...over,
})
const links = { session: 'https://x.test/session', settings: 'https://x.test/settings', episode: (id: string) => `https://x.test/episode/${id}` }
const daily = (...sections: ExamSection[]) => dailyPlanEmail(sections, '2026-12-22', links)
const countdownExam = { label: 'Exam P', date: 'January 20', isoDate: '2027-01-20', url: 'https://x.test/p' }
const reply = (privateUrl: string | null, body = 'The second formula is wrong.') => reportReplyEmail({
  page: 'Ratemaking', date: 'December 18', body, outcome: 'Fixed', reply: 'It now divides\nby exposures.', appUrl: 'https://x.test/app', privateUrl,
})

const ALL: Record<string, RenderedEmail> = {
  confirm: renderEmail(CONFIRM_EMAIL),
  reset: renderEmail(RESET_EMAIL),
  daily: daily(exam()),
  'daily, two exams': daily(exam(), exam({ examId: 'P', label: 'Exam P' })),
  'daily, no quiz': daily(exam({ quizUrl: null })),
  countdown: countdownEmail('You have 30 days until Exam P', [countdownExam], false, 'https://x.test/stop'),
  'countdown, two exams': countdownEmail('You have 30 days until Exam P and Exam FM', [countdownExam, { ...countdownExam, label: 'Exam FM' }], true, 'https://x.test/stop'),
  pro: proExtendedEmail({ through: 'February 15, 2027', isoThrough: '2027-02-15', covers: 'We’ve extended your Actuarial Notes Pro.', note: 'See you in May.', todayUrl: 'https://x.test/today' }),
  reply: reply(null),
  'reply that asks': reply('https://x.test/private'),
}

/** The words of an email's HTML, as a reader sees them. */
function words(html: string): string {
  const body = html.slice(html.indexOf('<body'))
  return body.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
}

describe.each(Object.entries(ALL))('%s', (_name, email) => {
  it('has one filled button', () => {
    expect(email.html.match(/<a [^>]*background:#111111/g)).toHaveLength(1)
  })
  it('has the subject as its heading', () => {
    expect(email.html).toContain(`>${escapeHtml(email.subject)}</h1>`)
    expect(email.text.startsWith(`${email.subject}\n`)).toBe(true)
  })
  it('speaks to the reader', () => {
    expect(email.text).toMatch(/\b(you|your|you're|you'll)\b/i)
  })
  it('says the same in plain text', () => {
    const plain = email.text
      .replace(/ \(?(https:\/\/[^\s)]+|\{\{ \.ConfirmationURL \}\})\)?/g, '')
      .replace(/^ {2}- /gm, '').replace(/:$/gm, '').replace(/\s+/g, ' ').trim()
    // The calendar tile is drawn before the heading and written after it.
    const tile = email.html.match(/font-weight:600;">(\w{3})<\/td><\/tr> <tr><td[^>]*>(\d+)</)
    const date = tile ? `${tile[1]} ${tile[2]}` : ''
    const shown = words(email.html).replace(/ ([.,])/g, '$1')
    expect(plain).toBe(date ? shown.replace(`${date} ${email.subject}`, `${email.subject} ${date}`) : shown)
  })
  it('keeps the template: no exclamation mark, no emoji, nothing under 13px', () => {
    expect(email.text).not.toMatch(/!|\p{Extended_Pictographic}/u)
    for (const m of email.html.matchAll(/font-size:([\d.]+)px/g)) expect(Number(m[1])).toBeGreaterThanOrEqual(13)
  })
})

describe('the daily email', () => {
  it("names the exam whose plan is ready", () => {
    expect(dailySubject([exam()])).toBe("Today's Exam 5 Study Plan is ready")
    expect(dailySubject([exam(), exam({ label: 'Exam 7' })])).toBe("Today's Exam 5 and Exam 7 Study Plans are ready")
    expect(dailySubject([exam(), exam(), exam()])).toBe('Your 3 Study Plans for today are ready')
  })
  it('says where the reader is in the plan', () => {
    const at = { status: 'on_track', day: 12, total: 54, daysToReady: 42 }
    expect(pacingSentence(at)).toBe("You're on day 12 of 54 and on track. You have 42 days until your ready date.")
    expect(pacingSentence({ ...at, status: 'behind', daysToReady: 1 })).toBe("You're on day 12 of 54 and behind schedule. Your ready date is tomorrow.")
    expect(pacingSentence({ ...at, day: null, total: null, daysToReady: 0 })).toBe("You're on track. Today is your ready date.")
    expect(pacingSentence({ status: 'review_mode', day: null, total: null, daysToReady: null })).toBe('You have every concept at Level 3, so today is for review.')
    expect(pacingSentence({ ...at, status: 'target_passed', daysToReady: null })).toContain("You're past your ready date")
    expect(pacingSentence({ status: undefined, day: null, total: null, daysToReady: null })).toBe('')
  })
  it("draws the reader's date", () => {
    expect(daily(exam()).html).toMatch(/>Dec<\/td>.*>22<\/td>/)
    expect(daily(exam()).text).toContain('is ready\n\nDec 22\n')
  })
})

it('a long list says how many are left out', () => {
  const email = daily(exam({ concepts: Array.from({ length: 15 }, (_, i) => `Concept ${i + 1}`) }))
  expect(email.text).toContain('  - Concept 12\n  and 3 more in the app')
  expect(email.text).not.toContain('Concept 13')
})

it("a reader's own words are escaped", () => {
  const { html } = reply(null, '<img src=x onerror="alert(1)">')
  expect(html).not.toContain('<img src=x')
  expect(html).toContain('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;')
})

// Supabase sends these two and can't import the template. After changing one:
// `npx vitest run src/lib/emailTemplate.test.ts -u`, then set it in the
// project's auth settings (docs/communications.md §5.5).
it("Supabase Auth's templates are what the template writes", async () => {
  await expect(renderEmail(CONFIRM_EMAIL).html).toMatchFileSnapshot(resolve(TEMPLATES, 'confirmation.html'))
  await expect(renderEmail(RESET_EMAIL).html).toMatchFileSnapshot(resolve(TEMPLATES, 'recovery.html'))
})
