// Your path (roadmap L36): where the reader is going, what they have done and
// what is left, in one popup. The credential is a card at the top, with how
// much of it is done; Completed lists every requirement passed or held by
// credit (what isn't on the credential under Also done); What's left lists the
// rest, each opening the ways to have it.
//
// Add starts from what the reader did, not from the requirement it is credited
// to: a search over today's requirements, the exams the SOA and CAS have
// retired, VEE courses and designations (`lib/creditSearch.ts`). A result says
// what it counts for before it is picked, and the next screen quotes the rule
// with its source and saves everything it gives.
//
// Choosing the credential is the card's own view; Help me choose hands over to
// the route finder (`CreditChecker`), which reads where the reader starts from
// here. One popup with its views inside it, so nothing stacks a popup on a popup.

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Plus, Search } from 'lucide-react'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { ExamLogo } from '@/components/ExamLogo'
import { CheckMark } from '@/components/CheckMark'
import { useExamProgress } from '@/contexts/examProgress'
import { useExamCredits } from '@/hooks/useExamCredits'
import { TRACKS } from '@/data/tracks'
import { holdsMet, mutualRecognitionFor, type Designation } from '@/data/examCredits'
import { RETIRED_EXAMS, combosWith, type RetiredCombo, type RetiredExam } from '@/data/retiredExams'
import {
  ACIA_PATHWAYS,
  aciaPathway,
  answersOf,
  completedItems,
  completedName,
  credentialLabel,
  credentialSteps,
  doneSet,
  heldFrom,
  pathwayNotes,
  pathwaySteps,
  pathwayWho,
  requirementOrder,
  type CompletedItem,
  type CredentialStep,
} from '@/lib/examCreditClaims'
import {
  DESIGNATION_NAMES,
  entryByKey,
  entryTitle,
  hasWays,
  missingHalf,
  retiredPlan,
  searchCredit,
  waysFor,
  type CreditEntry,
} from '@/lib/creditSearch'
import { isVee, routeHeading } from '@/lib/creditGuide'
import { retiredOutcome } from '@/lib/routeFinder'
import { useCreditChecker } from '@/stores/creditChecker'
import type { YourPathView } from '@/stores/yourPath'
import { cn } from '@/lib/utils'
import { playSound } from '@/lib/soundEngine'
import type { SoundEvent } from '@/lib/soundConfig'
import { SourceLine } from './CreditWays'

type View =
  | YourPathView
  | { kind: 'entry'; key: string }
  | { kind: 'designation'; designation: Designation }

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const ROW = cn('flex min-h-14 w-full items-center gap-3 py-2 text-left', FOCUS)
const LIST = cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border px-4')
const TAG = 'shrink-0 rounded-full border-[1.5px] border-foreground px-2.5 py-0.5 text-[13px] font-semibold'

function HowTag({ how }: { how: CompletedItem['how'] }) {
  return <span className={cn(TAG, how === 'credit' && 'border-dashed')}>{how === 'credit' ? 'By credit' : 'Passed'}</span>
}

function Group({ title, count, children, testId }: { title: string; count?: number; children: ReactNode; testId?: string }) {
  return (
    <section className="flex flex-col gap-2" aria-label={title} data-testid={testId}>
      <h3 className="flex items-baseline justify-between text-[15px] font-bold">
        <span>{title}</span>
        {count !== undefined && <span className="font-medium">{count}</span>}
      </h3>
      {children}
    </section>
  )
}

/** The credential's steps as squares, filled where done. */
function Squares({ steps }: { steps: readonly CredentialStep[] }) {
  return (
    <span className="flex flex-wrap gap-1" aria-hidden="true">
      {steps.map(s => (
        <span key={s.key} className={cn('h-4 w-4 rounded-[4px] border-[1.5px] border-current', !s.done && 'opacity-40', s.done && 'bg-current')} />
      ))}
    </span>
  )
}

function Chevron() {
  return <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
}

/** A result's one line: what it counts for, before it is picked. */
function entryLine(entry: CreditEntry): string {
  switch (entry.kind) {
    case 'requirement': return isVee(entry.id) ? 'Ways to have it' : 'I passed it'
    case 'retired':
    case 'waiver': return rowLine(entry.row)
    case 'route': return `${completedName(entry.route.requirement)}, ${entry.route.body}`
    case 'designation': {
      const mra = mutualRecognitionFor(entry.designation)
      return mra ? `${DESIGNATION_NAMES[entry.designation]}. Fellows: ${mra.to} by mutual recognition` : DESIGNATION_NAMES[entry.designation]
    }
  }
}

/** What a retired exam's or a waiver's row counts for, alone or with the other rows it needs. */
function rowLine(row: RetiredExam): string {
  if (row.grants.length > 0 || row.half) return `Counts for ${retiredOutcome(row)}`
  const combo = combosWith(row.id)[0]
  if (combo) return `Counts for ${combo.grants.map(completedName).join(' and ')} with ${partners(row.id, combo)}`
  return 'No credit by this rule'
}

/** The other rows a combination needs besides this one, by code. */
function partners(rowId: string, combo: RetiredCombo): string {
  const codes = (combo.needs.rows ?? []).filter(id => id !== rowId).map(id => RETIRED_EXAMS.find(r => r.id === id)?.code ?? id)
  return codes.length > 1 ? `${codes.slice(0, -1).join(', ')} and ${codes[codes.length - 1]}` : codes[0]
}

/** The FCAS by mutual recognition, for a designation that has it. */
function MutualRecognitionGroup({ designation }: { designation: Designation }) {
  const mra = mutualRecognitionFor(designation)
  if (!mra) return null
  return (
    <Group title={`${mra.to} by mutual recognition`}>
      <div className={cn(OUTLINE_TILE, 'flex flex-col gap-2 px-4 py-3')} data-testid="path-mutual-recognition">
        <p className="text-[15px] leading-snug">{mra.words}</p>
        <p className="text-[15px] font-semibold">Before admission, an applicant must:</p>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-snug">
          {mra.requires.map(r => <li key={r}>{r}</li>)}
        </ul>
        {mra.after.map(a => <p key={a} className="text-sm leading-snug">{a}</p>)}
        <SourceLine source={mra.source} />
      </div>
    </Group>
  )
}

export default function YourPathSheet({ start, onClose }: { start: YourPathView; onClose: () => void }) {
  const titleId = useId()
  const { record, claim, unclaim, setDesignation, save } = useExamCredits()
  const { progress, examRows, saveExamRows, selectedTrack, setSelectedTrack } = useExamProgress()
  const showChecker = useCreditChecker(s => s.show)
  const [view, setView] = useState<View>(start)
  const [stack, setStack] = useState<View[]>([])
  const [query, setQuery] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const topRef = useRef<HTMLDivElement>(null)
  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }) }, [view])

  const done = useMemo(() => doneSet(progress, record.credits), [progress, record.credits])
  const items = useMemo(
    () => completedItems(progress, record.credits, requirementOrder(selectedTrack)),
    [progress, record.credits, selectedTrack],
  )
  const path = useMemo(() => ({ pathway: record.pathway, designations: record.designations }), [record.pathway, record.designations])
  const steps = useMemo(() => credentialSteps(selectedTrack, done, path), [selectedTrack, done, path])
  const onCredential = useMemo(() => new Set(steps.flatMap(s => s.ids)), [steps])
  const credential = credentialLabel(selectedTrack)
  const track = TRACKS.find(t => t.key === selectedTrack) ?? TRACKS[0]

  const targetDate = (id: string) => examRows.find(r => r.exam_id === id)?.target_date ?? null
  const go = (next: View) => { setError(null); setStack(s => [...s, view]); setView(next) }
  const back = () => {
    setError(null)
    setView(stack[stack.length - 1] ?? { kind: 'path' })
    setStack(s => s.slice(0, -1))
  }
  const home = () => { setError(null); setStack([]); setView({ kind: 'path' }); setQuery('') }

  // `sound` is heard once the change is saved: a credit recorded is the
  // transcript date-stamped (`dateStamp`).
  async function run(name: string, change: () => Promise<boolean>, sound?: SoundEvent) {
    setBusy(true)
    setError(null)
    const ok = await change()
    setBusy(false)
    if (ok && sound) playSound(sound)
    if (ok) home()
    else setError(`${name} wasn't saved. Check your connection and try again.`)
  }

  const markPassed = (id: string) => run(completedName(id), () =>
    saveExamRows([{ exam_id: id, status: 'completed', target_date: targetDate(id) }]))
  const openChecker = () => { onClose(); showChecker() }
  const pick = (entry: CreditEntry) =>
    entry.kind === 'requirement' && isVee(entry.id) ? go({ kind: 'ways', id: entry.id }) : go({ kind: 'entry', key: entry.key })
  const where = (id: string) => (onCredential.has(id) ? `On ${credential}` : `Not on ${credential}`)

  const header = (title: string) => (
    <div ref={topRef} className="flex scroll-mt-8 items-center gap-2">
      {view.kind !== 'path' && (
        <button type="button" onClick={back} aria-label="Back" className={cn('-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full', FOCUS)} data-testid="path-back">
          <ChevronLeft className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
      <PopupTitle id={titleId} className="min-w-0 flex-1">{title}</PopupTitle>
    </div>
  )
  const failure = error && <p role="alert" className="text-[15px] text-destructive">{error}</p>

  // ── Add ──
  if (view.kind === 'add') {
    const groups = searchCredit(query, { requirements: done, designations: record.designations })
    const left = steps.filter(s => !s.done && s.ids.length > 0)
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        {header('Add')}
        <label className={cn(OUTLINE_TILE, 'flex h-12 items-center gap-2 border-foreground px-3')}>
          <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="An exam, old or current, or a course"
            aria-label="What did you pass or complete?"
            className="min-w-0 flex-1 bg-transparent text-[17px] outline-none"
            data-testid="path-search"
          />
        </label>
        {query.trim() === '' ? (
          <>
            <p className="text-[15px] leading-snug">Sat an exam that has since been retired? Type its code, like MFE or Exam 4, and you'll see what it counts for today.</p>
            {left.length > 0 && (
              <Group title={`Left on ${credential}`}>
                <ul className={LIST}>
                  {left.map(s => (
                    <li key={s.key}>
                      <button type="button" className={ROW} onClick={() => (s.ids.length > 1 ? go({ kind: 'ways', id: s.ids[0] }) : pick({ kind: 'requirement', key: `req:${s.ids[0]}`, id: s.ids[0] }))}>
                        <ExamLogo examKey={s.ids[0]} size="sm" />
                        <span className="min-w-0 flex-1 truncate text-[17px] font-medium">{s.name}</span>
                        <Chevron />
                      </button>
                    </li>
                  ))}
                </ul>
              </Group>
            )}
          </>
        ) : groups.length === 0 ? (
          <p className="text-[15px]">Nothing called “{query.trim()}”. Try the exam's code, like MFE or Exam 4.</p>
        ) : (
          groups.map(group => (
            <Group key={group.kind} title={group.label} testId={`path-results-${group.kind}`}>
              <ul className={LIST}>
                {group.entries.map(entry => (
                  <li key={entry.key}>
                    <button type="button" className={ROW} onClick={() => pick(entry)} data-testid={`path-result-${entry.key}`}>
                      {entry.kind === 'requirement' && <ExamLogo examKey={entry.id} size="sm" />}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[17px] font-medium">{entryTitle(entry)}</span>
                        <span className="block text-[15px]">{entryLine(entry)}</span>
                      </span>
                      <Chevron />
                    </button>
                  </li>
                ))}
              </ul>
            </Group>
          ))
        )}
      </Popup>
    )
  }

  // ── One thing done, before it is saved ──
  const entry = view.kind === 'entry' ? entryByKey(view.key) : undefined
  if (entry) {
    if (entry.kind === 'requirement') {
      const id = entry.id
      return (
        <Popup onClose={onClose} labelledBy={titleId}>
          {header(completedName(id))}
          <div className="flex items-center gap-3">
            <ExamLogo examKey={id} size="md" />
            <p className="text-[17px]">{where(id)}</p>
          </div>
          {failure}
          <div className="flex flex-col gap-2.5">
            <Button size="main" className="w-full" disabled={busy} onClick={() => void markPassed(id)} data-testid="path-save">I passed it</Button>
            {hasWays(waysFor(id)) && (
              <Button variant="outline" size="main" className="w-full" onClick={() => go({ kind: 'ways', id })}>Ways to have it by credit</Button>
            )}
          </div>
        </Popup>
      )
    }
    if (entry.kind === 'retired' || entry.kind === 'waiver') {
      const row = entry.row
      const combo = combosWith(row.id)[0]
      const plan = retiredPlan(row.id, record.retired, done)
      const half = missingHalf(row, record.retired)
      const famDone = plan.grants.some(g => g.id === 'FAM')
      return (
        <Popup onClose={onClose} labelledBy={titleId}>
          {header(row.from ? row.name : row.code)}
          <p className="text-[17px]">{row.from ? `A waiver from the ${row.body}: ${row.table}` : `${row.name !== row.code ? `${row.name}, ` : ''}${row.body}: ${row.table}`}</p>
          {plan.grants.length > 0 || row.half ? (
            <Group title="Counts for">
              <ul className={LIST} data-testid="path-grants">
                {plan.grants.map(g => (
                  <li key={g.id} className="flex min-h-14 items-center gap-3 py-2">
                    <CheckMark className="h-5 w-5 shrink-0" />
                    <ExamLogo examKey={g.id} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-medium">{completedName(g.id)}</span>
                      <span className="block text-[15px]">{g.done ? 'Already in Completed' : where(g.id)}</span>
                    </span>
                  </li>
                ))}
                {row.half && !famDone && (
                  <li className="flex min-h-14 items-center gap-3 py-2">
                    <span className="h-5 w-5 shrink-0 rounded-full border-[1.5px] border-foreground" aria-hidden="true" />
                    <ExamLogo examKey="FAM" size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-medium">Half of Exam FAM ({row.half})</span>
                      <span className="block text-[15px]">{done.has('FAM') ? 'Already in Completed' : `Exam FAM needs ${half} too`}</span>
                    </span>
                  </li>
                )}
              </ul>
            </Group>
          ) : combo ? (
            <p className="text-[17px] font-semibold" data-testid="path-combo">{rowLine(row)}</p>
          ) : (
            <p className="text-[17px] font-semibold">This rule records no credit.</p>
          )}
          <blockquote className="border-l-2 border-foreground pl-3 text-[15px] leading-snug">{row.current}</blockquote>
          {row.notes?.map(n => <p key={n} className="text-sm leading-snug">{n}</p>)}
          <SourceLine source={row.source} />
          {failure}
          {plan.claims.length > 0 || (combo && !record.retired.includes(row.id)) ? (
            <Button
              size="main"
              className="w-full"
              disabled={busy}
              data-testid="path-save"
              onClick={() => void run(row.code, () => save({
                answers: { ...answersOf(record), retired: plan.retired },
                designations: record.designations,
                passed: [],
                claims: plan.claims,
              }), 'dateStamp')}
            >
              Save
            </Button>
          ) : (
            <Button variant="outline" size="main" className="w-full" onClick={back}>Back</Button>
          )}
        </Popup>
      )
    }
    if (entry.kind === 'route') {
      const route = entry.route
      return (
        <Popup onClose={onClose} labelledBy={titleId}>
          {header(routeHeading(route))}
          <p className="text-[17px]">For {completedName(route.requirement)}, through the {route.body}</p>
          <blockquote className="border-l-2 border-foreground pl-3 text-[15px] leading-snug">{route.words}</blockquote>
          {route.conditions && route.conditions.length > 0 && (
            <ul className="list-disc space-y-1 pl-5 text-sm leading-snug">
              {route.conditions.map(c => <li key={c}>{c}</li>)}
            </ul>
          )}
          <SourceLine source={route.source} />
          {failure}
          <Button size="main" className="w-full" disabled={busy} data-testid="path-save"
            onClick={() => void run(completedName(route.requirement), () => claim([route.requirement], route.id), 'dateStamp')}>
            I have this credit
          </Button>
        </Popup>
      )
    }
    const d = entry.designation
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        {header(d)}
        <p className="text-[17px]">{DESIGNATION_NAMES[d]}</p>
        <MutualRecognitionGroup designation={d} />
        <p className="text-[15px] leading-snug">It is kept as a designation you hold. Help me choose counts it when it suggests your next credential.</p>
        <Button size="main" className="w-full" data-testid="path-save" onClick={() => { setDesignation(d, true); home() }}>I hold it</Button>
      </Popup>
    )
  }

  // ── A designation held ──
  if (view.kind === 'designation') {
    const d = view.designation
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        {header(d)}
        <p className="text-[17px]">{DESIGNATION_NAMES[d]}</p>
        <MutualRecognitionGroup designation={d} />
        <Button variant="outline" size="main" className="w-full" onClick={() => { setDesignation(d, false); home() }} data-testid="path-remove-designation">
          I don't hold it
        </Button>
      </Popup>
    )
  }

  // ── The ways to have one requirement, and taking one back ──
  if (view.kind === 'ways') {
    const id = view.id
    const ways = waysFor(id)
    const item = items.find(i => i.id === id)
    const row = (key: string, title: string, sub: string, onClick: () => void, testId?: string) => (
      <li key={key}>
        <button type="button" className={ROW} onClick={onClick} data-testid={testId}>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-medium">{title}</span>
            <span className="block text-[15px]">{sub}</span>
          </span>
          <Chevron />
        </button>
      </li>
    )
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        {header(completedName(id))}
        <div className="flex items-center gap-3">
          <ExamLogo examKey={id} size="md" />
          <p className="text-[17px]">{item ? (item.how === 'credit' ? `By credit: ${item.rule}` : 'Passed') : where(id)}</p>
        </div>
        {failure}
        {item ? (
          <Button
            variant="outline"
            size="main"
            className="w-full"
            disabled={busy}
            data-testid="completed-remove"
            onClick={() => void run(item.name, item.how === 'credit'
              ? () => unclaim(item.id)
              // A pass marked by mistake goes back to the reader's exams.
              : () => saveExamRows([{ exam_id: item.id, status: 'in_progress', target_date: targetDate(item.id) }]))}
          >
            {item.how === 'credit' ? 'Remove credit' : 'Not passed'}
          </Button>
        ) : (
          <>
            <Group title={isVee(id) ? 'Already have it' : 'Pass it'}>
              <ul className={LIST}>
                {isVee(id)
                  ? row('own', 'I hold this credit', 'Recorded without naming how', () => void run(completedName(id), () => claim([id], 'own'), 'dateStamp'), 'ways-own')
                  : row('passed', 'I passed it', where(id), () => void markPassed(id), 'ways-passed')}
              </ul>
            </Group>
            {ways.retired.length > 0 && (
              <Group title="From a retired exam">
                <ul className={LIST}>
                  {ways.retired.map(r => row(r.id, r.code, `${r.body}: ${r.table}`, () => go({ kind: 'entry', key: `retired:${r.id}` }), `ways-retired-${r.id}`))}
                </ul>
              </Group>
            )}
            {ways.waivers.length > 0 && (
              <Group title="From another body’s exam">
                <ul className={LIST}>
                  {ways.waivers.map(r => row(r.id, r.name, `A waiver from the ${r.body}`, () => go({ kind: 'entry', key: `waiver:${r.id}` }), `ways-waiver-${r.id}`))}
                </ul>
              </Group>
            )}
            {ways.together.length > 0 && (
              <Group title="From two retired exams together">
                <ul className={LIST}>
                  {ways.together.map(r => row(r.id, r.from ? r.name : r.code, r.half ? `${r.half}, half of Exam FAM` : `${r.body}: ${r.table}`, () => go({ kind: 'entry', key: `${r.from ? 'waiver' : 'retired'}:${r.id}` })))}
                </ul>
              </Group>
            )}
            {ways.routes.length > 0 && (
              <Group title="From a course or another exam">
                <ul className={LIST}>
                  {ways.routes.map(r => row(r.id, routeHeading(r), r.body, () => go({ kind: 'entry', key: `route:${r.id}` })))}
                </ul>
              </Group>
            )}
            {ways.pathways.length > 0 && (
              <Group title="Not required on">
                <ul className="flex flex-col gap-2.5">
                  {ways.pathways.map(rule => (
                    <li key={rule.id} className={cn(OUTLINE_TILE, 'px-4 py-3')}>
                      <p className="text-[15px] font-bold">CIA Pathway {rule.pathway}</p>
                      <p className="mt-1 text-[15px] leading-snug">{rule.eligible}</p>
                      <SourceLine source={rule.source} />
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="main" className="w-full" onClick={() => go({ kind: 'pathway' })}>Choose your pathway</Button>
              </Group>
            )}
          </>
        )}
      </Popup>
    )
  }

  // ── The ACIA's pathway ──
  if (view.kind === 'pathway') {
    const held = heldFrom(progress, record)
    const choosePathway = (id: string) => run('Your pathway', async () => {
      const ok = await save({ answers: { ...answersOf(record), pathway: id }, designations: record.designations, passed: [], claims: [] })
      if (ok) setSelectedTrack('ACIA')
      return ok
    })
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        {header('Your ACIA pathway')}
        <p className="text-[15px] leading-snug">The CIA asks for less when you come with exams or a designation. Each shows how much of it you have already.</p>
        {failure}
        <div role="radiogroup" aria-label="Pathway" className="flex flex-col gap-2.5">
          {ACIA_PATHWAYS.map(rule => {
            const on = rule.id === record.pathway
            const these = pathwaySteps(rule, done, record.designations)
            const fits = holdsMet(rule.holds, held)
            return (
              <div
                key={rule.id}
                className={cn('flex flex-col gap-1.5 rounded-[18px] px-4 py-3',
                  on ? 'border-2 border-foreground' : 'border-[1.5px] border-border')}
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  disabled={busy}
                  onClick={() => void choosePathway(rule.id)}
                  // A route chosen is a pin in the map; the chosen one a plain press.
                  data-sound={on ? undefined : 'mapPin'}
                  className={cn('flex w-full flex-col gap-1.5 text-left', FOCUS)}
                  data-testid={`pathway-${rule.id}`}
                >
                  <span className="flex items-center gap-2">
                    <span className="flex-1 text-[19px] font-extrabold">Pathway {rule.pathway}</span>
                    {fits && !on && <span className={TAG}>Fits you</span>}
                    {on && <CheckMark className="h-6 w-6 shrink-0" />}
                  </span>
                  <span className="text-[17px] font-medium">{pathwayWho(rule)}</span>
                  <span className="text-[15px] leading-snug">{rule.eligible}</span>
                  <Squares steps={these} />
                  <span className="text-[15px] font-semibold">{these.filter(s => s.done).length} of {these.length} done</span>
                </button>
                <SourceLine source={rule.source} />
              </div>
            )
          })}
        </div>
        <Button variant="outline" size="main" className="w-full" onClick={openChecker}>Help me choose</Button>
      </Popup>
    )
  }

  // ── The credential ──
  if (view.kind === 'credential') {
    const order = [...TRACKS.filter(t => t.key !== 'DEFAULT'), ...TRACKS.filter(t => t.key === 'DEFAULT')]
    return (
      <Popup onClose={onClose} labelledBy={titleId}>
        {header('Credential')}
        <p className="text-[15px] leading-snug">Each one shows how much of it you have already.</p>
        <div role="radiogroup" aria-label="Credential" className="flex flex-col gap-2.5">
          {order.map(t => {
            const on = t.key === track.key
            const these = credentialSteps(t.key, done, path)
            return (
              <button
                key={t.key}
                type="button"
                role="radio"
                aria-checked={on}
                data-sound={on ? undefined : 'mapPin'}
                onClick={() => {
                  setSelectedTrack(t.key)
                  // The ACIA is counted by a pathway: choose it next, the first time.
                  if (t.key === 'ACIA' && !aciaPathway(record.pathway)) { setStack([]); setView({ kind: 'pathway' }) } else home()
                }}
                className={cn('flex w-full flex-col gap-1.5 rounded-[18px] px-4 py-3 text-left', FOCUS,
                  on ? 'border-2 border-foreground' : 'border-[1.5px] border-border hover:border-foreground')}
                data-testid={`credential-${t.key}`}
              >
                <span className="flex items-center gap-2">
                  <span className="flex-1 text-[19px] font-extrabold">{credentialLabel(t.key)}</span>
                  {on && <CheckMark className="h-6 w-6 shrink-0" />}
                </span>
                <span className="text-[15px]">{t.fullName ?? 'Every exam the app covers'}</span>
                <Squares steps={these} />
                <span className="text-[15px] font-semibold">{these.filter(s => s.done).length} of {these.length} done</span>
              </button>
            )
          })}
        </div>
        <Button variant="outline" size="main" className="w-full" onClick={openChecker} data-testid="credential-help">Help me choose</Button>
      </Popup>
    )
  }

  // ── The path ──
  const onIt = items.filter(i => onCredential.has(i.id))
  const also = items.filter(i => !onCredential.has(i.id))
  const left = steps.filter(s => !s.done)
  const pathway = track.key === 'ACIA' ? aciaPathway(record.pathway) : undefined
  const notes = pathwayNotes(track.key, record.pathway)
  const doneRow = (item: CompletedItem) => (
    <li key={item.id}>
      <button
        type="button"
        className={ROW}
        aria-label={`${item.name}, ${item.how === 'credit' ? 'by credit' : 'passed'}`}
        onClick={() => go({ kind: 'ways', id: item.id })}
      >
        <ExamLogo examKey={item.id} size="md" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[17px] font-medium">{item.name}</span>
          {item.rule && <span className="block truncate text-[15px]">{item.rule}</span>}
        </span>
        <HowTag how={item.how} />
      </button>
    </li>
  )
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      {header('Your path')}
      <button
        type="button"
        onClick={() => go({ kind: 'credential' })}
        className={cn('flex w-full flex-col gap-1.5 rounded-[20px] border-[1.5px] border-foreground px-4 py-3.5 text-left', FOCUS)}
        data-testid="path-credential"
      >
        <span className="flex items-center gap-2">
          <span className="flex-1 text-[28px] font-extrabold leading-none tracking-[-0.01em]">{credential}</span>
        </span>
        <span className="text-[15px]">{track.fullName ?? 'Every exam the app covers'}</span>
        <Squares steps={steps} />
        <span className="text-[15px] font-semibold" data-testid="path-count">{steps.filter(s => s.done).length} of {steps.length} done</span>
      </button>

      {track.key === 'ACIA' && (
        <ul className={LIST}>
          <li>
            <button type="button" className={ROW} onClick={() => go({ kind: 'pathway' })} data-testid="path-pathway">
              <span className="min-w-0 flex-1">
                {pathway ? (
                  <>
                    <span className="block text-[17px] font-medium">Pathway {pathway.pathway}</span>
                    <span className="block truncate text-[15px]">{pathwayWho(pathway)}</span>
                  </>
                ) : (
                  <span className="block text-[17px] font-medium">Choose your pathway</span>
                )}
              </span>
              <Chevron />
            </button>
          </li>
        </ul>
      )}

      {record.designations.length > 0 && (
        <Group title="Designations you hold">
          <ul className={LIST}>
            {record.designations.map(d => (
              <li key={d}>
                <button type="button" className={ROW} onClick={() => go({ kind: 'designation', designation: d })}>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-medium">{d}</span>
                    <span className="block truncate text-[15px]">{DESIGNATION_NAMES[d]}</span>
                  </span>
                  <Chevron />
                </button>
              </li>
            ))}
          </ul>
        </Group>
      )}

      <Group title="Completed" count={onIt.length}>
        {onIt.length === 0 ? (
          <p className="text-[15px] leading-snug">Nothing on {credential} yet. Add the exams you've passed and the credit you hold, old exams too.</p>
        ) : (
          <ul className={LIST} data-testid="completed-list">{onIt.map(doneRow)}</ul>
        )}
      </Group>
      {also.length > 0 && (
        <Group title={`Also done, not on ${credential}`} count={also.length} testId="path-also">
          <ul className={LIST}>{also.map(doneRow)}</ul>
        </Group>
      )}

      {(left.length > 0 || notes.length > 0) && (
        <Group title="What's left" count={left.length + notes.length} testId="path-left">
          <ul className={LIST}>
            {left.map(s => s.ids.length === 0 ? (
              <li key={s.key} className="flex min-h-14 items-center py-2 text-[17px] font-medium">{s.name}</li>
            ) : (
              <li key={s.key}>
                <button type="button" className={ROW} onClick={() => go({ kind: 'ways', id: s.ids[0] })} data-testid={`path-left-${s.ids[0]}`}>
                  <ExamLogo examKey={s.ids[0]} size="sm" />
                  <span className="min-w-0 flex-1 truncate text-[17px] font-medium">{s.name}</span>
                  <Chevron />
                </button>
              </li>
            ))}
            {notes.map(n => (
              <li key={n} className="flex min-h-14 items-center py-2 text-[17px] font-medium">{n}</li>
            ))}
          </ul>
        </Group>
      )}

      {/* Add and Change path stay on screen while the lists scroll, clear of a phone's browser toolbar. */}
      <div className="sticky -bottom-7 z-10 -mx-5 -mb-7 mt-auto flex flex-col gap-2 border-t border-border bg-ground px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-3 sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6 sm:pb-6">
        <Button size="main" className="w-full" onClick={() => { setQuery(''); go({ kind: 'add' }) }} data-testid="completed-add">
          <Plus className="h-5 w-5" aria-hidden="true" />
          Add
        </Button>
        <Button variant="edge" className="h-12 w-full text-base" onClick={() => go({ kind: 'credential' })} data-testid="path-change">
          Change path
        </Button>
      </div>
    </Popup>
  )
}
