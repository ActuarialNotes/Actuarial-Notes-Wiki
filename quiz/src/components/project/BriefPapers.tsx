// The papers a project's brief is made of, shared by a model brief
// (`BriefView`, papers on a desk) and a figures brief (`FiguresBrief`, folded
// cards): the memo under its letterhead, a colleague's note to sort, and a
// data set's dictionary.

import { MarkdownText } from '@/components/MarkdownText'
import type { DictionaryEntry, ProjectCase } from '@/data/pcpaProjects'
import type { Weight } from '@/lib/briefWeights'
import { senderParts } from '@/lib/briefWeights'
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
          <p className="text-[13px]">{memo.heading ?? 'Internal memo'}</p>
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

/** One colleague's note, as a slip the reader sorts. */
export function Slip({ index, straight = false, from, role, note, weight, onWeigh }: {
  index: number
  /** Lies straight from the start: a slip in a card, not on the desk. */
  straight?: boolean
  from: string
  role: string
  note: string
  weight: Weight | undefined
  onWeigh: (weight: Weight) => void
}) {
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
    <li
      className={cn(
        'relative rounded-[3px] border border-border bg-ground p-4 shadow-[0_8px_18px_rgba(0,0,0,0.06)] transition-transform duration-200 motion-reduce:transition-none',
        !weight && !straight && TILTS[index % TILTS.length],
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
      <div className="flex gap-2">
        {button('relevant', 'Relevant')}
        {button('doubtful', 'Doubtful')}
      </div>
    </li>
  )
}
