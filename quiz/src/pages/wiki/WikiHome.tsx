// Study Guides' home (docs/redesign-spec.md §6, Phase E). The exam list that
// stood here is the exam switcher's now: the page leads with the exam in focus
// and the way to the reader's others, then the guides that belong to no exam,
// the Resources shelf and the six credentials. The full ladder, with the
// in-development exams folded, is Add an exam. The exam switcher's Browse all
// exams opens it on All exams (`?exams=all`): every exam's study guide, opened
// without adding it.

import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import type { Back } from '@/hooks/useBack'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Compass, Microscope } from 'lucide-react'
import { RESEARCH_TAB_ENABLED } from '@/lib/featureFlags'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { buildWikiIndex, bundledWikiIndex, type WikiIndexItem } from '@/lib/wikiIndex'
import { requirementDisplayName, wikiRoute } from '@/lib/wikiRoutes'
import { TRACKS } from '@/data/tracks'
import { GENERAL_GUIDES } from '@/data/examGuides'
import { ExamDateMeta, ExamRow, ExamRowMeta } from '@/components/ExamRow'
import { ListPanel, ListRow } from '@/components/ui/ListPanel'
import { useWikiPage } from '@/hooks/useWikiPage'
import { StudyGuidesPageListRow } from '@/components/wiki/StudyGuidesPageRow'
import { KnowledgeGraphListRow } from '@/components/wiki/KnowledgeGraphRow'
import { useExamProgress } from '@/contexts/examProgress'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { computeExamReadiness } from '@/lib/readiness'
import { examStatus } from '@/lib/examStatus'
import { useWikiPageHead } from '@/hooks/useWikiPageHead'
import { useExamSwitcher } from '@/stores/examSwitcher'
import { AddExamPanel, examScopeFrom } from '@/components/switcher/ExamScope'
import { relevantCredentials } from '@/lib/relevantCredentials'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'

const AllExamsList = lazy(() => import('@/components/switcher/AllExamsList'))

/** The credentials, in the order the page lists them. */
const CREDENTIALS = ['ASA', 'FSA', 'ACAS', 'FCAS', 'ACIA', 'FCIA']

function formatTargetDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
}

function SectionHeading({ children }: { children: string }) {
  return <h2 className="mb-2 px-1 text-[15px] font-bold">{children}</h2>
}

const ALL_EXAMS_UP: Back = {
  label: 'Study Guides',
  to: '/wiki',
  fromTrail: true,
  go: () => {},
  onLinkClick: () => {},
}

export default function WikiHome() {
  const { loading } = useWikiSyllabus()
  const { setPageRefs, setExamId, setHeaderBack } = useWikiPage()
  useWikiPageHead('hub', '')
  const { targetDates, selectedTrack } = useExamProgress()
  const { records: masteryRecords } = useConceptMastery()
  const openAt = useConceptPopup(s => s.openAt)
  const { active, activeKey, exams, loading: examsLoading } = useExamInFocus()
  const openSwitcher = useExamSwitcher(s => s.open)
  const [searchParams] = useSearchParams()
  const scope = examScopeFrom(searchParams)
  // All exams' way up to Study Guides: in the phone's top row, beside the title on a wide screen.
  // A plain link, since the two are one page to the history (a query apart).
  useEffect(() => {
    setHeaderBack(scope === 'all' ? ALL_EXAMS_UP : null)
  }, [scope, setHeaderBack])
  // Seeded from the bundle, so the Resources row's count is there on the first frame.
  const [index, setIndex] = useState<WikiIndexItem[]>(() => bundledWikiIndex() ?? [])

  useEffect(() => {
    setPageRefs([])
    setExamId(null)
  }, [setPageRefs, setExamId])

  useEffect(() => {
    buildWikiIndex().then(setIndex).catch(() => setIndex([]))
  }, [])

  const resourceCount = useMemo(() => index.filter(i => i.category === 'document').length, [index])

  // The exam in focus, as the one row that opens its study guide: when it is
  // sat, and how much of its syllabus is covered (`computeExamReadiness`).
  const focus = useMemo(() => {
    if (!active || !activeKey || !active.fileName) return null
    const readiness = computeExamReadiness(active, masteryRecords.filter(r => r.exam_id === activeKey), new Date())
    return {
      name: requirementDisplayName(active.fileName),
      to: wikiRoute({ kind: 'exam', name: active.fileName }),
      status: examStatus(activeKey, active.examId),
      targetDate: targetDates[activeKey] ?? null,
      pct: readiness.counts.total > 0 ? Math.round(readiness.overallPct) : null,
    }
  }, [active, activeKey, masteryRecords, targetDates])

  // Only the credentials whose route takes one of the reader's exams (or the
  // one chosen on Your path); the rest behind one row.
  const [allCredentials, setAllCredentials] = useState(false)
  const credentials = useMemo(() => {
    const tracks = CREDENTIALS.map(key => TRACKS.find(t => t.key === key)).filter(
      (t): t is (typeof TRACKS)[number] => t != null && t.conceptPage != null,
    )
    return relevantCredentials(tracks, exams.map(e => wikiExamIdToProgressKey(e.examId)), selectedTrack)
  }, [exams, selectedTrack])
  const shownCredentials = allCredentials ? [...credentials.shown, ...credentials.hidden] : credentials.shown

  return (
    // One column at one width, so every group lines up on both edges.
    <div className="mx-auto w-full max-w-xl space-y-8">
      <header className="flex items-center gap-1">
        {scope === 'all' && (
          <Link
            to="/wiki"
            aria-label="Back to Study Guides"
            className="-ml-3 flex max-lg:hidden h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
          </Link>
        )}
        <h1 className="truncate text-2xl font-bold tracking-tight">{scope === 'all' ? 'All exams' : 'Study Guides'}</h1>
      </header>

      {/* The exam in focus, and the way to the others; or every exam. */}
      {scope === 'all' ? (
        <section aria-label="All exams">
          <Suspense fallback={<p className="text-[15px]">Loading exams…</p>}>
            <AllExamsList target="guide" />
          </Suspense>
        </section>
      ) : (
      <section aria-label="Your exam" data-testid="study-guides-exam">
        <SectionHeading>Your exam</SectionHeading>
        {loading || examsLoading ? (
          <p className="text-[15px]">Loading exams…</p>
        ) : exams.length === 0 ? (
          <AddExamPanel testId="study-guides-add-exam" browseTo="/wiki?exams=all" />
        ) : (
          // The exam in focus and the way to the others, as one card.
          <ListPanel>
            {focus && active && activeKey && (
              <ExamRow
                examKey={activeKey}
                title={focus.name}
                topic={active.examTopic}
                status={focus.status}
                to={focus.to}
                tourId={activeKey === 'P' ? 'exam-p' : undefined}
                meta={(
                  <ExamRowMeta
                    items={[
                      focus.targetDate && <ExamDateMeta>Exam: {formatTargetDate(focus.targetDate)}</ExamDateMeta>,
                      focus.pct !== null && `${focus.pct}% of the syllabus`,
                    ]}
                  />
                )}
              />
            )}
            <ListRow
              onClick={() => openSwitcher()}
              data-testid="study-guides-your-exams"
              icon
              title="Your exams"
              trailing={<span className="text-[15px] tabular-nums">{exams.length}</span>}
            />
          </ListPanel>
        )}
      </section>
      )}

      {/* The guides that belong to no single exam, and the tab's other page. */}
      <section>
        <SectionHeading>Explore</SectionHeading>
        <ListPanel>
          {GENERAL_GUIDES.map(guide => (
            <ListRow
              key={guide.ref.path ?? guide.title}
              onClick={() => openAt([guide.ref], 0, '/wiki')}
              icon
              leading={<Compass className="h-[22px] w-[22px] shrink-0" aria-hidden />}
              title={guide.title}
            />
          ))}
          <StudyGuidesPageListRow page="resources" count={resourceCount} />
          {/* Every concept and the links between them, with the reader's levels (docs/knowledge-graph.md). */}
          <KnowledgeGraphListRow records={masteryRecords} exam={active ?? null} />
          {/* The flag-gated Research tab (docs/research-ai-disabled.md): its way in, when it is on. */}
          {RESEARCH_TAB_ENABLED && (
            <ListRow
              to="/research"
              icon
              leading={<Microscope className="h-[22px] w-[22px] shrink-0" aria-hidden />}
              title="Research"
            />
          )}
        </ListPanel>
      </section>

      {/* The credentials: each opens its page, whose route lists what it requires. */}
      <section>
        <SectionHeading>Credentials</SectionHeading>
        <ListPanel>
          {shownCredentials.map(track => (
            <ListRow
              key={track.key}
              onClick={() => openAt([{ kind: 'concept', name: track.conceptPage! }], 0, '/wiki')}
              data-testid={`credential-${track.key}`}
              icon
              title={track.label}
              subtitle={track.fullName ?? undefined}
            />
          ))}
          {/* The rest, as the list's last row rather than a card of its own. */}
          {!allCredentials && credentials.hidden.length > 0 && (
            <ListRow
              onClick={() => setAllCredentials(true)}
              data-testid="credentials-show-all"
              icon
              title={`Show ${credentials.hidden.length} more`}
            />
          )}
        </ListPanel>
      </section>
    </div>
  )
}
