import { useState } from 'react'
import { ExternalLink, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PdfLinkButton } from '@/components/PdfLinkButton'
import { GetCopyMenu } from '@/components/wiki/GetCopyMenu'
import { copySiteName, isPdfSource, type ResourceMeta } from '@/lib/resourceMeta'
import type { PdfReaderDoc } from '@/hooks/usePdfReader'
import type { WikiTitleAction } from '@/components/wiki/WikiArticle'

/**
 * The metadata card at the top of a resource page — the jacket, who wrote it,
 * and the one action the page offers (get hold of the source).
 *
 * It is the page's title block, so it carries the resource's *title* on both
 * surfaces. The popup header above it shows the vault's filename
 * ("Introduction to Mathematical Statistics (Hogg et al. - 2018)"); the card
 * shows the clean authored title, and reads as the citation the page is built
 * on rather than a repeat of the chrome.
 *
 * Hierarchy inside the card, top to bottom (docs/style-guide.md §3): a muted
 * kicker for the *kind* of source, the title, the author, then the
 * bibliographic facts as outline chips and the action as the one filled
 * control. Chips are deliberately outlined and the button filled — the passive
 * facts and the thing to press must not read as the same object.
 */

interface ResourceMetaCardProps {
  meta: ResourceMeta
  compact?: boolean
  /**
   * One line of context the host adds under the bibliographic facts — the Fact
   * Check shelf's "which chapters and pages this page was checked on". Part of
   * the citation, so it sits with the facts rather than above the action.
   */
  note?: string
  /** Extra classes on the card itself — a host that wants it to fill a column. */
  className?: string
  /**
   * Read the card's PDF here rather than in the app's reader — the concept
   * popup's pages pass this, so the document stacks on top of the page the
   * card is on (`PdfLinkButton`'s `onRead`).
   */
  onReadPdf?: (doc: PdfReaderDoc) => void
  /**
   * Makes the title the page's action-menu trigger, underlined to say so —
   * a resource page read on its own, the way the popup's title is.
   */
  titleAction?: WikiTitleAction
}

export function ResourceMetaCard({
  meta,
  compact,
  note,
  className,
  onReadPdf,
  titleAction,
}: ResourceMetaCardProps) {
  // A cover that fails to load drops its column entirely — no empty gutter.
  const [coverFailed, setCoverFailed] = useState(false)
  // Standards pages name the same body as both author and publisher — say it once.
  const publisher = meta.publisher === meta.author ? undefined : meta.publisher
  // Reads left to right like a citation, with the identifiers last.
  const facts = [
    meta.edition && `${meta.edition} ed.`,
    meta.year,
    publisher,
    meta.code,
    meta.isbn && `ISBN ${meta.isbn}`,
  ].filter((f): f is string => Boolean(f))
  const heading = compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'

  return (
    <div
      className={cn(
        // Three shape decisions worth keeping:
        //
        // An outline on the ground, never a fill (style guide §13.1): the
        // hairline is the card.
        // `w-full` — the card spans its column, the same width as the syllabus
        // card under it and the text below. Sized to its content, it stopped
        // short of the pane's edge at an arbitrary place and read as a bug.
        // `items-center` — the jacket is usually the taller column, so anchoring
        // the text to the top of it left the card bottom-heavy with dead space.
        'not-prose flex w-full items-center gap-4 rounded-[18px] border border-border bg-ground text-foreground',
        compact ? 'mb-3 p-3' : 'mb-4 p-4',
        className,
      )}
    >
      {meta.coverImageUrl && !coverFailed && (
        <div className={cn('shrink-0', compact ? 'w-20' : 'w-24 sm:w-28')}>
          {/* Natural aspect, never cropped: the real jackets range from 2:3 to
              4:5 and the generated covers are 400×580, so a fixed ratio would
              slice the top off one of them. */}
          <img
            src={meta.coverImageUrl}
            alt={meta.title ? `Cover of ${meta.title}` : 'Cover'}
            className="w-full rounded-md border border-border"
            onError={() => setCoverFailed(true)}
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {meta.type && (
          <p className="mb-1 text-[13px] font-semibold">
            {meta.type}
          </p>
        )}
        {meta.title && (
          <h2 className={cn('font-semibold leading-snug tracking-tight', heading)}>
            {titleAction ? (
              <button
                ref={titleAction.ref}
                type="button"
                data-play-menu-trigger
                onClick={titleAction.onToggle}
                aria-haspopup="menu"
                aria-expanded={titleAction.open}
                aria-label={titleAction.label}
                className="action-title-underline text-left"
              >
                {meta.title}
              </button>
            ) : meta.title}
          </h2>
        )}
        {meta.author && (
          <p className="mt-0.5 text-sm leading-snug">{meta.author}</p>
        )}

        {facts.length > 0 && (
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {facts.map(fact => (
              <li
                key={fact}
                className="rounded-full border border-border px-2 py-0.5 text-[13px] leading-5"
              >
                {fact}
              </li>
            ))}
          </ul>
        )}

        {note && (
          <p className="mt-2 text-[13px] leading-relaxed">{note}</p>
        )}

        <ResourceCopyAction meta={meta} onReadPdf={onReadPdf} className="mt-3 self-start" />
      </div>
    </div>
  )
}

/** The filled button (style guide §13.7's Practice button): the text colour, 52px, the full width. */
const MAIN_ACTION = 'inline-flex h-[52px] min-h-0 w-full items-center justify-center gap-2 rounded-full border-0 bg-foreground px-5 text-[17px] font-bold text-background shadow-none hover:bg-foreground/90 hover:text-background [&_svg]:text-background'

/**
 * The one way to get hold of the source: *Read PDF* when its link is a PDF,
 * the *Get a copy* menu for a book found by its ISBN, else a plain out-link.
 * Drawn by this card and by the resource page's reference card.
 *
 * A source document that is a PDF is *read*, here, in the same reader every
 * other PDF in the app opens in, rather than handed to a browser tab the
 * reader then has to find their way back from. Every PDF a resource page
 * links is on a publisher the proxy serves (`examPdf.test.ts` holds the vault
 * to it), so the button never offers a download instead. A non-PDF link — a
 * library catalogue, a publisher's shop page — stays an ordinary out-link.
 */
export function ResourceCopyAction({
  meta,
  onReadPdf,
  main = false,
  className: given,
}: {
  meta: ResourceMeta
  onReadPdf?: (doc: PdfReaderDoc) => void
  /** The screen's one filled button, the width of the page: a resource page's. */
  main?: boolean
  className?: string
}) {
  if (!meta.getCopyUrl) return null
  const className = main ? cn(MAIN_ACTION, given) : given
  const isPdf = isPdfSource(meta)
  // A link to a web page says where it goes: "View on ClimateData.ca".
  const site = copySiteName(meta)
  const copyLabel = isPdf ? 'Read PDF' : site ? `View on ${site}` : 'Get a copy'
  return (
    // A control, not fine print: getting hold of the source is the one
    // action this card offers, so it takes the same shape as every other
    // PDF button in the app — a thumb-sized filled target with the file
    // type spelled out — rather than a text link the eye slides past.
    //
    // A PDF is read in the app (`PdfLinkButton`); everything else — a
    // library catalogue, a publisher's shop page — is a link out, and
    // says so. A book found by its ISBN has several places to look, so
    // its button opens a menu of them instead of picking one.
    isPdf ? (
      <PdfLinkButton
        url={meta.getCopyUrl}
        label={copyLabel}
        title={meta.title ?? 'Source document'}
        subtitle={[meta.author, meta.year].filter(Boolean).join(' · ') || undefined}
        onRead={onReadPdf}
        icon={FileText}
        // The label already says PDF — a chip saying it again reads "Read PDF PDF".
        chip={false}
        ariaLabel={`Read ${meta.title ?? 'this resource'} (PDF)`}
        className={main ? className : cn('border-[1.5px] border-foreground bg-ground', className)}
      />
    ) : meta.copySources && meta.copySources.length > 0 ? (
      <GetCopyMenu
        sources={meta.copySources}
        isbn={meta.isbn}
        title={meta.title}
        className={className}
      />
    ) : (
      <a
        href={meta.getCopyUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={site ? `View ${meta.title ?? 'this resource'} on ${site}` : `Get a copy of ${meta.title ?? 'this resource'}`}
        title={copyLabel}
        // One line, whatever the address: a host like ccir-ccrra.org broke at
        // its hyphen and stood the button two lines tall. Too long for the
        // width, it ends in an ellipsis and the title holds the whole name.
        className={cn('inline-flex min-h-[44px] min-w-0 max-w-full items-center whitespace-nowrap gap-2 rounded-full border-[1.5px] border-foreground bg-ground px-4 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', className)}
      >
        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
        <span className="min-w-0 truncate">{copyLabel}</span>
      </a>
    )
  )
}
