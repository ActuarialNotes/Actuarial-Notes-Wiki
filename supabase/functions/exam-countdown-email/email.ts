// The exam countdown email's words, drawn by the shared template. The title is
// countdownSubject, which index.ts mirrors from quiz/src/lib/examCountdown.ts.
// Pure: quiz/src/lib/emailTemplate.test.ts runs it.

import { renderEmail, type EmailBlock, type RenderedEmail } from '../_shared/emailTemplate.ts'

export interface CountdownEmailExam {
  label: string
  /** The exam date, written out. */
  date: string
  /** The same date, YYYY-MM-DD, for the calendar tile. */
  isoDate: string
  url: string
}

export function countdownEmail(title: string, exams: CountdownEmailExam[], pro: boolean, stopUrl: string): RenderedEmail {
  const examBlocks = (e: CountdownEmailExam): EmailBlock[] => [
    { kind: 'text', text: `You set ${e.date} as your exam date.` },
    {
      kind: 'text',
      text: pro
        ? "Your study plan is paced to that date. You can pick it up with today's session."
        : "Choose how long you have today, and you'll get a session that fits.",
    },
    { kind: 'buttons', buttons: [{ label: pro ? "Open Today's Study Plan" : "Start today's session", url: e.url }] },
  ]
  return renderEmail({
    title,
    date: exams[0]?.isoDate,
    blocks: exams.length === 1
      ? examBlocks(exams[0])
      : exams.map(e => ({ kind: 'card' as const, title: e.label, blocks: examBlocks(e) })),
    footer: [
      "You get this once for each exam date you set, when it's 60 days away or less. ",
      { label: 'Stop these emails', url: stopUrl },
      '.',
    ],
  })
}
