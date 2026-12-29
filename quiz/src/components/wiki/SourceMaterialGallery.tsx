import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { MultiSelectDropdown } from '@/components/MultiSelectDropdown'
import { buildWikiIndex, bundledWikiIndex, type WikiIndexItem } from '@/lib/wikiIndex'
import { wikiRoute, type WikiEntryRef } from '@/lib/wikiRoutes'
import { ResourceCardBody } from '@/components/wiki/ResourceCard'
import { RESOURCE_CARD, RESOURCE_GRID } from '@/components/wiki/resourceCardClasses'
import { AddedCount, DroppedToggle } from '@/components/wiki/VintageChanges'
import {
  RESOURCE_FACET_LABEL,
  emptyResourceFacets,
  filterResources,
  resourceFacetOptions,
  toggleResourceFacet,
  type ResourceFacet,
  type ResourceFacetSelection,
} from '@/lib/resourceFilters'
import { syllabusEditions } from '@/data/syllabusVintages'
import { cn } from '@/lib/utils'
import { useFlipList } from '@/hooks/useFlipList'
import {
  filterSourcesByObjectives,
  objectiveFilterOptions,
  sourceEntryRef,
  sourceMaterialShelf,
  type SourceMaterialEntry,
  type SyllabusObjective,
} from '@/lib/sourceMaterial'

// The exam study guides' source-material list, rendered as the same shelf of
// resource cards the Resources page shows (`ResourceCard.tsx`)
// rather than a collapsed callout of bare links. Each card carries the reading
// assignment the syllabus gives for that source.
//
// Above the shelf sit the Resources page's own filters — **Publisher**,
// **Year** and **Vintage** (which edition of this exam's syllabus, with what it
// added marked and what it dropped put back on request, `sourceMaterialShelf`)
// — less the Exam strip, since the page is one exam. Beside them, a
// **Learning objective** filter narrows the shelf to the sources read for the
// objectives chosen (any of them) — on Exam 5, the readings for one reserving
// task rather than the whole shelf. The codes come off each reading assignment
// and the names off the page's own objectives (`objectiveFilterOptions`); a page
// whose two numberings don't agree gets no such filter rather than a half-named
// one, and a page can switch it off (`%%objective-filter: off%%`, Exam 6C).

export interface SourceMaterialGalleryProps {
  entries: SourceMaterialEntry[]
  /** The page's numbered learning objectives, which name the filter's choices. */
  objectives?: SyllabusObjective[]
  /** The exam the page is the study guide for, as a resource's `exams` name it (`Exam 6C`). */
  exam?: string | null
  /** Click handler shared with the article's wikilinks — see WikiArticle. */
  onOpen: (ref: WikiEntryRef, event: React.MouseEvent<HTMLAnchorElement>) => void
}

const NO_OBJECTIVES: SyllabusObjective[] = []
const DROPDOWN_FACETS: readonly ResourceFacet[] = ['publisher', 'year']

const EMPTY_TITLE: Partial<Record<ResourceFacet, string>> = {
  publisher: 'None of these resources names its publisher',
  year: 'None of these resources names its year',
}

interface ShelfChoice {
  codes: ReadonlySet<string>
  facets: ResourceFacetSelection
  vintage: string | null
  showDropped: boolean
}

function noChoice(): ShelfChoice {
  return { codes: new Set(), facets: emptyResourceFacets(), vintage: null, showDropped: false }
}

export function SourceMaterialGallery({ entries, objectives = NO_OBJECTIVES, exam = null, onOpen }: SourceMaterialGalleryProps) {
  // Seeded from the bundle, as the Resources page is, so the shelf's
  // filters are there on the first frame.
  const [index, setIndex] = useState<WikiIndexItem[]>(() => bundledWikiIndex() ?? [])
  // The choice belongs to the shelf it was made on: a page change that keeps
  // this component mounted hands it new entries, and A1 on one exam is not A1
  // on the next — so a choice made against other entries reads as none.
  const [made, setMade] = useState<{ entries: SourceMaterialEntry[]; choice: ShelfChoice }>(
    () => ({ entries, choice: noChoice() }),
  )
  const choice = made.entries === entries ? made.choice : NO_CHOICE
  const update = (next: Partial<ShelfChoice>) => setMade({ entries, choice: { ...choice, ...next } })
  // The readings that stay through a change of filter slide to their new places.
  const galleryRef = useFlipList<HTMLDivElement>(choice)

  useEffect(() => {
    let cancelled = false
    buildWikiIndex()
      .then(items => { if (!cancelled) setIndex(items) })
      .catch(() => { /* keep the bundled index */ })
    return () => { cancelled = true }
  }, [])

  const { shelf, vintage } = useMemo(
    () => sourceMaterialShelf(entries, index, exam, choice.vintage, choice.showDropped, syllabusEditions),
    [entries, index, exam, choice.vintage, choice.showDropped],
  )
  const pool = useMemo(() => shelf.map(e => e.item), [shelf])
  const facetOptions = useMemo(
    () => Object.fromEntries(DROPDOWN_FACETS.map(facet => [facet, resourceFacetOptions(pool, facet, choice.facets)])),
    [pool, choice.facets],
  ) as Record<ResourceFacet, ReturnType<typeof resourceFacetOptions>>
  const objectiveOptions = useMemo(() => objectiveFilterOptions(entries, objectives), [entries, objectives])
  const shown = useMemo(() => {
    const kept = new Set(filterResources(pool, choice.facets))
    const byObjective = new Set(filterSourcesByObjectives(entries, choice.codes))
    return shelf.filter(e => kept.has(e.item) && (choice.codes.size === 0 || (e.source && byObjective.has(e.source))))
  }, [shelf, pool, entries, choice.facets, choice.codes])

  const vintageOptions = useMemo(
    () => (vintage?.editions ?? []).map((edition, i) => ({
      value: edition.label,
      label: edition.label,
      hint: edition.source.title,
      count: vintage!.counts[i],
    })),
    [vintage],
  )

  if (entries.length === 0) return null

  const filtered = choice.codes.size > 0 || DROPDOWN_FACETS.some(f => choice.facets[f].size > 0)
    || choice.vintage !== null || choice.showDropped
  const objectiveCounts = new Map(objectiveOptions.map(o => [o.value, o.count]))

  function toggleCode(code: string) {
    const next = new Set(choice.codes)
    if (next.has(code)) next.delete(code)
    else next.add(code)
    update({ codes: next })
  }

  function chooseVintage(label: string) {
    // The newest edition is the default.
    update({ vintage: vintage?.editions[0]?.label === label ? null : label })
  }

  return (
    <div className="not-prose my-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {DROPDOWN_FACETS.map(facet => {
          const opts = facetOptions[facet]
          const counts = new Map(opts.map(o => [o.value, o.count]))
          return (
            <MultiSelectDropdown
              key={facet}
              label={RESOURCE_FACET_LABEL[facet]}
              options={opts}
              selected={choice.facets[facet]}
              onToggle={value => update({ facets: toggleResourceFacet(choice.facets, facet, value) })}
              getCount={value => counts.get(value) ?? 0}
              emptyTitle={EMPTY_TITLE[facet]}
            />
          )
        })}
        <MultiSelectDropdown
          label="Syllabus edition"
          options={vintageOptions}
          selected={new Set(vintage ? [vintage.edition.label] : [])}
          onToggle={chooseVintage}
          getCount={value => vintageOptions.find(o => o.value === value)?.count ?? 0}
          emptyTitle="No earlier edition of this exam’s syllabus is on file"
          single
        />
        {objectiveOptions.length > 0 && (
          <MultiSelectDropdown
            label="Learning objective"
            options={objectiveOptions}
            selected={choice.codes}
            onToggle={toggleCode}
            getCount={code => objectiveCounts.get(code) ?? 0}
          />
        )}
        {filtered && (
          <button
            type="button"
            onClick={() => update(noChoice())}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden />
            Clear
          </button>
        )}
      </div>
      {/* Only when the edition changed something. */}
      {vintage?.previous && vintage.added.length + vintage.dropped.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2" data-testid="vintage-changes">
          <span className="text-sm text-muted-foreground">Since {vintage.previous.label}</span>
          <AddedCount count={vintage.added.length} />
          <DroppedToggle
            count={vintage.dropped.length}
            active={choice.showDropped}
            onToggle={() => update({ showDropped: !choice.showDropped })}
          />
        </div>
      )}
      {shown.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed px-4 py-10 text-center">
          <p className="text-sm text-muted-foreground">No resources match these filters.</p>
          <button
            type="button"
            onClick={() => update(noChoice())}
            className="rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent"
          >
            Clear filters
          </button>
        </div>
      )}
      <div ref={galleryRef} className={cn('source-material-gallery', RESOURCE_GRID)}>
        {shown.map(({ item, change, source }) => {
          const meta = item.path ? item : undefined
          // A reading with a resource page opens that page, whatever its link
          // calls it — a bare `[[OSFI MCT]]` would otherwise look in Concepts/.
          // One only another edition assigns opens its resource page, if any.
          const ref: WikiEntryRef | null = source
            ? sourceEntryRef(source, meta?.path)
            : meta ? { kind: 'resource', name: item.name } : null
          const title = item.title ?? source?.label ?? item.name
          const card = (
            <ResourceCardBody
              item={item}
              title={title}
              change={change}
              edition={vintage?.edition.label}
              reading={source?.detail}
            />
          )
          const key = `${item.path || 'stub'}:${item.name}`
          if (!ref) return <div key={key} data-flip={key} className={RESOURCE_CARD}>{card}</div>
          return (
            <a
              key={key}
              data-flip={key}
              href={wikiRoute(ref)}
              data-wikiref={`${ref.kind}:${ref.name.toLowerCase()}`}
              className={cn(
                RESOURCE_CARD,
                'source-card no-underline transition-colors hover:border-foreground active:border-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              )}
              onClick={e => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                onOpen(ref, e)
              }}
            >
              {card}
            </a>
          )
        })}
      </div>
    </div>
  )
}

const NO_CHOICE: ShelfChoice = noChoice()
