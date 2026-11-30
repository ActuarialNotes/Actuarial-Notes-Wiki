// The session intro: what plays between Today's Start and the first question
// (docs/redesign-spec.md §4, "Starting the session"). Two screens.
//
// 1. Today's session: the card grows to fill the screen and its steps open in
//    turn (Fix mistakes, Learn, Review), each concept lighting in the plan's
//    tint; a concept the New-concept rule keeps out is shown greyed.
// 2. Choosing your questions: today's concepts on a ring, every question on
//    them a dot between the concepts it tests, a line between two concepts as
//    thick as the questions they share. The draw is replayed as it was made:
//    the questions held back, the misses first, each pick covering what it
//    covers, the top-up, and a random draw of the same size for comparison.
//    A log above it keeps each finished task, newest at the foot.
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
import { seededRandom, type SessionQuizPlan } from '@/lib/sessionIntro'
import { cn } from '@/lib/utils'

interface SessionIntroProps {
  plan: SessionQuizPlan
  /** The session length, for the header and the top-up's line. */
  minutes: number
  /** Where Today's card was, so the intro grows out of it; null to fade in. */
  origin: DOMRect | null
  onDone: () => void
}

// ── Geometry of the ring (a 320 × 290 drawing) ──────────────────────────────
const W = 320
const H = 290
const CX = 160
const CY = 140
const RING = 100

interface LogLine { key: number; body: ReactNode; done: boolean }

/** Tiles a row of the first screen shows before "+N more". */
const ROW_TILES = 8

const stepName = { fix: 'Fix mistakes', learn: 'Learn', review: 'Review' } as const

/** A tap this soon after Start is the same press, not a skip. */
const SKIP_GUARD_MS = 400

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const list = (names: string[]) => names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

export default function SessionIntro({ plan, minutes, origin, onDone }: SessionIntroProps) {
  useBodyScrollLock(true)
  const reduce = useMemo(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, [])
  const n = plan.concepts.length
  const learnIdx = plan.concepts.map((c, i) => (c.kind === 'learn' ? i : -1)).filter(i => i >= 0)
  const reviewIdx = plan.concepts.map((c, i) => (c.kind === 'review' ? i : -1)).filter(i => i >= 0)
  const coverPicks = plan.picks.filter(p => p.phase === 'cover')
  const fillPicks = plan.picks.filter(p => p.phase === 'fill')
  const total = plan.ids.length
  const drawn = plan.picks.length

  // ── Where everything sits on the ring ─────────────────────────────────────
  const nodes = useMemo(() => plan.concepts.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
    return { x: CX + RING * Math.cos(a), y: CY + RING * Math.sin(a) }
  }), [plan.concepts, n])
  const nodeR = useMemo(() => {
    const most = Math.max(1, ...plan.perConcept)
    const big = n > 10 ? 6 : 10
    return plan.perConcept.map(k => 3.5 + (big - 3.5) * Math.sqrt(k / most))
  }, [plan.perConcept, n])
  const dots = useMemo(() => {
    const rnd = seededRandom(7)
    return plan.pool.map(q => {
      let x = 0
      let y = 0
      for (const c of q.concepts) { x += nodes[c].x; y += nodes[c].y }
      x /= q.concepts.length
      y /= q.concepts.length
      const k = q.concepts.length === 1 ? 0.74 : 0.9
      return { id: q.id, x: CX + (x - CX) * k + (rnd() - 0.5) * 16, y: CY + (y - CY) * k + (rnd() - 0.5) * 16, q }
    })
  }, [plan.pool, nodes])
  const dotAt = useMemo(() => new Map(dots.map(d => [d.id, d])), [dots])
  const labelOf = useMemo(() => new Map(plan.pool.map(q => [q.id, q.label])), [plan.pool])
  const mostShared = Math.max(1, ...plan.shared.map(s => s[2]))

  // ── What the timeline has reached ─────────────────────────────────────────
  const [grown, setGrown] = useState(!origin || reduce)
  const [screen, setScreen] = useState<1 | 2>(1)
  const [opened, setOpened] = useState(0)
  const [lit, setLit] = useState<Set<string>>(new Set())
  const [caption, setCaption] = useState<ReactNode>(null)
  const [flying, setFlying] = useState<{ i: number; from: DOMRect; to: { x: number; y: number; d: number } | null }[]>([])
  const [ringShown, setRingShown] = useState(false)
  const [dotsOut, setDotsOut] = useState(false)
  const [chords, setChords] = useState(false)
  const [heldOut, setHeldOut] = useState(false)
  const [scoring, setScoring] = useState<Set<number> | null>(null)
  const [covered, setCovered] = useState<Set<number>>(new Set())
  const [taken, setTaken] = useState<string[]>([])
  const [queue, setQueue] = useState<{ id: string; label: string; note: string; fix: boolean }[]>([])
  const [probe, setProbe] = useState<{ x: number; y: number } | null>(null)
  const [missed, setMissed] = useState<number[]>([])
  const [log, setLog] = useState<LogLine[]>([])
  const [tick, setTick] = useState<{ left: string; right: string } | null>(null)
  const [ready, setReady] = useState(false)

  const tileRefs = useRef(new Map<number, HTMLElement>())
  const svgRef = useRef<SVGSVGElement>(null)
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

  // ── The log ───────────────────────────────────────────────────────────────
  const lineKey = useRef(0)
  const think = (body: ReactNode) => setLog(l => [...l, { key: ++lineKey.current, body, done: false }])
  const say = (body: ReactNode) => {
    playSound('tick')
    setLog(l => {
      const last = l[l.length - 1]
      if (last && !last.done) return [...l.slice(0, -1), { ...last, body, done: true }]
      return [...l, { key: ++lineKey.current, body, done: true }]
    })
  }

  // ── The timeline ──────────────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false
    const sleep = (ms: number) => new Promise<void>((resolve, reject) => {
      window.setTimeout(() => (cancelled ? reject(new Error('cancelled')) : resolve()), reduce ? 0 : ms)
    })
    const nodeOnScreen = (i: number) => {
      const svg = svgRef.current?.getBoundingClientRect()
      if (!svg) return null
      const k = Math.min(svg.width / W, svg.height / H)
      const ox = (svg.width - W * k) / 2
      const oy = (svg.height - H * k) / 2
      const d = nodeR[i] * 2 * k
      return { x: svg.left + ox + nodes[i].x * k - d / 2, y: svg.top + oy + nodes[i].y * k - d / 2, d }
    }
    const scan = async (cands: string[], score: (id: string) => number, chosen: string, ms: number, verb: string, says: (k: number) => string, rnd: () => number) => {
      think(verb)
      const others = cands.filter(id => id !== chosen).map(id => [rnd(), id] as const).sort((a, b) => a[0] - b[0]).slice(0, 13).map(x => x[1])
      others.splice(Math.min(others.length, 9 + Math.floor(rnd() * 4)), 0, chosen)
      let best = -1
      for (let k = 0; k < others.length; k++) {
        const id = others[k]
        const d = dotAt.get(id)
        const sc = score(id)
        best = Math.max(best, sc)
        if (d) setProbe({ x: d.x, y: d.y })
        setTick({
          left: `${labelOf.get(id) ?? 'Question'} ${says(sc)}`,
          right: `best ${best} · ${Math.round((cands.length * (k + 1)) / others.length)}/${cands.length}`,
        })
        await sleep(ms / others.length)
      }
      const d = dotAt.get(chosen)
      if (d) setProbe({ x: d.x, y: d.y })
      await sleep(60)
      setProbe(null)
      setTick(null)
    }

    const run = async () => {
      const rnd = seededRandom(11)
      // Screen 1: the card grows into the session, its steps opening in turn.
      await sleep(30)
      setGrown(true)
      await sleep(260)
      const rows = [plan.fix.length > 0, learnIdx.length > 0, reviewIdx.length > 0]
      for (let r = 0; r < 3; r++) {
        if (!rows[r]) continue
        setOpened(r + 1)
        await sleep(120)
        const keys = (r === 0 ? plan.fix.map(f => `f:${f.id}`) : (r === 1 ? learnIdx : reviewIdx).map(i => `c:${i}`)).slice(0, ROW_TILES)
        for (const key of keys) {
          setLit(s => new Set(s).add(key))
          await sleep(Math.max(40, 300 / keys.length))
        }
        if (r === 1 && plan.held.count > 0) {
          setCaption(`Only today's ${plural(learnIdx.length, 'new concept')}. Questions that would add another wait.`)
          await sleep(500)
        } else await sleep(220)
      }
      setCaption(<><b className="text-foreground">{plural(n, 'concept')}</b>{plan.fix.length > 0 ? ` and ${plural(plan.fix.length, 'mistake')} to fix.` : ' today.'}</>)
      await sleep(260)

      // The concepts fly to their places on the ring.
      setScreen(2)
      await sleep(40)
      const from = [...tileRefs.current.entries()].map(([i, el]) => ({ i, from: el.getBoundingClientRect(), to: null }))
      if (!reduce && from.length > 0) {
        setFlying(from)
        await sleep(30)
        setFlying(from.map(f => ({ ...f, to: nodeOnScreen(f.i) })))
        await sleep(240)
      }
      setRingShown(true)
      await sleep(80)
      setFlying([])

      // Screen 2: the pool.
      think("Finding questions on today's concepts")
      setDotsOut(true)
      for (let k = 1; k <= 8; k++) {
        setTick({ left: 'Reading the question bank', right: `${Math.round((plan.pool.length * k) / 8)} found` })
        await sleep(45)
      }
      setTick(null)
      setChords(true)
      say(<><b>{plural(plan.pool.length, 'question')}</b> {plan.pool.length === 1 ? 'tests' : 'test'} today's concepts.</>)
      await sleep(500)

      // The New-concept rule.
      if (plan.held.count > 0) {
        think('Checking each for new concepts')
        for (let k = 1; k <= 6; k++) {
          setTick({ left: `${plan.held.concept} isn't today's`, right: `${Math.round((plan.held.count * k) / 6)} found` })
          await sleep(40)
        }
        setTick(null)
        setHeldOut(true)
        say(<><b>{plan.pool.length - plan.held.count} left.</b> {plural(plan.held.count, 'question')} would add another new concept{plan.held.concept ? ` (${plan.held.concept})` : ''}.</>)
        await sleep(400)
      }

      // The misses go first.
      if (plan.fix.length > 0) {
        setQueue(q => [...q, ...plan.fix.map(f => ({ id: f.id, label: f.label, note: f.concept ? `Fix · ${f.concept}` : 'Fix', fix: true }))])
        say(plan.fix.length === 1 ? <><b>Your mistake</b> goes first.</> : <><b>Your {plan.fix.length} mistakes</b> go first.</>)
        await sleep(300)
      }

      // The cover, one pick at a time, in about three seconds however many
      // picks there are.
      const pace = Math.min(1, 3000 / Math.max(1, coverPicks.length * 940))
      const allowed = plan.pool.filter(p => !p.held)
      const conceptsOf = new Map(plan.pool.map(p => [p.id, p.concepts]))
      const done = new Set<number>()
      const usedIds = new Set<string>()
      for (let p = 0; p < coverPicks.length; p++) {
        const pick = coverPicks[p]
        const left = new Set(plan.concepts.map((_, i) => i).filter(i => !done.has(i)))
        setScoring(left)
        const cands = (pick.overCap ? plan.pool.filter(q => q.held) : allowed).map(q => q.id).filter(id => !usedIds.has(id))
        await scan(cands, id => (conceptsOf.get(id) ?? []).filter(c => left.has(c)).length, pick.id, 430 * pace,
          p === 0 ? 'Scoring each question' : "Scoring what's left", k => `covers ${k}`, rnd)
        usedIds.add(pick.id)
        setTaken(t => [...t, pick.id])
        await sleep(180 * pace)
        for (const c of pick.covered) done.add(c)
        setCovered(new Set(done))
        setQueue(q => [...q, { id: pick.id, label: pick.label, note: p === 0 ? `covers ${pick.covered.length} of ${n}` : `covers ${p === coverPicks.length - 1 && done.size === n ? 'the last ' : ''}${pick.covered.length}`, fix: false }])
        const tied = pick.ties > 1 ? ` ${plural(pick.ties - 1, 'other')} tied; the first is taken.` : ''
        const rescue = pick.overCap ? ` Nothing else covers ${list(pick.covered.map(i => plan.concepts[i].name))}.` : ''
        say(<><b>{done.size} of {n} covered</b> with {plural(p + 1, 'question')}.{tied}{rescue}</>)
        await sleep(330 * pace)
      }
      setScoring(null)

      // The top-up.
      if (fillPicks.length > 0) {
        const rest = allowed.map(q => q.id).filter(id => !usedIds.has(id))
        await scan(rest, id => (conceptsOf.get(id) ?? []).length, fillPicks[0].id, 330, 'Ranking the rest', k => `tests ${k}`, rnd)
        say(<><b>{minutes} minutes holds {total}.</b> {fillPicks.length} more on the concepts tested most.</>)
        for (const f of fillPicks) {
          setTaken(t => [...t, f.id])
          setQueue(q => [...q, { id: f.id, label: f.label, note: `tests ${f.tests} of today's`, fix: false }])
          await sleep(Math.min(150, 1200 / fillPicks.length))
        }
        await sleep(150)
      }

      // Against a random draw of the same size.
      const r = plan.random
      const allCovered = done.size === n
      if (r && r.missed >= 0.5 && r.sample.length > 0) {
        think(`Drawing ${drawn} at random to compare`)
        await sleep(300)
        setMissed(r.sample)
        say(<><b>{drawn} at random instead:</b> {list(r.sample.map(i => plan.concepts[i].name))} never {r.sample.length === 1 ? 'comes' : 'come'} up.</>)
        await sleep(650)
        setMissed([])
        say(<><b>{plural(total, 'question')}, {allCovered ? `all ${n} concepts` : `${done.size} of ${n} concepts`}.</b> {drawn} at random would miss {r.missed.toFixed(1)} on average.</>)
        await sleep(300)
      }

      // Into the session.
      think('Building the session')
      setReady(true)
      await sleep(300)
      const counts = (['fix', 'learn', 'review'] as const).map(k => [k, plan.ids.filter(id => plan.steps[id] === k).length] as const).filter(([, c]) => c > 0)
      say(`Ready: ${counts.map(([k, c]) => `${stepName[k]} ${c}`).join(' · ')}`)
      await sleep(reduce ? 0 : 1000)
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
      className="fixed inset-0 z-[70] cursor-pointer select-none bg-background text-foreground transition-[clip-path] duration-500 ease-[cubic-bezier(.7,0,.2,1)] motion-reduce:transition-none"
      style={{ clipPath: clip }}
      onClick={tapToSkip}
    >
      <div className={cn(
        'mx-auto flex h-full w-full max-w-[440px] flex-col px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))] transition-opacity duration-200 motion-reduce:transition-none',
        grown ? 'opacity-100 delay-300' : 'opacity-0',
      )}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{screen === 1 ? "Today's session" : 'Choosing your questions'}</h2>
          <button
            type="button"
            onClick={e => { e.stopPropagation(); finish() }}
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Tap to skip
          </button>
        </div>

        {screen === 1 ? (
          <div className="mt-3">
            <div className="flex gap-1" aria-hidden="true">
              {[plan.fix.length, learnIdx.length, reviewIdx.length].map((c, i) => c > 0 && (
                <span key={i} className={cn('h-1.5 rounded-full transition-colors duration-300', opened > i ? 'bg-foreground' : 'bg-muted')} style={{ flex: c }} />
              ))}
            </div>
            {plan.fix.length > 0 && (
              <IntroRow title="Fix mistakes" count={plan.fix.length} open={opened >= 1}>
                {plan.fix.slice(0, ROW_TILES).map(f => (
                  <Tile key={f.id} lit={lit.has(`f:${f.id}`)}>
                    {f.label}{f.concept && <span className="text-muted-foreground"> · {f.concept}</span>}
                  </Tile>
                ))}
                <More count={plan.fix.length - ROW_TILES} shown={opened >= 1} />
              </IntroRow>
            )}
            {learnIdx.length > 0 && (
              <IntroRow title="Learn" count={learnIdx.length} open={opened >= 2}>
                {learnIdx.slice(0, ROW_TILES).map(i => (
                  <Tile key={i} lit={lit.has(`c:${i}`)} dashed tileRef={el => { if (el) tileRefs.current.set(i, el); else tileRefs.current.delete(i) }}>
                    {plan.concepts[i].name} <span className="text-xs text-muted-foreground">New</span>
                  </Tile>
                ))}
                <More count={learnIdx.length - ROW_TILES} shown={opened >= 2} />
                {plan.held.count > 0 && plan.held.concept && (
                  <Tile lit={false} dashed muted shown={opened >= 2}>
                    {plan.held.concept} <span className="text-xs">Not today</span>
                  </Tile>
                )}
              </IntroRow>
            )}
            {reviewIdx.length > 0 && (
              <IntroRow title="Review" count={reviewIdx.length} open={opened >= 3}>
                {reviewIdx.slice(0, ROW_TILES).map(i => (
                  <Tile key={i} lit={lit.has(`c:${i}`)} tileRef={el => { if (el) tileRefs.current.set(i, el); else tileRefs.current.delete(i) }}>
                    <LevelSquare state={plan.concepts[i].state} size="sm" decorative />
                    {plan.concepts[i].name}
                  </Tile>
                ))}
                <More count={reviewIdx.length - ROW_TILES} shown={opened >= 3} />
              </IntroRow>
            )}
            <p className="mt-3 min-h-[2.5rem] text-sm text-muted-foreground">{caption}</p>
          </div>
        ) : (
          <div className="mt-2 flex min-h-0 flex-1 flex-col">
            <div
              aria-live="polite"
              className="flex h-[96px] flex-none flex-col justify-end gap-1 overflow-hidden text-[13px] text-muted-foreground [mask-image:linear-gradient(transparent,#000_45%)]"
            >
              {log.map((l, i) => (
                <div
                  key={l.key}
                  className={cn(
                    'session-intro-line flex items-start gap-2 leading-snug',
                    i === log.length - 1 ? '[&_b]:text-foreground' : 'opacity-60',
                    !l.done && 'font-semibold text-foreground',
                  )}
                >
                  {l.done ? (
                    <span aria-hidden="true" className={cn('mt-px grid h-3.5 w-3.5 flex-none place-items-center rounded-full text-[9px] font-bold', i === log.length - 1 ? 'bg-foreground text-background' : 'bg-muted-foreground text-background')}>✓</span>
                  ) : (
                    <span aria-hidden="true" className="mt-px h-3.5 w-3.5 flex-none animate-spin rounded-full border-2 border-muted border-t-foreground motion-reduce:animate-none" />
                  )}
                  <span className={cn(!l.done && 'session-intro-shimmer')}>{l.body}</span>
                </div>
              ))}
            </div>
            <div className="flex h-[18px] flex-none gap-2 whitespace-nowrap text-xs tabular-nums text-muted-foreground" aria-hidden="true">
              {tick && <><span className="truncate">{tick.left}</span><span className="ml-auto text-foreground">{tick.right}</span></>}
            </div>

            <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="aspect-[320/290] max-h-[42vh] min-h-[200px] w-full flex-none" aria-hidden="true">
              <g className={cn('transition-opacity duration-500', chords ? 'opacity-60' : 'opacity-0')}>
                {plan.shared.map(([i, j, k]) => (
                  <line key={`${i}-${j}`} x1={nodes[i].x} y1={nodes[i].y} x2={nodes[j].x} y2={nodes[j].y}
                    className="stroke-tint" strokeLinecap="round" strokeWidth={0.4 + (k / mostShared) * 7} />
                ))}
              </g>
              <g className={cn('transition-opacity duration-300', missed.length > 0 && 'opacity-20')}>
                {taken.map(id => {
                  const d = dotAt.get(id)
                  if (!d) return null
                  return d.q.concepts.map(c => (
                    <line key={`${id}-${c}`} x1={d.x} y1={d.y} x2={nodes[c].x} y2={nodes[c].y} pathLength={1}
                      className="session-intro-draw stroke-foreground" strokeWidth={coverPicks.some(p => p.id === id) ? 2 : 1} />
                  ))
                })}
              </g>
              <g>
                {dots.map((d, idx) => {
                  const isTaken = taken.includes(d.id)
                  const isFill = isTaken && fillPicks.some(p => p.id === d.id)
                  const heat = scoring ? d.q.concepts.filter(c => scoring.has(c)).length : null
                  const r = isTaken ? (isFill ? 4 : 5.5) : heat !== null ? (heat > 0 ? 1.2 + heat * 1.1 : 1) : 2
                  const faded = (heldOut && d.q.held && !isTaken) || (heat === 0 && !isTaken)
                  return (
                    <circle key={d.id} r={1}
                      className={cn(isFill ? 'fill-tint' : 'fill-foreground', 'transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none')}
                      style={{
                        transform: dotsOut ? `translate(${d.x}px, ${d.y}px) scale(${r})` : `translate(${CX}px, ${CY}px) scale(0)`,
                        transitionDelay: dotsOut && !scoring && !isTaken ? `${Math.min(idx * 2, 400)}ms` : '0ms',
                        opacity: faded ? (heldOut && d.q.held ? 0.1 : 0.25) : 0.9,
                      }} />
                  )
                })}
              </g>
              <g className={cn('transition-opacity duration-200', ringShown ? 'opacity-100' : 'opacity-0')}>
                {plan.concepts.map((c, i) => {
                  const up = nodes[i].y < CY - 20
                  const isMissed = missed.includes(i)
                  return (
                    <g key={c.name}>
                      <circle cx={nodes[i].x} cy={nodes[i].y} r={nodeR[i]} strokeWidth={1.5}
                        strokeDasharray={c.kind === 'learn' ? '3 2' : undefined}
                        className={cn('stroke-foreground transition-[fill] duration-300', covered.has(i) && !isMissed ? 'fill-foreground' : 'fill-background')} />
                      {n <= 10 && (
                        <text x={nodes[i].x} y={nodes[i].y + (up ? -nodeR[i] - 6 : nodeR[i] + 13)} textAnchor="middle"
                          className={cn('fill-foreground text-[10.5px] font-semibold [paint-order:stroke] [stroke-width:4px] stroke-background', isMissed && 'line-through')}>
                          {c.name.length > 16 ? `${c.name.slice(0, 15)}…` : c.name}
                        </text>
                      )}
                    </g>
                  )
                })}
              </g>
              {probe && <circle r={8} fill="none" strokeWidth={1.5} className="stroke-foreground transition-transform duration-75" style={{ transform: `translate(${probe.x}px, ${probe.y}px)` }} />}
            </svg>

            <div className={cn('flex flex-none gap-1 overflow-hidden transition-all duration-300', ready ? 'mb-2 mt-1 max-h-10 opacity-100' : 'max-h-0 opacity-0')} aria-hidden={!ready}>
              {groups.map(g => (
                <div key={g.k} className="flex flex-col gap-1" style={{ flex: g.c }}>
                  <span className="whitespace-nowrap text-[11px] text-muted-foreground">{stepName[g.k]} · {g.c}</span>
                  <span className="h-1.5 rounded-full bg-foreground" />
                </div>
              ))}
            </div>
            <ol className="flex min-h-0 flex-1 flex-col gap-1 overflow-hidden">
              {queue.map((q, i) => (
                <li key={q.id} className={cn(
                  'session-intro-row flex flex-none items-center gap-2 rounded-xl border border-border px-2.5 py-1.5 text-xs transition-all duration-300',
                  ready && 'translate-y-[-8px] opacity-0',
                )}>
                  <span className={cn('grid h-[18px] w-[18px] flex-none place-items-center rounded-[5px] text-[11px] font-bold', q.fix ? 'border-[1.5px] border-foreground' : 'bg-foreground text-background')}>{i + 1}</span>
                  <span className="truncate font-semibold">{q.label}</span>
                  <span className="ml-auto whitespace-nowrap text-muted-foreground">{q.note}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {flying.map(f => (
        <span key={f.i} aria-hidden="true"
          className={cn('pointer-events-none fixed z-[71] overflow-hidden whitespace-nowrap border-[1.5px] border-tint bg-background text-xs text-foreground transition-all duration-[240ms] ease-[cubic-bezier(.7,0,.2,1)]',
            plan.concepts[f.i].kind === 'learn' && 'border-dashed')}
          style={f.to
            ? { left: f.to.x, top: f.to.y, width: f.to.d, height: f.to.d, borderRadius: '50%', color: 'transparent' }
            : { left: f.from.left, top: f.from.top, width: f.from.width, height: f.from.height, borderRadius: 10, display: 'grid', placeItems: 'center' }}>
          {plan.concepts[f.i].name}
        </span>
      ))}
    </div>
  )
  return createPortal(overlay, document.body)
}

function IntroRow({ title, count, open, children }: { title: string; count: number; open: boolean; children: ReactNode }) {
  return (
    <div className="border-b border-border py-2.5">
      <div className="flex items-center text-[15px] font-semibold">
        {title}<span className="ml-auto">{count}</span>
      </div>
      <div className={cn('grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className={cn('flex flex-wrap gap-1.5 overflow-hidden', open && 'pt-2')}>{children}</div>
      </div>
    </div>
  )
}

function More({ count, shown }: { count: number; shown: boolean }) {
  if (count <= 0) return null
  return <Tile lit={false} muted shown={shown}>{count} more</Tile>
}

function Tile({ children, lit, dashed, muted, shown, tileRef }: {
  children: ReactNode
  lit: boolean
  dashed?: boolean
  muted?: boolean
  /** A tile with nothing to light: shown with its row. */
  shown?: boolean
  tileRef?: (el: HTMLElement | null) => void
}) {
  const visible = lit || shown
  return (
    <span
      ref={tileRef}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] px-2 py-1 text-[12.5px] transition-all duration-300 motion-reduce:transition-none',
        dashed && 'border-dashed',
        lit ? 'border-tint' : 'border-border',
        muted && 'border-dotted text-muted-foreground opacity-50',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0',
        muted && visible && 'opacity-50',
      )}
    >
      {children}
    </span>
  )
}
