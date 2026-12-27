// The one template every email is drawn from (docs/communications.md §5): the
// four edge functions import it, and the two emails Supabase Auth sends are its
// output, kept in supabase/templates/. An email is a list of blocks, and its
// HTML and its plain text are both written from that list, so the two always
// say the same thing in the same order.
//
// Pure, with no Deno or network imports: quiz/src/lib/emailTemplate.test.ts
// runs it. Everything given to it is plain text and is escaped here.

export const EMAIL_LOGO_URL = 'https://quiz.actuarialnotes.com/actuarialnotes-logo-black-512.png'

export interface EmailLink { label: string; url: string }

export type EmailBlock =
  | { kind: 'text'; text: string }
  /** A labelled list. `more` is a last line with no bullet ("and 3 more in the app"). */
  | { kind: 'list'; label: string; items: string[]; more?: string }
  /** Someone's words, set apart: a reply, a note. Line breaks are kept. */
  | { kind: 'quote'; label?: string; text: string }
  /** Side by side. The email's first button is filled and every later one outlined. */
  | { kind: 'buttons'; buttons: EmailLink[] }
  /** One of several of the same thing, each under its own name (an exam). */
  | { kind: 'card'; title: string; blocks: EmailBlock[] }

export interface EmailContent {
  /** The subject and the heading. They are the same words. */
  title: string
  /** The day the email is about (YYYY-MM-DD), drawn as a calendar tile beside the heading. */
  date?: string
  blocks: EmailBlock[]
  /** Why it came and how to stop it, or what to do if it wasn't them. */
  footer: (string | EmailLink)[]
}

export interface RenderedEmail { subject: string; html: string; text: string }

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
const INK = '#111111'
const QUIET = '#555555'
const LINE = '#dddddd'

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

const paragraph = (text: string, style = '') =>
  `<p style="margin:14px 0 0;font-size:16px;line-height:1.5;${style}">${escapeHtml(text)}</p>`

function button({ label, url }: EmailLink, filled: boolean): string {
  // The outlined one gives its border's width back in padding, so the two are one height.
  const look = filled
    ? `padding:14px 24px;background:${INK};color:#ffffff;`
    : `padding:12.5px 22.5px;border:1.5px solid ${INK};color:${INK};`
  return `<a href="${escapeHtml(url)}" style="display:inline-block;margin:18px 8px 0 0;${look}border-radius:999px;font-size:16px;line-height:1.2;font-weight:600;text-decoration:none;">${escapeHtml(label)}</a>`
}

/** "2026-12-22" → Dec, 22. */
function monthAndDay(iso: string): [string, string] {
  const d = new Date(`${iso}T12:00:00Z`)
  return [new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(d), String(d.getUTCDate())]
}

// Drawn, not an emoji: 📅 shows its own fixed date (July 17 on an iPhone).
function calendarTile(iso: string): string {
  const [month, day] = monthAndDay(iso)
  const cell = `font-family:${FONT};text-align:center;`
  return `<table role="presentation" cellpadding="0" cellspacing="0" width="54" style="width:54px;border:1.5px solid ${INK};border-radius:10px;border-collapse:separate;overflow:hidden;"><tr><td style="${cell}padding:2px 0 3px;background:${INK};color:#ffffff;font-size:13px;line-height:1.2;font-weight:600;">${month}</td></tr> <tr><td style="${cell}padding:3px 0 4px;font-size:24px;line-height:1.1;font-weight:700;color:${INK};">${day}</td></tr></table>`
}

function blocksHtml(blocks: EmailBlock[], state: { filled: boolean }): string {
  return blocks.map(b => {
    switch (b.kind) {
      case 'text':
        return paragraph(b.text)
      case 'list': {
        const items = b.items.map(i => `<li>${escapeHtml(i)}</li>`).join('')
        const more = b.more ? `<li style="list-style:none;">${escapeHtml(b.more)}</li>` : ''
        return `${paragraph(b.label, 'font-weight:600;')}<ul style="margin:6px 0 0;padding-left:20px;font-size:16px;line-height:1.6;">${items}${more}</ul>`
      }
      case 'quote': {
        const label = b.label ? `<p style="margin:0 0 6px;font-size:16px;font-weight:600;">${escapeHtml(b.label)}</p>` : ''
        return `<div style="margin-top:18px;padding:16px 18px;border:1px solid ${LINE};border-radius:12px;">${label}<p style="margin:0;font-size:16px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(b.text)}</p></div>`
      }
      case 'buttons':
        return `<div>${b.buttons.map(x => {
          const filled = !state.filled
          state.filled = true
          return button(x, filled)
        }).join('')}</div>`
      case 'card':
        return `<div style="margin-top:20px;padding:16px 18px 18px;border:1px solid ${LINE};border-radius:12px;"><h2 style="margin:0;font-size:16px;line-height:1.25;font-weight:700;">${escapeHtml(b.title)}</h2>${blocksHtml(b.blocks, state)}</div>`
    }
  }).join('\n')
}

function blocksText(blocks: EmailBlock[]): string[] {
  const out: string[] = []
  for (const b of blocks) {
    switch (b.kind) {
      case 'text':
        out.push(b.text)
        break
      case 'list':
        out.push([`${b.label}:`, ...b.items.map(i => `  - ${i}`), ...(b.more ? [`  ${b.more}`] : [])].join('\n'))
        break
      case 'quote':
        out.push(b.label ? `${b.label}\n${b.text}` : b.text)
        break
      case 'buttons':
        out.push(b.buttons.map(x => `${x.label}: ${x.url}`).join('\n'))
        break
      case 'card':
        out.push(b.title, ...blocksText(b.blocks))
        break
    }
  }
  return out
}

export function renderEmail({ title, date, blocks, footer }: EmailContent): RenderedEmail {
  const h1 = `<h1 style="margin:0;font-size:22px;line-height:1.25;font-weight:700;">${escapeHtml(title)}</h1>`
  const heading = date
    ? `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding-right:14px;vertical-align:middle;">${calendarTile(date)}</td><td style="vertical-align:middle;font-family:${FONT};color:${INK};">${h1}</td></tr></table>`
    : h1
  const footerHtml = footer
    .map(f => typeof f === 'string' ? escapeHtml(f) : `<a href="${escapeHtml(f.url)}" style="color:${QUIET};text-decoration:underline;">${escapeHtml(f.label)}</a>`)
    .join('')
  const footerText = footer.map(f => typeof f === 'string' ? f : `${f.label} (${f.url})`).join('')
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#ffffff;">
<div style="max-width:560px;margin:0 auto;padding:32px 20px;font-family:${FONT};color:${INK};">
${heading}
${blocksHtml(blocks, { filled: false })}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:36px;"><tr>
<td style="padding-right:10px;"><img src="${EMAIL_LOGO_URL}" alt="" width="32" height="32" style="display:block;border:0;"></td>
<td style="font-family:${FONT};font-size:13px;font-weight:600;color:${INK};">Actuarial Notes</td>
</tr></table>
<p style="margin:10px 0 0;font-size:13px;line-height:1.5;color:${QUIET};">${footerHtml}</p>
</div>
</body>
</html>
`
  const text = `${[title, ...(date ? [monthAndDay(date).join(' ')] : []), ...blocksText(blocks), 'Actuarial Notes', footerText].join('\n\n')}\n`
  return { subject: title, html, text }
}
