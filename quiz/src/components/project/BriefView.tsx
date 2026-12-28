import { useEffect, useState } from 'react'
import { ChevronDown, Download, ExternalLink, FolderOpen, Paperclip } from 'lucide-react'
import { MarkdownText } from '@/components/MarkdownText'
import { escapeCurrency } from '@/lib/vaultMath'
import {
  APPENDIX_LIMIT,
  ATTESTATION,
  CONTENT_OUTLINE_URL,
  FINAL_CHECKLIST,
  WORD_LIMIT,
  projectKind,
  type ProjectCase,
  type SubmissionQuestion,
} from '@/data/pcpaProjects'
import { wikiRoute } from '@/lib/wikiRoutes'
import { Link } from 'react-router-dom'
import { openConceptOverlay } from '@/hooks/useConceptPopup'
import { usePcpaWorkspace } from '@/hooks/usePcpaWorkspace'
import type { ProjectAttempt } from '@/lib/pcpaAttempt'
import { loadWeights, saveWeights, toggleWeight, weightTally, type Weight, type Weights } from '@/lib/briefWeights'
import { downloadWorkspaceFile } from './projectFiles'
import { cn } from '@/lib/utils'

/**
 * The project materials, as the CAS project portal hands them out at the
 * start of the window: "a statement of the business problem, one or two data
 * sets, scope parameters for the project, and guidelines as to what should be
 * submitted" (Content Outline).
 *
 * Laid out as papers on a desk (decided 2026-12-20, "Memo on the desk"):
 *
 * - **The memo** is a sheet with the company's letterhead, a To / From / Date /
 *   Re block, the body signed by its sender, and the data sets as the email
 *   attachments it came with: a tile each, with a preview of its columns, Open,
 *   Download and its Dictionary. The body is prose, so a dollar amount is
 *   escaped (`escapeCurrency`) rather than read as the start of math.
 * - **Scope** is the memo's second page, and **what to hand back** (a figures
 *   brief's figures, or PCPA's report rules and attestation) a sheet under it.
 * - **The colleagues' notes** are slips beside the memo (under it on a phone),
 *   each sorted Relevant or Doubtful by the reader (`lib/briefWeights.ts`,
 *   kept in the browser per attempt). A sorted slip lies straight and is
 *   stamped.
 */

/** A sheet of paper on the desk. */
const SHEET = 'rounded-[4px] border border-border bg-ground shadow-[0_1px_0_hsl(var(--border)),0_18px_40px_rgba(0,0,0,0.07)]'

const CHIP = 'inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-3 text-[13px] font-semibold hover:bg-foreground/10'

/** The slips' resting tilts, in turn; a sorted slip lies straight. */
const TILTS = ['-rotate-[1.2deg]', 'rotate-[0.9deg]', '-rotate-[0.6deg]', 'rotate-[1.3deg]']

/** "Priya Natarajan, Manager, Special Investigations" → name and role. */
function splitSender(from: string): { name: string; role: string } {
  const at = from.indexOf(', ')
  return at < 0 ? { name: from, role: '' } : { name: from.slice(0, at), role: from.slice(at + 2) }
}

/** The company's monogram for the letterhead: its first two words' initials. */
function monogram(company: string): string {
  return company.split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

function formatDate(ms: number): string {
  return new Date(ms).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

function formatDeadline(ms: number): string {
  return new Date(ms).toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
}

export function BriefView({
  attempt = null,
  projectCase,
  onOpenFile,
}: {
  /** The attempt whose brief this is. Absent, the brief is only being read: no date, no deadline, and no files to open. */
  attempt?: ProjectAttempt | null
  projectCase: ProjectCase
  onOpenFile?: (path: string) => void
}) {
  const key = attempt?.id ?? `brief:${projectCase.id}`
  const { memo, stakeholders } = projectCase
  const figures = projectKind(projectCase) === 'figures'
  const sender = splitSender(memo.from)
  const [weights, setWeights] = useState<Weights>(() => loadWeights(key, stakeholders.length))

  useEffect(() => { setWeights(loadWeights(key, stakeholders.length)) }, [key, stakeholders.length])

  const weigh = (index: number, weight: Weight) => {
    const next = toggleWeight(weights, index, weight)
    setWeights(next)
    saveWeights(key, next)
  }

  return (
    <div className="min-h-full bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6">
        <header className="space-y-1 pb-6">
          <h1 className="text-display font-bold leading-[1.15] tracking-tight">{projectCase.title}</h1>
          <p className="text-base">
            {[projectCase.line, projectCase.company].join(' · ')}
            {attempt && (attempt.deadline !== null ? ` · Submissions close ${formatDeadline(attempt.deadline)}` : ' · Practice, no deadline')}
          </p>
        </header>

        {/* One column on a phone, in reading order: the memo, the slips, then the rest. From lg
            the slips move beside the papers. */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-x-10">
            <article
              id="brief-problem"
              aria-labelledby="brief-subject"
              className={cn(SHEET, 'p-5 sm:p-10 lg:p-12')}
              data-testid="brief-email"
              style={{ gridColumnStart: 1 }}
            >
              <h2 className="sr-only">{figures ? 'The problem' : 'Statement of the business problem'}</h2>
              <div className="flex items-center gap-3 border-b-2 border-foreground pb-4">
                <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-2 border-foreground text-sm font-extrabold">
                  {monogram(projectCase.company)}
                </span>
                <div className="min-w-0">
                  <p className="text-[17px] font-extrabold">{projectCase.company}</p>
                  <p className="text-[13px]">Internal memo</p>
                </div>
              </div>
              <dl className="mt-4 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-[15px] [&_dt]:font-bold">
                <dt>To</dt><dd>{memo.to}</dd>
                <dt>From</dt><dd>{memo.from}</dd>
                {attempt && <><dt>Date</dt><dd>{formatDate(attempt.startedAt)}</dd></>}
                <dt>Re</dt><dd id="brief-subject" className="font-semibold">{memo.subject}</dd>
              </dl>
              <div className="mt-5 max-w-[64ch] border-t border-border pt-5">
                <MarkdownText className="prose max-w-none text-[17px] leading-[1.7] text-foreground dark:prose-invert">{escapeCurrency(memo.body)}</MarkdownText>
                <p className="mt-5 font-semibold">{sender.name}</p>
              </div>
              <Attachments projectCase={projectCase} onOpenFile={onOpenFile} figures={figures} />
            </article>

          <aside id="brief-stakeholders" aria-labelledby="brief-notes-title" className="min-w-0 space-y-5 lg:col-start-2 lg:row-span-4 lg:row-start-1">
            <div>
              <h2 id="brief-notes-title" className="text-xl font-extrabold">{figures ? 'Notes from colleagues' : 'Information from stakeholders'}</h2>
              <p className="mt-1 text-sm">Sort each slip. Not everything a colleague expects is true.</p>
              <p className="mt-2 text-[13px] font-bold" data-testid="brief-tally">{weightTally(weights, stakeholders.length)}</p>
            </div>
            <ol className="space-y-5">
              {stakeholders.map((s, i) => (
                <Slip key={i} index={i} from={s.from} role={s.role} note={s.note} weight={weights[i]} onWeigh={w => weigh(i, w)} />
              ))}
            </ol>
            {figures && (projectCase.concepts ?? []).length > 0 && (
              <section aria-labelledby="brief-syllabus-title" className="pt-2">
                <h2 id="brief-syllabus-title" className="mb-2 text-[13px] font-bold">On the syllabus</h2>
                <ul className="flex flex-wrap gap-1.5">
                  {(projectCase.concepts ?? []).map((name, i, names) => (
                    <li key={name}>
                      <Link
                        to={wikiRoute({ kind: 'concept', name })}
                        onClick={e => {
                          if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                          e.preventDefault()
                          openConceptOverlay(names, i)
                        }}
                        className="inline-flex h-8 items-center rounded-full border-[1.5px] border-foreground bg-ground px-3 text-[13px] font-semibold hover:bg-foreground/10"
                      >
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>

            <section id="brief-scope" style={{ gridColumnStart: 1 }} aria-labelledby="brief-scope-title" className={cn(SHEET, 'p-5 sm:p-10')}>
              <h2 id="brief-scope-title" className="text-xl font-extrabold">{figures ? 'Scope' : 'Scope parameters'}</h2>
              <p className="mb-4 text-sm">Page 2 of the memo</p>
              <ol className="list-decimal space-y-2 pl-5">
                {projectCase.scope.map(s => <li key={s}>{s}</li>)}
              </ol>
            </section>

            {figures ? (
              <section id="brief-submit" style={{ gridColumnStart: 1 }} aria-labelledby="brief-submit-title" className="rounded-[18px] border-2 border-foreground bg-ground p-5 sm:p-8">
                <h2 id="brief-submit-title" className="text-xl font-extrabold">What {sender.name.split(' ')[0]} needs back</h2>
                <p className="mb-3 mt-1 text-sm">
                  Each figure is checked against what this attempt's data give. Close counts as right, and a figure that
                  matches a known slip (a problem in the data left in) is named as that slip in your results.
                </p>
                <ol>
                  {projectCase.questions.map((q, i) => <HandBackRow key={q.id} n={i + 1} question={q} />)}
                </ol>
              </section>
            ) : (
              <>
                <section id="brief-submit" style={{ gridColumnStart: 1 }} aria-labelledby="brief-submit-title" className="rounded-[18px] border-2 border-foreground bg-ground p-5 sm:p-8">
                  <h2 id="brief-submit-title" className="text-xl font-extrabold">What to submit</h2>
                  <p className="mt-2">
                    A brief technical report that describes how you explored the data and managed its problems, how you built,
                    evaluated and improved a GLM to address the business problem, and what the model means, both technically and
                    for the business decision to be made.
                  </p>
                  <p className="mb-2 mt-4 font-bold">Final checklist</p>
                  <ul className="list-disc space-y-1.5 pl-5">
                    {FINAL_CHECKLIST.map(item => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="mt-4 text-sm">
                    A report over {WORD_LIMIT.toLocaleString('en-US')} words, more than {APPENDIX_LIMIT} appendices, or files not in the required
                    format is an automatic fail on the real project.
                  </p>
                </section>
                <section id="brief-attestation" style={{ gridColumnStart: 1 }} aria-labelledby="brief-attestation-title" className={cn(SHEET, 'p-5 sm:p-10')}>
                  <h2 id="brief-attestation-title" className="text-xl font-extrabold">Candidate attestation and AI use</h2>
                  <p className="mb-2 mt-1">At submission you will affirm that:</p>
                  <ul className="list-disc space-y-1.5 pl-5">
                    {ATTESTATION.map(a => <li key={a}>{a}</li>)}
                  </ul>
                  <a href={CONTENT_OUTLINE_URL} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 font-semibold underline underline-offset-4">
                    The full policy, in the CAS PCPA Content Outline <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </section>
              </>
            )}
        </div>
      </div>
    </div>
  )
}

/** The memo's data sets, drawn as an email's attachments. */
function Attachments({ projectCase, onOpenFile, figures }: { projectCase: ProjectCase; onOpenFile?: (path: string) => void; figures: boolean }) {
  const files = usePcpaWorkspace(s => s.files)
  const [openDict, setOpenDict] = useState<string | null>(null)
  const { dictionary } = projectCase
  const shown = dictionary.find(d => d.file === openDict)
  return (
    <section id="brief-data" aria-labelledby="brief-attachments" className="mt-8 border-t border-border pt-5">
      <h2 id="brief-attachments" className="flex items-center gap-1.5 text-sm font-semibold">
        <Paperclip className="h-4 w-4" aria-hidden />
        {dictionary.length === 1 ? '1 attachment' : `${dictionary.length} attachments`}
      </h2>
      <p className="mt-1 max-w-[64ch] text-sm">
        In the workspace's <span className="font-mono">data/</span> folder, read-only. Missing values are blank fields.
        {figures
          ? ' The company and its data are invented for this project, drawn for this attempt alone.'
          : ' The data are the property of the CAS: they are not submitted, and may not be shared.'}
      </p>
      <ul className="mt-4 flex flex-wrap gap-3">
        {dictionary.map(d => {
          const path = `data/${d.file}`
          const file = files[path]
          const expanded = openDict === d.file
          return (
            <li key={d.file} className="w-full max-w-[17rem] overflow-hidden rounded-xl border border-border bg-ground" data-testid="brief-attachment">
              {/* The file's first look, as a mail client previews an attachment: its header row over blank rows. */}
              <div aria-hidden className="h-24 overflow-hidden border-b border-border bg-muted/40 px-3 pt-3">
                <div className="overflow-hidden rounded-t-md border border-b-0 border-border bg-ground">
                  <div className="flex border-b border-border">
                    {d.entries.slice(0, 4).map(e => (
                      <span key={e.column} className="min-w-0 flex-1 truncate border-r border-border px-1.5 py-1 font-mono text-[10px] font-semibold last:border-r-0">{e.column}</span>
                    ))}
                  </div>
                  {[0, 1, 2].map(r => (
                    <div key={r} className="flex border-b border-border last:border-b-0">
                      {d.entries.slice(0, 4).map(e => <span key={e.column} className="h-4 flex-1 border-r border-border last:border-r-0" />)}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-3 py-2.5">
                <span aria-hidden className="flex h-7 shrink-0 items-center rounded-[5px] bg-foreground px-1.5 text-[10px] font-extrabold text-ground">CSV</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-[13px] font-semibold" title={d.file}>{d.file}</p>
                  <p className="text-[12px]">{d.rows} rows · {d.entries.length} columns</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 px-3 pb-3">
                {onOpenFile && (
                  <button type="button" onClick={() => onOpenFile(path)} className={CHIP}>
                    <FolderOpen className="h-3.5 w-3.5" aria-hidden /> Open
                  </button>
                )}
                {file && (
                  <button type="button" onClick={() => downloadWorkspaceFile(file)} className={CHIP} aria-label={`Download ${d.file}`}>
                    <Download className="h-3.5 w-3.5" aria-hidden /> Download
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpenDict(expanded ? null : d.file)}
                  aria-expanded={expanded}
                  className={cn(CHIP, expanded && 'bg-foreground text-ground hover:bg-foreground')}
                >
                  Dictionary <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', expanded && 'rotate-180')} aria-hidden />
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      {shown && (
        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          <p className="border-b border-border px-4 py-2.5 text-sm">
            <span className="font-mono font-semibold">{shown.file}</span> · {shown.description}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border text-left text-[13px]">
                <tr>
                  <th className="px-4 py-2 font-semibold">Column</th>
                  <th className="px-4 py-2 font-semibold">Type</th>
                  <th className="px-4 py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                {shown.entries.map(e => (
                  <tr key={e.column} className="border-t border-border align-top">
                    <td className="whitespace-nowrap px-4 py-1.5 font-mono text-[13px]">{e.column}</td>
                    <td className="whitespace-nowrap px-4 py-1.5 text-[13px]">{e.type}</td>
                    <td className="px-4 py-1.5">{e.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}

/** One colleague's note, as a slip the reader sorts. */
function Slip({ index, from, role, note, weight, onWeigh }: {
  index: number
  from: string
  role: string
  note: string
  weight: Weight | undefined
  onWeigh: (weight: Weight) => void
}) {
  const button = (w: Weight, label: string) => (
    <button
      type="button"
      onClick={() => onWeigh(w)}
      aria-pressed={weight === w}
      className={cn(
        'h-9 rounded-full border-[1.5px] border-foreground px-3.5 text-[13px] font-bold transition-colors',
        weight === w ? 'bg-foreground text-ground' : 'hover:bg-foreground/10',
      )}
    >
      {label}
    </button>
  )
  return (
    <li
      className={cn(
        'relative rounded-[3px] border border-border bg-ground p-4 shadow-[0_8px_18px_rgba(0,0,0,0.06)] transition-transform duration-200 motion-reduce:transition-none',
        !weight && TILTS[index % TILTS.length],
      )}
      data-testid="brief-slip"
    >
      {weight && (
        <span className="absolute right-3 top-3 -rotate-6 rounded-md border-2 border-foreground px-2 text-[13px] font-extrabold">
          {weight === 'relevant' ? 'Relevant' : 'Doubtful'}
        </span>
      )}
      <p className="pr-24 font-bold">{from}</p>
      <p className="mb-2 text-[13px]">{role}</p>
      <p className="mb-3 text-[15px]">{note}</p>
      <div className="flex gap-2">
        {button('relevant', 'Relevant')}
        {button('doubtful', 'Doubtful')}
      </div>
    </li>
  )
}

/** One thing to hand back, as a line of a form still to be filled in. */
function HandBackRow({ n, question }: { n: number; question: SubmissionQuestion }) {
  const unit = question.figure?.unit
  return (
    <li className="flex flex-wrap items-end gap-x-3 gap-y-1 border-t border-border py-3">
      <span className="w-5 font-extrabold tabular-nums">{n}</span>
      <span className="min-w-0 flex-[1_1_16rem]">{question.prompt}</span>
      {question.kind === 'number' && (
        <span aria-hidden className="flex basis-full items-end gap-1 pl-8 font-bold sm:basis-auto sm:pl-0">
          {unit === 'dollars' && '$'}
          <span className="inline-block h-6 w-28 border-b-2 border-foreground" />
          {unit === 'years' && <span className="text-sm font-normal">years</span>}
        </span>
      )}
    </li>
  )
}
