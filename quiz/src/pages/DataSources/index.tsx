import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import bank from 'virtual:assumption-bank'
import { ChevronLeft, ChevronRight, ExternalLink, Plus, X } from 'lucide-react'
import { CheckMark } from '@/components/CheckMark'
import { GROUND, OUTLINE_CARD, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { ConceptPopup } from '@/components/wiki/ConceptPopup'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useFlipList } from '@/hooks/useFlipList'
import { HeaderBack } from '@/components/nav/Places'
import { backLabel, useBack, usePageLabel } from '@/hooks/useBack'
import { usePageHead } from '@/hooks/usePageHead'
import { useCoworkLibrary } from '@/hooks/useCoworkLibrary'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { DATA_SOURCES_HEAD } from '@/lib/seoHead'
import { installWikiBundle } from '@/lib/wikiBundle'
import { TOOLS, toolBySlug, toolPath } from '@/lib/tools'
import { inkChip } from '@/components/ui/ink'
import { MultiSelectDropdown } from '@/components/MultiSelectDropdown'
import { BottomSheet } from '@/components/tools/ValueSheet'
import { CatalogueDetail } from '@/components/datasources/CatalogueDetail'
import { CoworkTopBar, type TopBarPlace } from '@/components/cowork/CoworkTopBar'
import { EntityLogo } from '@/components/cowork/EntityLogo'
import { LibraryPill } from '@/components/cowork/LibraryPill'
import { entityById, resourceEntryRef, type SourceEntity, type SourceResource } from '@/lib/coworkSources'
import { COWORK_ENTITIES, COWORK_RESOURCES } from '@/data/coworkSources'
import { cn } from '@/lib/utils'
import {
  buildCatalogue,
  detailKicker,
  detailValue,
  filterCatalogue,
  groupCatalogue,
  itemSubtitle,
  needOptions,
  publisherOptions,
  publisherShelf,
  readCatalogueFilters,
  regionOptions,
  setsOfResource,
  typeOptions,
  withCatalogueParam,
  type CatalogueFilters,
  type CatalogueItem,
} from '@/lib/dataCatalogue'
import { DATA_SOURCES_ROUTE, legacySectionPath, publisherPath } from '@/lib/dataSources'
import { ToolPage } from '@/pages/Tools'
// Registers the sample source documents as virtual vault files, which is what
// lets them open in the same popup viewer as a real wiki page. Imported for
// the side effect, once, before anything tries to read one.
import '@/lib/coworkContent'

/**
 * **Data Sources** (`/data-sources`) — what a model can take from a published
 * document, as **one catalogue** (`lib/dataCatalogue.ts`):
 *
 *   value     a figure from the Assumptions Bank, with the page it was read from
 *   table     a document the app reads as data
 *   document  everything else a publisher issued
 *
 * every one a row of the same shape, filed under what a model needs it for
 * (trend, development, expenses…). The frame never changes: the needs, the
 * filters and the list stay where they are, a filter only changes the rows,
 * and a row opens beside the list (a sheet over it on a narrow screen). The
 * filters and the open item ride the address, so Back and a shared link keep
 * them.
 *
 *   /data-sources/<publisher>   the same catalogue, narrowed to one publisher
 *   /data-sources/<table>       one table, drawn by the Tools tab's `ToolPage`
 *
 * **There is no second reader.** A document opens in `ConceptPopup` — the
 * same split pane the study guide reads a concept in. The sample documents are
 * registered as virtual vault files (`lib/coworkContent.ts`) so that stays
 * true. See `docs/cowork.md`.
 */

const toolName = (slug: string) => toolBySlug(slug)?.name ?? null

/** Every item, built once: the bank and the source catalogue are build-time facts. */
const ITEMS: CatalogueItem[] = buildCatalogue(COWORK_ENTITIES, COWORK_RESOURCES, bank, toolName)

/** What the search bar can go to besides the publishers and documents: each table's page, and each value. */
const PLACES: TopBarPlace[] = [
  ...TOOLS.filter(t => t.area === 'data').map(t => ({ name: t.name, subtitle: t.answers, to: toolPath(t), kind: 'table' as const })),
  ...ITEMS.filter(i => i.type === 'value').map(i => ({
    name: i.name,
    subtitle: [i.value, itemSubtitle(i)].filter(Boolean).join(' · '),
    to: `${DATA_SOURCES_ROUTE}?item=${encodeURIComponent(i.id)}`,
    kind: 'bank' as const,
  })),
]

/** Open a resource page — the document a set of values was read from — in the popup. */
async function openVaultResource(name: string) {
  const { default: bundle } = await import('virtual:wiki-content')
  installWikiBundle(bundle)
  useConceptPopup.getState().openAt([{ kind: 'resource', name }], 0, null, null, null, { walk: 'corpus' })
}

/** How many of the documents filed under no need the full list shows before folding the rest. */
const FOLD_AT = 6

/**
 * A filter chip in the redesign's shape (style guide §13.8, the Tools tabs):
 * 38px, outlined in the text colour, solid when on, words in the one text colour.
 */
function chip(on: boolean, className?: string): string {
  return inkChip(on, cn('h-[38px] text-[15px] border-[1.5px] border-foreground', !on && 'text-foreground enabled:hover:bg-foreground/5', className))
}

const WIDE = '(min-width: 1024px)'

/** Whether the detail has room beside the list (`lg`). Below it, an item opens in a sheet. */
function useWide(): boolean {
  return useSyncExternalStore(
    notify => {
      const query = window.matchMedia(WIDE)
      query.addEventListener('change', notify)
      return () => query.removeEventListener('change', notify)
    },
    () => window.matchMedia(WIDE).matches,
    () => true,
  )
}

export default function DataSources() {
  const { id } = useParams()
  const { search } = useLocation()

  // A table is a tool's page, with its own bar and breadcrumb.
  const table = id ? toolBySlug(id) : undefined
  if (table && table.area === 'data') {
    return (
      <div className="min-w-0">
        <ToolPage slug={id!} />
        <ConceptPopup />
      </div>
    )
  }

  // A section the page had before it was one catalogue.
  const legacy = id ? legacySectionPath(id, search) : null
  if (legacy) return <Navigate to={legacy} replace />
  // A publisher the catalogue doesn't list.
  if (id && !entityById(COWORK_ENTITIES, id)) return <Navigate to={DATA_SOURCES_ROUTE} replace />

  return <Catalogue entityId={id ?? null} />
}

function Catalogue({ entityId }: { entityId: string | null }) {
  usePageHead(DATA_SOURCES_HEAD)
  const [params, setParams] = useSearchParams()
  // The rows that stay through a change of filter slide to their new places. Opening a row filters nothing.
  const listRef = useFlipList<HTMLDivElement>(withoutItem(params))
  const navigate = useNavigate()
  const wide = useWide()
  const openPopup = useConceptPopup(s => s.openAt)
  const popupOpen = useConceptPopup(s => s.open)
  const library = useCoworkLibrary()

  /**
   * Open a document in the popup viewer. The walk handed to the popup is
   * every *openable* document in the catalogue, so Previous / Next steps
   * through the corpus rather than dead-ending on the one that was clicked.
   */
  const openResource = useCallback(
    (resource: SourceResource) => {
      const refs = COWORK_RESOURCES.map(r => ({ resource: r, ref: resourceEntryRef(r) })).filter(
        (x): x is { resource: SourceResource; ref: NonNullable<ReturnType<typeof resourceEntryRef>> } => x.ref !== null,
      )
      const index = refs.findIndex(x => x.resource.id === resource.id)
      if (index < 0) return
      // `walk: 'corpus'` drops the footer's syllabus-filter picker: these are
      // documents, not a slice of an exam (see `hooks/useConceptPopup.ts`).
      openPopup(refs.map(x => x.ref), index, null, undefined, undefined, { walk: 'corpus' })
    },
    [openPopup],
  )

  const entity = useMemo(() => (entityId ? entityById(COWORK_ENTITIES, entityId) : null), [entityId])

  // A publisher's way back leads to the page the reader came from (a
  // workflow's source step, a search), and up to the catalogue for one who
  // landed here — `hooks/useBack.ts`. The catalogue's own leads back to the
  // page left, and up to Tools, whose foot row opens it.
  const back = useBack(entity ? { to: DATA_SOURCES_ROUTE, label: 'Data Sources' } : { to: '/tools', label: 'Tools' })
  usePageLabel(entity?.name ?? 'Data Sources')

  const libraryOnly = params.get('library') === '1'
  const libraryCount = library.entityIds.length + library.resourceIds.length
  const filters = useMemo<CatalogueFilters>(
    () => ({
      ...readCatalogueFilters(params, entityId),
      ...(libraryOnly ? { library: { entityIds: library.entityIds, resourceIds: library.resourceIds } } : {}),
    }),
    [params, entityId, libraryOnly, library.entityIds, library.resourceIds],
  )

  const shown = useMemo(() => filterCatalogue(ITEMS, filters), [filters])
  const groups = useMemo(() => groupCatalogue(shown, filters.need), [shown, filters.need])
  const needs = useMemo(() => needOptions(ITEMS, filters), [filters])
  const types = useMemo(() => typeOptions(ITEMS, filters), [filters])
  const regions = useMemo(() => regionOptions(ITEMS, filters), [filters])
  const publishers = useMemo(() => publisherOptions(ITEMS, filters), [filters])
  const shelf = useMemo(() => (entity ? [] : publisherShelf(ITEMS, filters)), [entity, filters])
  const everything = useMemo(() => filterCatalogue(ITEMS, filters, 'need').length, [filters])

  const choose = useCallback(
    (key: string, value: string | boolean | null) => setParams(withCatalogueParam(params, key, value), { replace: true }),
    [params, setParams],
  )

  // A publisher is an address of its own, so choosing one is a move the
  // browser's Back undoes; every other filter rewrites the query in place.
  const choosePublisher = useCallback(
    (id: string | null) => {
      const query = withCatalogueParam(withCatalogueParam(params, 'item', null), 'publisher', null).toString()
      navigate(`${id ? publisherPath(id) : DATA_SOURCES_ROUTE}${query ? `?${query}` : ''}`)
    },
    [params, navigate],
  )

  // The open item: the one the address names, and on a wide screen the first
  // of the list when it names none, so the panel beside the list is never empty.
  const itemId = params.get('item')
  const named = itemId ? ITEMS.find(i => i.id === itemId || i.rows.some(r => r.id === itemId)) ?? null : null
  const selected = named ?? (wide ? groups[0]?.items[0] ?? null : null)

  // With every type on the list, the documents that answer no need are a long
  // tail under the values and tables: the list shows the first few, and one
  // row leads to all of them.
  const folded = (group: { need: string | null; items: CatalogueItem[] }) =>
    !filters.type && !filters.need && group.need === null && group.items.length > FOLD_AT && group.items[0]!.type === 'document'

  const setTitle = filters.set ? bank.find(s => s.id === filters.set)?.title ?? null : null

  const detail = selected ? (
    <CatalogueDetail
      item={selected}
      sets={selected.resource && selected.type !== 'value' ? setsOfResource(selected.resource, bank) : []}
      toolName={selected.resource?.tool ? toolName(selected.resource.tool.slug) : null}
      inLibrary={selected.resource ? library.resourceIds.includes(selected.resource.id) : false}
      onToggleLibrary={() => selected.resource && library.toggleResource(selected.resource)}
      onRead={
        selected.resource && resourceEntryRef(selected.resource)
          ? () => openResource(selected.resource!)
          : selected.set
            ? () => void openVaultResource(selected.set!.source)
            : null
      }
      onShowSet={id => setParams(withCatalogueParam(withCatalogueParam(params, 'set', id), 'type', 'value'), { replace: true })}
    />
  ) : null

  const backLink = entity ? (
    <Link
      to={back.to}
      state={RESTORE_SCROLL}
      onClick={back.onLinkClick}
      aria-label={backLabel(back)}
      title={backLabel(back)}
      className="-ml-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5"
    >
      <ChevronLeft className="h-5 w-5" />
    </Link>
  ) : null

  return (
    <div className={cn('min-h-screen', GROUND)}>
      <CoworkTopBar
        placeholder="Search values, tables and documents"
        pageTitle={entity?.name ?? null}
        pageIcon={entity ? <EntityLogo entity={entity} size="md" /> : undefined}
        backLink={backLink}
        entityId={entityId}
        onOpenResource={openResource}
        places={PLACES}
      />

      <div
        className="mx-auto w-full max-w-5xl space-y-5 px-4 py-6 sm:px-6"
        style={popupOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}
      >
        {entity ? (
          <PublisherHeader entity={entity} />
        ) : (
          <header className="space-y-1">
            <div className="flex items-center gap-1">
              <HeaderBack back={back} restoreScroll testId="data-sources-back" />
              <h1 className="text-display font-bold tracking-tight">Data Sources</h1>
            </div>
            <p className="max-w-xl text-[15px] text-foreground">
              Published values and tables to put in a model, each with the page it was read from.
            </p>
          </header>
        )}

        <section aria-label="What the model needs" className="space-y-2">
          <h2 className="text-[15px] font-bold text-foreground">What does the model need?</h2>
          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" data-testid="catalogue-needs">
            <button type="button" onClick={() => choose('need', null)} aria-pressed={!filters.need} className={chip(!filters.need)}>
              Everything <span className="font-normal tabular-nums">{everything}</span>
            </button>
            {needs.map(n => (
              <button
                key={n.value}
                type="button"
                disabled={n.count === 0 && filters.need !== n.value}
                onClick={() => choose('need', filters.need === n.value ? null : n.value)}
                aria-pressed={filters.need === n.value}
                className={chip(filters.need === n.value)}
                data-testid={`catalogue-need-${n.value}`}
              >
                {n.label} <span className="font-normal tabular-nums">{n.count}</span>
              </button>
            ))}
          </div>
        </section>

        {shelf.length > 0 && <PublisherShelf shelf={shelf} onChoose={choosePublisher} />}

        <div className="flex flex-wrap items-center gap-2 border-y border-border py-2" data-testid="catalogue-filters">
          <div role="group" aria-label="Type" className="inline-flex gap-0.5 rounded-full border-[1.5px] border-foreground p-0.5">
            <button type="button" onClick={() => choose('type', null)} aria-pressed={!filters.type} className={cn(inkChip(!filters.type), 'h-9 px-3.5 text-[15px]', filters.type && 'text-foreground enabled:hover:bg-foreground/5')}>
              All
            </button>
            {types.map(t => (
              <button
                key={t.value}
                type="button"
                onClick={() => choose('type', t.value)}
                aria-pressed={filters.type === t.value}
                className={cn(inkChip(filters.type === t.value), 'h-9 px-3.5 text-[15px]', filters.type !== t.value && 'text-foreground enabled:hover:bg-foreground/5')}
                data-testid={`catalogue-type-${t.value}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <MultiSelectDropdown
            label={filters.region ?? 'Region'}
            options={regions.map(r => ({ value: r.value, label: r.label }))}
            selected={new Set(filters.region ? [filters.region] : [])}
            onToggle={v => choose('region', v === filters.region ? null : v)}
            getCount={v => regions.find(r => r.value === v)?.count ?? 0}
            single
          />
          <MultiSelectDropdown
            label={entity?.short ?? publishers.find(p => p.value === filters.publisher)?.label ?? 'Publisher'}
            options={publishers.map(p => ({ value: p.value, label: p.label }))}
            selected={new Set(filters.publisher ? [filters.publisher] : [])}
            onToggle={v => choosePublisher(v === filters.publisher ? null : v)}
            getCount={v => publishers.find(p => p.value === v)?.count ?? 0}
            single
          />
          <button type="button" onClick={() => choose('ready', !filters.ready)} aria-pressed={filters.ready} className={chip(filters.ready)} data-testid="catalogue-ready">
            Ready to use
          </button>
          {(libraryCount > 0 || libraryOnly) && (
            <LibraryPill
              active={libraryOnly}
              count={libraryCount}
              title="Only the publishers you follow and the documents you added"
              onToggle={() => choose('library', !libraryOnly)}
            />
          )}
          {setTitle && (
            <button
              type="button"
              onClick={() => choose('set', null)}
              className="inline-flex h-[38px] max-w-full items-center gap-1 rounded-full border-[1.5px] border-foreground px-3.5 text-[15px] font-medium text-foreground transition-colors hover:bg-foreground/5"
              data-testid="catalogue-set-filter"
            >
              <span className="truncate">{setTitle}</span>
              <X className="h-4 w-4 shrink-0" aria-label="Show every document" />
            </button>
          )}
          <p className="ml-auto text-[13px] tabular-nums text-foreground" data-testid="catalogue-count">
            {shown.length} of {ITEMS.length}
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start lg:gap-6">
          <div ref={listRef} className="space-y-5">
            {groups.length === 0 && (
              <p className={cn(OUTLINE_TILE, 'border-dashed px-4 py-10 text-center text-[15px]')}>
                Nothing matches these filters.
              </p>
            )}
            {groups.map(group => (
              <section key={group.label} aria-label={group.label} className="space-y-1.5" data-testid="catalogue-group">
                <h2 data-flip={`group:${group.label}`} className="px-1 text-[15px] font-bold text-foreground">{group.label}</h2>
                <ul className={cn(OUTLINE_TILE, 'divide-y divide-border overflow-hidden')}>
                  {(folded(group) ? group.items.slice(0, FOLD_AT) : group.items).map(item => (
                    <CatalogueRow
                      key={item.id}
                      item={item}
                      selected={selected?.id === item.id}
                      onOpen={() => choose('item', item.id)}
                    />
                  ))}
                  {folded(group) && (
                    <li>
                      <button
                        type="button"
                        onClick={() => choose('type', 'document')}
                        className="flex min-h-12 w-full items-center justify-between px-4 py-2.5 text-left text-[15px] font-semibold text-foreground transition-colors hover:bg-foreground/5"
                        data-testid="catalogue-all-documents"
                      >
                        All {types.find(t => t.value === 'document')?.count} documents
                        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
                      </button>
                    </li>
                  )}
                </ul>
              </section>
            ))}
          </div>

          {wide && selected && (
            <aside
              aria-label={selected.name}
              className={cn(OUTLINE_CARD, 'sticky top-20 max-h-[calc(100dvh-6rem)] space-y-4 overflow-y-auto p-5')}
              data-testid="catalogue-panel"
            >
              <header className="space-y-1.5">
                <p className="text-[13px] font-medium text-foreground">{detailKicker(selected)}</p>
                {detailValue(selected) && (
                  <p className="text-4xl font-bold leading-none tracking-tight tabular-nums" data-testid="catalogue-value">{detailValue(selected)}</p>
                )}
                <h2 className="text-[17px] font-semibold leading-snug">{selected.name}</h2>
              </header>
              {detail}
            </aside>
          )}
        </div>
      </div>

      {!wide && named && (
        <BottomSheet title={named.typeLabel} value={detailValue(named) ?? undefined} onClose={() => choose('item', null)}>
          <div className="space-y-1 px-1">
            {/* The sheet's own title is one line, so the name is written out in full here. */}
            <h3 className="text-[17px] font-semibold leading-snug">{named.name}</h3>
            <p className="text-[13px] font-medium text-foreground">{detailKicker(named)}</p>
          </div>
          <div className="px-1">{detail}</div>
        </BottomSheet>
      )}

      {/* The one reader. See the note at the top of this file. */}
      <ConceptPopup />
    </div>
  )
}

/** The filters a query holds, less the row open beside the list. */
function withoutItem(params: URLSearchParams): string {
  const rest = new URLSearchParams(params)
  rest.delete('item')
  return rest.toString()
}

/** One item: its publisher's logo, its name over its type, who published it, where and when, and its value. */
function CatalogueRow({ item, selected, onOpen }: { item: CatalogueItem; selected: boolean; onOpen: () => void }) {
  const subtitle = itemSubtitle(item)
  return (
    <li data-flip={item.id}>
      <button
        type="button"
        onClick={onOpen}
        aria-pressed={selected}
        data-sound="open"
        className={cn(
          'flex min-h-[3.75rem] w-full items-center gap-3 px-4 py-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
          selected ? 'ring-[1.5px] ring-inset ring-foreground' : 'hover:bg-foreground/5',
        )}
        data-testid="catalogue-row"
        data-type={item.type}
      >
        {item.entity ? (
          <EntityLogo entity={item.entity} size="md" />
        ) : (
          <span aria-hidden className="h-[34px] w-[34px] shrink-0" />
        )}
        <span className="min-w-0 flex-1">
          <span className={cn('block text-[15px] font-semibold', item.type !== 'document' && !item.ready && 'font-medium')}>{item.name}</span>
          <span className="block text-[13px] text-foreground">
            {item.typeLabel}
            {subtitle ? ' · ' : ''}
            {subtitle}
          </span>
        </span>
        {item.value && (
          <span className={cn('shrink-0 text-right text-[15px] tabular-nums', item.type === 'value' && item.ready ? 'font-bold' : 'font-normal')}>
            {item.value}
          </span>
        )}
        <ChevronRight className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
      </button>
    </li>
  )
}

/** How many publishers the shelf shows before a row opens the rest. */
const SHELF_AT = 8
const SHELF_AT_PHONE = 4

/**
 * Browse by source: every publisher with something under the other filters,
 * as its logo, its short name and how many items it has, most first. A tile
 * opens the publisher's page, the catalogue narrowed to it.
 */
function PublisherShelf({ shelf, onChoose }: { shelf: { entity: SourceEntity; count: number }[]; onChoose: (id: string) => void }) {
  const [open, setOpen] = useState(false)
  const shown = open ? shelf : shelf.slice(0, SHELF_AT)
  return (
    <section aria-label="Publishers" className="space-y-2" data-testid="catalogue-publishers">
      <h2 className="text-[15px] font-bold text-foreground">Who published it?</h2>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {shown.map(({ entity, count }, i) => (
          // A phone shows the first four until the rest are opened, so the list isn't pushed off the screen.
          <li key={entity.id} className={cn(!open && i >= SHELF_AT_PHONE && 'max-sm:hidden')}>
            <button
              type="button"
              onClick={() => onChoose(entity.id)}
              title={entity.name}
              data-sound="open"
              className={cn(OUTLINE_TILE, 'flex w-full items-center gap-2.5 px-2.5 py-2 text-left transition-colors hover:bg-foreground/5')}
              data-testid={`catalogue-publisher-${entity.id}`}
            >
              <EntityLogo entity={entity} size="md" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold">{entity.short}</span>
                <span className="block text-[13px] tabular-nums text-foreground">
                  {count} {count === 1 ? 'item' : 'items'}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {shelf.length > SHELF_AT_PHONE && (
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          className={cn('inline-flex h-9 items-center gap-1 px-1 text-[15px] font-semibold text-foreground hover:underline', shelf.length <= SHELF_AT && 'sm:hidden')}
          data-testid="catalogue-publishers-more"
        >
          {open ? 'Fewer publishers' : `All ${shelf.length} publishers`}
          <ChevronRight className={cn('h-4 w-4 transition-transform', open && '-rotate-90', !open && 'rotate-90')} aria-hidden />
        </button>
      )}
    </section>
  )
}

/** A publisher's own head on its page: who they are, the way to follow them, and their site. */
function PublisherHeader({ entity }: { entity: SourceEntity }) {
  const library = useCoworkLibrary()
  const followed = library.entityIds.includes(entity.id)
  return (
    <header className="space-y-3" data-testid="publisher-header">
      <div className="flex items-center gap-4">
        <EntityLogo entity={entity} size="lg" />
        <div className="min-w-0 flex-1">
          <h1 className="text-display font-bold leading-tight tracking-tight">{entity.name}</h1>
          <p className="mt-0.5 text-[15px] font-medium text-foreground">{entity.jurisdiction}</p>
        </div>
      </div>
      <p className="max-w-2xl text-[15px] leading-relaxed text-foreground">{entity.about}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          // The store holds ids only, so the cascade that drops a publisher's
          // documents is handed the catalogue here — see `hooks/useCoworkLibrary.ts`.
          onClick={() => library.toggleEntity(entity.id, COWORK_RESOURCES)}
          aria-pressed={followed}
          data-sound="press"
          className="inline-flex h-11 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-4 text-[15px] font-semibold text-foreground transition-colors hover:bg-foreground/5"
        >
          {followed ? <CheckMark className="h-4 w-4 text-foreground" /> : <Plus className="h-4 w-4" aria-hidden />}
          {followed ? 'Following' : 'Follow publisher'}
        </button>
        {entity.site && (
          <a
            href={entity.site}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-4 text-[15px] font-semibold text-foreground transition-colors hover:bg-foreground/5"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Publisher’s site
          </a>
        )}
      </div>
    </header>
  )
}
