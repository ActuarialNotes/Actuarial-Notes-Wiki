import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowDown, Hand, Loader2, MessageCircle, Pause, Play, RotateCcw, RotateCw, Send, X } from 'lucide-react'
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
import {
  HOLD_PICK_SECONDS,
  LINGER_SECONDS,
  REACTIONS,
  clarifyParts,
  handsNeeded,
  handsUp,
  holdAt,
  interludeAfterCheck,
  quickReplies,
  tallyReactions,
  type ChatMoment,
  type ClarifyPart,
  type Hold,
} from '@/lib/classSitting'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useMathHtml } from '@/hooks/useMathHtml'
import { countQuestions, practiceSettings, useQuestionBank } from '@/hooks/usePractice'
import { CLASSES_ENABLED, CLASSES_OPEN_TO_ALL } from '@/lib/featureFlags'
import { canUseClasses } from '@/lib/classAccess'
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
import { bridgeText, clipTimingsFile, parseClipTimings, podcastBaseUrl, podcastClipKey, type ClipTimings } from '@/lib/podcast'
import { clipPieces, readAlong, readAlongTokenAt, type ReadAlong } from '@/lib/podcastReadAlong'
import { ANSWER_EDGE, ANSWER_FILL, ANSWER_PENDING, ANSWER_SOLID } from '@/lib/answerState'
import { PRACTICE_SIZE, objectivePracticeUrl } from '@/lib/practiceLaunch'
import { trackClassChat, trackClassCheck, trackClassStart, trackClassVote } from '@/lib/analytics'
import { fromSlug, wikiRoute } from '@/lib/wikiRoutes'
import { cn } from '@/lib/utils'
import { playSound } from '@/lib/soundEngine'
import { classBands, classTrackTime, playAside, prefetchClips, useClassStore } from '@/stores/classStore'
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
  const { user, loading: authLoading } = useAuth()
  const { isPro, loading: subLoading } = useSubscription()
  const approved = canUseClasses({ signedIn: !!user, email: user?.email }, CLASSES_OPEN_TO_ALL)
  const allowed = approved && isPro
  const old = !!params['*']
  const data = useClassData(examFileName, CLASSES_ENABLED && allowed && !old)
  const examRoute = wikiRoute({ kind: 'exam', name: examFileName })
  const back = useBack({ to: '/dashboard', label: 'Today' })
  usePageLabel(`Class: ${data.examLabel}`)

  if (!CLASSES_ENABLED) return <Navigate to="/dashboard" replace />
  if (authLoading) return <Centered><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" /></Centered>
  if (!approved) return <Navigate to="/dashboard" replace />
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
        <div className="flex items-center gap-2"><h1 className="text-display font-bold leading-tight">Classes with Ami</h1><ProBadge /></div>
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
  // What a raised hand can ask to hear again: read off the concept on the board (set below, each render).
  const partsRef = useRef<ClarifyPart[]>([])
  const partFor = useCallback((id: string) => partsRef.current.find(p => p.id === id) ?? null, [])
  const room = useClassRoom({ examKey: data.examKey, planFor, partFor, name, avatar, userId, enabled: true })
  const plan = planFor(room.path)
  const setHolds = useClassStore(s => s.setHolds)
  useEffect(() => { setHolds(room.holds) }, [room.holds, setHolds])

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

  const holding = useClassStore(s => s.holding)
  const replayTrack = useClassStore(s => s.replayTrack)

  const pos = livePosition(plan, elapsed)
  // While a hand's question is replayed, the board shows the stretch being heard again.
  const stepIndex = stepAt(plan.steps, replayTrack ?? pos.track)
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

  // The concept the class is on, and what a hand can ask about it.
  const focus = step?.concept ?? plan.concepts[plan.concepts.length - 1] ?? null
  const parts = useMemo(
    () => (focus ? clarifyParts(plan.steps, stepWords.map(w => w?.along ?? null), focus) : []),
    [plan.steps, stepWords, focus],
  )
  partsRef.current = parts

  // The room's holds: one open is a hand waiting to choose; one closed on a part is being replayed.
  const raw = room.start != null ? Math.max(0, (Date.now() - room.start) / 1000) : 0
  const holdIndex = holdAt(room.holds, raw)
  const hold: Hold | null = holdIndex >= 0 && following ? room.holds[holdIndex] : null
  const choosing = hold != null && hold.w == null
  const replaying = hold?.part ? parts.find(p => p.id === hold.part) ?? null : null
  const counts = room.start != null ? roomCounts(room.entries, room.start) : { sitting: 1, room: 1 }
  const up = handsUp(room.hands)
  const myHand = up.includes(room.me)

  // Ami's lines in the chat, as she says them: every fixed sentence, on the track or aside.
  const [amiLines, setAmiLines] = useState<ChatLine[]>([])
  const said = useRef(new Set<string>())
  const sayOnce = useCallback((id: string, bridge: string, aside: boolean) => {
    if (said.current.has(id)) return
    said.current.add(id)
    const text = bridgeText(bridge)
    if (aside) playAside(podcastClipKey('bridge', bridge))
    if (text) setAmiLines(prev => [...prev, { id, kind: 'ami' as const, at: Date.now(), text }].slice(-100))
  }, [])
  useEffect(() => {
    if (joined && step?.kind === 'bridge' && following) sayOnce(`step-${room.start}-${stepIndex}`, step.name, false)
  }, [joined, step, stepIndex, following, room.start, sayOnce])
  // A hold: "A hand is up." as it opens; "Let's hear that part again." or "Good. Carrying on." as it closes.
  useEffect(() => {
    if (!joined || !hold) return
    if (hold.w == null) sayOnce(`hold-${hold.at}`, 'class-hand', true)
    else sayOnce(`hold-${hold.at}-close`, hold.part ? 'class-again' : 'class-carry-on', true)
  }, [joined, hold, sayOnce])
  // After a check, a line on how the room did, in the last seconds of its window: early enough to
  // finish before the track speaks again, or not at all.
  const checkStop = pos.check != null && plan.stops[pos.check].kind === 'check' ? plan.stops[pos.check] : null
  useEffect(() => {
    if (!joined || !following || !checkStop?.questionId || room.start == null || pos.checkLeft > 4 || pos.checkLeft < 2.5) return
    const q = data.questions.get(checkStop.questionId)
    if (!q) return
    const line = interludeAfterCheck(tallyAnswers(room.answers, room.start, q.id), q.answer)
    if (line) sayOnce(`check-${room.start}-${pos.check}`, line, true)
  }, [joined, following, checkStop, pos.check, pos.checkLeft, room.start, room.answers, data.questions, sayOnce])

  const ready = status === 'ready' && room.start != null
  const atStop = pos.check != null ? plan.stops[pos.check] : null
  const amiState: AmiState =
    pos.over && joined ? 'done'
    : choosing && joined ? 'asking'
    : atStop && joined && !replaying ? 'asking'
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
  const liveNow = room.start != null ? (Date.now() - room.start) / 1000 : 0
  const left = Math.max(0, plan.liveSeconds - elapsed)
  const atCheck = atStop != null && joined

  const moment: ChatMoment = atStop?.kind === 'vote' ? 'vote' : atStop ? (answers[pos.check!] ? 'answered' : 'check') : 'teaching'
  const replies = joined && !pos.over ? quickReplies(moment) : []
  // Hands in the chat: who raised one, as it happened.
  const handLines: ChatLine[] = room.start == null ? [] : room.hands.filter(h => h.up).map(h => {
    const who = h.from === room.me ? 'You' : room.entries.find(e => e.id === h.from)?.name ?? 'Someone'
    return { id: `hand-${h.from}-${h.at}`, kind: 'hand' as const, at: room.start! + h.at * 1000, text: `${who} raised a hand` }
  })
  const lines = [...amiLines, ...handLines]

  // While a vote is open, fetch what each option would add, so the chosen concept starts on time.
  const voteStop = plan.stops[plan.stops.length - 1]
  const openVote = voteStop?.kind === 'vote' && voteStop.round === room.path.length && !plan.finished ? voteStop : null
  useEffect(() => {
    if (!openVote) return
    const keys = openVote.options.flatMap(o => planFor([...room.path, { c: o.concept, w: openVote.seconds }]).steps.map(s => s.key))
    prefetchClips(keys)
  }, [openVote, planFor, room.path])

  // The room's news is heard only between Ami's words. A vote decided grows the
  // path by one: the gavel (a joiner adopting a longer path hears nothing). A
  // message from someone else is a folded note slid across the desk, kept quiet
  // while Ami is teaching; the reader's own Send makes that sound on its press.
  const pathLength = room.path.length
  const heardPath = useRef(pathLength)
  useEffect(() => {
    if (joined && heardPath.current > 0 && pathLength === heardPath.current + 1) playSound('gavel')
    heardPath.current = pathLength
  }, [pathLength, joined])
  const lastMessage = visibleMessages[visibleMessages.length - 1]
  const heardMessage = useRef(lastMessage?.id)
  useEffect(() => {
    if (!lastMessage || lastMessage.id === heardMessage.current) return
    heardMessage.current = lastMessage.id
    if (lastMessage.from !== room.me && moment !== 'teaching') playSound('noteSlide')
  }, [lastMessage, room.me, moment])

  // The words follow Ami until the reader scrolls them; Follow along takes them back.
  const [followWords, setFollowWords] = useState(true)
  const onWords = boardCard === 'words' && !choosing
  useEffect(() => { setFollowWords(true) }, [boardCard])
  const letGo = () => { if (onWords) setFollowWords(false) }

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
          className="relative flex h-12 shrink-0 items-center gap-1.5 rounded-full border border-border px-4 text-[15px] font-semibold"
          aria-label={`Chat, ${counts.room} in the room${unread ? `, ${unread} new` : ''}`}
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          <span className="tabular-nums">{counts.room}</span>
          {unread > 0 && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-foreground" aria-hidden />}
        </button>
      </div>

      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,auto)_minmax(0,1fr)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:grid-rows-1">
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

        <div className="relative min-h-0">
        <div
          ref={boardScroll}
          className="h-full overflow-y-auto px-5 py-5 sm:px-8"
          onWheel={letGo}
          onTouchMove={letGo}
          onKeyDown={e => { if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) letGo() }}
        >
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
                resumed={room.resumed}
              />
            ) : pos.over ? (
              <DoneCard plan={plan} bankLabel={data.bankLabel} examRoute={examRoute} />
            ) : choosing ? (
              <HoldCard
                hold={hold!}
                room={room}
                parts={parts}
                raw={raw}
                concept={focus}
              />
            ) : replaying ? (
              <>
                <p className="text-sm font-semibold">Again: {replaying.label.replace(/^(Say|Go through|Show) /, '')}</p>
                <Board step={step?.concept ?? null} words={current} active={active} follow={followWords} />
              </>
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
                follow={followWords}
                canvas={step?.concept && cues.get(step.concept) ? <ClassCanvas cues={cues.get(step.concept)!} time={classTrackTime} /> : null}
              />
            )}
          </div>
        </div>
        {onWords && !followWords && (
          <button
            type="button"
            onClick={() => setFollowWords(true)}
            className="absolute bottom-4 left-1/2 flex h-11 -translate-x-1/2 items-center gap-2 rounded-full border-[1.5px] border-foreground bg-ground px-4 text-[15px] font-semibold"
          >
            <ArrowDown className="h-4 w-4" aria-hidden />
            Follow along
          </button>
        )}
        </div>
      </div>

      {joined && !pos.over && (
        <div className="flex items-center justify-center gap-4 border-t border-border px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3.5">
          <Button variant="edge" size="icon" className="h-14 w-14" onClick={() => skip(-15)} aria-label="Back 15 seconds">
            <RotateCcw className="h-6 w-6" aria-hidden />
          </Button>
          {following && playing && ready ? (
            // Following the room there is no Pause: a hand stops the class instead (§11.2).
            <Button
              variant={myHand ? 'edge' : 'default'}
              className={cn('h-14 min-w-[11rem] flex-1 gap-2 text-[17px] sm:flex-none', myHand && 'border-[1.5px] border-foreground')}
              onClick={() => room.sendHand(!myHand)}
              disabled={holding}
              aria-pressed={myHand}
              data-testid="class-hand"
            >
              <Hand className="h-6 w-6" aria-hidden />
              {holding ? 'Class stopped' : myHand ? (counts.sitting > 1 ? `Lower hand · ${up.length} of ${handsNeeded(counts.sitting)}` : 'Lower hand') : 'Raise hand'}
            </Button>
          ) : (
            <Button
              variant={atCheck ? 'edge' : 'default'}
              className="h-14 min-w-[11rem] flex-1 gap-2 text-[17px] sm:flex-none"
              onClick={toggle}
              disabled={status !== 'ready'}
            >
              {status !== 'ready' ? <Loader2 className="h-6 w-6 animate-spin" aria-hidden /> : playing ? <Pause className="h-6 w-6" aria-hidden /> : <Play className="h-6 w-6" aria-hidden />}
              {status !== 'ready' ? 'Loading' : playing ? 'Pause' : 'Play'}
            </Button>
          )}
          <Button variant="edge" size="icon" className="h-14 w-14" onClick={() => skip(15)} aria-label="Forward 15 seconds" disabled={following}>
            <RotateCw className="h-6 w-6" aria-hidden />
          </Button>
        </div>
      )}

      {chatOpen && (
        <Popup onClose={() => setChatOpen(false)} label="Chat" full className="gap-0 p-0 sm:h-[85dvh] sm:p-0">
          <ChatPanel
            room={room}
            examKey={data.examKey}
            lines={lines}
            replies={replies}
            onClose={() => setChatOpen(false)}
            className="h-full"
          />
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
  resumed,
}: {
  title: string
  data: ClassData
  plan: ClassPlan
  ready: boolean
  inSitting: number
  liveNow: number
  onJoin: () => void
  people?: React.ReactNode
  resumed?: 'lingering' | 'paused' | null
}) {
  const others = inSitting - 1
  const under = liveNow < 20
  const on = plan.concepts[plan.concepts.length - 1]
  const where = !ready ? 'Finding the room'
    : others <= 0 && resumed === 'paused' && on ? `The class paused on ${on} when everyone left. Join to pick it up there.`
    : others <= 0 && resumed === 'lingering' && on ? `No one's here right now. The class is on ${on}.`
    : others <= 0 ? "No one's in the class. Start it, and choose where it begins."
    : under ? `${others} ${others === 1 ? 'other is' : 'others are'} starting now`
    : on ? `${others} ${others === 1 ? 'other is' : 'others are'} in it, on ${on}`
    : `${others} ${others === 1 ? 'other is' : 'others are'} in it, choosing where to start`
  const count = data.objectives.reduce((n, o) => n + o.concepts.length, 0)
  return (
    <div className="flex flex-col gap-5 py-2">
      <div>
        <p className="text-sm font-semibold">With Ami</p>
        <h1 className="mt-1 text-display font-bold leading-tight">{title}</h1>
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
              // A ballot dropped in the box.
              data-sound="ballot"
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

/** A line in the chat that isn't a message: Ami saying something, or a hand going up. */
interface ChatLine {
  id: string
  kind: 'ami' | 'hand'
  /** Ms since the epoch. */
  at: number
  text: string
}

type ChatItem = { kind: 'message'; at: number; message: ClassRoom['messages'][number] } | { kind: 'line'; at: number; line: ChatLine }

/** The room's messages and the chat's own lines, in the order they happened. */
function chatItems(room: ClassRoom, lines: readonly ChatLine[]): ChatItem[] {
  const messages: ChatItem[] = room.messages.filter(m => !room.muted.has(m.from)).map(m => ({ kind: 'message' as const, at: m.at, message: m }))
  return [...messages, ...lines.map(l => ({ kind: 'line' as const, at: l.at, line: l }))].sort((x, y) => x.at - y.at)
}

/** One-tap replies for what is on the board (`quickReplies`). */
function QuickReplies({ replies, onSend, disabled }: { replies: readonly string[]; onSend: (text: string) => void; disabled: boolean }) {
  if (replies.length === 0) return null
  return (
    <div className="flex flex-wrap gap-2" aria-label="Quick replies">
      {replies.map(r => (
        <button
          key={r}
          type="button"
          onClick={() => onSend(r)}
          disabled={disabled}
          className="min-h-11 rounded-full border border-border px-4 text-[15px] font-semibold disabled:opacity-50"
        >
          {r}
        </button>
      ))}
    </div>
  )
}

/**
 * The class stopped for a hand (docs/classes.md §11.2). The hand that stopped
 * it chooses a part of the concept to hear again, or carries on; everyone else
 * sees who is choosing, and the seconds left before the class goes on anyway.
 */
function HoldCard({ hold, room, parts, raw, concept }: { hold: Hold; room: ClassRoom; parts: readonly ClarifyPart[]; raw: number; concept: string | null }) {
  const raised = room.hands.filter(h => h.up && h.at >= hold.at - 60)
  const asker = raised[0]?.from ?? room.me
  const mine = asker === room.me
  const who = room.entries.find(e => e.id === asker)
  const left = Math.max(0, Math.ceil(HOLD_PICK_SECONDS - (raw - hold.at)))
  const [sent, setSent] = useState(false)
  const pick = (part: string | null) => {
    if (sent) return
    setSent(true)
    room.sendPick(hold.at, part)
  }
  return (
    <div className="flex flex-col gap-4 py-2" data-testid="class-hold">
      <div className="flex items-center gap-3">
        {who && !mine ? <PlayerIcon avatar={who.avatar} name={who.name} size={44} /> : <Hand className="h-9 w-9" aria-hidden />}
        <div className="min-w-0">
          <p className="text-sm font-semibold">{mine ? 'Your hand is up' : `${who?.name ?? 'Someone'} has a question`}</p>
          <h2 className="text-[24px] font-bold leading-tight">{mine ? 'What should Ami go over?' : 'Ami is waiting for them to choose'}</h2>
        </div>
      </div>
      {concept && <p className="text-[17px]">On {concept}. The class goes on in {left} s if nothing is chosen.</p>}
      {mine ? (
        <div className="flex flex-col gap-2.5" role="group" aria-label="What to hear again">
          {parts.map(p => (
            <button
              key={p.id}
              type="button"
              onClick={() => pick(p.id)}
              disabled={sent}
              className="flex min-h-[60px] items-center rounded-2xl border border-border px-4 py-3.5 text-left text-[17px] font-semibold disabled:opacity-60"
            >
              {p.label}
            </button>
          ))}
          <Button variant="edge" size="main" className="w-full" onClick={() => pick(null)} disabled={sent}>Never mind, carry on</Button>
        </div>
      ) : (
        <p className="text-[17px] tabular-nums">{left} s</p>
      )}
    </div>
  )
}

/** The words being said, the spoken one marked. */
function Board({ step, words, active, follow, canvas }: { step: string | null; words: StepWords | null; active: number | null; follow: boolean; canvas?: React.ReactNode }) {
  const mathHtml = useMathHtml(words?.along.tokens ?? [])
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (active == null || !follow) return
    ref.current?.querySelector<HTMLElement>(`[data-tok="${active}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [active, follow])
  return (
    <div ref={ref} className="class-board prose max-w-none py-2 text-[19px] dark:prose-invert prose-p:my-3 prose-p:leading-relaxed" aria-live="off">
      {step && <p className="!mb-1 !mt-0 text-sm font-semibold not-prose">{step}</p>}
      {canvas && <div className="not-prose my-2">{canvas}</div>}
      {words?.along.blocks.map((block, i) => (
        <div
          key={i}
          className={cn(
            block.role === 'title' && 'text-display font-bold leading-tight [&_p]:my-2',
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
  // Back to the Today the class was opened from, not a new Today on top of it.
  const back = useBack({ to: '/dashboard', label: 'Today' }, { only: path => path.split(/[?#]/)[0] === '/dashboard' })
  const bank = useQuestionBank(bankLabel ? { exam: bankLabel } : null)
  const available = (bankLabel ? countQuestions(bank, { exam: bankLabel, concepts: plan.concepts }) : 0) ?? 0
  return (
    <div className="flex flex-col gap-5 py-4">
      <h1 className="text-display font-bold leading-tight">That's the class.</h1>
      <p className="text-[17px]">{plan.concepts.join(', ')}.</p>
      {bankLabel && available > 0 && (
        <Link to={objectivePracticeUrl(bankLabel, plan.concepts, available, practiceSettings())} className={cn(buttonVariants({ size: 'main' }), 'w-full')}>Practice these {Math.min(available, PRACTICE_SIZE)}</Link>
      )}
      <Link to={back.to} onClick={back.onLinkClick} className={cn(buttonVariants({ variant: 'edge' }), 'w-full')}>Back to Today</Link>
      <Link to={examRoute} className={cn(buttonVariants({ variant: 'edge' }), 'w-full')}>Open the study guide</Link>
    </div>
  )
}

function ChatPanel({ room, examKey, lines, replies, onClose, className }: { room: ClassRoom; examKey: string; lines: readonly ChatLine[]; replies: readonly string[]; onClose: () => void; className?: string }) {
  const [text, setText] = useState('')
  const [tooSoon, setTooSoon] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const items = chatItems(room, lines)
  const reactions = useMemo(() => tallyReactions(room.reactions), [room.reactions])
  const mineOn = useMemo(() => tallyReactions(room.reactions.filter(r => r.from === room.me)), [room.reactions, room.me])
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight })
  }, [items.length])
  const names = new Map(room.entries.map(e => [e.id, e.name]))
  const sendText = (t: string) => {
    if (room.send(t)) {
      setText('')
      setTooSoon(false)
      trackClassChat({ exam: examKey })
    } else if (t.trim()) setTooSoon(true)
  }
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    sendText(text)
  }
  return (
    <div className={cn('flex min-h-0 w-full flex-col', className)} data-testid="class-chat">
      <div className="relative border-b border-border px-5 pb-4 pt-[max(16px,env(safe-area-inset-top))] sm:pt-4">
        <button type="button" onClick={onClose} aria-label="Close the chat" className="absolute right-4 top-[max(12px,env(safe-area-inset-top))] flex h-11 w-11 items-center justify-center rounded-full border border-border sm:top-3">
          <X className="h-5 w-5" aria-hidden />
        </button>
        <h2 className="text-[17px] font-bold">Chat</h2>
        <p className="mt-0.5 text-sm">{room.entries.length || 1} in the room. Messages aren't kept.</p>
        <RoomPeople room={room} size={32} className="mt-3" />
      </div>
      <div ref={list} className="min-h-0 flex-1 overflow-y-auto px-5 py-3" aria-live="polite">
        {items.length === 0 && <p className="py-6 text-center text-[15px]">Say hello to the others in this class.</p>}
        <ul className="flex flex-col gap-3">
          {items.map(item => {
            if (item.kind === 'line') {
              const l = item.line
              return l.kind === 'ami' ? (
                <li key={l.id} className="flex gap-3">
                  <AmiMark className="mt-0.5 h-9 w-9 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="text-sm font-bold">Ami</span>
                    <p className="text-[16px]">{l.text}</p>
                  </div>
                </li>
              ) : (
                <li key={l.id} className="flex items-center gap-2 text-[15px] font-semibold"><Hand className="h-4 w-4" aria-hidden />{l.text}</li>
              )
            }
            const m = item.message
            const mine = m.from === room.me
            const counts = reactions[m.id] ?? {}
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
                  <div className="mt-1 flex gap-1.5">
                    {REACTIONS.map(r => {
                      const on = (mineOn[m.id]?.[r] ?? 0) > 0
                      const n = counts[r] ?? 0
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => room.sendReaction(m.id, r)}
                          aria-pressed={on}
                          aria-label={`${r === '👍' ? 'Agree' : 'Question'}${n ? `, ${n}` : ''}`}
                          className={cn('flex h-8 min-w-10 items-center justify-center gap-1 rounded-full border px-2.5 text-[14px] tabular-nums', on ? 'border-[1.5px] border-foreground' : 'border-border')}
                        >
                          <span aria-hidden>{r}</span>{n > 0 && <span>{n}</span>}
                        </button>
                      )
                    })}
                  </div>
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
      <div className="border-t border-border px-4 pt-3">
        <QuickReplies replies={replies} onSend={sendText} disabled={room.status === 'solo'} />
      </div>
      <form onSubmit={send} className="flex items-center gap-2 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
        <input
          value={text}
          onChange={e => { setText(e.target.value); setTooSoon(false) }}
          maxLength={MAX_MESSAGE}
          placeholder={room.status === 'solo' ? 'No one else can join right now' : 'Message the class'}
          disabled={room.status === 'solo'}
          aria-label="Message the class"
          className="h-12 min-w-0 flex-1 rounded-full border border-border bg-transparent px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <Button type="submit" variant="edge" size="icon" data-sound="noteSlide" className="h-12 w-12 shrink-0" aria-label="Send" disabled={!text.trim() || room.status === 'solo'}>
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
      <p className="text-[17px]">The class goes on while others are in it, and for {LINGER_SECONDS / 60} minutes after the last one leaves. Then it pauses until someone comes back.</p>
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

/** Ami's mark beside her lines in the chat: her loops, still (a live Ami per line would be many canvases). */
function AmiMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden fill="none" stroke="currentColor">
      <circle cx="18" cy="18" r="17" strokeWidth="1.5" />
      <path d="M18 6.5c7 .6 11.8 5.6 11 11.8-.8 6.6-6 10.6-11.6 10-6.8-.7-10.5-5.4-10-11.3C7.9 10.6 12.6 6 18 6.5Z" strokeWidth="1" />
      <path d="M18 10.5c4.6.4 7.6 3.6 7.1 7.6-.5 4.2-3.9 6.8-7.5 6.4-4.4-.5-6.8-3.5-6.4-7.3.4-3.9 3.4-7 6.8-6.7Z" strokeWidth="0.8" opacity="0.6" />
      <circle cx="18" cy="18" r="2.5" strokeWidth="1.2" />
    </svg>
  )
}
