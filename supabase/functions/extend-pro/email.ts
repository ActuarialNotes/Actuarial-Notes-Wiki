// The Pro extension email's words, drawn by the shared template. Pure:
// quiz/src/lib/emailTemplate.test.ts runs it.

import { renderEmail, type EmailBlock, type RenderedEmail } from '../_shared/emailTemplate.ts'

export function proExtendedEmail(g: {
  /** The last day of Pro, written out with its year. */
  through: string
  /** The same day, YYYY-MM-DD, for the calendar tile. */
  isoThrough: string
  /** What the extension is for, in one sentence. */
  covers: string
  note: string | null
  todayUrl: string
}): RenderedEmail {
  const note: EmailBlock[] = g.note ? [{ kind: 'quote', text: g.note }] : []
  return renderEmail({
    title: `You have Pro until ${g.through}`,
    date: g.isoThrough,
    blocks: [
      { kind: 'text', text: `${g.covers} You can check the date any time in Settings.` },
      ...note,
      { kind: 'text', text: 'Thank you for your support.' },
      { kind: 'buttons', buttons: [{ label: 'Open Today', url: g.todayUrl }] },
    ],
    footer: ["You're getting this because we extended your Pro."],
  })
}
