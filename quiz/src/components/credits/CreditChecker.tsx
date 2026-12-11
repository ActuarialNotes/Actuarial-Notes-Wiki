// The credit checker (roadmap L36), a popup opened from wherever credit comes
// up: the Credential Path page, a requirement's page, Your credits in Settings
// and Add an exam (`stores/creditChecker.ts`). It asks a few questions, each
// only when the answers before it make it matter, and keeps the answer pinned
// at the top: the CIA pathway the reader is on and how many steps it leaves.
// One button at the foot saves everything.
//
// It starts from what the app already knows: every requirement completed in
// `exam_progress`, every credit recorded and the answers given last time
// (`hooks/useExamCredits.ts`). Every rule is `data/examCredits.ts`, in the CIA's
// and the SOA's own words, with its source; the questions and the summary are
// `lib/creditGuide.ts`.

import { useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import { Popup } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { inkChip } from '@/components/ui/ink'
import { CheckMark } from '@/components/CheckMark'
import { ExamProgressContext } from '@/contexts/examProgress'
import { useExamCredits } from '@/hooks/useExamCredits'
import { useExamSwitcher } from '@/stores/examSwitcher'
import { pathwayMatches, type Designation, type PathwayMatch, type VeeId } from '@/data/examCredits'
import { claimFor, heldFrom, requirementName, ruleLabel, VEE_IDS } from '@/lib/examCreditClaims'
import {
  answered,
  asksCandidacy,
  candidateRequirements,
  checklist,
  checklistTally,
  isVee,
  MAIN_DESIGNATIONS,
  OTHER_DESIGNATIONS,
  pathwayClaim,
  pathwayGroups,
  pathwaySkips,
  pathwaySummary,
} from '@/lib/creditGuide'
import { loadCiaPrograms, searchCiaCourses, type AccreditedUniversity, type CiaPrograms } from '@/lib/ciaCourses'
import { cn } from '@/lib/utils'
import { SourceLine, VeeRouteList } from './CreditWays'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** A choice: an outline at rest, so it reads as something to press; solid when on. */
function chip(on: boolean): string {
  return inkChip(on, cn('border', on ? 'border-transparent' : 'border-border text-foreground'))
}

function Question({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h3 className="text-[17px] font-bold">{title}</h3>
      {children}
    </section>
  )
}

function names(list: readonly string[]): string {
  return list.length <= 1 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`
}

function Fold({ label, children, testId }: { label: string; children: React.ReactNode; testId?: string }) {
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

function PathwayCard({ match, courses }: { match: PathwayMatch; courses: { done: number; total: number } | null }) {
  const { rule, remaining } = match
  const skips = pathwaySkips(rule)
  return (
    <li className={cn(OUTLINE_TILE, 'flex flex-col px-4 pt-3')} data-testid="pathway-match">
      <p className="text-[17px] font-bold">Pathway {rule.pathway}</p>
      {skips.length > 0 && <p className="mt-1 text-[15px] leading-snug">Skips {names(skips)}</p>}
      <p className="mt-3 text-sm font-bold">
        {remaining.length === 1 ? '1 step left' : `${remaining.length} steps left`}
      </p>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-[15px] leading-snug">
        {remaining.map(r => (
          <li key={r.name}>
            {r.name}
            {courses && r.name.startsWith('Complete your CIA-accredited university degree') && (
              <span className="block text-sm font-semibold" data-testid="course-tally">
                {courses.done} of {courses.total} mandatory courses ticked
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <Fold label="Details">
          <p className="text-[15px] leading-snug">{rule.eligible}</p>
          {rule.reading && <p className="mt-2 text-sm">How we read it: {rule.reading}</p>}
          <SourceLine source={rule.source} />
        </Fold>
      </div>
    </li>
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

export default function CreditChecker({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const progressCtx = useContext(ExamProgressContext)
  const { record, save, unclaim } = useExamCredits()
  const openSwitcher = useExamSwitcher(s => s.open)
  const progress = useMemo(() => progressCtx?.progress ?? {}, [progressCtx])

  // The answers, as drafts until saved.
  const [designations, setDesignations] = useState<Designation[]>(record.designations)
  const [otherOpen, setOtherOpen] = useState(() => record.designations.some(d => OTHER_DESIGNATIONS.includes(d)))
  const [candidateOf, setCandidateOf] = useState(record.candidateOf)
  const [accredited, setAccredited] = useState(record.accredited)
  const [universityName, setUniversityName] = useState(record.university)
  const [courses, setCourses] = useState(record.courses)
  const [passed, setPassed] = useState<ReadonlySet<string>>(new Set())
  const [note, setNote] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const resultRef = useRef<HTMLElement>(null)

  const [programs, setPrograms] = useState<CiaPrograms | null>(null)
  useEffect(() => {
    if (accredited !== true || programs) return
    let live = true
    loadCiaPrograms().then(d => { if (live) setPrograms(d) }).catch(() => {})
    return () => { live = false }
  }, [accredited, programs])
  const university = programs?.universities.find(u => u.name === universityName) ?? null

  const candidate = asksCandidacy(designations)
  const offered = candidate && candidateOf ? candidateRequirements(candidateOf) : []
  const saved = useMemo(
    () => heldFrom(progress, { credits: record.credits, designations, accredited: candidate && accredited === true }),
    [progress, record.credits, designations, accredited, candidate],
  )
  const held = useMemo(() => ({ ...saved, credits: new Set([...saved.credits, ...passed]) }), [saved, passed])
  const matches = useMemo(() => pathwayMatches(held), [held])
  const summary = pathwaySummary(matches)
  const claim = pathwayClaim(matches, held.credits)
  const tally = university && candidate && accredited ? checklistTally(university, courses) : null

  const dirty =
    passed.size > 0 || claim !== null ||
    designations.join() !== record.designations.join() ||
    candidateOf !== record.candidateOf || accredited !== record.accredited ||
    universityName !== record.university || courses.join() !== record.courses.join()

  function toggleDesignation(d: Designation) {
    setDesignations(prev => (prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]))
  }

  function tapRequirement(id: string) {
    if (saved.credits.has(id)) {
      setNote(n => (n === id ? null : id))
      return
    }
    setPassed(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function onSave() {
    setBusy(true)
    setError(null)
    const ticked = [...passed].filter(id => offered.includes(id))
    const ok = await save({
      answers: { candidateOf, accredited, university: universityName, courses },
      designations,
      passed: ticked.filter(id => !isVee(id)),
      claims: [
        { ids: ticked.filter(isVee), rule: 'own' },
        ...(claim ? [{ ids: claim.ids, rule: claim.rule }] : []),
      ],
    })
    setBusy(false)
    if (ok) onClose()
    else setError("That wasn't saved. Check your connection and try again.")
  }

  const vees = candidate
    ? (offered.length > 0 ? offered.filter(isVee) : [...VEE_IDS]).filter(v => !held.credits.has(v))
    : []
  const noteClaim = note ? claimFor(record, note) : undefined

  return (
    <Popup onClose={onClose} labelledBy={titleId} full className="sm:max-w-xl">
      <div className="flex items-center gap-2" data-testid="credit-checker">
        <h2 id={titleId} className="flex-1 text-[22px] font-bold leading-tight">What your credit counts for</h2>
        <button type="button" onClick={onClose} aria-label="Close" className={cn('-mr-2 flex h-11 w-11 items-center justify-center rounded-full', FOCUS)}>
          <X className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>

      {/* The answer, pinned while the questions scroll under it. */}
      <button
        type="button"
        onClick={() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        className={cn('sticky -top-3 z-20 -mx-5 flex items-center gap-2 border-b border-border bg-ground px-5 py-3 text-left sm:-top-6 sm:-mx-6 sm:px-6', FOCUS)}
        data-testid="credit-summary"
      >
        <span className="min-w-0 flex-1 text-[17px] font-bold">
          {summary ? summary.text : answered({ accredited, candidateOf }, designations) ? 'No pathway yet' : 'Answer below to see your CIA pathway'}
        </span>
        {summary && <ChevronDown className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
      </button>

      <Question title="Which designations do you hold?">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" aria-pressed={designations.length === 0} className={chip(designations.length === 0)} onClick={() => setDesignations([])}>
            None
          </button>
          {MAIN_DESIGNATIONS.map(d => (
            <button key={d} type="button" aria-pressed={designations.includes(d)} className={chip(designations.includes(d))} onClick={() => toggleDesignation(d)}>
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
              <button key={d} type="button" aria-pressed={designations.includes(d)} className={chip(designations.includes(d))} onClick={() => toggleDesignation(d)}>
                {d}
              </button>
            ))}
          </div>
        )}
      </Question>

      {candidate && (
        <Question title="Whose exams are you taking?">
          <div className="flex flex-wrap gap-1.5">
            {(['SOA', 'CAS'] as const).map(b => (
              <button key={b} type="button" aria-pressed={candidateOf === b} className={chip(candidateOf === b)} onClick={() => setCandidateOf(c => (c === b ? null : b))}>
                The {b}'s
              </button>
            ))}
          </div>
        </Question>
      )}

      {offered.length > 0 && (
        <Question title="Which of these have you passed?">
          <div className="flex flex-wrap gap-1.5">
            {offered.map(id => {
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
                  {done && <CheckMark className="h-3.5 w-3.5" />}
                  {requirementName(id)}
                </button>
              )
            })}
          </div>
          {note && (
            <div className={cn(OUTLINE_TILE, 'flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5')} data-testid="held-note">
              <span className="min-w-0 flex-1 text-[15px]">
                {noteClaim
                  ? `${requirementName(note)}: by credit, ${ruleLabel(noteClaim.rule)}.`
                  : `${requirementName(note)}: passed.`}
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
        </Question>
      )}

      {candidate && (
        <Question title="Do you study at, or did you graduate from, a CIA-accredited university?">
          <div className="flex flex-wrap gap-1.5">
            {([true, false] as const).map(v => (
              <button key={String(v)} type="button" aria-pressed={accredited === v} className={chip(accredited === v)} onClick={() => setAccredited(a => (a === v ? null : v))}>
                {v ? 'Yes' : 'No'}
              </button>
            ))}
          </div>
        </Question>
      )}

      {candidate && accredited === true && programs && (
        <CourseChecklist
          data={programs}
          university={university}
          onUniversity={setUniversityName}
          ticked={courses}
          onTicked={setCourses}
        />
      )}

      <section ref={resultRef} className="flex scroll-mt-16 flex-col gap-3" aria-label="Your CIA pathways" data-testid="credit-result">
        {matches.length === 0 ? (
          <p className="text-[15px]" data-testid="no-pathway">None of your answers match a pathway yet.</p>
        ) : pathwayGroups(matches).map(group => (
          <div key={group.designation} className="flex flex-col gap-2">
            <h3 className="text-[17px] font-bold">To the {group.designation}</h3>
            <ul className={cn('grid gap-2.5', group.matches.length > 1 && 'sm:grid-cols-2')}>
              {group.matches.map(m => <PathwayCard key={m.rule.id} match={m} courses={m.rule.id === 'p1-acia' ? tally : null} />)}
            </ul>
          </div>
        ))}
      </section>

      {vees.length > 0 && (
        <section className="flex flex-col">
          <h3 className="mb-1 text-[17px] font-bold">VEEs you don't hold yet</h3>
          {vees.map(v => (
            <Fold key={v} label={`Ways to get ${requirementName(v)}`} testId={`vee-${v}`}>
              <VeeRouteList requirement={v as VeeId} />
            </Fold>
          ))}
        </section>
      )}

      <div className="sticky -bottom-6 z-20 -mx-5 flex flex-col gap-2 border-t border-border bg-ground px-5 pb-6 pt-3 sm:-bottom-6 sm:-mx-6 sm:px-6">
        {error && <p role="alert" className="text-[15px] text-destructive">{error}</p>}
        <Button size="main" className="w-full" disabled={busy || !dirty} onClick={() => void onSave()} data-testid="save-credits">
          Save to my route
        </Button>
      </div>
    </Popup>
  )
}
