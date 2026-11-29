import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { GroupRow, GroupSurface } from '@/components/ui/GroupedList'
import { ResourceCopyAction } from '@/components/wiki/ResourceMetaCard'
import { SyllabusAssignmentRow } from '@/components/wiki/SyllabusAssignmentRow'
import { resourceFacts, type ResourceMeta, type SyllabusAssignment } from '@/lib/resourceMeta'
import type { PdfReaderDoc } from '@/hooks/usePdfReader'
import type { WikiEntryRef } from '@/lib/wikiRoutes'

/**
 * The top of a resource page, the Reference Card (docs/resource-page-v2.md):
 * what the document is, how to get it, and why a candidate reads it, before
 * anything of its contents.
 *
 * Top to bottom: the cover beside the kind of document, its title and its
 * authors; the one way to get hold of it (`ResourceCopyAction`), the page's
 * one filled button; then one grouped list of the bibliographic facts
 * (`resourceFacts`), with a row for each exam the document is a reading for
 * (`SyllabusAssignmentRow`) at its foot. Its Fact Check is a row of the page's
 * More menu, as a concept's is (docs/redesign-spec.md §7.2).
 *
 * Both surfaces a resource page is read on draw it, the same way: the page
 * route (`WikiResource`) and the concept popup (`ConceptPagePanel`, `compact`).
 * The shelves and the Fact Check panel's *Checked against* list keep
 * `ResourceMetaCard`, which draws a resource as a card among others.
 */
export function ResourceReferenceCard({
  meta,
  assignments,
  contentName,
  onOpen,
  onReadPdf,
  compact,
  children,
  className,
}: {
  meta: ResourceMeta
  assignments: SyllabusAssignment[]
  contentName: string
  /** Open an exam's study guide from its syllabus row. */
  onOpen: (ref: WikiEntryRef) => void
  /** Read the PDF as the popup's next page rather than in the app's reader. */
  onReadPdf?: (doc: PdfReaderDoc) => void
  compact?: boolean
  /** Anything the host adds under the facts (the Assumptions Bank's sets). */
  children?: ReactNode
  className?: string
}) {
  const [coverFailed, setCoverFailed] = useState(false)
  const facts = resourceFacts(meta)
  const title = meta.title ?? contentName

  return (
    <div className={cn('not-prose flex flex-col text-foreground', compact ? 'gap-3' : 'gap-4', className)}>
      <div className="flex items-end gap-4">
        {meta.coverImageUrl && !coverFailed && (
          // Natural aspect, never cropped: the jackets range from 2:3 to 4:5.
          <img
            src={meta.coverImageUrl}
            alt={`Cover of ${title}`}
            className={cn('shrink-0 rounded-md border border-border', compact ? 'w-20' : 'w-24 sm:w-28')}
            onError={() => setCoverFailed(true)}
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {meta.type && <p className="text-[13px] font-semibold">{meta.type}</p>}
          <h2 className={cn('font-bold leading-tight tracking-tight', compact ? 'text-xl' : 'text-[26px] sm:text-[30px]')}>
            {title}
          </h2>
          {meta.author && <p className="text-[15px] leading-snug">{meta.author}</p>}
        </div>
      </div>

      <ResourceCopyAction meta={meta} onReadPdf={onReadPdf} main />

      {(facts.length > 0 || assignments.length > 0) && (
        <GroupSurface>
          {facts.map(f => (
            <GroupRow
              key={f.label}
              label={<span className="font-semibold">{f.label}</span>}
              value={f.value}
              className="min-h-[48px]"
            />
          ))}
          {assignments.map(a => (
            <div key={a.exam}>
              <SyllabusAssignmentRow assignment={a} onOpen={onOpen} compact />
            </div>
          ))}
        </GroupSurface>
      )}

      {children}
    </div>
  )
}
