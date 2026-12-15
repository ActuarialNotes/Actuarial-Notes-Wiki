// Reaching someone on a project (docs/team-projects.md, "Contact details"):
// a person's popup with every way they gave to be reached, the form a member
// fills theirs in with (on the join screen and from the Team view), and the
// popup that edits it. Details are given to the cohort, never to anyone else:
// memberships and briefs are read only by members (row-level security).

import { useId, useState, type FormEvent } from 'react'
import { Copy, Globe, Mail, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { OUTLINE_CARD, OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { teamWrites } from '@/hooks/useTeamProjects'
import { contactError, hasContact, initials, linkName, mailtoHref, telHref, type ContactDetails } from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import { PersonDisc } from './TeamMedia'
import { SectionLabel } from './TeamParts'

const FIELD =
  'flex w-full rounded-[14px] border border-border bg-ground px-3.5 py-2.5 text-[16px] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50'

/** Someone the Team view lists: a member, a mentor or a partner's contact. */
export interface Person {
  name: string
  role: string
  /** What they provide or look after, for a partner's contact. */
  note?: string
  contact: ContactDetails
  /** The partner's, drawn in an outline. */
  org?: boolean
  /** The viewer: their row edits their own details. */
  self?: boolean
}

/** The three fields a member gives the cohort. */
export function ContactFields({ value, onChange, disabled }: {
  value: ContactDetails
  onChange: (next: ContactDetails) => void
  disabled?: boolean
}) {
  const field = (key: keyof ContactDetails, label: string, type: string, placeholder: string, autoComplete: string) => (
    <label className="flex flex-col gap-2">
      <SectionLabel>{label}</SectionLabel>
      <input
        type={type}
        value={value[key] ?? ''}
        onChange={e => onChange({ ...value, [key]: e.target.value })}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        className={FIELD}
        data-testid={`team-contact-${key}`}
      />
    </label>
  )
  return (
    <div className="flex flex-col gap-4">
      {field('email', 'Email', 'email', 'you@example.com', 'email')}
      {field('phone', 'Phone (optional)', 'tel', '+1 905 555 0100', 'tel')}
      {field('link', 'LinkedIn or website (optional)', 'url', 'https://www.linkedin.com/in/…', 'url')}
    </div>
  )
}

/** The viewer's own details in one cohort. */
export function ContactEditSheet({ cohortId, userId, current, onClose }: {
  cohortId: string
  userId: string
  current: ContactDetails
  onClose: () => void
}) {
  const titleId = useId()
  const [value, setValue] = useState<ContactDetails>(current)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const invalid = contactError(value)
  async function save(e: FormEvent) {
    e.preventDefault()
    if (busy || invalid) return
    setBusy(true)
    const refused = await teamWrites.saveContact(cohortId, userId, value)
    setBusy(false)
    if (refused) setError(refused)
    else onClose()
  }
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <form onSubmit={e => void save(e)} className="flex flex-col gap-4" data-testid="team-contact-sheet">
        <PopupTitle id={titleId}>Your contact details</PopupTitle>
        <p className="text-[15px] leading-snug">Everyone in your cohort can see these: your team, the mentors, the steering committee and the other teams. Leave a field blank to keep it to yourself.</p>
        <ContactFields value={value} onChange={setValue} disabled={busy} />
        {(error ?? invalid) && <p className="text-[15px] text-answer-incorrect" role="alert">{error ?? invalid}</p>}
        <PopupFoot>
          <Button type="submit" size="main" className="w-full" disabled={busy || !!invalid} data-testid="team-contact-save">Save</Button>
        </PopupFoot>
      </form>
    </Popup>
  )
}

/** One way to reach someone, as a row that does it. */
function WayRow({ href, icon: Icon, label, value, external, testId }: {
  href: string
  icon: typeof Mail
  label: string
  value: string
  external?: boolean
  testId: string
}) {
  return (
    <li className={OUTLINE_ROW_RULE}>
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={cn(FOCUS, 'flex items-center gap-3 py-3')}
        data-testid={testId}
      >
        <Icon className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
        <span className="flex min-w-0 flex-col">
          <span className="text-[15px] font-semibold">{label}</span>
          <span className="truncate text-[13px]">{value}</span>
        </span>
      </a>
    </li>
  )
}

/** A person's popup: who they are, then every way they gave to reach them. */
export function PersonSheet({ person, subject, onClose, onEdit }: {
  person: Person
  /** The subject an email starts with: the project's title. */
  subject: string
  onClose: () => void
  /** The viewer's own row: edit their details. */
  onEdit?: () => void
}) {
  const titleId = useId()
  const [copied, setCopied] = useState(false)
  const { email, phone, link } = person.contact
  const copy = async () => {
    if (!email) return
    try { await navigator.clipboard.writeText(email); setCopied(true) } catch { /* no clipboard: the row still mails */ }
  }
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col gap-4" data-testid="team-person-sheet">
        <div className="flex items-center gap-3">
          <PersonDisc initials={initials(person.name)} className={cn('h-12 w-12 text-[15px]', person.org && 'border-[1.5px] border-foreground bg-ground text-foreground')} />
          <div className="flex min-w-0 flex-col gap-0.5">
            <PopupTitle id={titleId}>{person.name}</PopupTitle>
            <span className="text-[15px]">{person.role}</span>
          </div>
        </div>
        {person.note && <p className="text-[15px] leading-snug">{person.note}</p>}
        {hasContact(person.contact) ? (
          <ul className={cn(OUTLINE_CARD, 'px-4')}>
            {email && <WayRow href={mailtoHref([email], subject)} icon={Mail} label="Email" value={email} testId="team-person-email" />}
            {phone && <WayRow href={telHref(phone)} icon={Phone} label="Call" value={phone} testId="team-person-phone" />}
            {link && <WayRow href={link} icon={Globe} label={linkName(link)} value={link.replace(/^https:\/\/(www\.)?/, '')} external testId="team-person-link" />}
          </ul>
        ) : (
          <p className="text-[15px] leading-snug" data-testid="team-person-none">
            {person.self ? 'You haven\'t given your cohort a way to reach you yet.' : person.org ? 'The brief gives no contact details. Your lead mentor can put you in touch.' : 'They haven\'t given a way to reach them yet. Your lead mentor can put you in touch.'}
          </p>
        )}
        <PopupFoot>
          {onEdit ? (
            <Button size="main" className="w-full" onClick={onEdit} data-testid="team-contact-edit">{hasContact(person.contact) ? 'Edit your details' : 'Add your details'}</Button>
          ) : email ? (
            <Button variant="edge" size="main" className="w-full" onClick={() => void copy()} data-testid="team-person-copy">
              <Copy className="h-4 w-4" aria-hidden /> {copied ? 'Copied' : 'Copy email'}
            </Button>
          ) : null}
        </PopupFoot>
      </div>
    </Popup>
  )
}
