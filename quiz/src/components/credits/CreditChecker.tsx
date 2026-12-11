// The credit checker (roadmap L36): the Credential Path page's
// `%%credit-checker%%` line. The reader ticks the designations and the
// requirements they hold, and sees which of the CIA's pathways they are on,
// what each still asks for, how to get the VEEs they don't hold, and which
// courses the CIA's accredited programs require.
//
// It starts from what the app already knows: every requirement completed in
// `exam_progress` and every credit recorded (`hooks/useExamCredits.ts`). A
// tick on something not yet held is a question ("what if I had it?") until
// the reader saves it. Every rule is `data/examCredits.ts`, in the CIA's and
// the SOA's own words, with its source.

import { useContext, useEffect, useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { inkChip } from '@/components/ui/ink'
import { CheckMark } from '@/components/CheckMark'
import { ExamProgressContext } from '@/contexts/examProgress'
import { useExamCredits } from '@/hooks/useExamCredits'
import { pathwayMatches, type PathwayMatch, type VeeId } from '@/data/examCredits'
import {
  CHECKER_REQUIREMENTS,
  DESIGNATIONS,
  heldFrom,
  pathwayCredits,
  requirementName,
} from '@/lib/examCreditClaims'
import { isCourse, loadCiaPrograms, searchCiaCourses, type CiaPrograms } from '@/lib/ciaCourses'
import { cn } from '@/lib/utils'
import { SourceLine, VeeRouteList } from './CreditWays'

const VEES: readonly VeeId[] = ['VEE-MS', 'VEE-ECON', 'VEE-AF']

function Heading({ children }: { children: string }) {
  return <h3 className="mb-2 text-[17px] font-bold">{children}</h3>
}

function names(ids: readonly string[]): string {
  const list = ids.map(requirementName)
  return list.length <= 1 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`
}

function PathwayCard({
  match, claimed, onRecord, busy,
}: {
  match: PathwayMatch
  claimed: ReadonlySet<string>
  onRecord: (ids: string[]) => void
  busy: boolean
}) {
  const { rule, remaining } = match
  const credits = pathwayCredits(rule.id).filter(id => !claimed.has(id))
  return (
    <li className={cn(OUTLINE_TILE, 'px-4 py-3')} data-testid="pathway-match">
      <p className="text-[15px] font-bold">CIA Pathway {rule.pathway} to the {rule.designation}</p>
      <p className="mt-1 text-[15px] leading-snug">{rule.eligible}</p>
      <p className="mt-3 text-sm font-bold">Still to do</p>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-[15px] leading-snug">
        {remaining.map(r => <li key={r.name}>{r.name}</li>)}
      </ul>
      {rule.reading && <p className="mt-2 text-sm text-muted-foreground">How we read it: {rule.reading}</p>}
      <SourceLine source={rule.source} />
      {credits.length > 0 && (
        <p className="mt-3 text-[15px] leading-snug">Not required on this pathway: {names(credits)}.</p>
      )}
      {credits.length > 0 && (
        <Button
          variant="outline"
          size="sm"
          className="mt-3"
          disabled={busy}
          onClick={() => onRecord(credits)}
          data-testid="record-pathway-credit"
        >
          Record the credit
        </Button>
      )}
    </li>
  )
}

function CourseSearch() {
  const [data, setData] = useState<CiaPrograms | null>(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    if (!query || data) return
    let live = true
    loadCiaPrograms().then(d => { if (live) setData(d) }).catch(() => {})
    return () => { live = false }
  }, [query, data])
  const results = useMemo(() => (data ? searchCiaCourses(data, query) : null), [data, query])

  return (
    <section>
      <Heading>Courses the CIA's accredited programs require</Heading>
      <label className={cn(OUTLINE_TILE, 'flex h-12 items-center gap-2 px-3')}>
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="A course code, title or university"
          aria-label="Search the CIA's accredited programs"
          className="min-w-0 flex-1 bg-transparent text-[15px] outline-none"
          data-testid="cia-course-search"
        />
      </label>
      {results && (
        <div className="mt-3 flex flex-col gap-2" data-testid="cia-course-results">
          {results.universities.map(u => (
            <div key={u.name} className={cn(OUTLINE_TILE, 'px-4 py-3')}>
              <p className="text-[15px] font-bold">{u.name}</p>
              <p className="text-sm">
                {u.sections.reduce((n, s) => n + s.rows.filter(isCourse).length, 0)} mandatory courses
                {u.programs.length > 0 && <> in {u.programs.join('; ')}</>}
              </p>
            </div>
          ))}
          {results.courses.slice(0, 20).map((hit, i) => (
            <div key={`${hit.university.name}-${i}`} className={cn(OUTLINE_TILE, 'px-4 py-3')}>
              <p className="text-[15px] font-bold">{hit.row.number.join(' / ')}</p>
              <p className="text-[15px]">{hit.row.title.join(' / ')}</p>
              <p className="text-sm text-muted-foreground">
                {hit.university.name}{hit.section.label ? `, ${hit.section.label}` : ''}
              </p>
            </div>
          ))}
          {results.universities.length === 0 && results.courses.length === 0 && (
            <p className="text-[15px]">No accredited program lists that. Try a code like STAT 330, or a word of its title.</p>
          )}
          {data && (
            <p className="text-sm">
              <a href={data.source.url} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-2">
                {data.source.label}
              </a>
              <span className="text-muted-foreground">, read {data.source.read}</span>
            </p>
          )}
        </div>
      )}
    </section>
  )
}

export default function CreditChecker() {
  const progressCtx = useContext(ExamProgressContext)
  const { record, claim, setDesignation } = useExamCredits()
  const progress = useMemo(() => progressCtx?.progress ?? {}, [progressCtx])
  // What the reader ticked but hasn't saved.
  const [asked, setAsked] = useState<ReadonlySet<string>>(new Set())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [openVee, setOpenVee] = useState<string | null>(null)

  const saved = useMemo(() => heldFrom(progress, record), [progress, record])
  const held = useMemo(
    () => ({ credits: new Set([...saved.credits, ...asked]), designations: saved.designations }),
    [saved, asked],
  )
  const matches = useMemo(() => pathwayMatches(held), [held])
  const claimed = useMemo(() => new Set(record.credits.map(c => c.id)), [record])

  function toggle(id: string) {
    if (saved.credits.has(id)) return
    setAsked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  /** Save the ticks: a VEE as credit, an exam or module as completed. */
  async function saveAsked(): Promise<boolean> {
    const ids = [...asked]
    if (ids.length === 0) return true
    const vees = ids.filter(id => (VEES as readonly string[]).includes(id))
    const rest = ids.filter(id => !vees.includes(id))
    if (vees.length > 0 && !(await claim(vees, 'own'))) return false
    if (rest.length > 0 && progressCtx) {
      const ok = await progressCtx.saveExamRows(rest.map(id => ({
        exam_id: id,
        status: 'completed',
        target_date: progressCtx.examRows.find(r => r.exam_id === id)?.target_date ?? null,
      })))
      if (!ok) return false
    }
    setAsked(new Set())
    return true
  }

  async function run(action: () => Promise<boolean>) {
    setBusy(true)
    setError(null)
    const ok = await action()
    setBusy(false)
    if (!ok) setError("That wasn't saved. Check your connection and try again.")
  }

  return (
    <div className={cn(OUTLINE_CARD, 'not-prose my-6 flex flex-col gap-6 p-4 sm:p-5')} data-testid="credit-checker">
      <section>
        <Heading>Designations you hold</Heading>
        <div className="flex flex-wrap gap-1.5">
          {DESIGNATIONS.map(d => {
            const on = record.designations.includes(d)
            return (
              <button key={d} type="button" aria-pressed={on} className={inkChip(on)} onClick={() => setDesignation(d, !on)}>
                {d}
              </button>
            )
          })}
        </div>
      </section>

      <section>
        <Heading>Exams and credits you hold</Heading>
        <div className="flex flex-wrap gap-1.5">
          {CHECKER_REQUIREMENTS.map(id => {
            const done = saved.credits.has(id)
            const on = done || asked.has(id)
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                disabled={done}
                title={done ? 'Done. Change it in Settings.' : undefined}
                className={cn(inkChip(on), done && 'disabled:opacity-100')}
                onClick={() => toggle(id)}
                data-testid={`held-${id}`}
              >
                {done && <CheckMark className="h-3.5 w-3.5" />}
                {requirementName(id)}
              </button>
            )
          })}
        </div>
        {asked.size > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button size="sm" disabled={busy} onClick={() => run(saveAsked)} data-testid="save-held">
              Add {asked.size === 1 ? 'it' : `these ${asked.size}`} to my exams
            </Button>
            <span className="text-sm">A VEE is saved as credit, anything else as passed.</span>
          </div>
        )}
      </section>

      <section>
        <Heading>Your CIA pathways</Heading>
        {matches.length > 0 ? (
          <ul className="flex flex-col gap-2.5">
            {matches.map(match => (
              <PathwayCard
                key={match.rule.id}
                match={match}
                claimed={claimed}
                busy={busy}
                onRecord={ids => run(async () => (await saveAsked()) && claim(ids, match.rule.id))}
              />
            ))}
          </ul>
        ) : (
          <p className="text-[15px] leading-snug" data-testid="no-pathway">
            None of the pathways the app can check fits what you hold yet. Pathway 1 is for students of a
            CIA-accredited program; tick a designation, or the exams the CIA lists, to see Pathways 2 and 3.
          </p>
        )}
      </section>

      {VEES.some(v => !held.credits.has(v)) && (
        <section>
          <Heading>VEEs you don't hold yet</Heading>
          <div className="flex flex-col">
            {VEES.filter(v => !held.credits.has(v)).map(v => (
              <div key={v} className="border-t border-border first:border-t-0">
                <button
                  type="button"
                  aria-expanded={openVee === v}
                  onClick={() => setOpenVee(o => (o === v ? null : v))}
                  className="flex min-h-12 w-full items-center gap-2 text-left text-[15px] font-semibold"
                >
                  <span className="flex-1">Ways to get {requirementName(v)}</span>
                  <ChevronDown className={cn('h-4 w-4 transition-transform', openVee === v && 'rotate-180')} aria-hidden="true" />
                </button>
                {openVee === v && <div className="pb-3"><VeeRouteList requirement={v} /></div>}
              </div>
            ))}
          </div>
        </section>
      )}

      <CourseSearch />

      {error && <p role="alert" className="text-[15px] text-destructive">{error}</p>}
    </div>
  )
}
