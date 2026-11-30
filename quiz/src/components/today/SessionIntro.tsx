// The session intro: what plays between Today's Start and the first question
// (docs/redesign-spec.md §4, "Starting the session"). One screen, three beats.
//
// Today's concepts sit at the top as chips. First the misses drop into the
// list, outlined. Then the draw, one question at a time: a question's row says
// how many concepts it adds, and the chips it covers first fill in the plan's
// tint and pulse, while one it tests that was already covered is only
// outlined. Last, the top-up as one row, the step bar, and the quiz.
//
// Nothing is decided here: `plan` is `planSessionQuiz`'s, and the quiz it
// launches is that plan's ids. A tap anywhere skips it (as do its button and
// Esc), and with reduced motion it shows its last frame for a moment and goes
// on.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { LevelSquare } from '@/components/LevelSquare'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { playSound } from '@/lib/soundEngine'
import type { SessionQuizPlan } from '@/lib/sessionIntro'
import { cn } from '@/lib/utils'

interface SessionIntroProps {
  plan: SessionQuizPlan
  /** The session length, for the top-up's row and the closing line. */
  minutes: number
  /** Where Today's card was, so the intro grows out of it; null to fade in. */
  origin: DOMRect | null
  onDone: () => void
}

interface Row { key: string; n: string; label: string; note: string; kind: 'fix' | 'pick' | 'more' }

const stepName = { fix: 'Fix mistakes', learn: 'Learn', review: 'Review' } as const

/** A tap this soon after Start is the same press, not a skip. */
const SKIP_GUARD_MS = 400
/** The whole cover beat, however many questions it takes. */
const COVER_MS = 3000

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const list = (names: string[]) => names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

export default function SessionIntro({ plan, minutes, origin, onDone }: SessionIntroProps) {
  useBodyScrollLock(true)
  const reduce = useMemo(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, [])
  const n = plan.concepts.length
  const total = plan.ids.length
  const fromPool = plan.pool.length - plan.held.count
  const coverPicks = plan.picks.filter(p => p.phase === 'cover')
  const fillCount = plan.picks.length - coverPicks.length

  const [grown, setGrown] = useState(!origin || reduce)
  const [covered, setCovered] = useState<Set<number>>(new Set())
  const [pulse, setPulse] = useState<Set<number>>(new Set())
  const [touched, setTouched] = useState<Set<number>>(new Set())
  const [rows, setRows] = useState<Row[]>([])
  const [line, setLine] = useState<{ key: number; body: ReactNode } | null>(null)
  const [ready, setReady] = useState(false)

  const listRef = useRef<HTMLOListElement>(null)
  const doneRef = useRef(false)
  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    onDone()
  }, [onDone])
  // A tap anywhere skips, once the intro has been up long enough that the tap
  // can't be a second press of Start.
  const openedAt = useRef(performance.now())
  const tapToSkip = useCallback(() => {
    if (performance.now() - openedAt.current > SKIP_GUARD_MS) finish()
  }, [finish])

  // The newest row stays in view when the list outgrows its room.
  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [rows])

  // ── The timeline ──────────────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false
    const sleep = (ms: number) => new Promise<void>((resolve, reject) => {
      window.setTimeout(() => (cancelled ? reject(new Error('cancelled')) : resolve()), reduce ? 0 : ms)
    })
    let lineKey = 0
    const say = (body: ReactNode) => setLine({ key: ++lineKey, body })
    const add = (row: Row) => setRows(r => [...r, row])
    const names = (idx: number[]) => list(idx.map(i => plan.concepts[i].name))

    const run = async () => {
      await sleep(30)
      setGrown(true)
      await sleep(520)
      let num = 0

      // 1. The misses go first.
      if (plan.fix.length > 0) {
        const each = Math.min(200, 1000 / plan.fix.length)
        for (const f of plan.fix) {
          add({ key: `f:${f.id}`, n: String(++num), label: f.label, note: f.concept ? `Fix · ${f.concept}` : 'Fix', kind: 'fix' })
          await sleep(each)
        }
        say(plan.fix.length === 1 ? <><b>Your mistake</b> goes first.</> : <><b>Your {plan.fix.length} mistakes</b> go first.</>)
        await sleep(500)
      }

      // 2. The cover: each question fills in what it covers first.
      const per = Math.min(500, COVER_MS / Math.max(1, coverPicks.length))
      const done = new Set<number>()
      for (let p = 0; p < coverPicks.length; p++) {
        const pick = coverPicks[p]
        add({ key: `c:${pick.id}`, n: String(++num), label: pick.label, note: `+${pick.covered.length} new`, kind: 'pick' })
        await sleep(per * 0.3)
        const also = plan.pool.find(q => q.id === pick.id)?.concepts.filter(c => done.has(c)) ?? []
        for (const c of pick.covered) done.add(c)
        playSound('tick')
        setCovered(new Set(done))
        setPulse(new Set(pick.covered))
        setTouched(new Set(also))
        const last = p === coverPicks.length - 1
        if (last && done.size === n) say(<><b>All {n} covered</b> with {plural(coverPicks.length, 'question')}.</>)
        else if (last) say(<><b>{done.size} of {n} covered</b> with {plural(coverPicks.length, 'question')}. No question tests the rest.</>)
        else say(<>Covers {names(pick.covered)}.{also.length > 0 && ` Also tests ${names(also)}.`}{pick.overCap && ' Nothing else did.'}</>)
        await sleep(per * 0.7)
        setPulse(new Set())
        setTouched(new Set())
      }
      await sleep(250)

      // 3. The top-up, as one row, and the session.
      if (fillCount > 0) {
        add({ key: 'more', n: '+', label: `${fillCount} more on the same concepts`, note: `${minutes} minutes`, kind: 'more' })
      }
      say(<><b>{plural(total, 'question')}</b> in {minutes} minutes.</>)
      setReady(true)
      await sleep(1100)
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

  const overlay = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Starting today's session"
      data-testid="session-intro"
      data-questions={total}
      className="fixed inset-0 z-[70] cursor-pointer select-none bg-background text-foreground transition-[clip-path] duration-500 ease-[cubic-bezier(.7,0,.2,1)] motion-reduce:transition-none"
      style={{ clipPath: clip }}
      onClick={tapToSkip}
    >
      <div className={cn(
        'mx-auto flex h-full w-full max-w-[440px] flex-col px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))] transition-opacity duration-200 motion-reduce:transition-none',
        grown ? 'opacity-100 delay-300' : 'opacity-0',
      )}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Picking your questions</h2>
          <button
            type="button"
            onClick={e => { e.stopPropagation(); finish() }}
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Tap to skip
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
          {plan.concepts.map((c, i) => (
            <span
              key={c.name}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] px-2 py-1 text-[13px] font-medium transition-[background-color,border-color] duration-300 motion-reduce:transition-none',
                c.kind === 'learn' && 'border-dashed',
                covered.has(i) ? 'border-tint bg-[color-mix(in_srgb,var(--tint)_14%,transparent)]' : touched.has(i) ? 'border-foreground' : 'border-border',
                pulse.has(i) && !reduce && 'session-intro-pulse',
              )}
            >
              {c.kind === 'review' && <LevelSquare state={c.state} size="sm" decorative />}
              {c.name}
              {c.kind === 'learn' && <span className="text-[11px] text-muted-foreground">New</span>}
            </span>
          ))}
          {plan.held.count > 0 && plan.held.concept && (
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-dotted border-border px-2 py-1 text-[13px] font-medium opacity-50">
              {plan.held.concept} <span className="text-[11px] text-muted-foreground">Not today</span>
            </span>
          )}
        </div>

        <p className="mt-3 text-sm text-muted-foreground">
          <b className="font-semibold tabular-nums text-foreground">{covered.size} of {n}</b> covered · from {plural(fromPool, 'question')}
        </p>

        <ol ref={listRef} className="mt-3 flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden">
          {rows.map(r => (
            <li key={r.key} className="session-intro-row flex flex-none items-center gap-2.5 rounded-xl border-[1.5px] border-border px-2.5 py-2 text-[13.5px]">
              <span className={cn(
                'grid h-5 w-5 flex-none place-items-center rounded-md text-[11px] font-bold',
                r.kind === 'fix' ? 'border-[1.5px] border-foreground' : r.kind === 'more' ? 'bg-muted' : 'bg-foreground text-background',
              )}>{r.n}</span>
              <span className="truncate font-semibold">{r.label}</span>
              <span className={cn('ml-auto whitespace-nowrap text-[12.5px]', r.kind === 'pick' ? 'font-semibold text-tint' : 'text-muted-foreground')}>{r.note}</span>
            </li>
          ))}
        </ol>

        <p aria-live="polite" className="mt-2.5 min-h-[1.25rem] flex-none text-[13.5px] text-muted-foreground [&_b]:font-semibold [&_b]:text-foreground">
          {line && <span key={line.key} className="session-intro-row inline-block">{line.body}</span>}
        </p>

        <div className={cn('flex flex-none gap-1 pt-3 transition-opacity duration-300 motion-reduce:transition-none', ready ? 'opacity-100' : 'opacity-0')} aria-hidden={!ready}>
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
