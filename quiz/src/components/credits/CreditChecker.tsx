// The credit checker, drawn as the route finder (roadmap L36): a popup opened
// from wherever credit comes up (the Credential Path page, a requirement's
// page, Your credits in Settings, Add an exam and Your route on You;
// `stores/creditChecker.ts`). It asks one question a screen: where the reader
// is starting, whose exams they have taken (one society or both) and which
// they have passed, retired exams too, the field they want to work in and
// where, and ends on a suggested route with a second option. Every pathway is
// a screen of its own, for a reader who would rather read them all.
//
// It starts from what the app already knows: every requirement completed in
// `exam_progress`, every credit recorded and the answers given last time
// (`hooks/useExamCredits.ts`); with answers saved it opens on the result. The
// questions, routes and ranking are `lib/routeFinder.ts`; every rule is
// `data/examCredits.ts` and `data/retiredExams.ts`, in the societies' words,
// with its source. One button on the result saves everything.

import { useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import { Popup } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { inkChip } from '@/components/ui/ink'
import { CheckMark } from '@/components/CheckMark'
import { ExamProgressContext } from '@/contexts/examProgress'
import { useExamCredits } from '@/hooks/useExamCredits'
import { useExamSwitcher } from '@/stores/examSwitcher'
import { pathwayMatches, type Designation, type VeeId } from '@/data/examCredits'
import { RETIRED_EXAMS, retiredCredits } from '@/data/retiredExams'
import {
  claimFor,
  heldFrom,
  requirementName,
  ruleLabel,
  VEE_IDS,
  type FieldId,
  type Region,
  type Society,
  type StartMode,
} from '@/lib/examCreditClaims'
import { checklist, checklistTally, isVee, MAIN_DESIGNATIONS, OTHER_DESIGNATIONS, pathwayClaim } from '@/lib/creditGuide'
import {
  allPathways,
  FIELDS,
  passedGroups,
  questionSteps,
  REGIONS,
  retiredGroups,
  retiredOutcome,
  routeReason,
  SOCIETY_OPTIONS,
  START_OPTIONS,
  stepsLeft,
  suggestRoutes,
  type FinderStep,
  type Route,
} from '@/lib/routeFinder'
import { loadCiaPrograms, searchCiaCourses, type AccreditedUniversity, type CiaPrograms } from '@/lib/ciaCourses'
import { cn } from '@/lib/utils'
import { SourceLine, VeeRouteList } from './CreditWays'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** A choice: an outline at rest, so it reads as something to press; solid when on. */
function chip(on: boolean): string {
  return inkChip(on, cn('border', on ? 'border-transparent' : 'border-border text-foreground'))
}

/** A full-width answer: an outlined row, solid when chosen. */
function optionRow(on: boolean): string {
  return cn(
    'flex min-h-14 w-full items-center gap-3 rounded-[16px] border px-4 py-3 text-left transition-colors',
    FOCUS,
    on ? 'border-transparent bg-pick text-pick-foreground' : 'border-border hover:border-foreground',
  )
}

const LABEL = 'text-[13px] font-bold uppercase tracking-[0.06em]'

function Question({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h3 className="text-[17px] font-bold">{title}</h3>
      {children}
    </section>
  )
}

function Fold({ label, children, testId }: { label: string; children: ReactNode; testId?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-t border-border" data-testid={testId}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className={cn('flex min-h-11 w-full items-center gap-2 text-left text-[15px] font-semibold', FOCUS)}
      >
        <span className="flex-1">{label}</span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>
      {open && <div className="pb-3">{children}</div>}
    </div>
  )
}

/** A screen's heading and the line under it. The heading names the popup. */
function Heading({ id, title, sub }: { id: string; title: string; sub?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h2 id={id} className="text-[26px] font-extrabold leading-tight tracking-[-0.01em]">{title}</h2>
      {sub && <p className="text-[15px] leading-snug text-muted-foreground">{sub}</p>}
    </div>
  )
}

function Ring() {
  return <span className="h-5 w-5 shrink-0 rounded-full border-2 border-muted-foreground" aria-hidden="true" />
}

/** A route's steps, ticked where they are done. */
function StepList({ route, courses }: { route: Route; courses: { done: number; total: number } | null }) {
  return (
    <ul className="flex flex-col" data-testid="route-steps">
      {route.steps.map(step => (
        <li key={step.key} className="flex min-h-11 items-center gap-3 border-t border-border py-2 first:border-t-0">
          {step.done ? <CheckMark className="h-5 w-5 shrink-0" /> : <Ring />}
          <span className={cn('min-w-0 flex-1 text-[15px] leading-snug', step.done && 'text-muted-foreground')}>
            {step.name}
            {courses && step.name.startsWith('Complete your CIA-accredited university degree') && (
              <span className="block text-sm font-semibold text-foreground" data-testid="course-tally">
                {courses.done} of {courses.total} mandatory courses ticked
              </span>
            )}
          </span>
          <span className="sr-only">{step.done ? 'Done' : 'To do'}</span>
        </li>
      ))}
    </ul>
  )
}

/** Pick an accredited university, then tick its mandatory courses. */
function CourseChecklist({
  data, university, onUniversity, ticked, onTicked,
}: {
  data: CiaPrograms
  university: AccreditedUniversity | null
  onUniversity: (name: string | null) => void
  ticked: string[]
  onTicked: (next: string[]) => void
}) {
  const [query, setQuery] = useState('')
  const shown = useMemo(() => {
    if (!university || !query.trim()) return null
    const hits = searchCiaCourses({ ...data, universities: [university] }, query).courses
    return new Set(hits.map(h => h.row))
  }, [data, university, query])

  if (!university) {
    return (
      <Question title="Which university?">
        <ul className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border px-4')} data-testid="university-list">
          {data.universities.map(u => (
            <li key={u.name}>
              <button type="button" onClick={() => onUniversity(u.name)} className={cn('min-h-12 w-full py-2 text-left text-[15px] font-medium', FOCUS)}>
                {u.name}
              </button>
            </li>
          ))}
        </ul>
        <p className="text-sm">
          <a href={data.source.url} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-2">{data.source.label}</a>
          , read {data.source.read}
        </p>
      </Question>
    )
  }

  const lines = checklist(university)
  const tally = checklistTally(university, ticked)
  const set = new Set(ticked)
  const toggle = (key: string) => onTicked(set.has(key) ? ticked.filter(k => k !== key) : [...ticked, key])
  return (
    <Question title="Which mandatory courses have you done?">
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 text-[15px]"><span className="font-semibold">{university.name}</span>: {tally.done} of {tally.total}</p>
        <button type="button" onClick={() => onUniversity(null)} className={cn('text-[15px] font-semibold underline underline-offset-2', FOCUS)}>
          Change
        </button>
      </div>
      {tally.total > 12 && (
        <label className={cn(OUTLINE_TILE, 'flex h-11 items-center gap-2 px-3')}>
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Find a course"
            aria-label="Find a course"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none"
          />
        </label>
      )}
      <ul className={cn(OUTLINE_TILE, 'flex flex-col px-4')} data-testid="course-checklist">
        {lines.map((line, i) => {
          if (line.kind !== 'course') {
            if (shown) return null
            return (
              <li key={`h-${i}`} className="pb-1 pt-3 text-sm font-bold">
                {line.kind === 'section' ? line.label : line.text}
              </li>
            )
          }
          if (shown && !shown.has(line.row)) return null
          const on = set.has(line.key)
          return (
            <li key={line.key} className="border-t border-border first:border-t-0">
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(line.key)}
                className={cn('flex min-h-12 w-full items-center gap-3 py-2 text-left', FOCUS)}
              >
                {on
                  ? <CheckMark className="h-5 w-5 shrink-0" />
                  : <span className="h-5 w-5 shrink-0 rounded-full border-[1.5px] border-foreground" aria-hidden="true" />}
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block text-[15px] font-semibold">{line.row.number.join(' / ')}</span>
                  <span className="block text-[15px]">{line.row.title.join(' / ')}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Question>
  )
}

const QUESTION_STEPS: readonly FinderStep[] = ['society', 'passed', 'field', 'region', 'accredited', 'designation']

export default function CreditChecker({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const progressCtx = useContext(ExamProgressContext)
  const { record, save, unclaim } = useExamCredits()
  const openSwitcher = useExamSwitcher(s => s.open)
  const progress = useMemo(() => progressCtx?.progress ?? {}, [progressCtx])

  // The answers, as drafts until saved.
  const [start, setStart] = useState<StartMode | null>(record.start)
  const [societies, setSocieties] = useState<Society[]>(record.societies)
  const [field, setField] = useState<FieldId | null>(record.field)
  const [region, setRegion] = useState<Region | null>(record.region)
  const [designations, setDesignations] = useState<Designation[]>(record.designations)
  const [otherOpen, setOtherOpen] = useState(() => record.designations.some(d => OTHER_DESIGNATIONS.includes(d)))
  const [accredited, setAccredited] = useState(record.accredited)
  const [universityName, setUniversityName] = useState(record.university)
  const [courses, setCourses] = useState(record.courses)
  const [retired, setRetired] = useState<string[]>(record.retired)
  const [passed, setPassed] = useState<ReadonlySet<string>>(new Set())
  const [note, setNote] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Where the reader is: answers saved before open on the result, Back walking the questions.
  const [step, setStep] = useState<FinderStep>(record.start ? 'result' : 'start')
  const [history, setHistory] = useState<FinderStep[]>(() =>
    record.start ? ['start', ...questionSteps(record.start, record.region)] : [])
  const [secondOpen, setSecondOpen] = useState(false)
  const [openPathway, setOpenPathway] = useState<string | null>(null)
  const [filter, setFilter] = useState<'All' | 'SOA' | 'CAS' | 'CIA'>('All')
  const topRef = useRef<HTMLDivElement>(null)
  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }) }, [step])

  const [programs, setPrograms] = useState<CiaPrograms | null>(null)
  useEffect(() => {
    if (accredited !== true || programs) return
    let live = true
    loadCiaPrograms().then(d => { if (live) setPrograms(d) }).catch(() => {})
    return () => { live = false }
  }, [accredited, programs])
  const university = programs?.universities.find(u => u.name === universityName) ?? null

  const byDesignation = start === 'designation'
  const canada = region === 'canada'
  // A designation counts only when the reader starts from one; otherwise it is kept as it was.
  const saved = useMemo(
    () => heldFrom(progress, { credits: record.credits, designations: byDesignation ? designations : [], accredited: !byDesignation && canada && accredited === true }),
    [progress, record.credits, designations, accredited, byDesignation, canada],
  )
  const fromRetired = useMemo(() => retiredCredits(start === 'passed' ? retired : []), [retired, start])
  const held = useMemo(
    () => ({ ...saved, credits: new Set([...saved.credits, ...passed, ...fromRetired.map(c => c.id)]) }),
    [saved, passed, fromRetired],
  )
  const routes = useMemo(
    () => (start ? suggestRoutes({ start, societies, field, region, accredited, designations }, held) : []),
    [start, societies, field, region, accredited, designations, held],
  )
  const [best, second, ...others] = routes
  const claim = canada ? pathwayClaim(pathwayMatches(held), held.credits) : null
  const tally = university && accredited ? checklistTally(university, courses) : null

  const flow = start ? questionSteps(start, region) : []
  const canNext: Partial<Record<FinderStep, boolean>> = {
    society: societies.length > 0,
    passed: true,
    retired: true,
    field: field !== null,
    region: region !== null,
    accredited: accredited !== null,
    designation: designations.length > 0,
  }

  function go(next: FinderStep) {
    setHistory(h => [...h, step])
    setStep(next)
    setNote(null)
  }
  function back() {
    setHistory(h => h.slice(0, -1))
    setStep(history[history.length - 1] ?? 'start')
    setNote(null)
  }
  function next() {
    if (step === 'retired') return back()
    if (!canNext[step]) return
    const i = flow.indexOf(step)
    go(i >= 0 && i < flow.length - 1 ? flow[i + 1] : 'result')
  }
  function begin(mode: StartMode) {
    setStart(mode)
    setHistory(['start'])
    setStep(questionSteps(mode, region)[0])
    setSecondOpen(false)
  }

  function toggle<T>(list: T[], value: T): T[] {
    return list.includes(value) ? list.filter(x => x !== value) : [...list, value]
  }

  function tapRequirement(id: string) {
    if (saved.credits.has(id)) {
      setNote(n => (n === id ? null : id))
      return
    }
    setPassed(prev => {
      const out = new Set(prev)
      if (out.has(id)) out.delete(id)
      else out.add(id)
      return out
    })
  }

  async function onSave() {
    setBusy(true)
    setError(null)
    const offered = new Set(passedGroups(societies).flatMap(g => g.ids))
    const ticked = start === 'passed' ? [...passed].filter(id => offered.has(id)) : []
    const fresh = fromRetired.filter(c => !saved.credits.has(c.id) && !ticked.includes(c.id))
    const rules = [...new Set(fresh.map(c => c.rule))]
    const ok = await save({
      answers: {
        start, societies, field, region,
        retired: start === 'passed' ? retired : record.retired,
        candidateOf: societies.length === 1 ? societies[0] : null,
        accredited, university: universityName, courses,
      },
      designations: byDesignation ? designations : record.designations,
      passed: ticked.filter(id => !isVee(id)),
      claims: [
        { ids: ticked.filter(isVee), rule: 'own' },
        ...rules.map(rule => ({ ids: fresh.filter(c => c.rule === rule).map(c => c.id), rule })),
        ...(claim ? [{ ids: claim.ids, rule: claim.rule }] : []),
      ],
    })
    setBusy(false)
    if (ok) onClose()
    else setError("That wasn't saved. Check your connection and try again.")
  }

  const noteClaim = note ? claimFor(record, note) : undefined
  const bars = step === 'start' || step === 'all' || !start ? [] : [...flow, 'result' as const]
  const at = step === 'retired' ? bars.indexOf('passed') : bars.indexOf(step)
  const openVees = best ? best.steps.filter(s => !s.done && s.id && VEE_IDS.includes(s.id)).map(s => s.id as VeeId) : []
  const lastQuestion = flow[flow.length - 1] === step
  const footLabel = step === 'result' ? 'Save to my route' : step === 'retired' ? 'Done' : lastQuestion ? 'Show my route' : 'Next'
  const showFoot = step === 'result' ? routes.length > 0 || start !== null : QUESTION_STEPS.includes(step) || step === 'retired'
  const retiredTicked = RETIRED_EXAMS.filter(r => retired.includes(r.id))
  const pathways = useMemo(() => allPathways(held), [held])

  return (
    <Popup onClose={onClose} labelledBy={titleId} full className="sm:max-w-xl">
      <div ref={topRef} className="-mt-1 flex items-center gap-3" data-testid="credit-checker">
        {step !== 'start' ? (
          <button type="button" onClick={back} aria-label="Back" className={cn('-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full', FOCUS)} data-testid="finder-back">
            <ChevronLeft className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
          </button>
        ) : null}
        <div className="flex flex-1 gap-1.5" aria-hidden="true">
          {bars.map((b, i) => (
            <span key={`${b}-${i}`} className={cn('h-1 flex-1 rounded-full', i <= at ? 'bg-foreground' : 'bg-border')} />
          ))}
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className={cn('-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full', FOCUS)}>
          <X className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-5" data-testid={`finder-${step}`}>
        {step === 'start' && (
          <>
            <Heading
              id={titleId}
              title="Find your route to a credential"
              sub="A few questions, one at a time. We count what you have passed, retired exams too, and suggest the shortest way to an SOA, CAS or CIA designation."
            />
            <Question title="Where are you starting?">
              {START_OPTIONS.map(o => (
                <button key={o.id} type="button" onClick={() => begin(o.id)} className={optionRow(false)} data-testid={`start-${o.id}`}>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-base font-semibold">{o.title}</span>
                    <span className="text-sm text-muted-foreground">{o.sub}</span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                </button>
              ))}
            </Question>
            <button type="button" onClick={() => go('all')} className={cn('self-start py-2 text-[15px] font-semibold underline underline-offset-4', FOCUS)} data-testid="browse-pathways">
              Browse every pathway instead
            </button>
          </>
        )}

        {step === 'society' && (
          <>
            <Heading id={titleId} title="Whose exams have you taken?" sub="Pick both if you have some of each." />
            <div className="flex flex-col gap-2.5">
              {SOCIETY_OPTIONS.map(o => {
                const on = societies.includes(o.id)
                return (
                  <button key={o.id} type="button" aria-pressed={on} onClick={() => setSocieties(s => toggle(s, o.id))} className={optionRow(on)} data-testid={`society-${o.id}`}>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="text-base font-semibold">{o.title}</span>
                      <span className={cn('text-sm', on ? 'opacity-80' : 'text-muted-foreground')}>{o.sub}</span>
                    </span>
                    {on && <CheckMark className="h-5 w-5 shrink-0" />}
                  </button>
                )
              })}
            </div>
          </>
        )}

        {step === 'passed' && (
          <>
            <Heading id={titleId} title="Which have you passed?" sub="Tick everything you have passed or hold credit for." />
            {passedGroups(societies).map(group => (
              <section key={group.label} className="flex flex-col gap-2.5">
                <h3 className={cn(LABEL, 'text-muted-foreground')}>{group.label}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.ids.map(id => {
                    const done = saved.credits.has(id)
                    const on = done || passed.has(id)
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={on}
                        aria-expanded={done ? note === id : undefined}
                        className={chip(on)}
                        onClick={() => tapRequirement(id)}
                        data-testid={`held-${id}`}
                      >
                        {on && <CheckMark className="h-3.5 w-3.5" />}
                        {requirementName(id)}
                      </button>
                    )
                  })}
                </div>
              </section>
            ))}
            {note && (
              <div className={cn(OUTLINE_TILE, 'flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5')} data-testid="held-note">
                <span className="min-w-0 flex-1 text-[15px]">
                  {noteClaim ? `${requirementName(note)}: by credit, ${ruleLabel(noteClaim.rule)}.` : `${requirementName(note)}: passed.`}
                </span>
                {noteClaim ? (
                  <button type="button" className={cn('text-[15px] font-semibold underline underline-offset-2', FOCUS)} onClick={() => { void unclaim(note); setNote(null) }}>
                    Remove credit
                  </button>
                ) : (
                  <button type="button" className={cn('text-[15px] font-semibold underline underline-offset-2', FOCUS)} onClick={() => { onClose(); openSwitcher() }}>
                    Change in Your exams
                  </button>
                )}
              </div>
            )}
            <button type="button" onClick={() => go('retired')} className={cn(optionRow(false), 'border-dashed')} data-testid="open-retired">
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-semibold">Passed an exam that's been retired?</span>
                <span className="text-sm text-muted-foreground">
                  {retiredTicked.length > 0
                    ? retiredTicked.map(r => `${r.code}: ${retiredOutcome(r)}`).join('; ')
                    : 'MLC, C, Exam S, Exam 4, GIRR and the other exams the societies have replaced'}
                </span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </button>
          </>
        )}

        {step === 'retired' && (
          <>
            <Heading id={titleId} title="Retired exams" sub="Tick the ones you passed. Each says what it counts for today, by the society's transition rules." />
            {retiredGroups(societies).map(group => (
              <section key={group.label} className="flex flex-col gap-2">
                <h3 className="text-[15px] font-bold">{group.label}</h3>
                <ul className={cn(OUTLINE_TILE, 'flex flex-col px-4')}>
                  {group.rows.map(row => {
                    const on = retired.includes(row.id)
                    return (
                      <li key={row.id} className="border-t border-border first:border-t-0">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={on}
                          onClick={() => setRetired(r => toggle(r, row.id))}
                          className={cn('flex min-h-14 w-full items-center gap-3 py-2 text-left', FOCUS)}
                          data-testid={`retired-${row.id}`}
                        >
                          {on ? <CheckMark className="h-5 w-5 shrink-0" /> : <span className="h-5 w-5 shrink-0 rounded-md border-[1.5px] border-foreground" aria-hidden="true" />}
                          <span className="flex min-w-0 flex-1 flex-col">
                            <span className="text-[15px] font-semibold">{row.code}</span>
                            {row.name !== row.code && <span className="text-sm text-muted-foreground">{row.name}</span>}
                          </span>
                          <span className={cn('max-w-[45%] text-right text-sm font-semibold', !on && 'text-muted-foreground')}>{retiredOutcome(row)}</span>
                        </button>
                        {on && (
                          <div className="flex flex-col gap-1.5 pb-3 pl-8 text-sm leading-snug" data-testid="retired-note">
                            <p>{row.current}</p>
                            {row.notes?.map(n => <p key={n} className="text-muted-foreground">{n}</p>)}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
                <SourceLine source={group.source} />
              </section>
            ))}
          </>
        )}

        {step === 'field' && (
          <>
            <Heading
              id={titleId}
              title="What field do you want to work in?"
              sub="The CAS's exams are for property and casualty work. The SOA's cover the other fields, and general insurance too."
            />
            <div className="flex flex-col gap-2.5">
              {FIELDS.map(f => (
                <button key={f.id} type="button" aria-pressed={field === f.id} onClick={() => setField(f.id)} className={optionRow(field === f.id)} data-testid={`field-${f.id}`}>
                  <span className="flex-1 text-base font-semibold">{f.label}</span>
                  {f.society && <span className={cn('text-sm', field === f.id ? 'opacity-80' : 'text-muted-foreground')}>{f.id === 'pc' ? 'CAS or SOA' : 'SOA'}</span>}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'region' && (
          <>
            <Heading
              id={titleId}
              title="Where do you want to work?"
              sub="Only Canada brings in the CIA's pathways. They count SOA and CAS exams, so you can add them later."
            />
            <div className="flex flex-col gap-2.5">
              {REGIONS.map(r => (
                <button key={r.id} type="button" aria-pressed={region === r.id} onClick={() => setRegion(r.id)} className={optionRow(region === r.id)} data-testid={`region-${r.id}`}>
                  <span className="flex-1 text-base font-semibold">{r.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'accredited' && (
          <>
            <Heading
              id={titleId}
              title="Do you study at, or did you graduate from, a CIA-accredited university?"
              sub="The CIA's Pathway 1 is for students and graduates of its accredited programs."
            />
            <div className="flex flex-wrap gap-1.5">
              {([true, false] as const).map(v => (
                <button key={String(v)} type="button" aria-pressed={accredited === v} className={chip(accredited === v)} onClick={() => setAccredited(v)}>
                  {v ? 'Yes' : 'No'}
                </button>
              ))}
            </div>
            {accredited === true && programs && (
              <CourseChecklist data={programs} university={university} onUniversity={setUniversityName} ticked={courses} onTicked={setCourses} />
            )}
          </>
        )}

        {step === 'designation' && (
          <>
            <Heading id={titleId} title="Which designations do you hold?" />
            <div className="flex flex-wrap gap-1.5">
              {MAIN_DESIGNATIONS.map(d => (
                <button key={d} type="button" aria-pressed={designations.includes(d)} className={chip(designations.includes(d))} onClick={() => setDesignations(x => toggle(x, d))}>
                  {d}
                </button>
              ))}
              <button type="button" aria-expanded={otherOpen} className={chip(false)} onClick={() => setOtherOpen(o => !o)}>
                Another society's
                <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', otherOpen && 'rotate-180')} aria-hidden="true" />
              </button>
            </div>
            {otherOpen && (
              <div className="flex flex-wrap gap-1.5">
                {OTHER_DESIGNATIONS.map(d => (
                  <button key={d} type="button" aria-pressed={designations.includes(d)} className={chip(designations.includes(d))} onClick={() => setDesignations(x => toggle(x, d))}>
                    {d}
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {step === 'result' && (
          best ? (
            <>
              <div className="flex flex-col gap-1.5" data-testid="route-best">
                <p className={cn(LABEL, 'text-muted-foreground')}>Suggested for you</p>
                <h2 id={titleId} className="text-[26px] font-extrabold leading-tight tracking-[-0.01em]" data-testid="route-best-title">{best.title}</h2>
                {best.subtitle && <p className="text-[15px]">{best.subtitle}</p>}
                <p className="text-[15px] font-bold" data-testid="route-best-left">{stepsLeft(best.left)}</p>
                <p className="text-[15px] leading-snug text-muted-foreground">{routeReason(best, 0, best, field)}</p>
              </div>
              <div className={cn(OUTLINE_TILE, 'border-foreground px-4 py-1.5')}>
                <StepList route={best} courses={best.rule?.id === 'p1-acia' ? tally : null} />
                {best.rule && (
                  <Fold label="Who it is for">
                    <p className="text-[15px] leading-snug">{best.rule.eligible}</p>
                    {best.rule.reading && <p className="mt-2 text-sm">How we read it: {best.rule.reading}</p>}
                    <SourceLine source={best.rule.source} />
                  </Fold>
                )}
              </div>

              {second && (
                <section className="flex flex-col gap-2.5" data-testid="route-second">
                  <h3 className={cn(LABEL, 'text-muted-foreground')}>A second option</h3>
                  <div className={cn(OUTLINE_TILE, 'px-4 py-3')}>
                    <button type="button" aria-expanded={secondOpen} onClick={() => setSecondOpen(o => !o)} className={cn('flex w-full flex-col gap-1 text-left', FOCUS)}>
                      <span className="flex w-full items-baseline gap-3">
                        <span className="flex-1 text-[17px] font-bold" data-testid="route-second-title">{second.title}</span>
                        <span className="whitespace-nowrap text-sm font-bold">{stepsLeft(second.left)}</span>
                      </span>
                      {second.subtitle && <span className="text-sm">{second.subtitle}</span>}
                      <span className="text-sm leading-snug text-muted-foreground">{routeReason(second, 1, best, field)}</span>
                      <span className="flex items-center gap-1 pt-1 text-sm font-semibold">
                        {secondOpen ? 'Hide its steps' : 'Show its steps'}
                        <ChevronDown className={cn('h-4 w-4 transition-transform', secondOpen && 'rotate-180')} aria-hidden="true" />
                      </span>
                    </button>
                    {secondOpen && <div className="mt-2"><StepList route={second} courses={second.rule?.id === 'p1-acia' ? tally : null} /></div>}
                  </div>
                </section>
              )}

              {others.length > 0 && (
                <section className="flex flex-col gap-2.5" data-testid="route-others">
                  <h3 className={cn(LABEL, 'text-muted-foreground')}>Also open to you</h3>
                  <ul className={cn(OUTLINE_TILE, 'flex flex-col px-4')}>
                    {others.map((r, i) => (
                      <li key={r.id} className="flex items-start gap-3 border-t border-border py-3 first:border-t-0">
                        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span className="text-[15px] font-semibold">{r.title}</span>
                          <span className="text-sm leading-snug text-muted-foreground">{routeReason(r, i + 2, best, field) || r.subtitle}</span>
                        </span>
                        <span className="whitespace-nowrap text-sm font-bold">{stepsLeft(r.left)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {openVees.length > 0 && (
                <section className="flex flex-col">
                  <h3 className="mb-1 text-[17px] font-bold">VEEs you don't hold yet</h3>
                  {openVees.map(v => (
                    <Fold key={v} label={`Ways to get ${requirementName(v)}`} testId={`vee-${v}`}>
                      <VeeRouteList requirement={v} />
                    </Fold>
                  ))}
                </section>
              )}

              <button type="button" onClick={() => go('all')} className={cn('self-start py-2 text-[15px] font-semibold underline underline-offset-4', FOCUS)} data-testid="see-all-pathways">
                See every pathway
              </button>
            </>
          ) : (
            <>
              <Heading
                id={titleId}
                title="Nothing more to earn on these answers"
                sub={region === 'canada' ? 'No pathway asks for more than what you hold.' : "Choose Canada for where you want to work to see what the CIA's pathways ask of you."}
              />
              <button type="button" onClick={() => go('all')} className={cn('self-start py-2 text-[15px] font-semibold underline underline-offset-4', FOCUS)} data-testid="see-all-pathways">
                See every pathway
              </button>
            </>
          )
        )}

        {step === 'all' && (
          <>
            <Heading id={titleId} title="Every pathway" sub={start ? 'Fits you is from your answers. Tap one for what it still needs.' : 'Every route to an SOA, CAS or CIA designation.'} />
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'SOA', 'CAS', 'CIA'] as const).map(f => (
                <button key={f} type="button" aria-pressed={filter === f} className={chip(filter === f)} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
            <ul className="flex flex-col gap-2.5" data-testid="pathway-list">
              {pathways.filter(p => filter === 'All' || p.body === filter).map(p => {
                const open = openPathway === p.id
                return (
                  <li key={p.id} className={OUTLINE_TILE} data-testid="pathway-listing">
                    <button type="button" aria-expanded={open} onClick={() => setOpenPathway(open ? null : p.id)} className={cn('flex w-full items-start gap-3 px-4 py-3 text-left', FOCUS)}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border text-[11px] font-extrabold">{p.body}</span>
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-bold">{p.name}</span>
                          {p.fits && <span className="rounded-full bg-pick px-2 py-0.5 text-xs font-semibold text-pick-foreground">Fits you</span>}
                        </span>
                        <span className="text-sm leading-snug text-muted-foreground">{p.who}</span>
                      </span>
                      <ChevronDown className={cn('mt-2.5 h-4 w-4 shrink-0 transition-transform', open && 'rotate-180')} aria-hidden="true" />
                    </button>
                    {open && (
                      <div className="px-4 pb-3 pl-[68px]">
                        <p className={cn(LABEL, 'text-muted-foreground')}>Still required</p>
                        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[15px] leading-snug">
                          {(p.requires.length > 0 ? p.requires : ['Nothing: you hold every requirement']).map(r => <li key={r}>{r}</li>)}
                        </ul>
                        {p.source && <SourceLine source={p.source} />}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>

      {showFoot && (
        <div className="sticky -bottom-6 z-20 -mx-5 flex flex-col gap-2 border-t border-border bg-ground px-5 pb-6 pt-3 sm:-bottom-6 sm:-mx-6 sm:px-6">
          {error && <p role="alert" className="text-[15px] text-destructive">{error}</p>}
          <Button
            size="main"
            className="w-full"
            disabled={step === 'result' ? busy : !canNext[step]}
            onClick={() => (step === 'result' ? void onSave() : next())}
            data-testid={step === 'result' ? 'save-credits' : 'finder-next'}
          >
            {footLabel}
          </Button>
        </div>
      )}
    </Popup>
  )
}
