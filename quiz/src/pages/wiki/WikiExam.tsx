// Learn's exam page (docs/redesign-spec.md §7.1): the header (subject and
// format, the syllabus bar, the official syllabus and the dates), the row
// about the exam, each learning objective as a card, and the rows at the foot.
//
// What it draws is `lib/examPage.ts`: the page's own markdown, read. The
// figures are `lib/syllabusObjectives.ts`, the ones Today's Syllabus panel
// prints. A pill opens its concept in the reader over this page, as a reading
// and an old `?concept=` link do.

import { AnimatedNumber } from '@/components/AnimatedNumber'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { ChevronDown, ChevronRight, ChevronUp, Loader2 } from 'lucide-react'
import { holdInPlace } from '@/lib/scrollAnchor'
import { sessionStore, takeConceptReturn } from '@/lib/conceptReturn'
import { bundledWikiFile, fetchWikiFile } from '@/lib/github'
import { extractWikiLinksFromText } from '@/lib/wikiExtract'
import { fromSlug, examIdFromFile, examDisplayName, renamedSyllabusPage, wikiRoute, type WikiEntryRef } from '@/lib/wikiRoutes'
import { useWikiPage } from '@/hooks/useWikiPage'
import { useConceptPopup, type OccurrenceRef } from '@/hooks/useConceptPopup'
import { useConceptHighlight } from '@/hooks/useConceptHighlight'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { storedSessionConcepts } from '@/hooks/useTodaySession'
import { examAccentVivid } from '@/lib/examColors'
import { countQuestions, practiceSettings, useQuestionBank } from '@/hooks/usePractice'
import { WikiArticle } from '@/components/wiki/WikiArticle'
import { SourceMaterialGallery } from '@/components/wiki/SourceMaterialGallery'
import { ExamSyllabusButton } from '@/components/wiki/ExamSyllabusButton'
import { ExamSittingInfoButton } from '@/components/wiki/ExamSittingInfoButton'
import { FactCheckDialog } from '@/components/FactCheckBadge'
import { FloatingSearchBack } from '@/components/FloatingSearchBar'
import { FOCUS_DIM, ObjectiveCard, type PillState } from '@/components/learn/ObjectiveCard'
import { PracticeButton } from '@/components/learn/PracticeButton'
import { SyllabusBar } from '@/components/today/TodayTiles'
import { useExamProgress } from '@/contexts/examProgress'
import { useAuth } from '@/hooks/useAuth'
import { useCommunityAccess } from '@/hooks/useCommunityAccess'
import { useProjectsAccess } from '@/hooks/useProjectsAccess'
import { EXAM_GROUPS_PATH } from '@/lib/community/hub'
import { daysBetween, todayISO } from '@/lib/studyPlan'
import CreditWays from '@/components/credits/CreditWays'
import { hasCreditWays } from '@/lib/examCreditClaims'
import { useYourPath } from '@/stores/yourPath'
import { examPageIdFromFile, examProgressKeyFromFile, examQuizTopic } from '@/lib/examMenu'
import { examNoteRows, objectiveOf, objectiveWalk, parseExamPage, stopOf, type ObjectivePill } from '@/lib/examPage'
import { examStatus } from '@/lib/examStatus'
import { FORMULA_SHEET_ROUTE } from '@/lib/formulaSheet'
import { FACT_CHECK_UI_ENABLED } from '@/lib/featureFlags'
import { buildMasteryLookup, resolveConceptState } from '@/lib/conceptMatch'
import { objectivePracticeUrl, questionCountLabel } from '@/lib/practiceLaunch'
import { quizScreenPath } from '@/lib/practiceHome'
import { StickyFoot } from '@/components/ui/StickyFoot'
import questionCounts from 'virtual:question-counts'
import formulaCounts from 'virtual:formula-counts'
import { formatExamLength, formatExamUnits } from '@/lib/quizBankInfo'
import { paceForExam } from '@/lib/quizTiming'
import { computeExamReadiness } from '@/lib/readiness'
import { examPillLabel } from '@/lib/resourceExams'
import { buildObjectiveIndex, isSyllabusConcept } from '@/lib/syllabusChapters'
import { syllabusObjectives } from '@/lib/syllabusObjectives'
import { documentPathsByName, extractSourceMaterial, parseSyllabusObjectives, sourceEntryRef } from '@/lib/sourceMaterial'
import { factCheckBadge } from '@/lib/verification'
import { parseVerification } from '@/lib/verificationParse'
import { buildWikiIndex, isInWikiIndex } from '@/lib/wikiIndex'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { ExamSwitcherButton } from '@/components/switcher/ExamSwitcherButton'
import { Cover } from '@/components/ui/Cover'
import { HeaderBack, PlaceTopRow } from '@/components/nav/Places'
import { useIsMobile } from '@/hooks/useIsMobile'
import { examCoverHue, examCoverMotif } from '@/lib/examCover'
import { addressFocus } from '@/lib/examFocus'
import { useWikiPageHead } from '@/hooks/useWikiPageHead'
import { useBack, usePageLabel } from '@/hooks/useBack'
import type { BackOptions } from '@/lib/navTrail'
import { stripFrontmatter } from '@/lib/wikiMarkdown'
import { cn } from '@/lib/utils'

const EXAM_LIST_ONLY: BackOptions = { only: path => path.split(/[?#]/)[0] === '/wiki' }

/** Which objective was open on an exam's page, so Back from a concept returns to it. */
const OPEN_OBJECTIVE_KEY = 'wiki:exam-objective:'

/** Two names that say the same thing, case, spacing and punctuation aside. */
function sameWords(a: string, b: string): boolean {
  const fold = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '')
  return fold(a) !== '' && fold(a) === fold(b)
}

function readOpenObjective(file: string): number | null {
  try {
    const raw = sessionStorage.getItem(OPEN_OBJECTIVE_KEY + file)
    return raw === null ? null : Number(raw)
  } catch { return null }
}

function saveOpenObjective(file: string, index: number | null) {
  try {
    if (index === null) sessionStorage.removeItem(OPEN_OBJECTIVE_KEY + file)
    else sessionStorage.setItem(OPEN_OBJECTIVE_KEY + file, String(index))
  } catch { /* private window */ }
}

/** A row above the objectives or at the foot of the page: a label that unfolds what it names, in place. */
function FootRow({
  label,
  aside,
  open,
  onToggle,
  children,
}: {
  label: string
  aside?: ReactNode
  open: boolean
  onToggle: () => void
  children: ReactNode
}) {
  const Chevron = open ? ChevronUp : ChevronDown
  return (
    <div className="border-t border-border" data-foot-row={label}>
      <button
        type="button"
        onClick={e => {
          // Opening it closes the row open above: this one stays under the finger.
          holdInPlace(e.currentTarget)
          onToggle()
        }}
        aria-expanded={open}
        className="flex min-h-14 w-full items-center gap-3.5 text-left text-[17px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="min-w-0 flex-1">{label}</span>
        {aside}
        <Chevron className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </button>
      {open && <div className="pb-6">{children}</div>}
    </div>
  )
}

const FOOT_LINK =
  'flex min-h-14 w-full items-center gap-3.5 border-t border-border text-left text-[17px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function WikiExamPage() {
  const { slug = '' } = useParams()
  const [searchParams] = useSearchParams()
  const conceptParam = searchParams.get('concept')
  // A resource to open on arrival — the action menu's Open in Study Guide.
  const resourceParam = searchParams.get('resource')
  const examFileName = fromSlug(slug)
  const { setPageRefs, setExamId, setPageTitle, setPageIcon, setPageTitleBadge, setBackLink, setHeaderBack, setIsInDevelopment, setIsBeta, setGround } = useWikiPage()
  const openAt = useConceptPopup(s => s.openAt)
  // Seeded from the bundle, so the cover is there on the first frame for Study Guides' to open into (`coverMove`).
  const [content, setContent] = useState<string | null>(() => bundledWikiFile(`${examFileName}.md`) ?? null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(content === null ? 'loading' : 'ready')
  useWikiPageHead('exam', examFileName, status === 'error')
  const popupOpenedRef = useRef(false)
  // The scroll is the router's: a new visit opens at the top, Back returns to
  // where the page was left (lib/routeScrollMemory.ts).

  const progressKey = useMemo(() => examProgressKeyFromFile(examFileName), [examFileName])
  const showPath = useYourPath(s => s.show)
  const { user } = useAuth()
  const community = useCommunityAccess()
  const projects = useProjectsAccess()
  const { progress, targetDates, focusId, setFocusId } = useExamProgress()
  // The page's own id (`P-1`, `6C`). An address that names one of the reader's
  // exams puts it in focus; any other exam is a visit, and the focus stays
  // where it was (lib/examFocus.ts).
  const pageId = useMemo(() => examPageIdFromFile(examFileName), [examFileName])
  const { exams: myExams, loading: examsLoading } = useExamInFocus()
  const isMine = addressFocus(pageId, myExams) !== null
  // Once per arrival: an exam added or chosen while this page is open (the
  // switcher's Add an exam) is the focus from then on, so the page must not
  // put its own exam straight back when the focus moves.
  const claimedRef = useRef<string | null>(null)
  useEffect(() => {
    if (examsLoading || !isMine || claimedRef.current === pageId) return
    claimedRef.current = pageId
    if (focusId !== pageId) setFocusId(pageId)
  }, [examsLoading, isMine, focusId, pageId, setFocusId])

  // The wiki exam id (`p-1`, `5-1`, `mas-i`) — how the syllabus link is keyed.
  const wikiExamId = useMemo(() => examIdFromFile(examFileName), [examFileName])

  useEffect(() => {
    let cancelled = false
    const held = bundledWikiFile(`${examFileName}.md`)
    setStatus(held === undefined ? 'loading' : 'ready')
    setContent(held ?? null)
    if (held !== undefined) return
    fetchWikiFile(`${examFileName}.md`)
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
  }, [examFileName])

  const page = useMemo(() => (content ? parseExamPage(content) : null), [content])

  // The Formula sheet row, and no row for an exam with no formulas.
  const formulas = formulaCounts[examFileName] ?? 0

  // The page's own `# ` heading, with the examining-body suffix the vault
  // filenames carry stripped off — "Exam MAS-I", never "Exam MAS-I (CAS)".
  const title = page?.title ? examDisplayName(page.title) : examDisplayName(examFileName)

  // ── The reader's standing ─────────────────────────────────────────────────
  const { syllabi } = useWikiSyllabus()
  const syllabus = useMemo(() => syllabi.find(s => s.fileName === examFileName) ?? null, [syllabi, examFileName])
  const { records: masteryRecords } = useConceptMastery()
  const examRecords = useMemo(
    () => masteryRecords.filter(r => r.exam_id === progressKey),
    [masteryRecords, progressKey],
  )
  const now = useMemo(() => new Date(), [])
  const today = todayISO()
  const readiness = useMemo(
    () => (syllabus ? computeExamReadiness(syllabus, examRecords, now) : null),
    [syllabus, examRecords, now],
  )
  const syllabusPct = readiness && readiness.counts.total > 0 ? Math.round(readiness.overallPct) : 0
  const todayKeys = useMemo(
    () => storedSessionConcepts(user?.id ?? null, progressKey, today),
    [user?.id, progressKey, today],
  )
  const figures = useMemo(
    () => (syllabus && readiness ? syllabusObjectives(syllabus, readiness, examRecords, todayKeys, now) : null),
    [syllabus, readiness, examRecords, todayKeys, now],
  )

  const examState = progress[progressKey] ?? 'not_started'
  const examDate = examState === 'in_progress' ? targetDates[progressKey] : null
  const daysLeft = examDate ? daysBetween(today, examDate) : null

  // The subject, then on a line of its own the paper's size ("30 questions ·
  // 3 hours") where the pace table holds it.
  const bankLabel = examQuizTopic(examFileName)
  const pace = paceForExam(bankLabel)
  // A requirement that isn't an exam (ACIA Module 1, a VEE) often has no topic
  // of its own: its "topic" is its name again, which the title already says.
  const topic = syllabus?.examTopic ?? ''
  const subjectLine = sameWords(topic, title) || sameWords(topic, examFileName) ? '' : topic
  const sizeLine = pace ? [formatExamUnits(pace), formatExamLength(pace.minutes)].join(' · ') : ''

  // ── The objectives ────────────────────────────────────────────────────────
  const [openIndex, setOpenIndex] = useState<number | null>(() => readOpenObjective(examFileName))
  useEffect(() => { setOpenIndex(readOpenObjective(examFileName)) }, [examFileName])
  const toggleObjective = useCallback((i: number) => {
    setOpenIndex(prev => {
      const next = prev === i ? null : i
      saveOpenObjective(examFileName, next)
      return next
    })
  }, [examFileName])

  const openObjective = page && openIndex !== null ? page.objectives[openIndex] ?? null : null
  // This entry of the history is named for what is open on it, so a concept's
  // back control says "General Probability".
  usePageLabel(openObjective?.name ?? title)

  // The resource pages by name, from the wiki index: what tells a reading
  // named `[[OSFI MCT]]` apart from a concept, and a written page from one
  // the syllabus names ahead of it.
  const [documentPaths, setDocumentPaths] = useState<Map<string, string>>(() => new Map())
  const [indexReady, setIndexReady] = useState(false)
  useEffect(() => {
    let cancelled = false
    buildWikiIndex()
      .then(items => {
        if (cancelled) return
        setDocumentPaths(documentPathsByName(items))
        setIndexReady(true)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  // The concept the reader is showing over this page.
  const reading = useConceptPopup(s => {
    const current = s.open && s.sourcePath === `${examFileName}.md` ? s.list[s.index] : undefined
    return current?.kind === 'concept' ? current.name : null
  })
  // …and, on the walk down the pills, which objective's pill it is: a concept
  // two objectives name is a stop under each.
  const walk = useMemo(() => (page ? objectiveWalk(page.objectives) : null), [page])
  const walkOccurrences = useMemo<OccurrenceRef[] | null>(
    () => walk?.stops.map(st => ({ name: st.name, occurrence: st.occurrence })) ?? null,
    [walk],
  )
  const readingObjective = useConceptPopup(s => {
    if (!walk || !s.open || s.occurrences !== walkOccurrences) return null
    return walk.stops[s.occurrenceIndex]?.objective ?? null
  })

  const pillState = useMemo(() => {
    const lookup = buildMasteryLookup(examRecords)
    return (name: string): PillState => ({
      state: resolveConceptState(lookup, { name }, now),
      today: todayKeys.has(name.toLowerCase()),
      missing: indexReady && !isInWikiIndex('concept', name),
      active: reading !== null && reading.toLowerCase() === name.toLowerCase(),
    })
  }, [examRecords, todayKeys, now, indexReady, reading])

  // The bank, for the open objective's Practice button: fetched once an
  // objective is opened, never for a reader who only looks.
  const questions = useQuestionBank(openObjective !== null && bankLabel ? { exam: bankLabel } : null)

  // The page's one filled button, held at its foot (StickyFoot): it opens the
  // practice overlay on the open objective's questions once the bank has
  // counted them, else on the whole exam's; its link (a new tab) is still a
  // quiz on the objective, or the exam's Quiz screen. An exam with no bank has no foot.
  const examCount = bankLabel ? questionCounts[bankLabel.toLowerCase()] ?? 0 : 0
  const practice = useMemo(() => {
    if (!bankLabel) return null
    if (openObjective) {
      const concepts = openObjective.concepts.map(p => p.name)
      const available = countQuestions(questions, { exam: bankLabel, concepts })
      if (available) {
        return (
          <PracticeButton
            to={objectivePracticeUrl(bankLabel, concepts, available, practiceSettings())}
            target={{ title: openObjective.name, exam: bankLabel, concepts, practise: false }}
            aside={questionCountLabel(available)}
          >
            Practice
          </PracticeButton>
        )
      }
    }
    if (!examCount) return null
    return (
      <PracticeButton
        to={quizScreenPath(bankLabel)}
        target={{ title, exam: bankLabel, concepts: [], practise: false }}
        aside={questionCountLabel(examCount)}
      >
        Practice
      </PracticeButton>
    )
  }, [openObjective, bankLabel, questions, examCount, title])

  // ── The reader over this page: readings, and old `?concept=` links ────────
  const pageRefs = useMemo(
    () => (content ? extractWikiLinksFromText(content) : []),
    [content],
  )
  const sourceMaterial = useMemo(
    () => (content ? extractSourceMaterial(stripFrontmatter(content)) : null),
    [content],
  )
  const conceptList = useMemo(
    () => (sourceMaterial ? extractWikiLinksFromText(sourceMaterial.markdown).filter(isSyllabusConcept) : []),
    [sourceMaterial],
  )
  const objectives = useMemo(
    () => (content ? buildObjectiveIndex(content) : null),
    [content],
  )
  // The shelf's Learning objective filter, named from the page's own numbered objectives.
  const shelfObjectives = useMemo(
    () => (sourceMaterial && sourceMaterial.entries.length > 0 && sourceMaterial.objectiveFilter
      ? parseSyllabusObjectives(sourceMaterial.markdown)
      : []),
    [sourceMaterial],
  )

  const resourceRefs = useMemo(() => {
    const seen = new Set<string>()
    const refs: WikiEntryRef[] = []
    // The shelf's readings first, in its order, each as the page its card opens.
    for (const entry of sourceMaterial?.entries ?? []) {
      const ref = sourceEntryRef(entry, documentPaths.get(entry.name.toLowerCase()))
      const key = ref.name.toLowerCase()
      if (ref.kind === 'concept' || seen.has(key)) continue
      seen.add(key)
      refs.push(ref)
    }
    for (const r of pageRefs) {
      if (r.kind === 'resource' || (r.kind === 'concept' && / \([^)]*\d{4}\)$/.test(r.name))) {
        const key = r.name.toLowerCase()
        if (!seen.has(key)) {
          seen.add(key)
          refs.push({ kind: 'resource', name: r.name })
        }
      }
    }
    return refs.length > 0 ? refs : null
  }, [pageRefs, sourceMaterial, documentPaths])

  // A reading opens in the reader on the Source Material walk.
  const openResource = useCallback((ref: WikiEntryRef) => {
    const listed = resourceRefs ?? []
    const at = listed.findIndex(r => r.name.toLowerCase() === ref.name.toLowerCase())
    const resList = at >= 0 ? listed : [{ ...ref, kind: ref.kind === 'concept' ? 'resource' as const : ref.kind }]
    openAt(resList, Math.max(at, 0), `${examFileName}.md`, null, resourceRefs, { initialFilter: 'source-material', fullList: conceptList, objectives })
  }, [conceptList, resourceRefs, examFileName, openAt, objectives])

  // Open a concept on the walk down the pills, at the pill under `objective`
  // (or its first), or on its own when the objectives don't name it.
  const openConcept = useCallback((ref: WikiEntryRef, objective?: number | null) => {
    const stops = walk?.stops ?? []
    const at = stopOf(stops, ref.name, objective)
    if (!walk || at < 0) {
      const idx = conceptList.findIndex(r => r.name.toLowerCase() === ref.name.toLowerCase())
      openAt(idx >= 0 ? conceptList : [ref], Math.max(idx, 0), `${examFileName}.md`, null, resourceRefs, { objectives })
      return
    }
    const name = stops[at].name.toLowerCase()
    const idx = walk.list.findIndex(r => r.name.toLowerCase() === name)
    openAt(walk.list, Math.max(idx, 0), `${examFileName}.md`, null, resourceRefs, {
      objectives: walk.index,
      occurrences: walkOccurrences,
      occurrenceIndex: at,
    })
  }, [walk, walkOccurrences, conceptList, openAt, examFileName, resourceRefs, objectives])

  // A link in a foot row, or a card on the shelf: a reading opens in the
  // reader, a concept goes to its page.
  const onWikiLink = useCallback((ref: WikiEntryRef, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (ref.kind === 'resource' || / \([^)]*\d{4}\)$/.test(ref.name)) {
      e.preventDefault()
      openResource(ref)
      return true
    }
    return false
  }, [openResource])

  const onOpenPill = useCallback((pill: ObjectivePill, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    if (pill.ref.kind !== 'concept' || !isSyllabusConcept(pill.ref)) {
      openResource(pill.ref)
      return
    }
    // A concept opens in the reader over this page, on the walk of the
    // syllabus, at this pill: Next goes on from here, not from where the
    // concept was first named.
    openConcept(pill.ref, openIndex)
  }, [openResource, openConcept, openIndex])

  // The concept the reader is showing over this page: its pill is lit, and the
  // objective that holds it opens as the walk moves on.
  useEffect(() => {
    if (!reading || !page) return
    const key = reading.toLowerCase()
    setOpenIndex(prev => {
      // On the walk down the pills the stop says which objective it is under.
      if (readingObjective !== null) {
        if (readingObjective !== prev) saveOpenObjective(examFileName, readingObjective)
        return readingObjective
      }
      const open = prev !== null ? page.objectives[prev] : undefined
      if (open?.concepts.some(p => p.name.toLowerCase() === key)) return prev
      const at = objectiveOf(page.objectives, reading)
      if (at < 0) return prev
      saveOpenObjective(examFileName, at)
      return at
    })
  }, [reading, readingObjective, page, examFileName])

  // …and the page scrolls to that pill, once for each concept the reader
  // shows. The pill is drawn only when its objective has opened, which is a
  // render after the one that asked for it (and, on arriving by a link, after
  // the page itself has loaded), so the pill is waited for rather than looked
  // for once: looked for once, it was usually not there yet and nothing moved.
  const scrolledTo = useRef<string | null>(null)
  useEffect(() => {
    if (!reading) { scrolledTo.current = null; return }
    const target = `${reading}@${readingObjective ?? ''}`
    if (!page || scrolledTo.current === target) return
    let frame = 0
    let tries = 0
    const look = () => {
      const pill = document.querySelector<HTMLElement>(`[data-pill="${CSS.escape(reading)}"]`)
      if (pill) {
        scrolledTo.current = target
        pill.scrollIntoView({ block: 'start', behavior: 'smooth' })
        // A smooth scroll's end is fixed when it starts, at most the page's
        // height then; on arrival the page is still growing (the objective
        // opening, the reader's room at the foot), so it stopped short. Once
        // the page has settled, the pill is checked and scrolled to again.
        // The check outlives a re-run of this effect (the objective opening is
        // one), and stands down once another concept is being shown.
        for (const ms of [450, 1000]) {
          window.setTimeout(() => {
            if (!pill.isConnected || scrolledTo.current !== target) return
            const margin = parseFloat(getComputedStyle(pill).scrollMarginTop) || 0
            if (Math.abs(pill.getBoundingClientRect().top - margin) > 24) {
              pill.scrollIntoView({ block: 'start', behavior: 'smooth' })
            }
          }, ms)
        }
      } else if (++tries < 60) {
        frame = requestAnimationFrame(look)
      }
    }
    frame = requestAnimationFrame(look)
    return () => cancelAnimationFrame(frame)
  }, [reading, readingObjective, page, openIndex])

  // Reset the opened flag whenever the exam or the requested concept changes.
  useEffect(() => {
    popupOpenedRef.current = false
  }, [examFileName, conceptParam, resourceParam])

  // An old link with `?concept=`: its objective opens, and the concept opens
  // in the reader over the page.
  useEffect(() => {
    if (!conceptParam || !page || popupOpenedRef.current) return
    popupOpenedRef.current = true
    const at = objectiveOf(page.objectives, conceptParam)
    if (at >= 0) {
      setOpenIndex(at)
      saveOpenObjective(examFileName, at)
    }
    openConcept({ kind: 'concept', name: conceptParam }, at >= 0 ? at : null)
  }, [conceptParam, page, examFileName, openConcept])

  // Back from a concept's own page: the concept goes back in the reader over
  // this page, its objective open and its pill lit (lib/conceptReturn.ts).
  const { pathname, key: entryKey } = useLocation()
  const returnTaken = useRef<string | null>(null)
  useEffect(() => {
    if (!page || returnTaken.current === entryKey) return
    returnTaken.current = entryKey
    const concept = takeConceptReturn(sessionStore(), pathname)
    if (!concept || conceptParam) return
    const at = objectiveOf(page.objectives, concept)
    if (at < 0) return
    popupOpenedRef.current = true
    setOpenIndex(at)
    saveOpenObjective(examFileName, at)
    openConcept({ kind: 'concept', name: concept }, at)
  }, [page, pathname, entryKey, conceptParam, examFileName, openConcept])

  // Likewise with `?resource=`: the reading opens in the reader over its study guide.
  useEffect(() => {
    if (!resourceParam || pageRefs.length === 0 || popupOpenedRef.current) return
    popupOpenedRef.current = true
    openResource({ kind: 'resource', name: resourceParam })
  }, [resourceParam, pageRefs, openResource])

  // ── The strip above the page ──────────────────────────────────────────────
  // The strip's icon is the exam switcher: this exam's logo and name, and the
  // way to the reader's others.
  const stripLabel = examDisplayName(examFileName)
  const pageIcon = useMemo(
    () => <ExamSwitcherButton examKey={progressKey} label={stripLabel} visiting={isMine ? null : pageId} />,
    [progressKey, stripLabel, isMine, pageId],
  )
  // Always back to the exam list: the browser's Back when the reader came
  // from it (its filters and scroll intact), and up to it from anywhere else.
  const back = useBack({ to: '/wiki', label: 'Study Guides' }, EXAM_LIST_ONLY)
  const backLink = useMemo(() => <FloatingSearchBack back={back} />, [back])
  const phone = useIsMobile(1023)
  // How far along this exam's material is. The page's own id, since 6C and 6U
  // share a progress key and not a status.
  const contentStatus = examStatus(progressKey, examPageIdFromFile(examFileName))

  useEffect(() => {
    setExamId(wikiExamId)
    setPageRefs(pageRefs)
  }, [pageRefs, wikiExamId, setExamId, setPageRefs])

  useEffect(() => {
    setPageTitle(page ? title : null)
    setIsInDevelopment(contentStatus === 'development')
    setIsBeta(contentStatus === 'beta')
    setGround(true)
  }, [page, title, contentStatus, setPageTitle, setIsInDevelopment, setIsBeta, setGround])

  useEffect(() => { setPageIcon(pageIcon) }, [pageIcon, setPageIcon])
  useEffect(() => { setPageTitleBadge(null) }, [setPageTitleBadge])
  useEffect(() => { setBackLink(backLink) }, [backLink, setBackLink])
  useEffect(() => { setHeaderBack(back) }, [back, setHeaderBack])

  // ── The foot rows ─────────────────────────────────────────────────────────
  const [openRow, setOpenRow] = useState<string | null>(null)
  useEffect(() => { setOpenRow(resourceParam ? 'Readings' : null) }, [examFileName, resourceParam])
  const toggleRow = (label: string) => setOpenRow(prev => (prev === label ? null : label))
  const notes = useMemo(() => (page ? examNoteRows(page) : { about: null, foot: [] }), [page])
  const verification = useMemo(() => (content ? parseVerification(content) : null), [content])
  const [showFactCheck, setShowFactCheck] = useState(false)
  const shelfRef = useRef<HTMLDivElement>(null)
  useConceptHighlight(shelfRef, `${examFileName}.md`)

  const partOf = (i: number) => page?.objectives[i]?.part ?? null
  // A pill of the open objective in the reader: everything but it and the
  // line that names it dims, the exam's status line above the page too.
  const focusing = !!reading && openIndex !== null
    && !!page?.objectives[openIndex]?.concepts.some(p => p.name.toLowerCase() === reading.toLowerCase())
  useEffect(() => {
    if (!focusing) return
    const root = document.documentElement
    root.setAttribute('data-concept-focus', '')
    return () => root.removeAttribute('data-concept-focus')
  }, [focusing])
  const dimmed = cn('transition-opacity', focusing && FOCUS_DIM)
  // Today's plan in this exam's colour, even for an exam visited out of focus
  // (the root's tint is the exam in focus's — components/PlanTint.tsx).
  const planColour = progressKey ? examAccentVivid(progressKey) : undefined
  const planTint = planColour ? ({ '--tint': planColour } as React.CSSProperties) : undefined

  return (
    <div className="flex w-full max-w-2xl flex-col text-foreground" data-testid="exam-page" style={planTint}>
      {status === 'loading' && (
        <div className="flex items-center gap-2 text-sm">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading {examDisplayName(examFileName)}…
        </div>
      )}
      {status === 'error' && <p className="text-sm">Couldn't load {examDisplayName(examFileName)}.</p>}

      {page && (
        <>
          {/* On a phone the header is the exam's cover (style guide §14.7): the top row in
              glass, then the title, the syllabus and the two buttons, all over the picture. */}
          {phone ? (
            <Cover
              seed={progressKey}
              motif={examCoverMotif(progressKey)}
              hue={examCoverHue(progressKey)}
              size="short"
              data-testid="exam-cover"
              className={cn('place-cover dark -mt-8 mx-[calc(50%_-_50vw)] gap-[18px] px-5 pb-5 pt-3', dimmed)}
            >
              <PlaceTopRow lead={pageIcon} back={<HeaderBack back={back} restoreScroll />} />
              <header className="flex flex-col gap-[18px] pt-2">
            <div className="flex flex-col gap-1.5">
              <h1 data-focus-title={title} className="text-[30px] font-bold leading-tight tracking-tight">{title}</h1>
              {subjectLine && <p className="text-base">{subjectLine}</p>}
              {sizeLine && <p className="text-base">{sizeLine}</p>}
            </div>

            {isMine && (<div
              role="img"
              aria-label={[
                `${syllabusPct}% of the syllabus covered`,
                examState === 'completed' ? 'passed' : daysLeft !== null && daysLeft >= 0 ? `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left` : null,
              ].filter(Boolean).join(', ')}
              data-testid="exam-syllabus"
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3.5"
            >
              <span className="text-2xl font-bold tabular-nums"><AnimatedNumber value={syllabusPct} />%</span>
              <SyllabusBar pct={syllabusPct} thick />
              <span className="text-[15px] tabular-nums">
                {examState === 'completed'
                  ? 'Passed'
                  : daysLeft !== null && daysLeft >= 0
                    ? `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`
                    : null}
              </span>
            </div>)}

            <div className="cover-actions flex flex-wrap gap-2.5">
              <ExamSyllabusButton examId={wikiExamId} examLabel={title} labelled />
              <ExamSittingInfoButton progressKey={progressKey} wikiExamId={wikiExamId} examLabel={title} labelled />
            </div>
              </header>
            </Cover>
          ) : (
          <header className={cn('flex flex-col gap-[18px] px-1', dimmed)}>
            <div className="flex flex-col gap-1.5">
              <h1 data-focus-title={title} className="text-[30px] font-bold leading-tight tracking-tight">{title}</h1>
              {subjectLine && <p className="text-base">{subjectLine}</p>}
              {sizeLine && <p className="text-base">{sizeLine}</p>}
            </div>

            {isMine && (<div
              role="img"
              aria-label={[
                `${syllabusPct}% of the syllabus covered`,
                examState === 'completed' ? 'passed' : daysLeft !== null && daysLeft >= 0 ? `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left` : null,
              ].filter(Boolean).join(', ')}
              data-testid="exam-syllabus"
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3.5"
            >
              <span className="text-2xl font-bold tabular-nums"><AnimatedNumber value={syllabusPct} />%</span>
              <SyllabusBar pct={syllabusPct} thick />
              <span className="text-[15px] tabular-nums">
                {examState === 'completed'
                  ? 'Passed'
                  : daysLeft !== null && daysLeft >= 0
                    ? `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`
                    : null}
              </span>
            </div>)}

            <div className="cover-actions flex flex-wrap gap-2.5">
              <ExamSyllabusButton examId={wikiExamId} examLabel={title} labelled />
              <ExamSittingInfoButton progressKey={progressKey} wikiExamId={wikiExamId} examLabel={title} labelled />
            </div>
          </header>
          )}

          {/* What the exam is, before what is on it. */}
          {notes.about && (
            <div className={cn('surface-card corner-card mt-6 rounded-[22px] px-4 [&>*:first-child]:border-t-0', dimmed)} data-testid="exam-about">
              <FootRow label={notes.about.title} open={openRow === notes.about.title} onToggle={() => toggleRow(notes.about!.title)}>
                <WikiArticle markdown={notes.about.markdown} onWikiLink={onWikiLink} className="text-foreground" />
              </FootRow>
            </div>
          )}

          <div className="-mx-1 mt-[26px] flex flex-col gap-2.5 sm:mx-0">
            {page.objectives.map((objective, i) => (
              <div key={`${objective.name}-${i}`} className="contents">
                {objective.part && objective.part !== partOf(i - 1) && (
                  <h2 className={cn('px-2 pt-3 text-base font-bold', dimmed)}>{objective.part}</h2>
                )}
                <div className={cn('flex flex-col', focusing && openIndex !== i && dimmed)}>
                <ObjectiveCard
                  objective={objective}
                  focusing={focusing && openIndex === i}
                  figures={figures?.[i] ?? null}
                  open={openIndex === i}
                  onToggle={e => {
                    // Opening a card closes the one open above it; the card
                    // tapped stays where it was rather than sliding up past
                    // the top of the screen.
                    holdInPlace(e.currentTarget.closest('[data-objective]'))
                    toggleObjective(i)
                  }}
                  pillState={pillState}
                  from={wikiExamId}
                  onOpenPill={onOpenPill}
                />
                </div>
              </div>
            ))}
          </div>

          <div className={cn('surface-card corner-card mt-4 flex flex-col rounded-[22px] px-4 [&>*:first-child]:border-t-0', page.objectives.length === 0 && 'mt-6', dimmed)}>
            {sourceMaterial && sourceMaterial.entries.length > 0 && (
              <FootRow
                label="Readings"
                aside={<span className="font-bold tabular-nums">{sourceMaterial.entries.length}</span>}
                open={openRow === 'Readings'}
                onToggle={() => toggleRow('Readings')}
              >
                <div ref={shelfRef} data-source-page={`${examFileName}.md`}>
                  <SourceMaterialGallery
                    entries={sourceMaterial.entries}
                    objectives={shelfObjectives}
                    exam={examPillLabel(examFileName)}
                    onOpen={(ref, e) => {
                      e.preventDefault()
                      if (!onWikiLink(ref, e)) openResource(ref)
                    }}
                  />
                </div>
              </FootRow>
            )}
            {formulas > 0 && (
              <Link to={`${FORMULA_SHEET_ROUTE}/${slug}`} className={FOOT_LINK} data-testid="exam-formula-sheet">
                <span className="min-w-0 flex-1">Formula sheet</span>
                <span className="font-bold tabular-nums">{formulas}</span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            )}
            {notes.foot.map(note => (
              <FootRow key={note.title} label={note.title} open={openRow === note.title} onToggle={() => toggleRow(note.title)}>
                <WikiArticle markdown={note.markdown} onWikiLink={onWikiLink} className="text-foreground" />
              </FootRow>
            ))}
            {/* A VEE or an ACIA module: how it can be credited rather than sat. */}
            {hasCreditWays(progressKey) && (
              <FootRow label="Ways to get credit" open={openRow === 'Ways to get credit'} onToggle={() => toggleRow('Ways to get credit')}>
                <div className="pb-4" data-testid="credit-ways">
                  <CreditWays id={progressKey} />
                  <button type="button" onClick={() => showPath({ kind: 'ways', id: progressKey })} className="mt-3 text-[15px] font-semibold underline underline-offset-2" data-testid="check-what-you-hold">
                    Have it? Add it to Your path
                  </button>
                </div>
              </FootRow>
            )}
            {/* PCPA's second part: the project, which the syllabus page can't be. */}
            {projects && progressKey === 'CAS-PCPA' && (
              <Link to="/project" className={FOOT_LINK}>
                <span className="min-w-0 flex-1">Project</span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            )}
            {/* Where the people sitting it meet: Community's Nearby, groups and the readers on the sitting. */}
            {community && (
              <Link to={EXAM_GROUPS_PATH} className={FOOT_LINK} data-testid="exam-community-groups">
                <span className="min-w-0 flex-1">Actuarial groups near you</span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            )}
            {FACT_CHECK_UI_ENABLED && (
              <button type="button" onClick={() => setShowFactCheck(true)} aria-haspopup="dialog" className={FOOT_LINK}>
                <span className="min-w-0 flex-1">Fact Check</span>
                <span className="text-[15px] font-medium">{factCheckBadge(verification).label}</span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </button>
            )}
          </div>

          {practice && (
            <StickyFoot className="paper-chrome-foot -mx-4 -mb-8 mt-6 px-4 sm:mx-0 sm:px-0" innerClassName="max-w-none" testId="exam-foot">
              {practice}
            </StickyFoot>
          )}

          <FactCheckDialog
            open={showFactCheck}
            onClose={() => setShowFactCheck(false)}
            verification={verification}
            contentPath={`${examFileName}.md`}
            contentName={title}
          />
        </>
      )}
    </div>
  )
}

/**
 * The exam page, or for an address under a requirement's old file name
 * (`/wiki/exam/Exam+VEE-MS+(SOA)`) the same page under its new one.
 */
export default function WikiExam() {
  const { slug = '' } = useParams()
  const location = useLocation()
  const renamed = renamedSyllabusPage(fromSlug(slug))
  if (renamed) return <Navigate to={`${wikiRoute({ kind: 'exam', name: renamed })}${location.search}${location.hash}`} replace />
  return <WikiExamPage />
}
