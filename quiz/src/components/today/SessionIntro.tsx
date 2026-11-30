// The session intro: what plays between Today's Start and the first question
// (docs/redesign-spec.md §4, "Starting the session"). One screen that fills
// from the top down.
//
// Today's concepts appear first. Every question on them riffles in above,
// pushing the concepts down. Then the session is built from that list, one
// question at a time: the list scrolls to the question and marks it, every
// concept it tests lights up (the ones it covers first stay filled in the
// plan's tint), and it joins "Your session" at the top, pushing the rest down
// until the screen scrolls. The misses go in first; the top-up comes last.
//
// Nothing is decided here: `plan` is `planSessionQuiz`'s, and the quiz it
// launches is that plan's ids. Skip (or a tap anywhere, or Esc) ends it, and
// with reduced motion it shows its last frame for a moment and goes on. Each
// beat has a time cap, so a big pool or a long session plays no longer than a
// small one.
//
// It is heard as well as seen, on the desk's cues (docs/sound-design.md, "The
// session intro"): the concepts dealt, the questions riffled and squared, each
// question ticked in pencil and slid onto the session with a wooden note a rung
// higher than the last, an open fifth when every concept is covered, and
// `launch` at the end, finishing the phrase Start's `begin` left open. Every
// step lands on a grid of eighths at 84 bpm, `begin`'s own tempo, kept against
// the clock rather than added up from timers, so the cues fall in time. Every
// move is the smear cut (`lib/motion.ts`): held, skipped through in one frame,
// settled; the list scrolls to each question on it too.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { LevelSquare } from '@/components/LevelSquare'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { smearAt } from '@/lib/motion'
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

const stepName = { fix: 'Fix mistakes', learn: 'Learn', review: 'Review' } as const

/** A tap this soon after Start is the same press, not a skip. */
const SKIP_GUARD_MS = 400
/** One eighth at 84 bpm: `begin` counts in on its sixteenths. Every step lands on this grid. */
const EIGHTH = 60_000 / 84 / 2
const SIXTEENTH = EIGHTH / 2
/** The longest each part may take, in eighths. */
const DEAL_EIGHTHS = 4
const RIFFLE_EIGHTHS = 4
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

/** Scroll `box` to `top` on the smear: held, skipped through, settled. */
function smearScroll(box: HTMLElement, top: number, ms: number) {
  const from = box.scrollTop
  if (Math.abs(top - from) < 1) return
  const t0 = performance.now()
  const step = (now: number) => {
    if (!box.isConnected) return
    const t = Math.min(1, (now - t0) / ms)
    box.scrollTop = from + (top - from) * smearAt(t)
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export default function SessionIntro({ plan, minutes, origin, onDone }: SessionIntroProps) {
  useBodyScrollLock(true)
  const reduce = useMemo(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, [])
  const n = plan.concepts.length
  const total = plan.ids.length
  const fromPool = plan.pool.length - plan.held.count
  const conceptsOf = useMemo(() => new Map(plan.pool.map(q => [q.id, q.concepts])), [plan.pool])

  const [grown, setGrown] = useState(!origin || reduce)
  const [conceptsShown, setConceptsShown] = useState(0)
  const [poolIn, setPoolIn] = useState(false)
  const [poolShown, setPoolShown] = useState(0)
  const [rows, setRows] = useState<Row[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [taken, setTaken] = useState<Set<string>>(new Set())
  const [hit, setHit] = useState<Set<number>>(new Set())
  const [covered, setCovered] = useState<Set<number>>(new Set())
  const [line, setLine] = useState<ReactNode>(null)
  const [ready, setReady] = useState(false)

  const bodyRef = useRef<HTMLDivElement>(null)
  const poolRef = useRef<HTMLDivElement>(null)
  const riffling = useRef(false)
  /** How long the list takes to scroll to the next question: one step of the grid. */
  const scrollMs = useRef(EIGHTH)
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

  // What no longer fits scrolls up off the top: the bottom (the list and the
  // concepts) stays in view while the session grows above it.
  useEffect(() => {
    let frame = 0
    const pin = () => {
      const el = bodyRef.current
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

  // While the list riffles in, its newest row stays in view.
  useEffect(() => {
    const box = poolRef.current
    if (box && riffling.current) box.scrollTop = box.scrollHeight
  }, [poolShown])

  // The question being taken is scrolled to the middle of the list.
  useEffect(() => {
    const box = poolRef.current
    if (!box || !selected) return
    const el = box.querySelector<HTMLElement>(`[data-q="${CSS.escape(selected)}"]`)
    if (!el) return
    const top = Math.max(0, Math.min(box.scrollHeight - box.clientHeight, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2))
    if (reduce) box.scrollTop = top
    else smearScroll(box, top, scrollMs.current)
  }, [selected, reduce])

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

      // Every question on them, riffled in above the concepts, and squared.
      setLine(`Every question that tests one of them.`)
      setPoolIn(true)
      riffling.current = true
      const len = plan.pool.length
      const steps = Math.max(1, Math.min(len, 24))
      for (let s = 1; s <= steps; s++) {
        setPoolShown(Math.round((len * s) / steps))
        cue('ruffle')
        await wait((RIFFLE_EIGHTHS * EIGHTH) / steps)
      }
      setPoolShown(len)
      riffling.current = false
      await toBeat()
      cue('putDown')
      await wait(EIGHTH)
      const box = poolRef.current
      if (box) { if (reduce) box.scrollTop = 0; else smearScroll(box, 0, EIGHTH) }
      await wait(EIGHTH)

      // The misses open the session.
      if (plan.fix.length > 0) {
        const each = gridStep(FIX_EIGHTHS, plan.fix.length, SIXTEENTH / 2, EIGHTH)
        for (const f of plan.fix) {
          add({ key: `f:${f.id}`, label: f.label, note: f.concept ? `Fix · ${f.concept}` : 'Fix', kind: 'fix' })
          cue('fileAway')
          await wait(each)
        }
        setLine(plan.fix.length === 1 ? <><b>Your mistake</b> goes first.</> : <><b>Your {plan.fix.length} mistakes</b> go first.</>)
        await toBeat()
        await wait(EIGHTH)
      }

      // Then each question, taken from the list. A covering question is three
      // steps: the list scrolls to it (held, then the cut), it is ticked and
      // its concepts light, and it slides onto the session with its note.
      const done = new Set<number>()
      const coverStep = gridStep(COVER_EIGHTHS, coverPicks.length * 3, SIXTEENTH / 2, EIGHTH)
      const fillStep = gridStep(FILL_EIGHTHS, fillPicks.length * 2, SIXTEENTH / 2, SIXTEENTH)
      for (const pick of plan.picks) {
        const cover = pick.phase === 'cover'
        const step = cover ? coverStep : fillStep
        const tests = conceptsOf.get(pick.id) ?? []
        scrollMs.current = step
        setSelected(pick.id)
        await wait(step)
        if (cover) {
          cue('tick')
          for (const c of pick.covered) done.add(c)
          setHit(new Set(tests))
          setCovered(new Set(done))
          setLine(pick.covered.length === tests.length
            ? `Tests ${plural(tests.length, 'concept')} not covered yet.${pick.overCap ? ' Nothing else did.' : ''}`
            : `Tests ${plural(tests.length, 'concept')}, ${pick.covered.length} not covered yet.`)
          await wait(step)
        } else setLine(`Tests ${pick.tests} of today's concepts.`)
        add({ key: `q:${pick.id}`, label: pick.label, note: cover ? `+${pick.covered.length} new` : `tests ${pick.tests}`, kind: cover ? 'cover' : 'fill' })
        cue('fileAway')
        setTaken(t => new Set(t).add(pick.id))
        setSelected(null)
        setHit(new Set())
        await wait(step)
        if (pick === coverPicks[coverPicks.length - 1]) {
          await toBeat()
          if (done.size === n) cue('planForm')
          setLine(done.size === n
            ? <><b>All {n} covered</b> with {plural(coverPicks.length, 'question')}.</>
            : <><b>{done.size} of {n} covered</b> with {plural(coverPicks.length, 'question')}. No question tests the rest.</>)
          // Let the fifth ring before the top-up goes on.
          await wait(3 * EIGHTH)
        }
      }

      await toBeat()
      setLine(<><b>{plural(total, 'question')}</b> in {minutes} minutes.</>)
      setReady(true)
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
  const groups = (['fix', 'learn', 'review'] as const)
    .map(k => ({ k, c: plan.ids.filter(id => plan.steps[id] === k).length }))
    .filter(g => g.c > 0)
  const shownPool = plan.pool.slice(0, poolShown)
  const poolCount = shownPool.filter(q => !q.held).length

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
        'mx-auto flex h-full w-full max-w-[440px] flex-col px-[18px] pb-[max(18px,env(safe-area-inset-bottom))] pt-[max(22px,env(safe-area-inset-top))] transition-opacity duration-[179ms] motion-reduce:transition-none',
        grown ? 'opacity-100 delay-[286ms]' : 'opacity-0',
      )}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Picking your questions</h2>
          <button
            type="button"
            onClick={e => { e.stopPropagation(); finish() }}
            className="rounded-full border-[1.5px] border-border px-3.5 py-1.5 text-sm font-semibold hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Skip
          </button>
        </div>
        <p aria-live="polite" className="mt-1.5 min-h-[1.25rem] text-[13.5px] text-muted-foreground [&_b]:font-semibold [&_b]:text-foreground">{line}</p>

        <div ref={bodyRef} className="mt-4 min-h-0 flex-1 overflow-hidden" aria-hidden="true">
          {rows.length > 0 && (
            <div className="session-intro-fold">
              <div className="pb-[22px]">
                <SectionLabel title="Your session"><span className="tabular-nums">{rows.length} of {total}</span></SectionLabel>
                <ol className="flex flex-col">
                  {rows.map(r => (
                    <li key={r.key} className="session-intro-fold">
                      <div className="pb-1.5">
                        <div className="flex items-center gap-2.5 rounded-[10px] border-[1.5px] border-border px-2.5 py-1.5 text-[13px]">
                          <span className={cn(
                            'grid h-[18px] w-[18px] flex-none place-items-center rounded-[5px] text-[10.5px] font-bold',
                            r.kind === 'fix' ? 'border-[1.5px] border-foreground' : 'bg-foreground text-background',
                          )}>{r.n}</span>
                          <span className="truncate font-semibold">{r.label}</span>
                          <span className={cn('ml-auto whitespace-nowrap text-xs', r.kind === 'cover' ? 'font-semibold text-tint' : 'text-muted-foreground')}>{r.note}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {poolIn && (
            <div className="session-intro-fold">
              <div className="pb-[22px]">
                <SectionLabel title="Questions on today's concepts"><span className="tabular-nums">{Math.min(poolCount, fromPool)}</span></SectionLabel>
                <div
                  ref={poolRef}
                  className={cn(
                    'relative max-h-[min(206px,28vh)] overflow-hidden rounded-[14px] border-[1.5px] border-border p-1 [perspective:600px]',
                    poolShown > 6 && '[mask-image:linear-gradient(transparent,#000_14px,#000_calc(100%-14px),transparent)]',
                  )}
                >
                  {shownPool.map(q => {
                    const isTaken = taken.has(q.id)
                    const isSel = selected === q.id
                    return (
                      <div
                        key={q.id}
                        data-q={q.id}
                        className={cn(
                          'session-intro-riffle flex items-center gap-2 rounded-[9px] border-[1.5px] px-2.5 py-1.5 text-[13px] transition-[background-color,border-color,opacity] duration-200',
                          isSel ? 'border-foreground bg-muted' : 'border-transparent',
                          (q.held || isTaken) && !isSel && 'opacity-[.35]',
                        )}
                      >
                        <span className="whitespace-nowrap font-semibold">{q.label}</span>
                        <span className={cn('truncate', isSel ? 'text-foreground' : 'text-muted-foreground')}>
                          {q.concepts.map(c => plan.concepts[c].name).join(' · ')}
                        </span>
                        {isTaken && <span className="ml-auto flex-none text-xs">✓</span>}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          <div className={cn('transition-opacity duration-[179ms] motion-reduce:transition-none', conceptsShown > 0 ? 'opacity-100' : 'opacity-0')}>
            <SectionLabel title="Today's concepts">
              <span><b className="font-semibold tabular-nums text-foreground">{covered.size} of {n}</b> covered</span>
            </SectionLabel>
            <div className="flex flex-wrap gap-1.5">
              {plan.concepts.slice(0, conceptsShown).map((c, i) => (
                <span
                  key={c.name}
                  className={cn(
                    'session-intro-deal inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] px-2.5 py-1 text-[13px] font-medium transition-[background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none',
                    c.kind === 'learn' && !covered.has(i) && !hit.has(i) && 'border-dashed',
                    hit.has(i) ? 'border-foreground shadow-[0_0_0_1.5px_hsl(var(--foreground))]' : covered.has(i) ? 'border-tint' : 'border-border',
                    covered.has(i) && 'bg-[color-mix(in_srgb,var(--tint)_14%,transparent)]',
                    hit.has(i) && !reduce && 'session-intro-pulse',
                  )}
                >
                  {c.kind === 'review' && <LevelSquare state={c.state} size="sm" decorative />}
                  {c.name}
                  {c.kind === 'learn' && <span className="text-[11px] text-muted-foreground">New</span>}
                </span>
              ))}
              {conceptsShown >= n && plan.held.count > 0 && plan.held.concept && (
                <span className="session-intro-deal inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-dotted border-border px-2.5 py-1 text-[13px] font-medium opacity-50">
                  {plan.held.concept} <span className="text-[11px] text-muted-foreground">Not today</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={cn('flex flex-none gap-1 pt-3.5 transition-opacity duration-[179ms] motion-reduce:transition-none', ready ? 'opacity-100' : 'opacity-0')} aria-hidden={!ready}>
          {groups.map(g => (
            <div key={g.k} className="flex min-w-0 flex-col gap-1" style={{ flex: g.c }}>
              <span className="whitespace-nowrap text-[11px] text-muted-foreground">{stepName[g.k]} · {g.c}</span>
              <span className="h-1.5 rounded-full bg-foreground" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
  return createPortal(overlay, document.body)
}

function SectionLabel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-2 flex justify-between gap-3 text-[12.5px] font-semibold text-muted-foreground">
      <span>{title}</span>
      {children}
    </div>
  )
}
