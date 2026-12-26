// The words of the reply to a reader's report, drawn by the shared template.
// Pure: quiz/src/lib/emailTemplate.test.ts runs it.

import { renderEmail, type EmailBlock, type RenderedEmail } from '../_shared/emailTemplate.ts'

export function reportReplyEmail(r: {
  /** What the report was about: "Ratemaking", "Exam PA question pa-an-001". */
  page: string
  /** The day it was sent, written out. */
  date: string
  body: string
  /** "Fixed", "Not a mistake"…; empty when none was given. */
  outcome: string
  reply: string
  appUrl: string
  /** The Keep it private link, when the reply asks whether to publish. */
  privateUrl: string | null
}): RenderedEmail {
  const ask: EmailBlock[] = r.privateUrl
    ? [
        {
          kind: 'text',
          text: `Would you like your report and this reply added to the Fact Check record of ${r.page}? We won't publish anything unless you choose to.`,
        },
        { kind: 'buttons', buttons: [{ label: 'Choose in the app', url: r.appUrl }, { label: 'Keep it private', url: r.privateUrl }] },
      ]
    : [{ kind: 'buttons', buttons: [{ label: 'Open your reports', url: r.appUrl }] }]
  return renderEmail({
    title: `We replied to your report on ${r.page}`,
    blocks: [
      { kind: 'text', text: `You wrote on ${r.date}: “${r.body.slice(0, 300)}${r.body.length > 300 ? '…' : ''}”` },
      { kind: 'quote', label: r.outcome || undefined, text: r.reply },
      ...ask,
    ],
    footer: [r.privateUrl
      ? 'You sent this report. You can change your answer later under You › Your reports.'
      : 'You sent this report. You can see all of yours under You › Your reports.'],
  })
}
