// The pictures on the Upgrade page, each one a demo to try.
//
// Each benefit is shown as a small working model of the surface it opens, like
// the "Try me" button on a toy in a shop: tick the day's concepts and skip a
// day, switch the plan's order, play the episode, change Analytics' span, open
// a past quiz, type a formula into the sheet, slide a Practice Exam's score along the CAS's
// scale, write the project's report. The rules they move by are the app's own
// and the figures are a demonstration (lib/proBenefitDemo.ts); nothing here is
// saved or sent. They are drawn the way the redesigned screens are (style
// guide §13): outlines on the one ground, one text colour, a chosen option a
// 2px outline with the CheckMark, and the answer colours only where answers
// are counted (Analytics). There is no "Try it" tag: every control in a demo
// looks pressable on its own (TAP: a pointer, a hover wash, a press), and an
// unticked row shows the empty ring it will tick. Fills and marks are the text colour; the exam's hue is on the
// project's logo alone. Each demo can be handed the exam's own concepts and
// sections; without them it draws the defaults below. Nothing in a demo is set
// under 13px. ListenArt and CoworkArt, at the foot, are for benefits not on
// the page yet and stay still pictures, drawn as wireframes.

import { useEffect, useMemo, useState } from 'react'
import { Car, ChevronLeft, ChevronRight, FileSpreadsheet, Headphones, Pause, Play, RotateCcw } from 'lucide-react'
import { notInPearsonButInExcel } from '@/data/pearsonVueFunctions.json'
import { CheckMark } from '@/components/CheckMark'
import { LevelSquare } from '@/components/LevelSquare'
import { LogoTile } from '@/components/LogoTile'
import { ANSWER_FILL } from '@/lib/answerState'
import { examAccentStyle } from '@/lib/examColors'
import { gradeFigure, readAs, type FigureMark } from '@/lib/figureGrade'
import { casGrade, gradeLabel } from '@/lib/practiceExamEstimate'
import {
  accuracy, analyticsColumns, cellName, clock, episodeAt, evaluateFormula, historyAccuracy, historyDemo,
  historyOfKind, historyScore, marksLost, nextDay, orderSections, PARAGRAPH_WORDS, planBar, perDay, reportState,
  SHEET, sheetFigure, SPANS, startPlanDemo, suggestedFormula, toggleConcept, type DemoKind, type DemoQuiz,
  type DemoSection, type PlanOrder, type Span,
} from '@/lib/proBenefitDemo'
import { useFlipList } from '@/hooks/useFlipList'
import { cn } from '@/lib/utils'

/** A demo's fills and marks: the text colour (style guide §13.1). */
const ACCENT_FILL = { background: 'hsl(var(--foreground))' }
const ACCENT_TEXT = 'text-foreground'
const ACCENT_OUTLINE = 'outline outline-2 -outline-offset-2 outline-foreground'
const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const EASE = 'duration-300 ease-[var(--paper-ease)] motion-reduce:transition-none'
/** What every control in a demo wears, so it reads as pressable: a pointer, a wash on hover, a press. */
const TAP = 'cursor-pointer transition-colors hover:bg-foreground/[0.07] active:bg-foreground/[0.12] disabled:cursor-default disabled:hover:bg-transparent'
/** A small outlined control inside a demo. */
const CHIP = cn('inline-flex min-h-8 items-center rounded-full border border-foreground/40 px-3 py-1 text-[13px] font-semibold hover:border-foreground', TAP, FOCUS)

/**
 * The frame every demo sits in, so they read as one set. A demo is a group of
 * real controls, named for the benefit; a still picture (`still`) is hidden
 * from assistive technology and takes no pointer.
 */
function ArtFrame({ children, className, label, still = false }: {
  children: React.ReactNode
  className?: string
  label?: string
  still?: boolean
}) {
  if (still) {
    return (
      <div aria-hidden="true" className={cn('pointer-events-none min-w-0 select-none rounded-[14px] border border-border p-4 text-[13px] leading-tight', className)}>
        {children}
      </div>
    )
  }
  return (
    <div
      role="group"
      aria-label={label}
      data-pro-demo
      className={cn('relative min-w-0 select-none rounded-[14px] border border-border p-4 text-[13px] leading-tight transition-colors hover:border-foreground/40', className)}
    >
      {children}
    </div>
  )
}

/** A track and its fill in the exam's colour, with an optional tick on it. */
function Track({ pct, tick, onSeek, label }: { pct: number; tick?: number; onSeek?: (share: number) => void; label?: string }) {
  const fill = (
    <>
      <div className={cn('h-full rounded-full transition-[width]', EASE)} style={{ ...ACCENT_FILL, width: `${Math.min(100, pct)}%` }} />
      {tick !== undefined && (
        <span className={cn('absolute -top-1 h-4 w-0.5 bg-foreground transition-[left]', EASE)} style={{ left: `${Math.min(100, tick)}%` }} />
      )}
    </>
  )
  if (!onSeek) return <div className="relative h-2 rounded-full bg-border">{fill}</div>
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className={cn('relative -my-2 cursor-pointer py-2', FOCUS)}
      onPointerDown={e => {
        const box = e.currentTarget.getBoundingClientRect()
        onSeek(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)))
      }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); onSeek(Math.min(1, pct / 100 + 0.05)) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); onSeek(Math.max(0, pct / 100 - 0.05)) }
      }}
    >
      <div className="relative h-2 rounded-full bg-border">{fill}</div>
    </div>
  )
}

const PLAN_CONCEPTS = ['Bayes Theorem', 'Poisson Distribution', 'Annuity Immediate', 'Loss Development', 'Expected Value', 'Variance']

/**
 * The plan: tick the day's concepts and the syllabus bar fills to the plan's
 * tick; skip to the next day and what wasn't ticked stays at the top, with the
 * rest spread over the days left.
 */
export function StudyPlanArt({ concepts, daysLeft }: { concepts?: string[]; daysLeft?: number | null }) {
  const pool = concepts && concepts.length >= 2 ? concepts : PLAN_CONCEPTS
  const start = useMemo(() => startPlanDemo(pool, daysLeft ?? 42), [pool, daysLeft])
  const [plan, setPlan] = useState(start)
  useEffect(() => setPlan(start), [start])
  const { pct } = planBar(plan)
  const daily = perDay(plan.remaining - plan.done.length, plan.daysLeft - 1)
  const todayPct = plan.today.length ? (plan.done.length / plan.today.length) * 100 : 100
  return (
    <ArtFrame label="Know What to Study Each Day" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <span className="font-bold">Today</span>
        <span className="tabular-nums">Exam in {plan.daysLeft} {plan.daysLeft === 1 ? 'day' : 'days'}</span>
      </div>
      <ul className="flex flex-col gap-1">
        {plan.today.map(name => {
          const done = plan.done.includes(name)
          return (
            <li key={name}>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => setPlan(p => toggleConcept(p, name))}
                className={cn('-mx-2 flex min-h-9 w-[calc(100%+1rem)] items-center gap-2.5 rounded-[10px] px-2 py-1.5 text-left', TAP, FOCUS)}
              >
                <LevelSquare state={done ? 'level1' : 'new'} size="sm" decorative />
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <span className="relative grid h-5 w-5 shrink-0 place-items-center">
                  <span aria-hidden="true" className={cn('absolute inset-0 rounded-full border-[1.5px] border-foreground/50 transition-opacity', EASE, done ? 'opacity-0' : 'opacity-100')} />
                  <CheckMark className={cn('h-5 w-5 transition-opacity', EASE, ACCENT_TEXT, done ? 'opacity-100' : 'opacity-0')} />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="flex flex-col gap-2 pt-1">
        <Track pct={todayPct} />
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-semibold tabular-nums">{plan.done.length === plan.today.length ? 'Done for today' : `${plan.done.length} of ${plan.today.length} done`}</span>
          <span className="tabular-nums">Syllabus {pct}%</span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
        <span className="min-w-0">
          {plan.daysLeft > 1 ? `Then ${daily} a day` : 'Exam tomorrow'}
        </span>
        <span className="flex shrink-0 gap-1.5">
          <button type="button" onClick={() => setPlan(start)} aria-label="Start over" className={cn(CHIP, 'px-2.5')}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPlan(p => nextDay(p, pool))} disabled={plan.daysLeft <= 1} className={cn(CHIP, 'border-foreground disabled:opacity-40')}>
            Next day
          </button>
        </span>
      </div>
    </ArtFrame>
  )
}

const DEFAULT_SECTIONS: DemoSection[] = [
  { name: 'Introduction', weight: 10 },
  { name: 'Ratemaking', weight: 45 },
  { name: 'Reserving', weight: 35 },
  { name: 'Professionalism', weight: 10 },
]

/** The strategy step: the two ways a plan can order the syllabus, and the sections taken in that order. */
export function StrategyArt({ sections }: { sections?: DemoSection[] }) {
  const all = sections && sections.length >= 2 ? sections : DEFAULT_SECTIONS
  const weighted = all.some(s => s.weight !== all[0].weight)
  const [order, setOrder] = useState<PlanOrder>('heaviest')
  const rows = orderSections(all, order).slice(0, 4)
  const max = Math.max(...all.map(s => s.weight))
  const listRef = useFlipList<HTMLOListElement>(`${order}:${rows.map(r => r.name).join('|')}`)
  const option = (value: PlanOrder, text: string) => {
    const on = order === value
    return (
      <button
        type="button"
        role="radio"
        aria-checked={on}
        onClick={() => setOrder(value)}
        className={cn(
          'flex items-center gap-2 rounded-[12px] px-3 py-2.5 text-left font-semibold',
          on ? 'border-2 border-foreground' : 'border border-foreground/40 hover:border-foreground',
          TAP,
          FOCUS,
        )}
      >
        <span className="min-w-0 flex-1">{text}</span>
        {on && <CheckMark className={cn('h-4 w-4', ACCENT_TEXT)} />}
      </button>
    )
  }
  return (
    <ArtFrame label="Study the Heaviest Topics First" className="flex flex-col gap-3">
      <div role="radiogroup" aria-label="Order" className="flex flex-col gap-2">
        {option('syllabus', 'Syllabus order')}
        {option('heaviest', 'Heaviest topics first')}
      </div>
      <ol ref={listRef} className="flex flex-col gap-1.5" aria-label="The plan takes">
        {rows.map((s, i) => (
          <li key={s.name} data-flip={s.name} className="flex items-center gap-2">
            <span className="w-3.5 shrink-0 font-bold tabular-nums">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate">{s.name}</span>
            {weighted && (
              <span className="flex w-16 shrink-0 items-center gap-1.5">
                <span className="h-1.5 rounded-full" style={{ ...ACCENT_FILL, width: `${Math.max(8, (s.weight / max) * 100)}%` }} />
                <span className="tabular-nums">{Math.round(s.weight)}%</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </ArtFrame>
  )
}

/**
 * A project attempt: switch Rehearsal and Practice, run the model in R, and
 * write the report up to its word limit.
 */
export function ProjectArt({ inExam = false, limit = 1250 }: { inExam?: boolean; limit?: number }) {
  const [mode, setMode] = useState<'Rehearsal' | 'Practice'>('Rehearsal')
  const [run, setRun] = useState<'idle' | 'running' | 'done'>('idle')
  const [words, setWords] = useState(912)
  useEffect(() => {
    if (run !== 'running') return
    const id = setTimeout(() => setRun('done'), 900)
    return () => clearTimeout(id)
  }, [run])
  const state = reportState(words, limit)
  return (
    <ArtFrame label="Rehearse a project" className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <LogoTile size="sm" style={inExam ? undefined : examAccentStyle('CAS-PCPA')} className="bg-[var(--exam-accent-vivid)] text-white">
          <Car className="h-3.5 w-3.5" />
        </LogoTile>
        <span className="min-w-0 flex-1 truncate font-bold">Collision Claim Severity</span>
        <button
          type="button"
          onClick={() => setMode(m => (m === 'Rehearsal' ? 'Practice' : 'Rehearsal'))}
          aria-label={`${mode}. Switch to ${mode === 'Rehearsal' ? 'Practice' : 'Rehearsal'}`}
          className={cn('inline-flex min-h-8 shrink-0 items-center rounded-full border border-foreground px-3 py-1 text-[13px] font-semibold', TAP, FOCUS)}
        >
          {mode}
        </button>
      </div>
      <p className="-mt-1.5">{mode === 'Rehearsal' ? '16 days to submit. Feedback after you submit.' : 'No deadline. The report is checked as you write.'}</p>
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1 truncate rounded-[8px] border border-border px-2.5 py-2 font-mono text-[13px]">
          fit &lt;- glm(severity ~ ., family = Gamma(link = &quot;log&quot;))
        </div>
        <button
          type="button"
          onClick={() => setRun('running')}
          disabled={run === 'running'}
          aria-label="Run the code"
          className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground', TAP, FOCUS)}
        >
          <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
        </button>
      </div>
      <p className="-mt-1.5 font-mono text-[13px]" aria-live="polite">
        {run === 'running' ? 'Running…' : run === 'done' ? '> Model fitted. Submit to score it on new data.' : ' '}
      </p>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <span className="font-semibold">Report</span>
          <span className={cn('tabular-nums', state === 'over' && 'font-semibold text-answer-incorrect')}>
            {words.toLocaleString('en-US')} / {limit.toLocaleString('en-US')} words
          </span>
        </div>
        <Track pct={(words / limit) * 100} />
      </div>
      <div className="flex justify-end gap-1.5">
        {state === 'over' ? (
          <button type="button" onClick={() => setWords(limit - 38)} className={CHIP}>Cut to fit</button>
        ) : (
          <button type="button" onClick={() => setWords(w => w + PARAGRAPH_WORDS)} className={CHIP}>Write a paragraph</button>
        )}
      </div>
    </ArtFrame>
  )
}

/**
 * A figures project (Exams P, FM and MAS-I): one figure to deliver, read back
 * as it is typed and checked against the data, as Deliver and Results do.
 */
export function FiguresProjectArt() {
  const [typed, setTyped] = useState('0.85')
  const [mark, setMark] = useState<FigureMark | null>(null)
  const read = readAs(typed, 'probability')
  return (
    <ArtFrame label="Deliver a project's figure" className="flex flex-col gap-3">
      <p className="text-[15px] font-bold">The Fraud Flag</p>
      <p className="text-[15px]">A model flagged 60 claims, and 15 of them were fraud. What share of flagged claims are fraud?</p>
      <div className="flex items-center gap-2">
        <input
          value={typed}
          onChange={e => { setTyped(e.target.value); setMark(null) }}
          inputMode="decimal"
          aria-label="Share of flagged claims that are fraud"
          className={cn('h-10 w-28 min-w-0 select-text rounded-[10px] border-[1.5px] border-foreground bg-ground px-3 text-[15px] tabular-nums', FOCUS)}
        />
        <button
          type="button"
          disabled={!read?.ok}
          onClick={() => setMark(gradeFigure(typed, { value: 0.25, model: 0.25, traps: [] }, { unit: 'probability', tolerance: 0.01 }).mark)}
          className={cn(CHIP, 'disabled:opacity-50')}
        >
          Deliver
        </button>
      </div>
      <p className="text-[15px]" aria-live="polite">
        {mark === 'correct' ? 'Right: 15 of 60 is 25.0%.' : mark ? 'Not right. The data give 0.250.' : read?.text ?? 'Type a figure.'}
      </p>
    </ArtFrame>
  )
}

const BLOCKED_IN_PEARSON = new Set(notInPearsonButInExcel)

/**
 * Open in spreadsheet: a question's triangle. Tap an empty cell and its
 * chain-ladder formula is in the bar; press Enter to work it out, or type
 * your own. On Pearson VUE's sheet a function it doesn't have is refused.
 */
export function SpreadsheetArt({ name }: { name?: string | null }) {
  const [filled, setFilled] = useState<Record<string, number>>({})
  const [selected, setSelected] = useState<[number, number]>([2, 3])
  const [formula, setFormula] = useState(suggestedFormula(2, 3))
  const [message, setMessage] = useState<string | null>(null)
  const pearson = name !== 'Excel'
  const value = (r: number, c: number): number | null => {
    const key = cellName(r, c)
    if (key in filled) return filled[key]
    const raw = SHEET[r]?.[c]
    if (r === 0 || c === 0 || !raw) return null
    return Number(raw)
  }
  const pick = (r: number, c: number) => {
    setSelected([r, c])
    setMessage(null)
    const key = cellName(r, c)
    const empty = !SHEET[r][c]
    setFormula(empty && !(key in filled) ? suggestedFormula(r, c) : SHEET[r][c] ? SHEET[r][c] : `=${sheetFigure(filled[key])}`)
  }
  const commit = () => {
    const [r, c] = selected
    if (SHEET[r][c]) { setMessage('That cell is part of the question.'); return }
    const result = evaluateFormula(formula, value, pearson ? BLOCKED_IN_PEARSON : new Set())
    if (result.ok) {
      setFilled(f => ({ ...f, [cellName(r, c)]: result.value }))
      setMessage(null)
      const next = [[2, 3], [3, 2], [3, 3]].find(([nr, nc]) => !(cellName(nr, nc) in filled) && !(nr === r && nc === c))
      if (next) { setSelected([next[0], next[1]]); setFormula(suggestedFormula(next[0], next[1])) }
    } else if (result.reason === 'blocked') {
      setMessage(`${result.name} isn’t on Pearson VUE’s list of functions.`)
    } else if (result.reason === 'unknown') {
      setMessage(`This demo knows SUM, PRODUCT, AVERAGE, MIN, MAX and ROUND. ${result.name} isn’t one of them.`)
    } else {
      setMessage('That formula doesn’t work out. Try =C3*D2/C2.')
    }
  }
  return (
    <ArtFrame label="Practice in the spreadsheet" className="flex flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <label className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[8px] border border-border px-2.5 py-1.5 font-mono text-[13px] focus-within:border-foreground">
          <span className="shrink-0 font-bold">{cellName(...selected)}</span>
          <input
            value={formula}
            onChange={e => { setFormula(e.target.value); setMessage(null) }}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); commit() } }}
            aria-label={`Formula for ${cellName(...selected)}`}
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
        <button type="button" onClick={commit} className={cn(CHIP, 'shrink-0 border-foreground')}>Enter</button>
        {name && <span className="shrink-0 rounded-full border border-foreground px-2 py-0.5 text-[13px] font-semibold">{name}</span>}
      </div>
      <div className="grid grid-cols-4 overflow-hidden rounded-[8px] border border-border tabular-nums">
        {SHEET.flatMap((row, r) => row.map((cell, c) => {
          const key = cellName(r, c)
          const shown = cell || (key in filled ? sheetFigure(filled[key]) : '')
          const isSel = selected[0] === r && selected[1] === c
          const head = r === 0 || c === 0
          return (
            <button
              type="button"
              key={key}
              disabled={head}
              onClick={() => pick(r, c)}
              aria-label={`${key}${shown ? `, ${shown}` : ', empty'}`}
              className={cn(
                'border-b border-r border-border px-2 py-1.5 text-right [&:nth-child(4n)]:border-r-0 [&:nth-last-child(-n+4)]:border-b-0',
                head ? 'font-bold' : TAP,
                !cell && key in filled && cn('font-semibold', ACCENT_TEXT),
                isSel && ACCENT_OUTLINE,
                FOCUS,
              )}
            >
              {shown || ' '}
            </button>
          )
        }))}
      </div>
      <div className="flex min-h-[1.25rem] items-start justify-between gap-2" aria-live="polite">
        <span className={cn('min-w-0', message && 'text-answer-incorrect')}>
          {message ?? (Object.keys(filled).length ? 'Filled in by your formula.' : 'Tap an empty cell, then Enter.')}
        </span>
        {Object.keys(filled).length > 0 && (
          <button type="button" onClick={() => { setFilled({}); pick(2, 3) }} aria-label="Start over" className={cn(CHIP, 'shrink-0 px-2.5')}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </ArtFrame>
  )
}

// A Practice Exam's debrief: the estimated grade, then its sections.
const DEBRIEF_LINES = ['Lost 6 of 24 points, 1 hr 52 min of 1 hr 45 min', 'Lost 3 of 29 points, 1 hr 30 min of 2 hr 7 min']

/** The debrief: slide the score and the grade moves along the CAS's 0 to 10 scale. */
export function DebriefArt({ sitting, sections }: { sitting?: string | null; sections?: string[] }) {
  const names = sections && sections.length > 0 ? sections.slice(0, 2) : ['Ratemaking', 'Reserving']
  const [share, setShare] = useState(93)
  const grade = casGrade(share / 100)
  return (
    <ArtFrame label="See your grade on the CAS’s scale" className="flex flex-col gap-2.5">
      <div className="flex items-baseline gap-2.5">
        <span className={cn('min-w-[1.5ch] text-[32px] font-bold leading-none tabular-nums', ACCENT_TEXT)}>{gradeLabel(grade)}</span>
        <span className="text-[13px] tabular-nums">{share}% of the {sitting ?? 'Fall 2019'} pass mark</span>
      </div>
      <input
        type="range"
        min={30}
        max={120}
        step={1}
        value={share}
        onChange={e => setShare(Number(e.target.value))}
        aria-label="Your score, as a share of the pass mark"
        className="w-full cursor-pointer accent-foreground"
      />
      <ul className="flex flex-col">
        {names.map((name, i) => [name, DEBRIEF_LINES[i]]).map(([name, line]) => (
          <li key={name} className="border-b border-border py-1 last:border-b-0">
            <span className="block truncate font-bold">{name}</span>
            <span className="block truncate">{line}</span>
          </li>
        ))}
      </ul>
    </ArtFrame>
  )
}

/** Analytics: pick a span, tap a column for its day, and step through the marks each section cost. */
export function AnalyticsArt({ section, sections }: { section?: string | null; sections?: string[] }) {
  const [span, setSpan] = useState<Span>(30)
  const [picked, setPicked] = useState<number | null>(null)
  const [lossAt, setLossAt] = useState(0)
  const columns = useMemo(() => analyticsColumns(span), [span])
  const names = sections && sections.length > 0 ? sections : [section ?? 'Loss Development', 'Ratemaking', 'Credibility']
  const losses = marksLost(names, span)
  const loss = losses[lossAt % Math.max(1, losses.length)]
  const max = Math.max(...columns.map(d => d.right + d.missed), 1)
  const col = picked !== null ? columns[picked] : null
  return (
    <ArtFrame label="Analyze where you’re losing marks" className="flex flex-col gap-3">
      <div className="flex items-baseline gap-2">
        <span className="text-[28px] font-bold leading-none tabular-nums">
          {col ? (col.right + col.missed ? Math.round((col.right / (col.right + col.missed)) * 100) : 0) : accuracy(columns)}%
        </span>
        <span className="min-w-0 flex-1 truncate font-medium">{col ? col.label : 'accuracy'}</span>
        <span role="radiogroup" aria-label="Span" className="flex shrink-0 gap-1">
          {SPANS.map(s => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={span === s}
              onClick={() => { setSpan(s); setPicked(null) }}
              className={cn('inline-flex min-h-8 items-center rounded-full border px-2.5 py-1 text-[13px] font-semibold tabular-nums', span === s ? 'border-transparent bg-pick text-pick-foreground' : cn('border-foreground/40 hover:border-foreground', TAP), FOCUS)}
            >
              {s}d
            </button>
          ))}
        </span>
      </div>
      <div className="flex h-12 items-end gap-1">
        {columns.map((d, i) => (
          <button
            key={`${span}-${i}`}
            type="button"
            aria-label={`${d.label}: ${d.right} right, ${d.missed} missed`}
            aria-pressed={picked === i}
            onClick={() => setPicked(p => (p === i ? null : i))}
            className={cn(
              'flex h-full flex-1 cursor-pointer flex-col justify-end gap-0.5 rounded-sm transition-opacity hover:opacity-80',
              EASE,
              picked !== null && picked !== i && 'opacity-35',
              FOCUS,
            )}
          >
            {d.missed > 0 && <span className={cn('block rounded-sm transition-[height]', EASE, ANSWER_FILL.incorrect)} style={{ height: `${(d.missed / max) * 100}%` }} />}
            {d.right > 0 && <span className={cn('block rounded-sm transition-[height]', EASE, ANSWER_FILL.correct)} style={{ height: `${(d.right / max) * 100}%` }} />}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setLossAt(i => i + 1)}
        aria-label={loss ? `Marks lost: ${loss.name}, ${loss.marks}. Show the next section` : 'Marks lost'}
        className={cn('-mx-2 flex min-h-10 items-center justify-between rounded-[10px] border border-foreground/40 px-2.5 py-2 text-left hover:border-foreground', TAP, FOCUS)}
      >
        <span className="shrink-0 font-semibold">Marks lost</span>
        <span className="min-w-0 truncate pl-3 tabular-nums">{loss ? `${loss.name} ${loss.marks}` : '0'}</span>
        <ChevronRight aria-hidden="true" className="ml-1 h-4 w-4 shrink-0" />
      </button>
    </ArtFrame>
  )
}

/** A quiz's answers as one bar, a segment a question, in the order served. */
function AnswerBar({ answers }: { answers: readonly boolean[] }) {
  return (
    <span className="flex h-1.5 min-w-0 flex-1 gap-px overflow-hidden rounded-full">
      {answers.map((right, i) => (
        <span key={i} className={cn('flex-1', ANSWER_FILL[right ? 'correct' : 'incorrect'])} />
      ))}
    </span>
  )
}

const HISTORY_FILTERS: (DemoKind | 'All')[] = ['All', 'Quiz', 'Practice Exam']

/** Quiz history: filter the quizzes by kind, and open one to read its results again. */
export function HistoryArt({ concepts }: { concepts?: string[] }) {
  const quizzes = useMemo(() => historyDemo(concepts ?? []), [concepts])
  const [kind, setKind] = useState<DemoKind | 'All'>('All')
  const [open, setOpen] = useState<DemoQuiz | null>(null)
  const shown = historyOfKind(quizzes, kind)
  if (open) {
    const score = historyScore(open)
    return (
      <ArtFrame label="Look back at every quiz" className="flex flex-col gap-2.5">
        <button type="button" onClick={() => setOpen(null)} className={cn('-ml-1.5 flex min-h-8 items-center gap-0.5 self-start rounded-[8px] px-1.5 font-semibold', TAP, FOCUS)}>
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          Quiz history
        </button>
        <div className="flex items-baseline gap-2">
          <span className="text-[28px] font-bold leading-none tabular-nums">{score.label}</span>
          <span className="min-w-0 truncate font-medium">{open.kind}, {open.day === 'Today' || open.day === 'Yesterday' ? open.day.toLowerCase() : open.day}</span>
        </div>
        <AnswerBar answers={open.answers} />
        <div className="border-t border-border pt-2">
          <span className="font-semibold">To fix</span>
          <ul className="mt-1 flex flex-col gap-0.5">
            {open.missed.slice(0, 3).map((name, i) => (
              <li key={`${name}-${i}`} className="flex items-center gap-1.5 truncate">
                <span aria-hidden="true" className={cn('h-1.5 w-1.5 shrink-0 rounded-full', ANSWER_FILL.incorrect)} />
                {name}
              </li>
            ))}
            {open.missed.length > 3 && <li className="pl-3">and {open.missed.length - 3} more</li>}
          </ul>
        </div>
      </ArtFrame>
    )
  }
  return (
    <ArtFrame label="Look back at every quiz" className="flex flex-col gap-2.5">
      <div className="flex items-baseline gap-2">
        <span className="text-[28px] font-bold leading-none tabular-nums">{historyAccuracy(shown)}%</span>
        <span className="min-w-0 flex-1 truncate font-medium">over {shown.length} {shown.length === 1 ? 'quiz' : 'quizzes'}</span>
      </div>
      <span role="radiogroup" aria-label="Kind" className="flex gap-1">
        {HISTORY_FILTERS.map(k => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={kind === k}
            onClick={() => setKind(k)}
            className={cn('inline-flex min-h-8 items-center rounded-full border px-2.5 py-1 text-[13px] font-semibold', kind === k ? 'border-transparent bg-pick text-pick-foreground' : cn('border-foreground/40 hover:border-foreground', TAP), FOCUS)}
          >
            {k}
          </button>
        ))}
      </span>
      <ul className="flex flex-col">
        {shown.map(q => {
          const score = historyScore(q)
          return (
            <li key={`${q.day}-${q.kind}`} className="border-b border-border last:border-b-0">
              <button
                type="button"
                onClick={() => setOpen(q)}
                aria-label={`${q.kind}, ${q.day}: ${score.label}. Open its results`}
                className={cn('-mx-1.5 flex w-[calc(100%+0.75rem)] items-center gap-2 rounded-[8px] px-1.5 py-2 text-left', TAP, FOCUS)}
              >
                <span className="flex w-[7rem] shrink-0 flex-col leading-tight">
                  <span className="truncate font-semibold">{q.day}</span>
                  <span className="truncate">{q.kind}</span>
                </span>
                <AnswerBar answers={q.answers} />
                <span className="shrink-0 whitespace-nowrap text-right tabular-nums">{score.label}</span>
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              </button>
            </li>
          )
        })}
      </ul>
    </ArtFrame>
  )
}

const EPISODE_SECONDS = 663

/** The daily podcast: play it, and the episode reads through the day's concepts, a part at a time. */
export function PodcastArt({ concept, concepts }: { concept?: string | null; concepts?: string[] }) {
  const list = concepts && concepts.length > 0 ? concepts.slice(0, 4) : [concept ?? 'Poisson Distribution', 'Bayes Theorem', 'Loss Development']
  const [at, setAt] = useState(252)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!playing) return
    // A demo second is twelve of the episode's, so the parts go by while you watch.
    const id = setInterval(() => setAt(t => {
      const next = t + 6
      if (next >= EPISODE_SECONDS) { setPlaying(false); return EPISODE_SECONDS }
      return next
    }), 500)
    return () => clearInterval(id)
  }, [playing])
  const now = episodeAt(at, EPISODE_SECONDS, list)
  return (
    <ArtFrame label="Listen to your study plan" className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => { if (at >= EPISODE_SECONDS) setAt(0); setPlaying(p => !p) }}
          aria-label={playing ? 'Pause' : 'Play'}
          aria-pressed={playing}
          className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-current', ACCENT_TEXT, TAP, FOCUS)}
        >
          {playing
            ? <Pause className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
            : at > 0 && at < EPISODE_SECONDS ? <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" /> : <Headphones className="h-4 w-4" aria-hidden="true" />}
        </button>
        <span className="min-w-0 flex-1 truncate font-bold">Listen to today’s plan</span>
        <span className="shrink-0">11 min</span>
      </div>
      <div className="flex flex-col gap-2">
        <Track pct={(at / EPISODE_SECONDS) * 100} label="Episode position" onSeek={share => setAt(Math.round(share * EPISODE_SECONDS))} />
        <div className="flex justify-between gap-2">
          <span className="min-w-0 truncate" aria-live="polite">{now.concept}<span className="font-semibold"> · {now.part}</span></span>
          <span className="shrink-0 tabular-nums">{clock(at)} / {clock(EPISODE_SECONDS)}</span>
        </div>
      </div>
    </ArtFrame>
  )
}

// Bar heights for the waveform, as a fraction of the track.
const WAVE = [0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.65, 0.4, 0.8, 0.55, 0.95, 0.7, 0.45, 0.6, 0.3, 0.5, 0.25, 0.35, 0.2, 0.3]
const PLAYED = 11

/** Listen: a page read aloud, the sentence being spoken marked. */
export function ListenArt() {
  return (
    <ArtFrame still>
      <p className="leading-relaxed">
        The chain ladder method projects{' '}
        <span className="rounded-sm bg-foreground px-0.5 text-ground">
          ultimate losses from historical development patterns
        </span>
        , assuming future development will follow the past.
      </p>
      <div className="mt-3 flex items-center gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground">
          <Pause className="h-3.5 w-3.5" fill="currentColor" />
        </span>
        <div className="flex h-7 flex-1 items-center gap-[3px]">
          {WAVE.map((h, i) => (
            <span
              key={i}
              className={cn('w-full rounded-full', i < PLAYED ? 'bg-foreground' : 'bg-border')}
              style={{ height: `${h * 100}%` }}
            />
          ))}
        </div>
      </div>
    </ArtFrame>
  )
}

/**
 * Cowork: a deliverable's exhibit, columns laid out and ready for Excel. The
 * grid is too small for its words at 13px, so it is drawn as a wireframe:
 * the header row in bold bars, the cells as lines.
 */
export function CoworkArt() {
  return (
    <ArtFrame still>
      <div className="mb-2.5 flex items-center gap-1.5">
        <FileSpreadsheet className="h-4 w-4" />
        <span className="font-semibold">Rate indication.xlsx</span>
      </div>
      <div className="grid grid-cols-4 overflow-hidden rounded-[8px] border border-border">
        {Array.from({ length: 16 }, (_, i) => (
          <div
            key={i}
            className="flex h-6 items-center border-b border-r border-border px-1.5 [&:nth-child(4n)]:border-r-0 [&:nth-last-child(-n+4)]:border-b-0"
          >
            <span className={cn('block h-1.5 rounded-full', i < 4 ? 'w-3/4 bg-foreground' : i % 4 === 0 ? 'w-2/3 bg-border' : 'w-0')} />
          </div>
        ))}
      </div>
    </ArtFrame>
  )
}
