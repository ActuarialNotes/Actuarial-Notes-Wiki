// What a project's brief is made of. A model brief (`BriefView`) is papers on a
// desk: the memo under its letterhead and the colleagues' notes as slips. A
// figures brief (`FiguresBrief`) is an email: the message, and the colleagues'
// notes under it as replies. Both sort their notes with the same two buttons
// and list a data set's columns in the same table.

import type { ReactNode } from 'react'
import { MarkdownText } from '@/components/MarkdownText'
import type { DictionaryEntry, ProjectCase } from '@/data/pcpaProjects'
import type { Weight } from '@/lib/briefWeights'
import { senderParts } from '@/lib/briefWeights'
import { initials } from '@/lib/teamProjects'
import { escapeCurrency } from '@/lib/vaultMath'
import { cn } from '@/lib/utils'

/** The slips' resting tilts, in turn; a sorted slip lies straight. */
const TILTS = ['-rotate-[1.2deg]', 'rotate-[0.9deg]', '-rotate-[0.6deg]', 'rotate-[1.3deg]']

/** The company's monogram for the letterhead: its first two words' initials. */
function monogram(company: string): string {
  return company.split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

function formatDate(ms: number): string {
  return new Date(ms).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

/**
 * The memo: the company's letterhead, To / From / Date / Re, the body and its
 * sender's name. The body is prose, so a dollar amount is escaped rather than
 * read as the start of math.
 */
export function Memo({ projectCase, date }: { projectCase: ProjectCase; date?: number }) {
  const { memo, company } = projectCase
  return (
    <>
      <div className="flex items-center gap-3 border-b-2 border-foreground pb-4">
        <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-2 border-foreground text-sm font-extrabold">
          {monogram(company)}
        </span>
        <div className="min-w-0">
          <p className="text-[17px] font-extrabold">{company}</p>
          <p className="text-[13px]">Internal memo</p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-[15px] [&_dt]:font-bold">
        <dt>To</dt><dd>{memo.to}</dd>
        <dt>From</dt><dd>{memo.from}</dd>
        {date !== undefined && <><dt>Date</dt><dd>{formatDate(date)}</dd></>}
        <dt>Re</dt><dd id="brief-subject" className="font-semibold">{memo.subject}</dd>
      </dl>
      <div className="mt-5 max-w-[64ch] border-t border-border pt-5">
        <MarkdownText className="prose max-w-none text-[17px] leading-[1.7] text-foreground dark:prose-invert">{escapeCurrency(memo.body)}</MarkdownText>
        <p className="mt-5 font-semibold">{senderParts(memo.from).name}</p>
      </div>
    </>
  )
}

function formatSent(ms: number): string {
  return new Date(ms).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

/** An email's sender: initials, name and role, whom it is to and when it came. */
function Sender({ name, role, sent }: { name: string; role: string; sent?: string }) {
  return (
    <div className="flex items-start gap-3">
      <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-sm font-bold">
        {initials(name)}
      </span>
      <div className="min-w-0 flex-1 leading-snug">
        <p className="flex items-baseline justify-between gap-3">
          <span className="font-bold">{name}</span>
          {sent && <span className="shrink-0 text-[13px] tabular-nums">{sent}</span>}
        </p>
        <p className="text-[13px]">{role}</p>
        <p className="text-[13px]">to you</p>
      </div>
    </div>
  )
}

/**
 * The brief as an email: its subject, who sent it and when (the attempt's
 * start; nothing while the brief is only being read), the body signed with the
 * sender's first name, and its attachments. The body is prose, so a dollar
 * amount is escaped rather than read as the start of math.
 */
export function EmailMessage({ projectCase, date, attachments }: { projectCase: ProjectCase; date?: number; attachments: ReactNode }) {
  const { memo } = projectCase
  const sender = senderParts(memo.from)
  return (
    <article aria-labelledby="brief-subject" className="flex flex-col gap-4" data-testid="brief-email">
      <h3 id="brief-subject" className="text-[21px] font-bold leading-tight tracking-tight">{memo.subject}</h3>
      <Sender name={sender.name} role={[sender.role, projectCase.company].join(' · ')} sent={date === undefined ? undefined : formatSent(date)} />
      <div className="sm:pl-[3.25rem]">
        <MarkdownText className="prose max-w-none text-[16px] leading-[1.65] text-foreground dark:prose-invert">{escapeCurrency(memo.body)}</MarkdownText>
        <p className="mt-4">{sender.first}</p>
      </div>
      <div className="border-t border-border pt-4 sm:ml-[3.25rem]">{attachments}</div>
    </article>
  )
}

/** One colleague's note, as a reply to the email that the reader sorts. */
export function EmailReply({ from, role, note, weight, onWeigh }: NoteProps) {
  return (
    <li className="flex flex-col gap-3 border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0" data-testid="brief-slip">
      <Sender name={from} role={role} />
      <div className="flex flex-col gap-3 sm:pl-[3.25rem]">
        <p>{note}</p>
        <SortButtons weight={weight} onWeigh={onWeigh} />
      </div>
    </li>
  )
}

/** A data set's columns, each with its type and what it holds. */
export function DictionaryTable({ entries }: { entries: DictionaryEntry[] }) {
  return (
    <table className="w-full text-sm">
      <thead className="border-b border-border text-left text-[13px]">
        <tr>
          <th className="px-4 py-2 font-semibold">Column</th>
          <th className="px-4 py-2 font-semibold">Type</th>
          <th className="px-4 py-2 font-semibold">Description</th>
        </tr>
      </thead>
      <tbody>
        {entries.map(e => (
          <tr key={e.column} className="border-t border-border align-top">
            <td className="whitespace-nowrap px-4 py-1.5 font-mono text-[13px]">{e.column}</td>
            <td className="whitespace-nowrap px-4 py-1.5 text-[13px]">{e.type}</td>
            <td className="px-4 py-1.5">{e.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

interface NoteProps {
  from: string
  role: string
  note: string
  weight: Weight | undefined
  onWeigh: (weight: Weight) => void
}

/** How a note is sorted. Pressing the choice it already has takes it off. */
function SortButtons({ weight, onWeigh }: Pick<NoteProps, 'weight' | 'onWeigh'>) {
  const button = (w: Weight, label: string) => (
    <button
      type="button"
      onClick={() => onWeigh(w)}
      aria-pressed={weight === w}
      className={cn(
        'h-9 rounded-full border-[1.5px] border-foreground px-3.5 text-[13px] font-bold transition-colors',
        weight === w ? 'bg-foreground text-ground' : 'hover:bg-foreground/10',
      )}
    >
      {label}
    </button>
  )
  return (
    <div className="flex gap-2">
      {button('relevant', 'Relevant')}
      {button('doubtful', 'Doubtful')}
    </div>
  )
}

/** One colleague's note, as a slip the reader sorts. */
export function Slip({ index, from, role, note, weight, onWeigh }: NoteProps & { index: number }) {
  return (
    <li
      className={cn(
        'relative rounded-[3px] border border-border bg-ground p-4 shadow-[0_8px_18px_rgba(0,0,0,0.06)] transition-transform duration-200 motion-reduce:transition-none',
        !weight && TILTS[index % TILTS.length],
      )}
      data-testid="brief-slip"
    >
      {weight && (
        <span className="absolute right-3 top-3 -rotate-6 rounded-md border-2 border-foreground px-2 text-[13px] font-extrabold">
          {weight === 'relevant' ? 'Relevant' : 'Doubtful'}
        </span>
      )}
      <p className="pr-24 font-bold">{from}</p>
      <p className="mb-2 text-[13px]">{role}</p>
      <p className="mb-3 text-[15px]">{note}</p>
      <SortButtons weight={weight} onWeigh={onWeigh} />
    </li>
  )
}
