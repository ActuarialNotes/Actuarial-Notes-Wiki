// The two emails Supabase Auth sends itself. It can't import the template, so
// what renderEmail writes for them is kept in supabase/templates/ and set in
// the project's auth settings (docs/communications.md §5.5). `{{ .… }}` is
// Supabase's own placeholder, filled in when it sends.

import type { EmailContent } from './emailTemplate.ts'

const CONFIRMATION_URL = '{{ .ConfirmationURL }}'

export const CONFIRM_EMAIL: EmailContent = {
  title: 'Confirm your email address',
  blocks: [
    { kind: 'text', text: "You're one step from your Actuarial Notes account. Confirm this address to finish setting it up." },
    { kind: 'buttons', buttons: [{ label: 'Confirm email', url: CONFIRMATION_URL }] },
  ],
  footer: ["If you didn't create an account, you can ignore this email."],
}

/**
 * Sent only by hand from the Supabase dashboard today: the app has no Forgot
 * password screen, and the link signs the reader in without asking for a new one.
 * The hour is the project's `mailer_otp_exp` (3600 s): change the two together.
 */
export const RESET_EMAIL: EmailContent = {
  title: 'Reset your password',
  blocks: [
    { kind: 'text', text: 'Choose a new password for your Actuarial Notes account. The link works once, for 1 hour.' },
    { kind: 'buttons', buttons: [{ label: 'Choose a new password', url: CONFIRMATION_URL }] },
  ],
  footer: ["If you didn't ask for this, you can ignore this email. Your password stays the same."],
}
