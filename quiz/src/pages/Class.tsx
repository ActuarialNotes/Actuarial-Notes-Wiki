import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Loader2, MessageCircle, Pause, Play, RotateCcw, RotateCw, Send, X } from 'lucide-react'
import { Ami } from '@/components/ami/Ami'
import { AvatarDisplay } from '@/components/AvatarDisplay'
import { ClassCanvas } from '@/components/ami/ClassCanvas'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { MarkdownText } from '@/components/MarkdownText'
import { Block } from '@/components/wiki/ListenText'
import { ProBadge } from '@/components/ProBadge'
import { useAuth } from '@/hooks/useAuth'
import { useSubscription } from '@/hooks/useSubscription'
import { useBack, usePageLabel } from '@/hooks/useBack'
import { useClassData, type ClassData } from '@/hooks/useClassData'
import { useClassRoom, type ClassRoom } from '@/hooks/useClassRoom'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useMathHtml } from '@/hooks/useMathHtml'
import { countQuestions, practiceSettings, useQuestionBank } from '@/hooks/usePractice'
import { CLASSES_ENABLED } from '@/lib/featureFlags'
import type { AmiState, AmiWord } from '@/lib/ami'
import {
  FINISH,
  classMinutesLabel,
  classPath,
  conceptSegments,
  livePosition,
  stepAt,
  tallyVotes,
  type ClassPlan,
  type ClassStop,
  type PathItem,
} from '@/lib/classes'
import { MAX_MESSAGE, roomAvatar, roomCounts, roomInitials, roomName, roundVotes, sittingLeader, tallyAnswers } from '@/lib/classRoom'
import { clipTimingsFile, parseClipTimings, podcastBaseUrl, type ClipTimings } from '@/lib/podcast'
import { clipPieces, readAlong, readAlongTokenAt, type ReadAlong } from '@/lib/podcastReadAlong'
import { ANSWER_EDGE, ANSWER_FILL, ANSWER_PENDING, ANSWER_SOLID } from '@/lib/answerState'
import { PRACTICE_SIZE, objectivePracticeUrl } from '@/lib/practiceLaunch'
import { trackClassChat, trackClassCheck, trackClassStart, trackClassVote } from '@/lib/analytics'
import { fromSlug, wikiRoute } from '@/lib/wikiRoutes'
import { cn } from '@/lib/utils'
import { classBands, classTrackTime, useClassStore } from '@/stores/classStore'
import { recordReviewAnswers } from '@/stores/quizStore'
import { canvasCues } from '@/lib/classCanvas'

// An exam's class, taught by Ami (docs/classes.md): the exam's concepts read
// out loud from their pages, a question after each, the other candidates in
// the room, and a vote after each concept on where the class goes next.
// `/class/<exam page>`, opened from Today. On demand: it runs while someone is
// in it, and a reader who opens it joins whoever is there.
//
// Ami is a recording: she doesn't read the chat. The plan for her to answer
// the room, with a model, is docs/classes.md §7.

export default function ClassPage() {
  const params = useParams()
  const examFileName = fromSlug(params.exam ?? '')
  const { user } = useAuth()
  const { isPro, loading: subLoading } = useSubscription()
  const allowed = isPro
  const old = !!params['*']
  const data = useClassData(examFileName, CLASSES_ENABLED && allowed && !old)
  const examRoute = wikiRoute({ kind: 'exam', name: examFileName })
  const back = useBack({ to: '/dashboard', label: 'Today' })
  usePageLabel(`Class: ${data.examLabel}`)

  if (!CLASSES_ENABLED) return <Navigate to="/dashboard" replace />
  // An objective's class (the first design) is the exam's class now.
  if (old) return <Navigate to={classPath(examFileName)} replace />
  if (subLoading) return <Centered><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" /></Centered>
  if (!allowed) return <ProGate onLeave={back.go} signedIn={!!user} />
  if (data.status === 'loading') return <Centered><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading the class" /></Centered>
  if (data.status !== 'ready' || !data.planFor) {
    return (
      <Centered>
        <p className="max-w-sm text-center text-lg">
          {data.status === 'error' ? "This class didn't load. Try again in a moment." : "This class isn't recorded yet."}
        </p>
        <Button variant="edge" onClick={back.go}>{back.label}</Button>
      </Centered>
    )
  }
  return (
    <ClassScreen
      key={examFileName}
      data={data}
      planFor={data.planFor}
      examRoute={examRoute}
      onLeave={back.go}
      name={roomName(user?.user_metadata)}
      avatar={roomAvatar(user?.user_metadata?.avatar_url)}
      userId={user?.id ?? null}
    />
  )
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-5 bg-ground px-6">{children}</div>
}

function ProGate({ onLeave, signedIn }: { onLeave: () => void; signedIn: boolean }) {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-ground">
      <div className="flex items-center px-4 pt-[max(12px,env(safe-area-inset-top))]">
        <button type="button" onClick={onLeave} aria-label="Leave" className="flex h-11 w-11 items-center justify-center rounded-full border border-border">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
        <div className="h-48 w-48"><Ami state="resting" /></div>
        <div className="flex items-center gap-2"><h1 className="text-[28px] font-bold leading-tight">Classes with Ami</h1><ProBadge /></div>
        <p className="text-lg">Ami teaches your exam out loud, with a question after every concept, in a room with other candidates who vote on what comes next.</p>
        <Link to={signedIn ? '/upgrade' : '/auth'} className={cn(buttonVariants({ size: 'main' }), 'w-full')}>Upgrade to Pro</Link>
      </div>
    </div>
  )
}

// ── The class ────────────────────────────────────────────────────────────────

interface StepWords {
  along: ReadAlong
  /** The step's words on the track: when each starts. */
  words: AmiWord[]
}

function ClassScreen({
  data,
  planFor,
  examRoute,
  onLeave,
  name,
  avatar,
  userId,
}: {
  data: ClassData
  planFor: (path: readonly PathItem[]) => ClassPlan
  examRoute: string
  onLeave: () => void
  name: string
  avatar: string | null
  userId: string | null
}) {
  const title = `${data.examLabel} class`
  const room = useClassRoom({ examKey: data.examKey, planFor, name, avatar, enabled: true })
  const plan = planFor(room.path)

  const load = useClassStore(s => s.load)
  const stop = useClassStore(s => s.stop)
  const setStart = useClassStore(s => s.setStart)
  const setPlan = useClassStore(s => s.setPlan)
  const firstPlan = useRef(plan)
  useEffect(() => {
    load({ examKey: data.examKey, examLabel: data.examLabel, title, plan: firstPlan.current, clips: data.clips })
    return () => stop()
  }, [load, stop, data.examKey, data.examLabel, title, data.clips])
  useEffect(() => { setPlan(plan) }, [plan, setPlan])
  useEffect(() => { if (room.start != null) setStart(room.start) }, [room.start, setStart])
  const { wantPages } = data
  useEffect(() => { wantPages(plan.concepts) }, [plan.concepts, wantPages])

  const status = useClassStore(s => s.status)
  const elapsed = useClassStore(s => s.elapsed)
  const playing = useClassStore(s => s.playing)
  const following = useClassStore(s => s.following)
  const joined = useClassStore(s => s.joined)
  const answers = useClassStore(s => s.answers)
  const rings = useClassStore(s => s.rings)
  const join = useClassStore(s => s.join)
  const toggle = useClassStore(s => s.toggle)
  const skip = useClassStore(s => s.skip)
  const goLive = useClassStore(s => s.goLive)
  const continueAfterCheck = useClassStore(s => s.continueAfterCheck)

  const pos = livePosition(plan, elapsed)
  const stepIndex = stepAt(plan.steps, pos.track)
  const step = plan.steps[stepIndex]

  // Every clip's word timings, as the recorder wrote them.
  const timings = useClipTimings(plan, data.clips)
  // Every step's words: the board's read-along, and Ami's word pulses.
  const stepWords = useMemo(() => {
    return plan.steps.map((s): StepWords | null => {
      const markdown = s.concept ? data.pages[s.concept] ?? null : null
      const pieces = clipPieces(s.kind, s.name, markdown)
      if (!pieces) return null
      const along = readAlong(pieces, s.seconds, timings[s.key] ?? null)
      const words = along.marks.map(([i, t]) => ({ t: s.start + t, len: along.tokens[i]?.speech.length ?? 5 }))
      return { along, words }
    })
  }, [plan, data.pages, timings])
  const allWords = useMemo(() => stepWords.flatMap(w => w?.words ?? []), [stepWords])
  // Ami's canvas: each concept's figure, formulas and working, cued to the words that bring them in.
  const cues = useMemo(
    () => canvasCues(plan.steps.map((s, i) => ({ kind: s.kind, concept: s.concept, start: s.start, seconds: s.seconds, along: stepWords[i]?.along ?? null })), data.pages),
    [plan, stepWords, data.pages],
  )

  // The word being said, read off the audio every frame while it plays.
  const current = stepWords[stepIndex] ?? null
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => {
    if (!current || !step) { setActive(null); return }
    const at = () => readAlongTokenAt(current.along.marks, classTrackTime() - step.start)
    let frame = 0
    const tick = () => {
      const next = at()
      setActive(prev => (prev === next ? prev : next))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [current, step])
  const activeBlock = current && active != null ? current.along.blocks.find(b => b.tokens.some(t => t.index === active)) : null

  const ready = status === 'ready' && room.start != null
  const atStop = pos.check != null ? plan.stops[pos.check] : null
  const amiState: AmiState =
    pos.over && joined ? 'done'
    : atStop && joined ? 'asking'
    : joined && playing && ready ? (activeBlock?.role === 'formula' ? 'writing' : 'speaking')
    : 'resting'

  const started = useRef(false)
  const onJoin = () => {
    join()
    if (!started.current) {
      started.current = true
      trackClassStart({ exam: data.examKey, minutes: Math.round(plan.liveSeconds / 60), concepts: plan.concepts.length, room: room.start != null ? roomCounts(room.entries, room.start).sitting : 1 })
    }
  }

  const [chatOpen, setChatOpen] = useState(false)
  const [seenChat, setSeenChat] = useState(0)
  const visibleMessages = room.messages.filter(m => !room.muted.has(m.from))
  const unread = Math.max(0, visibleMessages.length - seenChat)
  useEffect(() => { if (chatOpen) setSeenChat(visibleMessages.length) }, [chatOpen, visibleMessages.length])

  const [leaving, setLeaving] = useState(false)
  // A new card on the board (joining, a check, the end) starts at its top.
  const boardScroll = useRef<HTMLDivElement>(null)
  const boardCard = !joined ? 'join' : pos.over ? 'done' : pos.check != null ? `stop-${pos.check}` : 'words'
  useEffect(() => { boardScroll.current?.scrollTo({ top: 0 }) }, [boardCard])
  const counts = room.start != null ? roomCounts(room.entries, room.start) : { sitting: 1, room: 1 }
  const liveNow = room.start != null ? (Date.now() - room.start) / 1000 : 0
  const left = Math.max(0, plan.liveSeconds - elapsed)
  const atCheck = atStop != null && joined

  const chat = (
    <ChatPanel
      room={room}
      examKey={data.examKey}
      className="h-full"
    />
  )

  return (
    <div className="flex h-[100dvh] flex-col bg-ground" data-testid="class">
      {/* One row: leave, the class's bar, the time left, the room. */}
      <div className="flex items-center gap-3 border-b border-border px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))]">
        <button type="button" onClick={() => (joined ? setLeaving(true) : onLeave())} aria-label="Leave the class" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border">
          <X className="h-5 w-5" aria-hidden />
        </button>
        <ClassBar plan={plan} elapsed={elapsed} answers={answers} />
        <span className="shrink-0 text-sm font-semibold tabular-nums">
          {plan.finished ? `${classMinutesLabel(left)} left` : plan.concepts.length > 0 ? `${plan.concepts.length} ${plan.concepts.length === 1 ? 'concept' : 'concepts'}` : ''}
        </span>
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          className="relative flex h-12 shrink-0 items-center gap-1.5 rounded-full border border-border px-4 text-[15px] font-semibold lg:hidden"
          aria-label={`Chat, ${counts.room} in the room${unread ? `, ${unread} new` : ''}`}
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          <span className="tabular-nums">{counts.room}</span>
          {unread > 0 && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-foreground" aria-hidden />}
        </button>
      </div>

      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,auto)_minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)_360px] lg:grid-rows-1">
        <div className="relative h-40 border-b border-border sm:h-56 lg:h-auto lg:border-b-0 lg:border-r">
          <Ami state={amiState} bands={classBands} time={classTrackTime} words={allWords} rings={rings} />
          <span className="absolute left-4 top-3 text-sm font-semibold">With Ami</span>
          <RoomPeople room={room} className="absolute bottom-3 left-4 right-4" />
          {joined && !following && !pos.over && (
            <button type="button" onClick={goLive} className="absolute right-3 top-2 h-11 rounded-full border-[1.5px] border-foreground bg-ground px-4 text-[15px] font-semibold">
              Back to live
            </button>
          )}
        </div>

        <div ref={boardScroll} className="min-h-0 overflow-y-auto px-5 py-5 sm:px-8">
          <div className="mx-auto flex max-w-2xl flex-col gap-4">
            {!joined ? (
              <JoinCard
                title={title}
                data={data}
                plan={plan}
                ready={ready}
                inSitting={counts.sitting}
                liveNow={liveNow}
                onJoin={onJoin}
                people={<RoomPeople room={room} size={40} />}
              />
            ) : pos.over ? (
              <DoneCard plan={plan} bankLabel={data.bankLabel} examRoute={examRoute} />
            ) : atCheck && atStop.kind === 'vote' ? (
              <VoteCard
                key={pos.check!}
                stop={atStop}
                room={room}
                left={pos.checkLeft}
                waiting={pos.waiting}
                following={following}
                decided={room.path[atStop.round]?.c ?? (room.path.length > atStop.round ? FINISH : null)}
                onContinue={() => continueAfterCheck(pos.check!)}
                examKey={data.examKey}
              />
            ) : atCheck ? (
              <CheckCard
                key={pos.check!}
                plan={plan}
                index={pos.check!}
                data={data}
                room={room}
                left={pos.checkLeft}
                following={following}
                userId={userId}
              />
            ) : (
              <Board
                step={step ? (step.concept ?? null) : null}
                words={current}
                active={active}
                canvas={step?.concept && cues.get(step.concept) ? <ClassCanvas cues={cues.get(step.concept)!} time={classTrackTime} /> : null}
              />
            )}
          </div>
        </div>

        <aside className="hidden min-h-0 border-l border-border lg:flex">{chat}</aside>
        {/* The chat stays open on a phone too: the newest messages and the box, under the board. */}
        <ChatStrip room={room} examKey={data.examKey} onOpen={() => setChatOpen(true)} className="lg:hidden" />
      </div>

      {joined && !pos.over && (
        <div className="flex items-center justify-center gap-4 border-t border-border px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3.5">
          <Button variant="edge" size="icon" className="h-14 w-14" onClick={() => skip(-15)} aria-label="Back 15 seconds">
            <RotateCcw className="h-6 w-6" aria-hidden />
          </Button>
          <Button
            variant={atCheck ? 'edge' : 'default'}
            className="h-14 min-w-[11rem] flex-1 gap-2 text-[17px] sm:flex-none"
            onClick={toggle}
            disabled={status !== 'ready'}
          >
            {status !== 'ready' ? <Loader2 className="h-6 w-6 animate-spin" aria-hidden /> : playing ? <Pause className="h-6 w-6" aria-hidden /> : <Play className="h-6 w-6" aria-hidden />}
            {status !== 'ready' ? 'Loading' : playing ? 'Pause' : 'Play'}
          </Button>
          <Button variant="edge" size="icon" className="h-14 w-14" onClick={() => skip(15)} aria-label="Forward 15 seconds" disabled={following}>
            <RotateCw className="h-6 w-6" aria-hidden />
          </Button>
        </div>
      )}

      {chatOpen && (
        <Popup onClose={() => setChatOpen(false)} label="Chat" full className="h-[85dvh] gap-0 p-0 sm:p-0">
          {chat}
        </Popup>
      )}

      {leaving && (
        <LeavePopup
          onStay={() => setLeaving(false)}
          onLeave={() => { setLeaving(false); onLeave() }}
        />
      )}
    </div>
  )
}

/** Each clip's word timings, fetched once (only clips the recorder timed). */
function useClipTimings(plan: ClassPlan, clips: ClassData['clips']): Record<string, ClipTimings | null> {
  const [timings, setTimings] = useState<Record<string, ClipTimings | null>>({})
  useEffect(() => {
    let live = true
    const base = podcastBaseUrl(import.meta.env)
    for (const step of plan.steps) {
      const clip = clips[step.key]
      if (!clip?.timed) continue
      fetch(`${base}/${clipTimingsFile(clip.a)}`)
        .then(res => (res.ok ? res.json() : null))
        .then(raw => { if (live) setTimings(prev => ({ ...prev, [step.key]: parseClipTimings(raw) })) })
        .catch(() => { /* the read-along estimates */ })
    }
    return () => { live = false }
  }, [plan, clips])
  return timings
}

/** The class's bar: a segment per concept, filled as the room's clock passes it; a check's colour once answered. */
function ClassBar({ plan, elapsed, answers }: { plan: ClassPlan; elapsed: number; answers: Record<number, { correct: boolean }> }) {
  const segments = conceptSegments(plan)
  return (
    <div className="flex min-w-0 flex-1 gap-1" role="progressbar" aria-label="Class progress" aria-valuemin={0} aria-valuemax={Math.round(plan.liveSeconds)} aria-valuenow={Math.round(elapsed)}>
      {segments.map(seg => {
        const a = seg.check >= 0 ? answers[seg.check] : undefined
        const share = Math.max(0, Math.min(1, (elapsed - seg.start) / Math.max(1, seg.end - seg.start)))
        return (
          <div key={seg.concept} className={cn('h-2 flex-1 overflow-hidden rounded-full', ANSWER_PENDING)}>
            <div
              className={cn('h-full rounded-full', a ? ANSWER_FILL[a.correct ? 'correct' : 'incorrect'] : 'bg-foreground')}
              style={{ width: `${(a ? 1 : share) * 100}%` }}
            />
          </div>
        )
      })}
    </div>
  )
}

function JoinCard({
  title,
  data,
  plan,
  ready,
  inSitting,
  liveNow,
  onJoin,
  people,
}: {
  title: string
  data: ClassData
  plan: ClassPlan
  ready: boolean
  inSitting: number
  liveNow: number
  onJoin: () => void
  people?: React.ReactNode
}) {
  const others = inSitting - 1
  const under = liveNow < 20
  const on = plan.concepts[plan.concepts.length - 1]
  const where = !ready ? 'Finding the room'
    : others <= 0 ? "No one's in the class. Start it, and choose where it begins."
    : under ? `${others} ${others === 1 ? 'other is' : 'others are'} starting now`
    : on ? `${others} ${others === 1 ? 'other is' : 'others are'} in it, on ${on}`
    : `${others} ${others === 1 ? 'other is' : 'others are'} in it, choosing where to start`
  const count = data.objectives.reduce((n, o) => n + o.concepts.length, 0)
  return (
    <div className="flex flex-col gap-5 py-2">
      <div>
        <p className="text-sm font-semibold">With Ami</p>
        <h1 className="mt-1 text-[28px] font-bold leading-tight">{title}</h1>
        <p className="mt-2 text-[17px]">Ami teaches a concept, asks a question on it, and the room votes on what comes next. {count} {count === 1 ? 'concept' : 'concepts'} to choose from.</p>
      </div>
      <p className="text-[17px] font-semibold" data-testid="class-room-status">{where}</p>
      {people}
      <Button size="main" className="w-full" onClick={onJoin} disabled={!ready}>
        {!ready ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : others > 0 ? 'Join the class' : 'Start the class'}
      </Button>
      {plan.concepts.length > 0 && (
        <ul className={cn(OUTLINE_CARD, 'flex flex-col px-5 py-2')} aria-label="Taught so far">
          {plan.concepts.map(c => (
            <li key={c} className="border-b border-border py-3 text-[16px] last:border-b-0">{c}</li>
          ))}
        </ul>
      )}
      {data.unread.length > 0 && <p className="text-sm">Not in the class yet: {data.unread.length} {data.unread.length === 1 ? 'concept' : 'concepts'} with no recording.</p>}
    </div>
  )
}

/**
 * A vote on what comes next (docs/classes.md §5.4): the options, how many in
 * the room picked each, and the seconds left. A tap is a vote, and another tap
 * changes it while the vote is open. A reader behind the room sees what the
 * room chose and goes on with Continue.
 */
function VoteCard({
  stop,
  room,
  left,
  waiting,
  following,
  decided,
  onContinue,
  examKey,
}: {
  stop: ClassStop
  room: ClassRoom
  left: number
  waiting: boolean
  following: boolean
  /** What the room chose (a concept, or `FINISH`), once it has. */
  decided: string | null
  onContinue: () => void
  examKey: string
}) {
  const votes = room.start != null ? roundVotes(room.votes, room.start, stop.round) : []
  const tally = tallyVotes(votes)
  const mine = [...votes].reverse().find(v => v.from === room.me)?.id ?? null
  const here = room.start != null ? roomCounts(room.entries, room.start).sitting : 1
  const open = decided == null
  const leader = room.start != null ? sittingLeader(room.entries, room.start) : null
  const vote = (id: string) => {
    if (!open) return
    room.sendVote(stop.round, id)
    if (mine == null) trackClassVote({ exam: examKey, round: stop.round, finish: id === FINISH })
  }
  const heading = stop.round === 0 ? 'Where do we start?' : 'What next?'
  return (
    <div className="flex flex-col gap-4 py-2" data-testid="class-vote">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[24px] font-bold leading-tight">{heading}</h2>
        <p className="shrink-0 text-sm font-semibold tabular-nums">
          {open
            ? `${tally.total} of ${Math.max(here, tally.total)} voted${waiting ? '' : ` · ${Math.ceil(left)} s`}`
            : 'Decided'}
        </p>
      </div>
      <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Choose what comes next">
        {stop.options.map(o => {
          const picked = open ? mine === o.id : decided === o.id
          const n = tally.byId[o.id] ?? 0
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={picked}
              disabled={!open}
              onClick={() => vote(o.id)}
              className={cn(
                'flex min-h-[60px] items-center gap-3 rounded-2xl border px-4 py-3.5 text-left disabled:cursor-default',
                picked ? 'border-[1.5px] border-foreground' : 'border-border',
                !open && !picked && 'opacity-60',
              )}
            >
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[17px] font-semibold">{o.concept ?? 'Finish the class'}</span>
                <span className="text-sm">
                  {o.kind === 'next' ? `Next in ${o.objective}` : o.kind === 'objective' ? o.objective : 'The short version of each, then practice'}
                </span>
              </span>
              {n > 0 && <span className="shrink-0 text-sm font-semibold tabular-nums">{n}</span>}
            </button>
          )
        })}
      </div>
      {open
        ? <p className="text-[16px]">{waiting && leader?.id !== room.me ? 'Counting the votes.' : mine ? 'Tap another to change your vote.' : 'Most votes wins. With none, the class takes the first.'}</p>
        : !following && <Button size="main" className="w-full" onClick={onContinue}>Continue</Button>}
    </div>
  )
}

/** The newest messages and the box, under the board on a phone; the whole chat opens from it. */
function ChatStrip({ room, examKey, onOpen, className }: { room: ClassRoom; examKey: string; onOpen: () => void; className?: string }) {
  const [text, setText] = useState('')
  const messages = room.messages.filter(m => !room.muted.has(m.from)).slice(-2)
  const names = new Map(room.entries.map(e => [e.id, e.name]))
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (room.send(text)) {
      setText('')
      trackClassChat({ exam: examKey })
    }
  }
  return (
    <div className={cn('border-t border-border', className)}>
      <button type="button" onClick={onOpen} className="flex w-full flex-col gap-1 px-4 pt-2.5 text-left" aria-label="Open the chat">
        {messages.length === 0
          ? <span className="text-sm">Chat with the room. Messages aren't kept.</span>
          : messages.map(m => (
            <span key={m.id} className="truncate text-[15px]">
              <PlayerIcon avatar={m.avatar} name={m.name} size={20} className="mr-1.5 align-[-4px]" />
              <span className="font-bold">{m.from === room.me ? 'You' : names.get(m.from) ?? m.name}</span> {m.text}
            </span>
          ))}
      </button>
      <form onSubmit={send} className="flex items-center gap-2 px-4 pb-2.5 pt-2">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          maxLength={MAX_MESSAGE}
          placeholder={room.status === 'solo' ? 'No one else can join right now' : 'Message the class'}
          disabled={room.status === 'solo'}
          aria-label="Message the class"
          className="h-12 min-w-0 flex-1 rounded-full border border-border bg-transparent px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <Button type="submit" variant="edge" size="icon" className="h-12 w-12 shrink-0" aria-label="Send" disabled={!text.trim() || room.status === 'solo'}>
          <Send className="h-4 w-4" aria-hidden />
        </Button>
      </form>
    </div>
  )
}

/** The words being said, the spoken one marked. */
function Board({ step, words, active, canvas }: { step: string | null; words: StepWords | null; active: number | null; canvas?: React.ReactNode }) {
  const mathHtml = useMathHtml(words?.along.tokens ?? [])
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (active == null) return
    ref.current?.querySelector<HTMLElement>(`[data-tok="${active}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [active])
  return (
    <div ref={ref} className="class-board prose max-w-none py-2 text-[19px] dark:prose-invert prose-p:my-3 prose-p:leading-relaxed" aria-live="off">
      {step && <p className="!mb-1 !mt-0 text-sm font-semibold not-prose">{step}</p>}
      {canvas && <div className="not-prose my-2">{canvas}</div>}
      {words?.along.blocks.map((block, i) => (
        <div
          key={i}
          className={cn(
            block.role === 'title' && 'text-[28px] font-bold leading-tight [&_p]:my-2',
            block.role === 'label' && 'mt-5 text-sm font-semibold [&_p]:mb-1',
            block.role === 'formula' && 'my-3 rounded-[18px] border border-border px-4 py-1',
          )}
        >
          <Block block={block} activeIndex={active} mathHtml={mathHtml} />
        </div>
      ))}
    </div>
  )
}

function CheckCard({
  plan,
  index,
  data,
  room,
  left,
  following,
  userId,
}: {
  plan: ClassPlan
  index: number
  data: ClassData
  room: ClassRoom
  left: number
  following: boolean
  userId: string | null
}) {
  const stop = plan.stops[index]
  const question = stop.questionId ? data.questions.get(stop.questionId) : undefined
  const answer = useClassStore(s => s.answers[index])
  const record = useClassStore(s => s.answer)
  const continueAfterCheck = useClassStore(s => s.continueAfterCheck)
  const listenAgain = useClassStore(s => s.listenAgain)
  const { records } = useConceptMastery()
  const [picked, setPicked] = useState<string | null>(null)
  const shownAt = useRef(Date.now())
  const tally = room.start != null && stop.questionId ? tallyAnswers(room.answers, room.start, stop.questionId) : { total: 0, byKey: {} as Record<string, number> }
  const here = room.start != null ? roomCounts(room.entries, room.start).sitting : 1

  if (!question) return null
  const check = () => {
    if (!picked || answer) return
    const correct = picked === question.answer
    record(index, { key: picked, correct })
    room.sendAnswer(question.id, picked)
    trackClassCheck({ exam: data.examKey, correct })
    void recordReviewAnswers(userId, [question], { [question.id]: { chosen: picked, timeSpent: Math.round((Date.now() - shownAt.current) / 1000) } }, records)
  }
  const chosen = answer?.key ?? picked

  return (
    <div className="flex flex-col gap-4 py-2" data-testid="class-check">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold">{stop.concept}</p>
        <p className="text-sm font-semibold tabular-nums">
          {tally.total} of {Math.max(here, tally.total)} answered{following && !answer ? ` · ${Math.ceil(left)} s` : ''}
        </p>
      </div>
      <MarkdownText className="text-[18px] leading-relaxed">{question.stem}</MarkdownText>
      <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Options">
        {question.options.map(o => {
          const isRight = !!answer && o.key === question.answer
          const isWrong = !!answer && o.key === answer.key && !answer.correct
          const share = answer && tally.total > 0 ? (tally.byKey[o.key] ?? 0) : null
          return (
            <button
              key={o.key}
              type="button"
              role="radio"
              aria-checked={chosen === o.key}
              disabled={!!answer}
              onClick={() => setPicked(o.key)}
              className={cn(
                'flex min-h-[60px] items-start gap-3 rounded-2xl border px-4 py-4 text-left text-[17px] disabled:cursor-default',
                isRight ? cn(ANSWER_SOLID.correct, 'border-transparent')
                  : isWrong ? ANSWER_EDGE.incorrect
                  : chosen === o.key ? 'border-[1.5px] border-foreground'
                  : 'border-border',
              )}
            >
              <span className="w-6 shrink-0 font-bold">{o.key}</span>
              <MarkdownText inline className="min-w-0 flex-1">{o.text}</MarkdownText>
              {share != null && <span className="shrink-0 text-sm font-semibold tabular-nums">{share}</span>}
            </button>
          )
        })}
      </div>
      {!answer ? (
        <Button size="main" className="w-full" onClick={check} disabled={!picked}>Check</Button>
      ) : (
        <div className="flex flex-col gap-3">
          {question.explanation && (
            <details className={cn(OUTLINE_CARD, 'px-5 py-4')}>
              <summary className="cursor-pointer text-[16px] font-semibold">Explanation</summary>
              <MarkdownText className="mt-3 text-[16px] leading-relaxed">{question.explanation}</MarkdownText>
            </details>
          )}
          {!answer.correct && (
            <Button variant="edge" className="w-full" onClick={() => listenAgain(index)}>Listen again</Button>
          )}
          {following
            ? <p className="text-center text-[16px] font-semibold">The class goes on in {Math.ceil(left)} s</p>
            : <Button size="main" className="w-full" onClick={() => continueAfterCheck(index)}>Continue</Button>}
        </div>
      )}
    </div>
  )
}

function DoneCard({ plan, bankLabel, examRoute }: { plan: ClassPlan; bankLabel: string | undefined; examRoute: string }) {
  const bank = useQuestionBank(!!bankLabel)
  const available = (bankLabel ? countQuestions(bank, { exam: bankLabel, concepts: plan.concepts }) : 0) ?? 0
  return (
    <div className="flex flex-col gap-5 py-4">
      <h1 className="text-[28px] font-bold leading-tight">That's the class.</h1>
      <p className="text-[17px]">{plan.concepts.join(', ')}.</p>
      {bankLabel && available > 0 && (
        <Link to={objectivePracticeUrl(bankLabel, plan.concepts, available, practiceSettings())} className={cn(buttonVariants({ size: 'main' }), 'w-full')}>Practice these {Math.min(available, PRACTICE_SIZE)}</Link>
      )}
      <Link to="/dashboard" className={cn(buttonVariants({ variant: 'edge' }), 'w-full')}>Back to Today</Link>
      <Link to={examRoute} className={cn(buttonVariants({ variant: 'edge' }), 'w-full')}>Open the study guide</Link>
    </div>
  )
}

function ChatPanel({ room, examKey, className }: { room: ClassRoom; examKey: string; className?: string }) {
  const [text, setText] = useState('')
  const [tooSoon, setTooSoon] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const messages = room.messages.filter(m => !room.muted.has(m.from))
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight })
  }, [messages.length])
  const names = new Map(room.entries.map(e => [e.id, e.name]))
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (room.send(text)) {
      setText('')
      setTooSoon(false)
      trackClassChat({ exam: examKey })
    } else if (text.trim()) setTooSoon(true)
  }
  return (
    <div className={cn('flex min-h-0 w-full flex-col', className)} data-testid="class-chat">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-[17px] font-bold">Chat</h2>
        <p className="mt-0.5 text-sm">{room.entries.length || 1} in the room. Messages aren't kept.</p>
        <RoomPeople room={room} size={32} className="mt-3" />
      </div>
      <div ref={list} className="min-h-0 flex-1 overflow-y-auto px-5 py-3" aria-live="polite">
        {messages.length === 0 && <p className="py-6 text-center text-[15px]">Say hello to the others in this class.</p>}
        <ul className="flex flex-col gap-3">
          {messages.map(m => {
            const mine = m.from === room.me
            return (
              <li key={m.id} className="group flex gap-3">
                <PlayerIcon avatar={mine ? m.avatar : room.entries.find(e => e.id === m.from)?.avatar ?? m.avatar} name={m.name} size={36} className="mt-0.5" />
                <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-bold">{mine ? 'You' : names.get(m.from) ?? m.name}</span>
                  {!mine && (
                    <button type="button" onClick={() => room.mute(m.from)} className="-my-2 px-2 py-2 text-xs underline-offset-2 opacity-70 hover:underline">
                      Mute
                    </button>
                  )}
                </div>
                <p className="whitespace-pre-wrap break-words text-[16px]">{m.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
        {room.muted.size > 0 && (
          <button type="button" onClick={() => room.muted.forEach(id => room.mute(id))} className="mt-4 text-sm underline">
            Unmute {room.muted.size}
          </button>
        )}
      </div>
      <form onSubmit={send} className="flex items-center gap-2 border-t border-border px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
        <input
          value={text}
          onChange={e => { setText(e.target.value); setTooSoon(false) }}
          maxLength={MAX_MESSAGE}
          placeholder={room.status === 'solo' ? 'No one else can join right now' : 'Message the class'}
          disabled={room.status === 'solo'}
          aria-label="Message the class"
          className="h-12 min-w-0 flex-1 rounded-full border border-border bg-transparent px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <Button type="submit" variant="edge" size="icon" className="h-12 w-12 shrink-0" aria-label="Send" disabled={!text.trim() || room.status === 'solo'}>
          <Send className="h-4 w-4" aria-hidden />
        </Button>
      </form>
      {tooSoon && <p className="px-5 pb-3 text-sm">Wait a moment before sending again.</p>}
    </div>
  )
}

function LeavePopup({ onStay, onLeave }: { onStay: () => void; onLeave: () => void }) {
  const id = useId()
  return (
    <Popup onClose={onStay} labelledBy={id}>
      <PopupTitle id={id}>Leave the class?</PopupTitle>
      <p className="text-[17px]">The class goes on while others are in it. Come back from Today to join where it is.</p>
      <div className="mt-2 flex flex-col gap-3">
        <Button size="main" className="w-full" onClick={onStay}>Stay</Button>
        <Button variant="edge" className="w-full" onClick={onLeave}>Leave</Button>
      </div>
    </Popup>
  )
}

/** A reader's icon: their Gem Shop animal, or their initials on a disc. */
function PlayerIcon({ avatar, name, size, className }: { avatar: string | null; name: string; size: number; className?: string }) {
  return <AvatarDisplay avatarUrl={avatar ?? ''} initials={roomInitials(name)} size={size} className={cn('ring-2 ring-ground', className)} />
}

/** Who is in the reader's sitting, as icons: the reader first, overlapping, the rest counted. */
function RoomPeople({ room, size = 32, className }: { room: ClassRoom; size?: number; className?: string }) {
  const sitting = room.start != null ? room.entries.filter(e => e.start === room.start) : room.entries
  const people = [...sitting].sort((a, b) => (a.id === room.me ? -1 : b.id === room.me ? 1 : a.since - b.since))
  if (people.length === 0) return null
  const shown = people.slice(0, 6)
  const more = people.length - shown.length
  return (
    <div className={cn('flex items-center', className)} aria-label={`In the class: ${people.map(p => (p.id === room.me ? 'you' : p.name)).join(', ')}`} data-testid="class-people">
      <div className="flex">
        {shown.map((p, i) => (
          <span key={p.id} title={p.id === room.me ? 'You' : p.name} style={{ marginLeft: i ? -size * 0.28 : 0, zIndex: shown.length - i }} className="relative">
            <PlayerIcon avatar={p.avatar} name={p.name} size={size} />
          </span>
        ))}
      </div>
      {more > 0 && <span className="ml-2 text-sm font-semibold tabular-nums">+{more}</span>}
      {people.length <= 3 && (
        <span className="ml-2.5 truncate text-sm font-semibold">
          {people.map(p => (p.id === room.me ? 'You' : p.name)).join(', ')}
        </span>
      )}
    </div>
  )
}
