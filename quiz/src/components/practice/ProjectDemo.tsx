// The Projects preview's demo (lib/projectDemo.ts): one invented case for the
// exam in focus, played through the four steps a project is worked in. Each
// step plays for a few seconds and the next follows; the steps under the
// picture are buttons, and pressing one plays that step from its start. With
// reduced motion nothing moves or advances on its own: each step is a still
// picture, shown when its button is pressed.

import { useCallback, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { PROJECT_LOOP } from '@/lib/projectPreview'
import {
  PROJECT_DEMO_STEP_MS,
  demoCase,
  demoScenes,
  demoSegment,
  nextDemoStep,
  type DemoCase,
  type DemoTable,
} from '@/lib/projectDemo'
import { cn } from '@/lib/utils'

const at = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` })

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function ProjectDemo({ examKey }: { examKey: string | null }) {
  const demo = useMemo(() => demoCase(examKey), [examKey])
  const scenes = useMemo(() => demoScenes(demo), [demo])
  const still = useMemo(prefersReducedMotion, [])
  const [step, setStep] = useState(0)
  // Bumped on every move, so the scene and its piece of the bar start again
  // even when the step pressed is the one already playing.
  const [play, setPlay] = useState(0)

  useEffect(() => {
    if (still) return
    const timer = window.setTimeout(() => {
      setStep(s => nextDemoStep(s))
      setPlay(p => p + 1)
    }, PROJECT_DEMO_STEP_MS)
    return () => window.clearTimeout(timer)
  }, [still, play])

  const go = useCallback((i: number) => {
    setStep(i)
    setPlay(p => p + 1)
  }, [])

  return (
    <div className={cn('flex flex-col gap-3', still && 'project-demo-still')} data-testid="project-demo">
      <div
        role="img"
        aria-label={scenes[step]}
        className="relative h-[292px] overflow-hidden rounded-[18px] border-[1.5px] border-foreground"
      >
        <div key={play} className="project-demo-in absolute inset-0 p-[18px]" data-testid="project-demo-scene" data-step={PROJECT_LOOP[step].title}>
          {step === 0 && <BriefScene brief={demo.brief} />}
          {step === 1 && <WorkScene demo={demo} />}
          {step === 2 && <SubmitScene submit={demo.submit} />}
          {step === 3 && <ResultsScene results={demo.results} />}
        </div>
        <div className="absolute inset-x-[18px] bottom-2.5 flex gap-1" aria-hidden="true">
          {PROJECT_LOOP.map((s, i) => {
            const state = demoSegment(i, step)
            return (
              <div key={s.title} className="h-[3px] flex-1 overflow-hidden rounded-sm bg-border">
                <i
                  key={state === 'current' ? `play-${play}` : state}
                  className={cn(
                    'block h-full origin-left bg-foreground',
                    state === 'todo' && 'scale-x-0',
                    state === 'current' && !still && 'project-demo-fill',
                  )}
                  style={state === 'current' ? { animationDuration: `${PROJECT_DEMO_STEP_MS}ms` } : undefined}
                />
              </div>
            )
          })}
        </div>
      </div>

      <ol className="flex flex-col" aria-label="How a project is played" data-pick-slide="none">
        {PROJECT_LOOP.map((s, i) => {
          const on = i === step
          return (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={on ? 'step' : undefined}
                className={cn(
                  'flex w-full items-start gap-3 py-1.5 text-left text-[15px] leading-snug transition-opacity duration-200',
                  on ? 'opacity-100' : 'opacity-45 hover:opacity-70',
                )}
                data-testid={`project-demo-step-${i + 1}`}
              >
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-sm font-bold tabular-nums transition-colors duration-200',
                    on && 'bg-foreground text-background',
                  )}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="font-semibold">{s.title}.</span> {s.body}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function Lines({ widths, className }: { widths: string[]; className?: string }) {
  return (
    <>
      {widths.map(w => (
        <div key={w} className={cn('h-1.5 rounded-full', className)} style={{ width: w }} />
      ))}
    </>
  )
}

function BriefScene({ brief }: { brief: DemoCase['brief'] }) {
  return (
    <>
      <div className="project-demo-rise mx-auto mt-1 flex w-64 max-w-full flex-col gap-[7px] rounded-[10px] bg-foreground px-4 py-3.5 text-background" style={at(0.1)}>
        <div className="text-[11px] font-extrabold tracking-[0.12em]">MEMO</div>
        <div className="text-xs opacity-75">From: {brief.from}</div>
        <div className="text-sm font-bold leading-tight">{brief.ask}</div>
        <div className="project-demo-rise text-xs leading-snug opacity-85" style={at(0.5)}>{brief.context}</div>
        <Lines widths={['72%']} className="bg-background/25" />
      </div>
      <div className="project-demo-clip absolute bottom-[30px] right-[42px] flex items-center gap-1.5 rounded-full border-[1.5px] border-foreground bg-background px-3 py-1 text-[13px] font-semibold" style={at(0.8)}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 12l-8.5 8.5a5 5 0 01-7-7L14 5a3.3 3.3 0 014.7 4.7L10 18.3a1.7 1.7 0 01-2.3-2.3L15.5 8" />
        </svg>
        {brief.file}
      </div>
    </>
  )
}

function Pill({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        'rounded-full border-[1.5px] px-2.5 text-xs',
        on ? 'border-foreground bg-foreground font-bold text-background' : 'border-border font-semibold text-muted-foreground',
      )}
    >
      {children}
    </span>
  )
}

function WorkScene({ demo }: { demo: DemoCase }) {
  const { work } = demo
  return (
    <>
      <div className="mb-2 flex gap-1.5">
        {demo.workspaces.map((w, i) => <Pill key={w} on={i === 0}>{w}</Pill>)}
      </div>
      {work.kind === 'table' ? <TableWork table={work.table} /> : <NotesWork heading={work.heading} points={work.points} />}
    </>
  )
}

function TableWork({ table }: { table: DemoTable }) {
  const head = 'py-1 text-[10px] text-muted-foreground'
  const columns = { gridTemplateColumns: `58px repeat(${table.columns.length}, minmax(0, 1fr))` }
  // The table fills a cell at a time, then the result row under it.
  let cell = 0
  const done = 0.1 * table.rows.reduce((n, r) => n + r.cells.filter(c => c !== null).length, 0)
  const selectAt = Math.min(1.3, done + 0.2)
  return (
    <>
      <div className="grid gap-[3px] text-[11px] tabular-nums" style={columns}>
        <div />
        {table.columns.map(a => <div key={a} className={cn(head, 'truncate text-center')}>{a}</div>)}
        {table.rows.map(row => (
          <Row key={row.label} label={row.label}>
            {row.cells.map((c, i) =>
              c === null
                ? <div key={i} />
                : <div key={i} className="project-demo-cell truncate rounded-[3px] py-1 text-center" style={at(0.1 * ++cell)}>{c}</div>,
            )}
          </Row>
        ))}
        <Row label={table.result.label} strong>
          {table.result.cells.map((c, i) => (
            <div key={i} className="project-demo-select truncate rounded-[3px] py-1 text-center font-bold" style={at(selectAt + i * 0.12)}>{c}</div>
          ))}
        </Row>
      </div>
      <div className="project-demo-pop mt-2 rounded-lg border-[1.5px] border-foreground px-2.5 py-1 font-mono text-xs" style={at(2.1)}>
        {table.formula}
      </div>
    </>
  )
}

function NotesWork({ heading, points }: { heading: string; points: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-[13px] font-bold">{heading}</div>
      {points.map((p, i) => (
        <div key={p} className="project-demo-rise flex items-start gap-2 text-[13px] leading-snug" style={at(0.2 + i * 0.45)}>
          <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
          {p}
        </div>
      ))}
    </div>
  )
}

function Row({ label, strong, children }: { label: string; strong?: boolean; children: ReactNode }) {
  return (
    <>
      <div className={cn('truncate py-1 text-[10px]', strong ? 'font-bold' : 'text-muted-foreground')}>{label}</div>
      {children}
    </>
  )
}

// The deliverable's headline figure and what it means, then the paper drops
// into the tray, still readable, and is stamped Submitted.
function SubmitScene({ submit }: { submit: DemoCase['submit'] }) {
  return (
    <div className="mx-auto mt-1 flex w-[244px] max-w-full flex-col">
      <div className="project-demo-send relative z-10 mx-3 flex flex-col gap-1.5 rounded-lg bg-foreground p-3 text-background">
        <div className="text-xs font-extrabold">{submit.title}</div>
        <div className="flex items-baseline justify-between gap-2 rounded-md border-[1.5px] border-background px-2 py-1">
          <span className="truncate text-[11px] font-semibold">{submit.figure}</span>
          <span className="shrink-0 text-[15px] font-extrabold tabular-nums">{submit.value}</span>
        </div>
        <div className="text-[11px] leading-snug opacity-85">{submit.conclusion}</div>
        <Lines widths={['100%', '70%']} className="bg-background/25" />
      </div>
      <div className="-mt-6 flex h-[62px] items-end justify-center rounded-b-xl border-[1.5px] border-t-0 border-foreground pb-2">
        <span className="project-demo-pop text-sm font-extrabold tracking-wide" style={at(2)}>Submitted</span>
      </div>
    </div>
  )
}

function Mark({ tone, delay, children }: { tone: 'correct' | 'partial'; delay: number; children: ReactNode }) {
  return (
    <span
      className={cn(
        'project-demo-pop flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold text-background',
        tone === 'correct' ? 'bg-answer-correct' : 'bg-answer-partial',
      )}
      style={at(delay)}
    >
      {children}
    </span>
  )
}

function ResultsScene({ results }: { results: DemoCase['results'] }) {
  const row = 'flex items-center gap-2.5 text-sm'
  return (
    <div className="flex flex-col gap-[7px]">
      <div className="text-[13px] font-bold text-muted-foreground">Results</div>
      {results.checks.map((c, i) => (
        <div key={c.label} className={row}>
          <Mark tone={c.mark} delay={0.4 * (i + 1)}>{c.mark === 'correct' ? '✓' : '½'}</Mark>
          <span className="min-w-0 leading-tight">
            {c.label}
            <span className="project-demo-rise block text-xs text-muted-foreground" style={at(0.4 * (i + 1) + 0.15)}>{c.reason}</span>
          </span>
        </div>
      ))}
      <div className="project-demo-pop mt-1 rounded-xl border-[1.5px] border-foreground px-3 py-2.5 text-[13px] leading-snug" style={at(0.4 * results.checks.length + 0.5)}>
        <span className="font-bold">Examiner’s notes.</span> {results.note}
      </div>
    </div>
  )
}
