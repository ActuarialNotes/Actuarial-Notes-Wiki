// The Projects preview's demo (lib/projectDemo.ts): one invented reserving
// case played through the four steps a project is worked in. Each step plays
// for a few seconds and the next follows; the steps under the picture are
// buttons, and pressing one plays that step from its start. With reduced
// motion nothing moves or advances on its own: each step is a still picture,
// shown when its button is pressed.

import { useCallback, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { PROJECT_LOOP } from '@/lib/projectPreview'
import {
  DEMO_AGES,
  DEMO_SCENES,
  DEMO_TRIANGLE,
  PROJECT_DEMO_STEP_MS,
  demoSegment,
  demoSelectionRange,
  demoSelections,
  demoUltimateFactor,
  nextDemoStep,
} from '@/lib/projectDemo'
import { cn } from '@/lib/utils'

const at = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` })
const fmt = (x: number) => x.toFixed(2)

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function ProjectDemo() {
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
        aria-label={DEMO_SCENES[step]}
        className="relative h-[262px] overflow-hidden rounded-[18px] border-[1.5px] border-foreground"
      >
        <div key={play} className="project-demo-in absolute inset-0 p-[18px]" data-testid="project-demo-scene" data-step={PROJECT_LOOP[step].title}>
          {step === 0 && <BriefScene />}
          {step === 1 && <WorkScene />}
          {step === 2 && <SubmitScene />}
          {step === 3 && <ResultsScene />}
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

function BriefScene() {
  return (
    <>
      <div className="project-demo-rise mx-auto mt-1.5 flex w-60 flex-col gap-[7px] rounded-[10px] bg-foreground px-4 py-3.5 text-background" style={at(0.1)}>
        <div className="text-[13px] font-extrabold tracking-[0.12em]">MEMO</div>
        <div className="text-[13px]">From: Head of Reserving</div>
        <div className="text-sm font-bold leading-tight">Are our reserves for auto liability enough?</div>
        <Lines widths={['100%', '82%', '64%']} className="bg-background/25" />
      </div>
      <div className="project-demo-clip absolute bottom-[30px] right-[42px] flex items-center gap-1.5 rounded-full border-[1.5px] border-foreground bg-ground px-3 py-1 text-[13px] font-semibold" style={at(0.8)}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 12l-8.5 8.5a5 5 0 01-7-7L14 5a3.3 3.3 0 014.7 4.7L10 18.3a1.7 1.7 0 01-2.3-2.3L15.5 8" />
        </svg>
        claims.csv
      </div>
    </>
  )
}

function Pill({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        'rounded-full border-[1.5px] px-2.5 text-[13px]',
        on ? 'border-foreground bg-foreground font-bold text-background' : 'border-border font-semibold',
      )}
    >
      {children}
    </span>
  )
}

function WorkScene() {
  const selections = demoSelections()
  const head = 'py-[2px] text-[13px] font-semibold'
  // The triangle fills a cell at a time, then the selections under it.
  let cell = 0
  return (
    <>
      <div className="mb-2 flex gap-1.5">
        <Pill on>Spreadsheet</Pill>
        <Pill>R</Pill>
        <Pill>Python</Pill>
      </div>
      <div className="grid grid-cols-[62px_repeat(5,minmax(0,1fr))] gap-[3px] text-[13px] leading-[17px] tabular-nums">
        <div />
        {[...DEMO_AGES, 'Tail'].map(a => <div key={a} className={cn(head, 'text-center')}>{a}</div>)}
        {DEMO_TRIANGLE.map(row => (
          <Row key={row.year} label={`AY ${row.year}`}>
            {DEMO_AGES.map((_, age) =>
              age < row.factors.length
                ? <div key={age} className="project-demo-cell rounded-[3px] py-[2px] text-center" style={at(0.1 * ++cell)}>{fmt(row.factors[age])}</div>
                : <div key={age} />,
            )}
            <div />
          </Row>
        ))}
        <Row label="Selected" strong>
          {selections.map((f, i) => (
            <div key={i} className="project-demo-select rounded-[3px] py-[2px] text-center font-bold" style={at(1.3 + i * 0.12)}>{fmt(f)}</div>
          ))}
        </Row>
      </div>
      <div className="project-demo-pop mt-2 rounded-lg border-[1.5px] border-foreground px-2.5 py-1 font-mono text-[13px] leading-[17px]" style={at(2.1)}>
        12 to ultimate: =PRODUCT({demoSelectionRange()}) → {fmt(demoUltimateFactor(selections))}
      </div>
    </>
  )
}

function Row({ label, strong, children }: { label: string; strong?: boolean; children: ReactNode }) {
  return (
    <>
      <div className={cn('whitespace-nowrap py-[2px] text-[13px]', strong ? 'font-bold' : 'font-medium')}>{label}</div>
      {children}
    </>
  )
}

function SubmitScene() {
  return (
    <div className="flex flex-col items-center">
      <div className="project-demo-send flex w-[170px] flex-col gap-1.5 rounded-lg bg-foreground p-3 text-background">
        <div className="text-[13px] font-extrabold">Reserve review</div>
        <div className="flex items-center gap-2 rounded-md border-[1.5px] border-background px-1.5 py-1 text-[13px] font-semibold">
          Indicated reserve
          <span className="h-1.5 flex-1 rounded-full bg-background/40" />
        </div>
        <Lines widths={['100%', '86%', '70%']} className="bg-background/25" />
      </div>
      <div className="absolute bottom-[26px] left-1/2 flex h-[46px] w-[200px] -translate-x-1/2 items-center justify-center rounded-b-xl border-[1.5px] border-t-0 border-foreground">
        <span className="project-demo-pop text-sm font-extrabold tracking-wide" style={at(2.1)}>Submitted</span>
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

function ResultsScene() {
  const row = 'flex items-center gap-2.5 text-sm'
  return (
    <div className="flex flex-col gap-[9px]">
      <div className="text-[13px] font-bold">Results</div>
      <div className={row}><Mark tone="correct" delay={0.4}>✓</Mark>Development factors</div>
      <div className={row}><Mark tone="correct" delay={0.8}>✓</Mark>Indicated reserve</div>
      <div className={row}><Mark tone="partial" delay={1.2}>½</Mark>Report</div>
      <div className="project-demo-pop mt-1 rounded-xl border-[1.5px] border-foreground px-3 py-2.5 text-[13px] leading-snug" style={at(1.7)}>
        <span className="font-bold">Examiner’s notes.</span> The data hid a change in case reserving in 2021. You found it.
      </div>
    </div>
  )
}
