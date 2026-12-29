import { useState } from 'react'
import { BookOpen } from 'lucide-react'
import { ChangePill } from '@/components/wiki/VintageChanges'
import { shortAuthors } from '@/lib/authorNames'
import type { VintageChange } from '@/lib/resourceVintages'
import type { WikiIndexItem } from '@/lib/wikiIndex'
import { cn } from '@/lib/utils'

// The resource card: a reading as an outlined card, its cover down the left
// side. The Resources page's shelf and an exam page's Readings both draw it, so
// a book is the same object in each. The page wraps it in its own button, link
// or plain box, dressed from `resourceCardClasses.ts`.

/**
 * A reading's cover. Covers run from 0.63 to 0.8 wide for their height; every
 * one is drawn in the same 112 by 160 frame, trimmed at the edges to fill it,
 * so the shelf's covers are all one size. A reading with no cover, or whose
 * image fails, keeps a blank frame. A source the app reads wears the PDF mark.
 */
function Cover({ src, dimmed, pdf }: { src?: string; dimmed: boolean; pdf: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="relative flex h-40 w-28 shrink-0 items-center justify-center border-r border-border">
      {src && !failed ? (
        <img
          src={src}
          alt=""
          className={cn('h-full w-full object-cover', dimmed && 'opacity-40')}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <BookOpen className={cn('h-7 w-7', dimmed && 'opacity-40')} strokeWidth={1.5} aria-hidden />
      )}
      {pdf && (
        <span
          title="PDF, opens in the app"
          className="absolute bottom-1.5 right-1.5 rounded-md border border-foreground bg-ground px-1.5 text-[13px] font-bold leading-5 text-foreground"
        >
          PDF
        </span>
      )}
    </span>
  )
}

/**
 * What the card holds: the cover, then a title of two lines at most, the
 * authors (surnames, `shortAuthors`), and the year and edition. A reading an
 * edition of the syllabus added leads with that mark; one it dropped is struck
 * through and its cover dimmed. `exams` leads the facts on a shelf of more than
 * one exam. `reading` is what the exam assigns of it, under a rule of its own
 * so the covers stay one size whatever its length.
 */
export function ResourceCardBody({
  item,
  title = item.title ?? item.name,
  change = null,
  edition = null,
  exams,
  reading,
}: {
  item: WikiIndexItem
  title?: string
  change?: VintageChange | null
  edition?: string | null
  exams?: string[]
  reading?: string
}) {
  const dropped = change === 'dropped'
  const authors = shortAuthors(item.author) ?? item.publisher
  const facts = [item.year, item.edition ? `${item.edition} ed.` : null].filter(Boolean).join(' · ')
  return (
    <>
      <span className="flex h-40 w-full shrink-0">
        <Cover src={item.coverImage} dimmed={dropped} pdf={!!item.pdf} />
        <span className="flex min-w-0 flex-1 flex-col gap-1 px-3.5 py-2.5">
          {change && edition && <ChangePill change={change} edition={edition} />}
          <span
            className={cn(
              'line-clamp-2 shrink-0 text-base font-semibold leading-snug',
              dropped && 'line-through decoration-answer-incorrect decoration-[1.5px]',
            )}
            title={title}
          >
            {title}
          </span>
          {exams && exams.length > 0 && <span className="line-clamp-1 shrink-0 text-sm leading-snug">{exams.join(' · ')}</span>}
          {authors && <span className="line-clamp-2 shrink-0 text-sm leading-snug">{authors}</span>}
          {facts && <span className="shrink-0 text-sm leading-snug tabular-nums">{facts}</span>}
        </span>
      </span>
      {reading && (
        <span className="w-full border-t border-border px-3.5 py-2.5 text-sm leading-snug">
          <span className="line-clamp-3" title={reading}>{reading}</span>
        </span>
      )}
    </>
  )
}
