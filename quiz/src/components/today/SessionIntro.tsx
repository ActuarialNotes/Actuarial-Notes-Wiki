// The session intro: what plays between Today's Start and the first question
// (docs/redesign-spec.md §4, "Starting the session"). One short screen whose
// job is to show which questions were picked and which of them are new.
//
// Today's concepts land at once at the top, under a line saying how many
// questions there are on them. Then the session is built below them: each
// question drops into "Your session" a beat after the last, marked New (never
// answered: a filled number and a New tag) or with what the reader did on it before (an outlined number
// and "Missed before", "Seen before", "Seen today"), and the concepts it covers
// first fill in the plan's tint. The misses go in first; a top-up, for a
// session sized in minutes, comes last. It ends on the count — "8 questions ·
// 5 new · 10 min" — held long enough to read, and the quiz starts.
//
// Nothing is decided here: `plan` is `planSessionQuiz`'s, and the quiz it
// launches is that plan's ids. Skip (or a tap anywhere, or Esc) ends it, and
// with reduced motion it shows its last frame for a moment and goes on. The
// questions share one time cap, so a long session plays no longer than a
// short one: about four seconds in all.
//
// It is heard as well as seen, on the desk's cues (docs/sound-design.md, "The
// session intro"): the concepts dealt, the count put down, each question slid
// onto the session with a wooden note a rung higher than the last (a pencil
// tick when it covers a concept first), an open fifth when every concept is
// covered, and `launch` at the end, finishing the phrase Start's `begin` left
// open. Every step lands on a grid of thirty-seconds at 84 bpm, `begin`'s own
// tempo, kept against the clock rather than added up from timers.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { LevelSquare } from '@/components/LevelSquare'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import type { SoundEvent } from '@/lib/soundConfig'
import { playSound, resetSoundCombo } from '@/lib/soundEngine'
import { newQuestionCount, type QuestionSeen, type SessionQuizPlan } from '@/lib/sessionIntro'
import { cn } from '@/lib/utils'

interface SessionIntroProps {
  plan: SessionQuizPlan
  /** The session length, for the closing line. */
  minutes: number
  /** Where Today's card was, so the intro grows out of it; null to fade in. */
  origin: DOMRect | null
  onDone: () => void
}

interface Row { key: string; n: number; label: string; fix: boolean; seen: QuestionSeen }

/** A tap this soon after Start is the same press, not a skip. */
const SKIP_GUARD_MS = 400
/** One eighth at 84 bpm: `begin` counts in on its sixteenths. Every step lands on this grid. */
const EIGHTH = 60_000 / 84 / 2
const SIXTEENTH = EIGHTH / 2
/** The longest the questions may take to drop in, in eighths. */
const ROWS_EIGHTHS = 7
/** How long the closing count is held, in eighths. */
const HOLD_EIGHTHS = 4
/** At most this many questions are heard landing; the rest land silently. */
const ROWS_HEARD = 12

/** The step that fits `count` rows in the cap: a dotted sixteenth, a sixteenth, a thirty-second, or less for a long session. */
function rowStep(count: number): number {
  const raw = (ROWS_EIGHTHS * EIGHTH) / Math.max(1, count)
  if (raw >= 1.5 * SIXTEENTH) return 1.5 * SIXTEENTH
  if (raw >= SIXTEENTH) return SIXTEENTH
  if (raw >= SIXTEENTH / 2) return SIXTEENTH / 2
  return Math.max(16, raw)
}

/** What a row says about the question's past, beside its name. */
const SEEN_NOTE: Record<Exclude<QuestionSeen, null>, string> = {
  new: 'New',
  missed: 'Missed before',
  right: 'Seen before',
  today: 'Seen today',
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export default function SessionIntro({ plan, minutes, origin, onDone }: SessionIntroProps) {
  useBodyScrollLock(true)
  const reduce = useMemo(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, [])
  const n = plan.concepts.length
  const total = plan.ids.length
  const fromPool = plan.pool.length - plan.held.count
  const fresh = newQuestionCount(plan)

  const [grown, setGrown] = useState(!origin || reduce)
  const [conceptsIn, setConceptsIn] = useState(false)
  const [rows, setRows] = useState<Row[]>([])
  const [covered, setCovered] = useState<Set<number>>(new Set())
  const [line, setLine] = useState<ReactNode>(null)

  const sessionRef = useRef<HTMLOListElement>(null)
  const doneRef = useRef(false)
  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    // The second half of Start's phrase: `begin` left its note hanging.
    playSound('launch')
    onDone()
  }, [onDone])
  // A tap anywhere skips, once the intro has been up long enough that the tap
  // can't be a second press of Start.
  const openedAt = useRef(performance.now())
  const tapToSkip = useCallback(() => {
    if (performance.now() - openedAt.current > SKIP_GUARD_MS) finish()
  }, [finish])

  // Each part keeps its own share of the screen. The session list keeps its
  // newest row in view, what no longer fits scrolling up off its top.
  useEffect(() => {
    let frame = 0
    const pin = () => {
      const el = sessionRef.current
      if (el) {
        const over = el.scrollHeight > el.clientHeight + 1
        el.classList.toggle('session-intro-overflow', over)
        if (over) el.scrollTop = el.scrollHeight
      }
      frame = requestAnimationFrame(pin)
    }
    frame = requestAnimationFrame(pin)
    return () => cancelAnimationFrame(frame)
  }, [])

  // ── The timeline ──────────────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false
    // The clock is kept against when the intro opened, not added up from
    // timers, so a late timer never pushes the rest of the cues off the beat.
    const t0 = performance.now()
    let cursor = 0
    const until = (at: number) => new Promise<void>((resolve, reject) => {
      const wait = reduce ? 0 : Math.max(0, t0 + at - performance.now())
      window.setTimeout(() => (cancelled ? reject(new Error('cancelled')) : resolve()), wait)
    })
    const wait = (ms: number) => { cursor += ms; return until(cursor) }
    /** On to the next eighth, so a part starts on the beat whatever came before it. */
    const toBeat = () => { cursor = Math.ceil(cursor / EIGHTH - 1e-6) * EIGHTH; return until(cursor) }
    const cue = (event: SoundEvent) => { if (!reduce && !cancelled) playSound(event) }

    let num = 0
    const add = (row: Omit<Row, 'n'>) => setRows(r => [...r, { ...row, n: ++num }])
    // Every question slid onto the session climbs a rung from the first.
    resetSoundCombo('fileAway')

    const run = async () => {
      // The card grows into the screen over one eighth, under `begin`'s note,
      // and today's concepts land with the question count.
      await wait(16)
      setGrown(true)
      setConceptsIn(true)
      setLine(<><b>{plural(fromPool, 'question')}</b> on today's concepts.</>)
      cue('deal')
      await wait(EIGHTH - 16)
      cue('putDown')
      await wait(EIGHTH)

      // The session, one question at a time: the misses, then the questions
      // that cover the rest, then any top-up. A question covering a concept
      // first ticks it in.
      const done = new Set<number>()
      const steps = [
        ...plan.fix.map(f => ({ id: f.id, label: f.label, covered: f.covered, seen: f.seen, fix: true })),
        ...plan.picks.map(p => ({ id: p.id, label: p.label, covered: p.covered, seen: p.seen, fix: false })),
      ]
      const step = rowStep(steps.length)
      for (let i = 0; i < steps.length; i++) {
        const r = steps[i]
        if (r.covered.length > 0) {
          if (i < ROWS_HEARD) cue('tick')
          for (const c of r.covered) done.add(c)
          setCovered(new Set(done))
        }
        add({ key: `${r.fix ? 'f' : 'q'}:${r.id}`, label: r.label, fix: r.fix, seen: r.seen })
        if (i < ROWS_HEARD) cue('fileAway')
        await wait(step)
      }

      // The count, held long enough to read.
      await toBeat()
      if (done.size === n) cue('planForm')
      setLine(<><b>{plural(total, 'question')}</b>{fresh !== null && <> · <b>{fresh} new</b></>} · {minutes} min</>)
      await wait(HOLD_EIGHTHS * EIGHTH)
      if (reduce) await new Promise(res => window.setTimeout(res, 1500))
      if (!cancelled) finish()
    }
    run().catch(() => { /* skipped or unmounted */ })
    return () => { cancelled = true }
    // The plan is fixed for the intro's life: run once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') finish() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [finish])

  // ── Drawing ───────────────────────────────────────────────────────────────
  const clip = !grown && origin
    ? `inset(${origin.top}px ${window.innerWidth - origin.right}px ${window.innerHeight - origin.bottom}px ${origin.left}px round 24px)`
    : 'inset(0px 0px 0px 0px round 0px)'

  const overlay = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Starting today's session"
      data-testid="session-intro"
      data-questions={total}
      className="fixed inset-0 z-[70] cursor-pointer select-none bg-background text-foreground transition-[clip-path] duration-[357ms] [transition-timing-function:var(--paper-ease)] motion-reduce:transition-none"
      style={{ clipPath: clip }}
      onClick={tapToSkip}
    >
      <div className={cn(
        'mx-auto flex h-full w-full max-w-[480px] flex-col px-5 pb-[max(18px,env(safe-area-inset-bottom))] pt-[max(22px,env(safe-area-inset-top))] transition-opacity duration-[179ms] motion-reduce:transition-none',
        grown ? 'opacity-100 delay-[120ms]' : 'opacity-0',
      )}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-3xl font-bold">Picking your questions</h2>
          <button
            type="button"
            onClick={e => { e.stopPropagation(); finish() }}
            className="rounded-full border-[1.5px] border-border px-4 py-2 text-base font-semibold hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Skip
          </button>
        </div>
        <p aria-live="polite" className="mt-2 min-h-[1.75rem] text-lg text-muted-foreground [&_b]:font-semibold [&_b]:text-foreground">{line}</p>

        <div className="mt-5 flex min-h-0 flex-1 flex-col" aria-hidden="true">
          <div className={cn('flex-none pb-[22px] transition-opacity duration-[179ms] motion-reduce:transition-none', conceptsIn ? 'opacity-100' : 'opacity-0')}>
            <SectionLabel title="Today's concepts">
              <span className="tabular-nums">{covered.size} of {n}</span>
            </SectionLabel>
            <div
              className={cn(
                'relative -mx-1 flex max-h-[30vh] flex-wrap gap-2 overflow-hidden p-1',
                n > 6 && '[mask-image:linear-gradient(#000_calc(100%-20px),transparent)]',
              )}
            >
              {conceptsIn && plan.concepts.map((c, i) => (
                <span
                  key={c.name}
                  data-c={i}
                  // Dealt in a quick fan, the whole hand down within an eighth.
                  style={{ animationDelay: `${Math.round(Math.min(i * 24, EIGHTH - 120))}ms` }}
                  className={cn(
                    'session-intro-deal inline-flex items-center gap-2 rounded-xl border-[1.5px] px-3 py-1.5 text-base font-medium transition-[background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none',
                    covered.has(i) ? 'border-tint' : 'border-border',
                    covered.has(i) && 'bg-[color-mix(in_srgb,var(--tint)_14%,transparent)]',
                    covered.has(i) && !reduce && 'session-intro-pulse',
                  )}
                >
                  {/* The concept's level, so "New" in this screen means a question never answered. */}
                  <LevelSquare state={c.state} size="sm" decorative />
                  {c.name}
                </span>
              ))}
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            {rows.length > 0 && (
              <>
                <SectionLabel title="Your session">
                  <span className="tabular-nums">
                    {rows.length} of {total}
                    {fresh !== null && <> · {rows.filter(r => r.seen === 'new').length} new</>}
                  </span>
                </SectionLabel>
                <ol ref={sessionRef} className="flex min-h-0 flex-1 flex-col overflow-hidden">
                  {rows.map(r => {
                    const isNew = r.seen === 'new'
                    return (
                      <li key={r.key} className="session-intro-fold" data-seen={r.seen ?? undefined}>
                        <div className="pb-2">
                          <div className={cn(
                            'flex items-center gap-2.5 rounded-xl border-[1.5px] px-3.5 py-2.5 text-lg',
                            isNew ? 'border-foreground' : 'border-border',
                          )}>
                            <span className={cn(
                              'grid h-7 w-7 flex-none place-items-center rounded-md text-sm font-bold',
                              isNew ? 'bg-foreground text-background' : 'border-[1.5px] border-border text-muted-foreground',
                            )}>{r.n}</span>
                            <span className={cn('truncate', isNew ? 'font-semibold' : 'font-medium text-muted-foreground')}>{r.label}</span>
                            <span className="ml-auto flex flex-none items-center gap-2 whitespace-nowrap text-base">
                              {r.fix && <span className="text-muted-foreground">Fix</span>}
                              {isNew
                                ? <span className="rounded-full bg-foreground px-2.5 py-0.5 text-sm font-semibold text-background">New</span>
                                : r.seen && !r.fix && <span className="text-muted-foreground">{SEEN_NOTE[r.seen]}</span>}
                            </span>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  )
  return createPortal(overlay, document.body)
}

function SectionLabel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-2.5 flex justify-between gap-3 text-base font-semibold text-muted-foreground">
      <span>{title}</span>
      {children}
    </div>
  )
}
