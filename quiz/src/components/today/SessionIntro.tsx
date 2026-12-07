// The session intro: what plays between Today's Start and the first question
// (docs/redesign-spec.md §4, "Starting the session"). One screen that fills
// from the top down.
//
// Today's concepts appear first, then how many questions there are on them
// (a count, not a list). Then the session is built, one question at a time:
// each joins "Your session" at the top, the concepts it covers first filling
// in the plan's tint. The misses go in first, filling the concepts they are
// on; a top-up, for a session sized in minutes, comes last.
//
// Nothing is decided here: `plan` is `planSessionQuiz`'s, and the quiz it
// launches is that plan's ids. Skip (or a tap anywhere, or Esc) ends it, and
// with reduced motion it shows its last frame for a moment and goes on. Each
// beat has a time cap, so a big pool or a long session plays no longer than a
// small one.
//
// It is heard as well as seen, on the desk's cues (docs/sound-design.md, "The
// session intro"): the concepts dealt, the question count put down, each
// question ticked in pencil and slid onto the session with a wooden note a rung
// higher than the last, an open fifth when every concept is covered, and
// `launch` at the end, finishing the phrase Start's `begin` left open. Every
// step lands on a grid of eighths at 84 bpm, `begin`'s own tempo, kept against
// the clock rather than added up from timers, so the cues fall in time. Every
// move is the smear cut (`lib/motion.ts`): held, skipped through in one frame,
// settled.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { LevelSquare } from '@/components/LevelSquare'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import type { SoundEvent } from '@/lib/soundConfig'
import { playSound, resetSoundCombo } from '@/lib/soundEngine'
import type { SessionQuizPlan } from '@/lib/sessionIntro'
import { cn } from '@/lib/utils'

interface SessionIntroProps {
  plan: SessionQuizPlan
  /** The session length, for the closing line. */
  minutes: number
  /** Where Today's card was, so the intro grows out of it; null to fade in. */
  origin: DOMRect | null
  onDone: () => void
}

interface Row { key: string; n: number; label: string; note: string; kind: 'fix' | 'cover' | 'fill' }

/** A tap this soon after Start is the same press, not a skip. */
const SKIP_GUARD_MS = 400
/** One eighth at 84 bpm: `begin` counts in on its sixteenths. Every step lands on this grid. */
const EIGHTH = 60_000 / 84 / 2
const SIXTEENTH = EIGHTH / 2
/** The longest each part may take, in eighths. */
const DEAL_EIGHTHS = 4
const FIX_EIGHTHS = 4
const COVER_EIGHTHS = 12
const FILL_EIGHTHS = 8
/** At most this many concepts are heard being dealt; the rest land silently. */
const DEAL_HEARD = 8

/** The step that fits `count` steps in `eighths`, on the grid, between `min` and `max`. */
function gridStep(eighths: number, count: number, min: number, max: number): number {
  const raw = (eighths * EIGHTH) / Math.max(1, count)
  return Math.min(max, Math.max(min, Math.floor(raw / min) * min))
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export default function SessionIntro({ plan, minutes, origin, onDone }: SessionIntroProps) {
  useBodyScrollLock(true)
  const reduce = useMemo(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, [])
  const n = plan.concepts.length
  const total = plan.ids.length
  const fromPool = plan.pool.length - plan.held.count

  const [grown, setGrown] = useState(!origin || reduce)
  const [conceptsShown, setConceptsShown] = useState(0)
  const [poolIn, setPoolIn] = useState(false)
  const [rows, setRows] = useState<Row[]>([])
  const [covered, setCovered] = useState<Set<number>>(new Set())
  const [line, setLine] = useState<ReactNode>(null)

  const sessionRef = useRef<HTMLOListElement>(null)
  const conceptsRef = useRef<HTMLDivElement>(null)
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

    const coverPicks = plan.picks.filter(p => p.phase === 'cover')
    const fillPicks = plan.picks.filter(p => p.phase === 'fill')
    let num = 0
    const add = (row: Omit<Row, 'n'>) => setRows(r => [...r, { ...row, n: ++num }])
    // Every question slid onto the session climbs a rung from the first.
    resetSoundCombo('fileAway')

    const run = async () => {
      // The card grows into the screen over two eighths, under `begin`'s note.
      await wait(16)
      setGrown(true)
      await wait(2 * EIGHTH - 16)

      // Today's concepts, dealt onto the desk one after another.
      setLine("Today's concepts.")
      const deal = gridStep(DEAL_EIGHTHS, n, SIXTEENTH / 2, SIXTEENTH)
      for (let i = 1; i <= n; i++) {
        setConceptsShown(i)
        if (i <= DEAL_HEARD) cue('deal')
        await wait(deal)
      }
      await toBeat()
      await wait(EIGHTH)

      // How many questions there are on them: the count, put down.
      setPoolIn(true)
      setLine(<><b>{plural(fromPool, 'question')}</b> on them.</>)
      cue('putDown')
      await wait(2 * EIGHTH)

      // The misses open the session, and cover the concepts they are on.
      const done = new Set<number>()
      if (plan.fix.length > 0) {
        const each = gridStep(FIX_EIGHTHS, plan.fix.length, SIXTEENTH / 2, EIGHTH)
        for (const f of plan.fix) {
          if (f.covered.length > 0) {
            cue('tick')
            for (const c of f.covered) done.add(c)
            setCovered(new Set(done))
          }
          add({ key: `f:${f.id}`, label: f.label, note: f.covered.length > 0 ? `Fix · +${f.covered.length}` : 'Fix', kind: 'fix' })
          cue('fileAway')
          await wait(each)
        }
        setLine(plan.fix.length === 1 ? <><b>Your mistake</b> goes first.</> : <><b>Your {plan.fix.length} mistakes</b> go first.</>)
        await toBeat()
        await wait(EIGHTH)
        // The misses covered every concept: nothing more is picked.
        if (coverPicks.length === 0 && done.size > 0) {
          if (done.size === n) cue('planForm')
          setLine(<><b>{done.size} of {n} covered</b></>)
          await wait(3 * EIGHTH)
        }
      }

      // Then each question selected, onto the session: a covering question is
      // ticked, the concepts it covers first fill in, and it slides on.
      const coverStep = gridStep(COVER_EIGHTHS, coverPicks.length, SIXTEENTH, EIGHTH)
      const fillStep = gridStep(FILL_EIGHTHS, fillPicks.length, SIXTEENTH / 2, SIXTEENTH)
      for (const pick of plan.picks) {
        const cover = pick.phase === 'cover'
        if (pick === coverPicks[0]) setLine("Covering today's concepts.")
        if (pick === fillPicks[0]) setLine('Adding more practice.')
        if (cover) {
          cue('tick')
          for (const c of pick.covered) done.add(c)
          setCovered(new Set(done))
        }
        add({ key: `q:${pick.id}`, label: pick.label, note: cover ? `+${pick.covered.length} new` : '', kind: cover ? 'cover' : 'fill' })
        cue('fileAway')
        await wait(cover ? coverStep : fillStep)
        if (pick === coverPicks[coverPicks.length - 1]) {
          await toBeat()
          if (done.size === n) cue('planForm')
          setLine(<><b>{done.size} of {n} covered</b></>)
          // Let the fifth ring before the top-up goes on.
          await wait(3 * EIGHTH)
        }
      }

      await toBeat()
      setLine(<><b>{plural(total, 'question')}</b> · {minutes} min</>)
      await wait(3 * EIGHTH)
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
      className="fixed inset-0 z-[70] cursor-pointer select-none bg-background text-foreground transition-[clip-path] duration-[714ms] [transition-timing-function:var(--paper-ease)] motion-reduce:transition-none"
      style={{ clipPath: clip }}
      onClick={tapToSkip}
    >
      <div className={cn(
        'mx-auto flex h-full w-full max-w-[480px] flex-col px-5 pb-[max(18px,env(safe-area-inset-bottom))] pt-[max(22px,env(safe-area-inset-top))] transition-opacity duration-[179ms] motion-reduce:transition-none',
        grown ? 'opacity-100 delay-[286ms]' : 'opacity-0',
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
          <div className="flex min-h-0 flex-1 flex-col pb-[22px]">
            {rows.length > 0 && (
              <>
                <SectionLabel title="Your session"><span className="tabular-nums">{rows.length} of {total}</span></SectionLabel>
                <ol ref={sessionRef} className="flex min-h-0 flex-1 flex-col overflow-hidden">
                  {rows.map(r => (
                    <li key={r.key} className="session-intro-fold">
                      <div className="pb-2">
                        <div className="flex items-center gap-2.5 rounded-xl border-[1.5px] border-border px-3.5 py-3 text-lg">
                          <span className={cn(
                            'grid h-7 w-7 flex-none place-items-center rounded-md text-sm font-bold',
                            r.kind === 'fix' ? 'border-[1.5px] border-foreground' : 'bg-foreground text-background',
                          )}>{r.n}</span>
                          <span className="truncate font-semibold">{r.label}</span>
                          <span className={cn('ml-auto whitespace-nowrap text-base', r.kind === 'cover' ? 'font-semibold text-tint' : 'text-muted-foreground')}>{r.note}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>

          {poolIn && (
            <div className="session-intro-fold flex-none">
              <div className="pb-[22px]">
                <SectionLabel title="All questions"><span className="tabular-nums">{fromPool}</span></SectionLabel>
              </div>
            </div>
          )}

          <div className={cn('flex-none transition-opacity duration-[179ms] motion-reduce:transition-none', conceptsShown > 0 ? 'opacity-100' : 'opacity-0')}>
            <SectionLabel title="Today's concepts">
              <span className="tabular-nums">{covered.size} of {n}</span>
            </SectionLabel>
            <div
              ref={conceptsRef}
              className={cn(
                'relative -mx-1 flex max-h-[30vh] flex-wrap gap-2 overflow-hidden p-1',
                conceptsShown > 6 && '[mask-image:linear-gradient(#000_calc(100%-20px),transparent)]',
              )}
            >
              {plan.concepts.slice(0, conceptsShown).map((c, i) => (
                <span
                  key={c.name}
                  data-c={i}
                  className={cn(
                    'session-intro-deal inline-flex items-center gap-2 rounded-xl border-[1.5px] px-3 py-1.5 text-base font-medium transition-[background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none',
                    c.kind === 'learn' && !covered.has(i) && 'border-dashed',
                    covered.has(i) ? 'border-tint' : 'border-border',
                    covered.has(i) && 'bg-[color-mix(in_srgb,var(--tint)_14%,transparent)]',
                    covered.has(i) && !reduce && 'session-intro-pulse',
                  )}
                >
                  {c.kind === 'review' && <LevelSquare state={c.state} size="sm" decorative />}
                  {c.name}
                  {c.kind === 'learn' && <span className="text-sm text-muted-foreground">New</span>}
                </span>
              ))}
            </div>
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
