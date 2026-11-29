import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Group } from '@/components/ui/GroupedList'
import { SyllabusAssignmentRow } from '@/components/wiki/SyllabusAssignmentRow'
import { resourceFacts, type ResourceMeta, type SyllabusAssignment } from '@/lib/resourceMeta'
import type { WikiEntryRef } from '@/lib/wikiRoutes'

/**
 * The top of a resource page, the Reference Card (docs/resource-page-v2.md):
 * what the document is and why a candidate reads it, before anything of its
 * contents.
 *
 * Top to bottom: the cover beside the kind of document, its title and its
 * authors; the bibliographic facts (`resourceFacts`) as one strip of short
 * label-over-value pairs rather than a row each; then **On the syllabus**, a
 * row for each exam the document is a reading for (`SyllabusAssignmentRow`).
 *
 * The way to get hold of the document (`ResourceCopyAction`: Read PDF, or Get
 * a copy) is not drawn here: it is the page's one filled button, at its foot,
 * where a concept page has Practice (the reader's foot in `ConceptPopup`, the
 * sticky foot in `WikiResource`). Its Fact Check is a row of the page's More
 * menu, as a concept's is (docs/redesign-spec.md §7.2).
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
  compact,
  children,
  className,
}: {
  meta: ResourceMeta
  assignments: SyllabusAssignment[]
  contentName: string
  /** Open an exam's study guide from its syllabus row. */
  onOpen: (ref: WikiEntryRef) => void
  compact?: boolean
  /** Anything the host adds under the facts (the Assumptions Bank's sets). */
  children?: ReactNode
  className?: string
}) {
  const [coverFailed, setCoverFailed] = useState(false)
  const facts = resourceFacts(meta)
  const title = meta.title ?? contentName
  const hasCover = !!meta.coverImageUrl && !coverFailed

  return (
    <div className={cn('not-prose flex flex-col text-foreground', compact ? 'gap-5' : 'gap-6', className)}>
      {/* Top-aligned, cover and text both: the cover and the document's kind
          sit at the same place on every page, so stepping Previous / Next
          through resources doesn't move them. Bottom- or centre-aligned, they
          shifted with each title's length and each jacket's aspect. */}
      <div className="flex items-start gap-4">
        {hasCover && (
          // Natural aspect, never cropped: the jackets range from 2:3 to 4:5.
          <img
            src={meta.coverImageUrl}
            alt={`Cover of ${title}`}
            className={cn(
              'shrink-0 rounded-md border border-border',
              compact ? 'w-[88px]' : 'w-28 sm:w-32',
            )}
            onError={() => setCoverFailed(true)}
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {meta.type && <p className="text-[13px] font-semibold">{meta.type}</p>}
          <h2 className={cn('font-bold leading-tight tracking-tight', compact ? 'text-[22px]' : 'text-[26px] sm:text-[30px]')}>
            {title}
          </h2>
          {meta.author && <p className="text-[15px] leading-snug">{meta.author}</p>}
        </div>
      </div>

      {facts.length > 0 && (
        // A strip, not a list: four facts were four 48px rows, most of a phone's
        // first screen, for values a few words long. A long one (a publisher's
        // name, an ISBN) wraps onto the next line of the strip.
        <dl
          data-testid="resource-facts"
          className="flex flex-wrap gap-x-6 gap-y-3 border-y border-border py-3"
        >
          {facts.map(f => (
            <div key={f.label} className="min-w-0">
              <dt className="text-[13px] font-semibold">{f.label}</dt>
              <dd className="text-[15px] leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {assignments.length > 0 && (
        <Group label="On the syllabus">
          {assignments.map(a => (
            <div key={a.exam}>
              <SyllabusAssignmentRow assignment={a} onOpen={onOpen} compact />
            </div>
          ))}
        </Group>
      )}

      {children}
    </div>
  )
}
