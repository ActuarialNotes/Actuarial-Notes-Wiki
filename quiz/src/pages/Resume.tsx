// The resume builder (`/apply/jobs/resume`, a row of Jobs; docs/jobs.md,
// "Resume"). The exams come from the reader's own record; the rest is typed or
// imported from LinkedIn's data export, read in the browser. Opened from a
// posting (`?job=<id>`), it puts the exams that posting names first and says
// which of them the reader has. It prints (or saves as PDF) the sheet alone,
// and copies as plain text. Kept in this browser only. The rules are
// `lib/resume.ts`.

import { useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ExternalLink, Plus, Trash2, Upload } from 'lucide-react'
import { HeaderBack } from '@/components/nav/Places'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { OUTLINE_CARD, OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'
import { CheckMark } from '@/components/CheckMark'
import { ExamProgressContext } from '@/contexts/examProgress'
import { useAuth } from '@/hooks/useAuth'
import { useBack } from '@/hooks/useBack'
import { useExamCredits } from '@/hooks/useExamCredits'
import { useJobsFeed } from '@/hooks/useJobsFeed'
import { postingFrom } from '@/lib/jobs'
import {
  EMPTY_ENTRY, EMPTY_RESUME, LINKEDIN_EXPORT_URL, examLines, examsForPosting, isLinkedInFile, linkedInAddUrl, loadResume,
  mergeImport, postingExams, readLinkedInExport, resumeText, saveResume, type Resume as ResumeData, type ResumeEntry,
} from '@/lib/resume'
import { isZip, readZip } from '@/lib/zipRead'

const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// A field is a shaded box on its card (style guide §13.17): no outline at rest.
const FIELD = 'rounded-[12px] border-transparent bg-muted/60 dark:bg-muted'
const AREA = `flex w-full ${FIELD} border px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-[15px] font-semibold">
      {label}
      {children}
    </label>
  )
}

/** A titled group. Its fields sit in one card unless `card` is false (a list that is its own card, or nothing yet). */
function Section({ title, children, action, card = true }: { title: string; children: ReactNode; action?: ReactNode; card?: boolean }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[20px] font-bold">{title}</h2>
        {action}
      </div>
      {card ? <div className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-4')}>{children}</div> : children}
    </section>
  )
}

/** One experience, education or certification entry, edited in place. */
function EntryEditor({ entry, labels, onChange, onRemove, testId }: {
  entry: ResumeEntry
  labels: { title: string; org: string; detail?: string }
  onChange: (e: ResumeEntry) => void
  onRemove: () => void
  testId: string
}) {
  const set = (k: keyof ResumeEntry) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange({ ...entry, [k]: e.target.value })
  return (
    <div className={cn(OUTLINE_ROW_RULE, 'flex flex-col gap-2 pb-4 last:pb-0')} data-testid={testId}>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <Field label={labels.title}><Input className={FIELD} value={entry.title} onChange={set('title')} /></Field>
        <Field label={labels.org}><Input className={FIELD} value={entry.org} onChange={set('org')} /></Field>
        <Field label="From"><Input className={FIELD} value={entry.start} onChange={set('start')} placeholder="May 2025" /></Field>
        <Field label="To"><Input className={FIELD} value={entry.end} onChange={set('end')} placeholder="Present" /></Field>
      </div>
      {labels.detail && <Field label={labels.detail}><textarea className={AREA} rows={2} value={entry.detail} onChange={set('detail')} /></Field>}
      <button type="button" onClick={onRemove} className="inline-flex items-center gap-1.5 self-end text-sm font-semibold underline-offset-2 hover:underline">
        <Trash2 className="h-4 w-4" aria-hidden />Remove
      </button>
    </div>
  )
}

const span = (e: ResumeEntry) => [e.start, e.end || (e.start ? 'Present' : '')].filter(Boolean).join(' – ')

export default function Resume() {
  const back = useBack({ to: '/apply/jobs', label: 'Jobs' })
  const { user } = useAuth()
  const examRows = useContext(ExamProgressContext)?.examRows
  const rows = useMemo(() => examRows ?? [], [examRows])
  const designations = useExamCredits().record.designations
  const [params] = useSearchParams()
  const feed = useJobsFeed()
  const job = feed.jobs.find(j => j.id === params.get('job')) ?? null

  // The account's name and email start an empty resume; after that the resume is the reader's.
  const [resume, setResume] = useState<ResumeData>(() => loadResume() ?? {
    ...EMPTY_RESUME,
    name: typeof user?.user_metadata?.display_name === 'string' ? user.user_metadata.display_name : '',
    email: user?.email ?? '',
  })
  useEffect(() => { saveResume(resume) }, [resume])
  const set = <K extends keyof ResumeData>(k: K, v: ResumeData[K]) => setResume(r => ({ ...r, [k]: v }))

  const allLines = useMemo(() => examLines(rows, designations, today()), [rows, designations])
  const named = useMemo(() => job?.tags.exams ?? [], [job])
  const lines = useMemo(() => examsForPosting(allLines, named), [allLines, named])
  const forJob = job ? postingExams(named, allLines) : []

  // LinkedIn's export: a ZIP, or its CSVs picked one by one.
  const fileRef = useRef<HTMLInputElement>(null)
  const [importNote, setImportNote] = useState<string | null>(null)
  const importFiles = async (list: FileList | null) => {
    if (!list?.length) return
    try {
      const texts: { name: string; text: string }[] = []
      for (const file of Array.from(list)) {
        const bytes = new Uint8Array(await file.arrayBuffer())
        if (isZip(bytes)) {
          for (const f of await readZip(bytes, isLinkedInFile)) texts.push({ name: f.name, text: new TextDecoder().decode(f.data) })
        } else if (isLinkedInFile(file.name)) {
          texts.push({ name: file.name, text: new TextDecoder().decode(bytes) })
        }
      }
      const { resume: imported, found } = readLinkedInExport(texts)
      if (found.length === 0) {
        setImportNote('No profile, positions, education, skills or certifications file was found. Pick the ZIP LinkedIn sends you.')
        return
      }
      setResume(r => mergeImport(r, imported))
      setImportNote(`Added from LinkedIn: ${found.map(f => f.replace('.csv', '')).join(', ')}.`)
    } catch (e) {
      setImportNote(e instanceof Error ? e.message : 'That file couldn’t be read.')
    } finally {
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(resumeText(resume, lines))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch { /* the browser refused: nothing copied */ }
  }
  const print = () => {
    document.body.classList.add('printing-resume')
    const done = () => { document.body.classList.remove('printing-resume'); window.removeEventListener('afterprint', done) }
    window.addEventListener('afterprint', done)
    window.print()
  }

  const listEditor = (key: 'experience' | 'education' | 'certifications', labels: { title: string; org: string; detail?: string }, title: string, addLabel: string) => (
    <Section
      title={title}
      card={resume[key].length > 0}
      action={<button type="button" onClick={() => set(key, [...resume[key], { ...EMPTY_ENTRY }])} className="inline-flex items-center gap-1 text-[15px] font-bold" data-testid={`resume-add-${key}`}><Plus className="h-4 w-4" aria-hidden />{addLabel}</button>}
    >
      {resume[key].map((e, i) => (
        <EntryEditor
          key={i}
          entry={e}
          labels={labels}
          testId={`resume-${key}`}
          onChange={next => set(key, resume[key].map((x, j) => (j === i ? next : x)))}
          onRemove={() => set(key, resume[key].filter((_, j) => j !== i))}
        />
      ))}
    </Section>
  )

  return (
    <div className="flex min-h-[100dvh] flex-col bg-ground">
      <div className="flex items-center gap-1 px-5 pt-[max(12px,env(safe-area-inset-top))] print:hidden">
        <HeaderBack back={back} testId="resume-back" />
        <h1 className="text-display font-bold tracking-tight">Resume</h1>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-col gap-8 px-5 pb-8 pt-4 print:hidden">
        {job && (
          <section className={cn(OUTLINE_CARD, 'flex flex-col gap-2 p-4')} data-testid="resume-for-job">
            <h2 className="text-[17px] font-bold">For {job.title}{postingFrom(job, feed.sources) && <>, {postingFrom(job, feed.sources)}</>}</h2>
            {forJob.length > 0
              ? (
                <ul className="flex flex-col gap-1 text-[15px]">
                  {forJob.map(e => (
                    <li key={e.exam} className="flex items-center gap-2" data-testid="resume-job-exam" data-passed={e.passed}>
                      {e.passed ? <CheckMark className="h-4 w-4" /> : <span aria-hidden className="h-4 w-4 rounded-full border-[1.5px] border-foreground" />}
                      {e.label}{e.passed ? ', passed' : ', not passed yet'}
                    </li>
                  ))}
                </ul>
              )
              : <p className="text-[15px]">The posting names no exam. Your exams are listed as they are.</p>}
            {forJob.length > 0 && <p className="text-sm">Its exams go first on your resume.</p>}
          </section>
        )}

        <section className={cn(OUTLINE_CARD, 'flex flex-col gap-2 p-4')} data-testid="resume-linkedin">
          <h2 className="text-[17px] font-bold">Import from LinkedIn</h2>
          <p className="text-[15px]">
            Ask LinkedIn for a copy of your data, then pick the ZIP it sends you. Your profile, positions, education,
            skills and certifications are read in this browser and nothing is sent anywhere.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="edge" onClick={() => fileRef.current?.click()} className="gap-2" data-testid="resume-import">
              <Upload className="h-4 w-4" aria-hidden />Choose the ZIP
            </Button>
            <a href={LINKEDIN_EXPORT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-2 text-[15px] font-semibold underline underline-offset-2">
              Get your LinkedIn data<ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <input ref={fileRef} type="file" accept=".zip,.csv" multiple hidden onChange={e => importFiles(e.target.files)} data-testid="resume-file" />
          {importNote && <p className="text-[15px] font-semibold" role="status" data-testid="resume-import-note">{importNote}</p>}
        </section>

        <Section title="You">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Field label="Name"><Input className={FIELD} value={resume.name} onChange={e => set('name', e.target.value)} data-testid="resume-name" /></Field>
            <Field label="Email"><Input className={FIELD} type="email" value={resume.email} onChange={e => set('email', e.target.value)} /></Field>
            <Field label="Phone"><Input className={FIELD} type="tel" value={resume.phone} onChange={e => set('phone', e.target.value)} /></Field>
            <Field label="City"><Input className={FIELD} value={resume.city} onChange={e => set('city', e.target.value)} /></Field>
          </div>
          <Field label="LinkedIn profile"><Input className={FIELD} value={resume.linkedin} onChange={e => set('linkedin', e.target.value)} placeholder="linkedin.com/in/…" /></Field>
          <Field label="Headline"><Input className={FIELD} value={resume.headline} onChange={e => set('headline', e.target.value)} placeholder="Actuarial student, 2 exams passed" /></Field>
          <Field label="Summary"><textarea className={AREA} rows={3} value={resume.summary} onChange={e => set('summary', e.target.value)} /></Field>
        </Section>

        <Section title="Actuarial exams" card={false}>
          {lines.length === 0
            ? <p className="text-[15px]">Exams you mark passed or start studying in Your path appear here.</p>
            : (
              <ul className={cn(OUTLINE_CARD, 'overflow-hidden')} data-testid="resume-exams">
                {lines.map(l => {
                  const add = linkedInAddUrl(l)
                  return (
                    <li key={l.key} className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 first:border-t-0" data-testid="resume-exam">
                      <span className="min-w-0">
                        <span className="block text-[16px] font-semibold">{l.label}</span>
                        <span className="block text-sm">{l.status}</span>
                      </span>
                      {add && (
                        <a href={add} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold underline underline-offset-2" data-testid="resume-linkedin-add">
                          Add to LinkedIn<ExternalLink className="h-3.5 w-3.5" aria-hidden />
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
        </Section>

        {listEditor('experience', { title: 'Role', org: 'Company', detail: 'What you did' }, 'Experience', 'Add')}
        {listEditor('education', { title: 'Degree', org: 'School', detail: 'Notes' }, 'Education', 'Add')}
        {listEditor('certifications', { title: 'Name', org: 'Issued by' }, 'Other certifications', 'Add')}

        <Section title="Skills">
          <Field label="Separated by commas">
            <Input className={FIELD} value={resume.skills.join(', ')} onChange={e => set('skills', e.target.value.split(',').map(s => s.trimStart()).filter((s, i, a) => s || i === a.length - 1))} placeholder="R, Python, SQL, Excel" />
          </Field>
        </Section>

        <p className="text-sm">Kept in this browser only.</p>
      </div>

      {/* The sheet: the preview here, and the only thing printed. */}
      <div className="mx-auto w-full max-w-xl px-5 pb-8 print:max-w-none print:p-0">
        <h2 className="mb-3 text-[20px] font-bold print:hidden">Preview</h2>
        <article data-resume-sheet className={cn(OUTLINE_CARD, 'flex flex-col gap-4 p-6 text-[14px] leading-snug print:rounded-none print:shadow-none')} data-testid="resume-sheet">
          <header>
            <h3 className="text-[24px] font-bold leading-tight">{resume.name || 'Your name'}</h3>
            <p>{[resume.email, resume.phone, resume.city, resume.linkedin].filter(Boolean).join(' · ')}</p>
            {resume.headline && <p className="font-semibold">{resume.headline}</p>}
          </header>
          {resume.summary && <p>{resume.summary}</p>}
          {lines.length > 0 && (
            <section>
              <h4 className="border-b border-foreground pb-0.5 text-[13px] font-bold uppercase">Actuarial exams</h4>
              <ul className="mt-1.5">{lines.map(l => <li key={l.key} className="flex justify-between gap-4"><span>{l.label}</span><span>{l.status}</span></li>)}</ul>
            </section>
          )}
          {([['Experience', resume.experience], ['Education', resume.education], ['Certifications', resume.certifications]] as const).map(([title, list]) => list.length > 0 && (
            <section key={title}>
              <h4 className="border-b border-foreground pb-0.5 text-[13px] font-bold uppercase">{title}</h4>
              {list.map((e, i) => (
                <div key={i} className="mt-1.5">
                  <div className="flex justify-between gap-4"><span className="font-semibold">{[e.title, e.org].filter(Boolean).join(', ')}</span><span>{span(e)}</span></div>
                  {e.detail && <p>{e.detail}</p>}
                </div>
              ))}
            </section>
          ))}
          {resume.skills.filter(Boolean).length > 0 && (
            <section>
              <h4 className="border-b border-foreground pb-0.5 text-[13px] font-bold uppercase">Skills</h4>
              <p className="mt-1.5">{resume.skills.filter(Boolean).join(', ')}</p>
            </section>
          )}
        </article>
      </div>

      <StickyFoot className="print:hidden" innerClassName="flex-row">
        <Button variant="edge" size="main" className="min-w-0 shrink-0 px-5" onClick={copy} data-testid="resume-copy">{copied ? 'Copied' : 'Copy as text'}</Button>
        <Button size="main" className="min-w-0 flex-1 px-4" onClick={print} data-testid="resume-print">Print or save as PDF</Button>
      </StickyFoot>
    </div>
  )
}
