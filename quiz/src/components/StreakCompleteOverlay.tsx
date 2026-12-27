import { useEffect, useMemo, useRef, useState } from 'react'
import { Flame, Snowflake } from 'lucide-react'
import { AnimatedNumber } from '@/components/AnimatedNumber'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { Popup } from '@/components/ui/Popup'
import { useProgress } from '@/hooks/useProgress'
import { useSoundOnMount } from '@/hooks/useSoundEffects'
import { playSound } from '@/lib/soundEngine'
import { localDayKey, streakDays } from '@/lib/streak'
import { dayTitle, weekOf } from '@/lib/todaySession'
import { cn } from '@/lib/utils'
import {
  consumeStreakCelebration,
  readFrozenDays,
  readStreakCelebration,
  STREAK_CELEBRATION_EVENT,
} from '@/lib/streakStore'

// Grace window for the fire-and-forget streak record to settle (it's still
// in flight for signed-in users when /review mounts) before we give up and hand
// off to the quest overlay, so a slow/failed streak write can never block it.
const SETTLE_TIMEOUT_MS = 4000
/** How long `freezeUsed` waits for the match (`streak`) to catch. */
const FREEZE_CUE_DELAY_MS = 700

/**
 * The popup shown right after a quiz whose correct answer(s) extended today's
 * daily streak (style guide §13.6): the day count as the big figure, counting up
 * from yesterday's, and the week, today's day filling. It plays after the level-up ceremony and before
 * Rewards. recordStreakActivity runs
 * fire-and-forget while the app navigates here, so this reads the day-keyed
 * celebration marker streakStore parks in localStorage (guests write it before
 * navigation, so an increase is visible on first render) and listens for
 * STREAK_CELEBRATION_EVENT (signed-in users settle it just after mount).
 *
 * `onResolved` fires exactly once — when the flame is dismissed, or as soon as
 * we know the streak didn't grow — so the parent can sequence Rewards to appear
 * next.
 */
export function StreakCompleteOverlay({ onResolved }: { onResolved: () => void }) {
  const initial = readStreakCelebration()
  const [streak, setStreak] = useState<number | null>(
    initial?.increased ? initial.streak : null,
  )
  // Already resolved when we know on first render there's nothing to celebrate
  // (a same-day repeat quiz wrote a not-increased marker before navigation).
  const [resolved, setResolved] = useState(() => !!initial && !initial.increased)

  // The flame catching. Keyed to the streak arriving, not to mount: the
  // overlay mounts on every /review visit and usually has nothing to show.
  useSoundOnMount('streak', streak !== null)
  // A freeze spent on a missed day: the paperweight set on it, once the match
  // has caught.
  const [froze, setFroze] = useState(() => !!initial?.increased && !!initial.froze)
  useEffect(() => {
    if (streak === null || !froze) return
    const id = window.setTimeout(() => playSound('freezeUsed'), FREEZE_CUE_DELAY_MS)
    return () => window.clearTimeout(id)
  }, [streak, froze])

  // Fire onResolved exactly once, when we transition into the resolved state.
  const onResolvedRef = useRef(onResolved)
  onResolvedRef.current = onResolved
  useEffect(() => {
    if (resolved) onResolvedRef.current()
  }, [resolved])

  // Nothing to show yet and not resolved: wait for the streak record to settle
  // (signed-in in-flight case), with a timeout safety net so the quest overlay
  // is never blocked indefinitely.
  useEffect(() => {
    if (streak !== null || resolved) return
    const onCelebration = (e: Event) => {
      const detail = (e as CustomEvent<{ increased: boolean; streak: number; froze?: boolean }>).detail
      if (detail?.increased) {
        setFroze(!!detail.froze)
        setStreak(detail.streak)
      }
      else setResolved(true)
    }
    window.addEventListener(STREAK_CELEBRATION_EVENT, onCelebration)
    const timer = window.setTimeout(() => setResolved(true), SETTLE_TIMEOUT_MS)
    return () => {
      window.removeEventListener(STREAK_CELEBRATION_EVENT, onCelebration)
      window.clearTimeout(timer)
    }
  }, [streak, resolved])

  if (streak === null) return null

  const dismiss = () => {
    consumeStreakCelebration()
    setStreak(null)
    setResolved(true)
  }

  return (
    <Popup onClose={dismiss} label={`${streak} day streak`} layer="z-[110]">
      <p className="flex items-center gap-3">
        <Flame className="h-10 w-10 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span className="text-[64px] font-bold leading-none tracking-[-0.03em] tabular-nums">
          <StreakCount streak={streak} />
        </span>
        <span className="text-[22px] font-medium">day streak</span>
      </p>
      <StreakWeek streak={streak} />
      <Button size="main" className="w-full" onClick={dismiss} autoFocus>
        Continue
      </Button>
    </Popup>
  )
}

/** The count, stepping up from yesterday's a beat after the popup opens. */
function StreakCount({ streak }: { streak: number }) {
  const [value, setValue] = useState(Math.max(0, streak - 1))
  useEffect(() => {
    const id = window.setTimeout(() => setValue(streak), 300)
    return () => window.clearTimeout(id)
  }, [streak])
  return <AnimatedNumber value={value} />
}

/**
 * This week, Monday to Sunday: a day studied is a filled disc with the tick,
 * today fills a beat after the popup opens, a day a freeze kept is a ring with
 * a snowflake and the rest are empty rings. Unlike Today's week row, tomorrow isn't marked: the
 * popup is about the day just studied.
 * The days come from the streak itself, so the week always agrees with the count
 * above it: a sprint keeps a streak and saves no quiz, and a visitor has no
 * quizzes on an account. The account's quizzes add the days studied this week
 * before the streak began.
 */
function StreakWeek({ streak }: { streak: number }) {
  const { sessions } = useProgress()
  const today = localDayKey(new Date())
  const [filled, setFilled] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setFilled(true), 300)
    return () => window.clearTimeout(id)
  }, [])
  const { week, frozen } = useMemo(() => {
    const studied = new Set<string>()
    for (const s of sessions) {
      if (s.correct_count > 0) studied.add(localDayKey(new Date(s.completed_at)))
    }
    const frozen = new Set(readFrozenDays().filter(d => !studied.has(d)))
    for (const day of streakDays(streak, today, frozen)) studied.add(day)
    return { week: weekOf(today, studied), frozen }
  }, [sessions, streak, today])

  return (
    <ol className="grid grid-cols-7 gap-1.5" aria-label={`This week: ${week.filter(d => d.state === 'studied').length} days studied`}>
      {week.map(d => {
        const kept = d.state === 'open' && frozen.has(d.day)
        const done = d.state === 'studied' && (!d.isToday || filled)
        return (
          <li
            key={d.day}
            className="flex flex-col items-center gap-1.5"
            aria-label={`${dayTitle(d.day)}${d.isToday ? ', today' : ''}${d.state === 'studied' ? ', studied' : kept ? ', kept by a streak freeze' : ''}`}
          >
            <span aria-hidden="true" className={cn('text-[13px]', d.isToday && 'font-bold')}>{d.letter}</span>
            {done ? (
              <CheckMark
                className={cn('h-8 w-8 text-foreground', d.isToday && 'ceremony-fill')}
                strokeWidth={3}
              />
            ) : (
              <span aria-hidden="true" className="box-border flex h-8 w-8 items-center justify-center rounded-full border-2 border-border">
                {kept && <Snowflake className="h-4 w-4" />}
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
