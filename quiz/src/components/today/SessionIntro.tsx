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

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { LevelSquare } from '@/components/LevelSquare'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { playSound } from '@/lib/soundEngine'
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
/** Every wait is this much longer than the demo's quick pace: the calm pace. */
const PACE = 1.4
/** The longest each beat may take, before the pace. */
const FIX_MS = 1400
const RIFFLE_MS = 1300
const COVER_MS = 4000
const FILL_MS = 3000

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export default function SessionIntro({ plan, minutes, origin, onDone }: SessionIntroProps) {
  useBodyScrollLock(true)
  const reduce = useMemo(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, [])
  const n = plan.concepts.length
  const total = plan.ids.length
  const fromPool = plan.pool.length - plan.held.count
  const conceptsOf = useMemo(() => new Map(plan.pool.map(q => [q.id, q.concepts])), [plan.pool])

  const [grown, setGrown] = useState(!origin || reduce)
  const [conceptsIn, setConceptsIn] = useState(false)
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
    if (el) box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [selected, reduce])

  // ── The timeline ──────────────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false
    const sleep = (ms: number) => new Promise<void>((resolve, reject) => {
      window.setTimeout(() => (cancelled ? reject(new Error('cancelled')) : resolve()), reduce ? 0 : ms * PACE)
    })
    const coverPicks = plan.picks.filter(p => p.phase === 'cover')
    const fillPicks = plan.picks.filter(p => p.phase === 'fill')
    let num = 0
    const add = (row: Omit<Row, 'n'>) => setRows(r => [...r, { ...row, n: ++num }])

    const run = async () => {
      await sleep(30)
      setGrown(true)
      await sleep(450)

      // Today's concepts, alone at the top.
      setLine("Today's concepts.")
      setConceptsIn(true)
      await sleep(650)

      // Every question on them, riffled in above the concepts.
      setLine(`Every question that tests one of them.`)
      setPoolIn(true)
      riffling.current = true
      const len = plan.pool.length
      const slow = Math.min(6, len)
      for (let k = 1; k <= slow; k++) { setPoolShown(k); await sleep(70) }
      const steps = Math.max(1, Math.min(len - slow, Math.round(RIFFLE_MS / 22)))
      for (let s = 1; s <= steps && len > slow; s++) {
        setPoolShown(slow + Math.round(((len - slow) * s) / steps))
        await sleep(RIFFLE_MS / steps)
      }
      setPoolShown(len)
      riffling.current = false
      await sleep(250)
      poolRef.current?.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      await sleep(450)

      // The misses open the session.
      if (plan.fix.length > 0) {
        const each = Math.min(280, FIX_MS / plan.fix.length)
        for (const f of plan.fix) {
          add({ key: `f:${f.id}`, label: f.label, note: f.concept ? `Fix · ${f.concept}` : 'Fix', kind: 'fix' })
          await sleep(each)
        }
        setLine(plan.fix.length === 1 ? <><b>Your mistake</b> goes first.</> : <><b>Your {plan.fix.length} mistakes</b> go first.</>)
        await sleep(500)
      }

      // Then each question, taken from the list.
      const done = new Set<number>()
      const coverK = Math.min(1, COVER_MS / Math.max(1, coverPicks.length * 1000))
      const fillK = Math.min(1, FILL_MS / Math.max(1, fillPicks.length * 500))
      for (const pick of plan.picks) {
        const cover = pick.phase === 'cover'
        const k = cover ? coverK : fillK
        const tests = conceptsOf.get(pick.id) ?? []
        setSelected(pick.id)
        await sleep((cover ? 380 : 200) * k)
        playSound('tick')
        for (const c of pick.covered) done.add(c)
        setHit(new Set(tests))
        setCovered(new Set(done))
        if (cover) {
          setLine(pick.covered.length === tests.length
            ? `Tests ${plural(tests.length, 'concept')} not covered yet.${pick.overCap ? ' Nothing else did.' : ''}`
            : `Tests ${plural(tests.length, 'concept')}, ${pick.covered.length} not covered yet.`)
        } else setLine(`Tests ${pick.tests} of today's concepts.`)
        await sleep((cover ? 420 : 220) * k)
        add({ key: `q:${pick.id}`, label: pick.label, note: cover ? `+${pick.covered.length} new` : `tests ${pick.tests}`, kind: cover ? 'cover' : 'fill' })
        setTaken(t => new Set(t).add(pick.id))
        setSelected(null)
        setHit(new Set())
        if (pick === coverPicks[coverPicks.length - 1]) {
          setLine(done.size === n
            ? <><b>All {n} covered</b> with {plural(coverPicks.length, 'question')}.</>
            : <><b>{done.size} of {n} covered</b> with {plural(coverPicks.length, 'question')}. No question tests the rest.</>)
          await sleep(650)
        } else await sleep((cover ? 200 : 80) * k)
      }

      setLine(<><b>{plural(total, 'question')}</b> in {minutes} minutes.</>)
      setReady(true)
      await sleep(1200)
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
      className="fixed inset-0 z-[70] cursor-pointer select-none bg-background text-foreground transition-[clip-path] duration-500 ease-[cubic-bezier(.7,0,.2,1)] motion-reduce:transition-none"
      style={{ clipPath: clip }}
      onClick={tapToSkip}
    >
      <div className={cn(
        'mx-auto flex h-full w-full max-w-[440px] flex-col px-[18px] pb-[max(18px,env(safe-area-inset-bottom))] pt-[max(22px,env(safe-area-inset-top))] transition-opacity duration-200 motion-reduce:transition-none',
        grown ? 'opacity-100 delay-300' : 'opacity-0',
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

          <div className={cn('transition-opacity duration-300 motion-reduce:transition-none', conceptsIn ? 'opacity-100' : 'opacity-0')}>
            <SectionLabel title="Today's concepts">
              <span><b className="font-semibold tabular-nums text-foreground">{covered.size} of {n}</b> covered</span>
            </SectionLabel>
            <div className="flex flex-wrap gap-1.5">
              {plan.concepts.map((c, i) => (
                <span
                  key={c.name}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] px-2.5 py-1 text-[13px] font-medium transition-[background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none',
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
              {plan.held.count > 0 && plan.held.concept && (
                <span className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-dotted border-border px-2.5 py-1 text-[13px] font-medium opacity-50">
                  {plan.held.concept} <span className="text-[11px] text-muted-foreground">Not today</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={cn('flex flex-none gap-1 pt-3.5 transition-opacity duration-300 motion-reduce:transition-none', ready ? 'opacity-100' : 'opacity-0')} aria-hidden={!ready}>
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
