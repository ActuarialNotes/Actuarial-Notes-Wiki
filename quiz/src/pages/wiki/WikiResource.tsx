import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Loader2 } from 'lucide-react'
import { fetchWikiFile } from '@/lib/github'
import { resourceRepoPath } from '@/lib/resourceFolders'
import { fromSlug, RESOURCES_ROUTE, wikiRoute, type WikiEntryRef } from '@/lib/wikiRoutes'
import { extractWikiLinksFromText } from '@/lib/wikiExtract'
import { useWikiPage } from '@/hooks/useWikiPage'
import { useWikiPageHead } from '@/hooks/useWikiPageHead'
import { useStandalonePage } from '@/hooks/useStandalonePage'
import { WikiArticle } from '@/components/wiki/WikiArticle'
import { ConceptMoreButton } from '@/components/learn/ConceptMoreButton'
import { ResourceReferenceCard } from '@/components/wiki/ResourceReferenceCard'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { backLabel, useBack } from '@/hooks/useBack'
import { extractSyllabusAssignments, parseResourceMeta, RESOURCE_ARTICLE_CLASS, preprocessResourceMarkdown } from '@/lib/resourceMeta'
import { ResourceAssumptionsCard } from '@/components/wiki/ResourceAssumptionsCard'
import { ResourceCopyAction } from '@/components/wiki/ResourceMetaCard'
import { useActionBarHeight } from '@/hooks/useActionBarHeight'

export default function WikiResource() {
  const { slug = '' } = useParams()
  const resourceName = fromSlug(slug)
  const { setPageRefs, setExamId, setHeaderBack } = useWikiPage()
  const navigate = useNavigate()
  const back = useBack({ to: RESOURCES_ROUTE, label: 'All resources' })
  // On a phone it stands in the top row; on a wide screen, above the title.
  useEffect(() => { setHeaderBack(back) }, [back, setHeaderBack])
  const [content, setContent] = useState<string | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  useWikiPageHead('resource', resourceName, status === 'error')

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setContent(null)
    fetchWikiFile(resourceRepoPath(resourceName))
      .then(raw => {
        if (cancelled) return
        setContent(raw)
        setStatus('ready')
      })
      .catch(() => {
        if (cancelled) return
        setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [resourceName])

  const meta = useMemo(() => (content ? parseResourceMeta(content) : null), [content])

  const syllabusAssignments = useMemo(
    () => (content ? extractSyllabusAssignments(content).assignments : []),
    [content],
  )

  const processedContent = useMemo(() => {
    if (!content) return null
    return preprocessResourceMarkdown(content)
  }, [content])

  const pageRefs = useMemo(
    () => (content ? extractWikiLinksFromText(content) : []),
    [content],
  )

  // Read on its own, the page behaves as it does in the popup: a link opens in
  // the popup over the page.
  const resourceEntry = useMemo<WikiEntryRef>(() => ({ kind: 'resource', name: resourceName }), [resourceName])
  const standalonePage = useStandalonePage(resourceEntry, content, pageRefs, resourceRepoPath(resourceName))

  useEffect(() => {
    setExamId(null)
    setPageRefs(pageRefs)
  }, [pageRefs, setExamId, setPageRefs])

  // The foot, as a concept page's Practice: the one way to get the document.
  const footRef = useRef<HTMLDivElement>(null)
  const hasFoot = !!meta?.getCopyUrl
  useActionBarHeight(footRef, hasFoot)

  return (
    <div className="space-y-4">
      {/* Back to the page this reading was opened from — an exam's Source
          Material, a search — or up to the shelf for a reader who landed here. */}
      {/* The concept page's top row, which the reader's header matches: the way
          back, then More — Add to Flashcards and Fact Check. */}
      <div className="-mx-2 -mt-3 flex items-center gap-1">
        <Link
          to={back.to}
          state={RESTORE_SCROLL}
          onClick={back.onLinkClick}
          aria-label={backLabel(back)}
          className="inline-flex h-11 min-w-0 items-center gap-1 rounded-full pl-1 pr-2 text-base font-semibold max-lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-[22px] w-[22px] shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <span className="truncate">{back.label}</span>
        </Link>
        <span className="flex-1" />
        {content !== null && <ConceptMoreButton entry={resourceEntry} content={content} />}
      </div>

      {status === 'loading' && (
        <div className="flex items-center gap-2 text-[15px]">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}
      {status === 'error' && (
        <p className="text-[15px]">Couldn't load {resourceName}.</p>
      )}

      {/* The reference card: what the document is, how to get it, and the
          exams it is a reading for. */}
      {meta && (
        <ResourceReferenceCard
          meta={meta}
          assignments={syllabusAssignments}
          contentName={resourceName}
          onOpen={ref => navigate(wikiRoute(ref))}
        >
          <ResourceAssumptionsCard resource={resourceName} />
        </ResourceReferenceCard>
      )}

      {processedContent !== null && (
        <WikiArticle
          markdown={processedContent}
          className={RESOURCE_ARTICLE_CLASS}
          outlineItems
          sourcePath={resourceRepoPath(resourceName)}
          onWikiLink={standalonePage.onWikiLink}
        />
      )}

      {hasFoot && meta && (
        <div
          ref={footRef}
          className="sticky bottom-0 z-30 -mx-4 -mb-8 !mt-6 border-t border-border bg-ground px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:mx-0 sm:px-0"
        >
          <ResourceCopyAction meta={meta} main />
        </div>
      )}
    </div>
  )
}
