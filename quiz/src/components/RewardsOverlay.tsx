import { useEffect, useRef, useState } from 'react'
import { Gem, Loader2 } from 'lucide-react'
import { AnimatedNumber } from '@/components/AnimatedNumber'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { OutlineCard, OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { useAuth } from '@/hooks/useAuth'
import { useGems } from '@/hooks/useGems'
import { useSoundEffects, useSoundOnMount } from '@/hooks/useSoundEffects'
import { claimPlanBonus } from '@/lib/planBonus'
import { questRewards } from '@/lib/quests'
import {
  claimQuestRewards,
  clearJustCompletedQuests,
  QUEST_COMPLETED_EVENT,
  readJustCompletedQuests,
} from '@/lib/questStore'
import { cn } from '@/lib/utils'
import type { QuestDef } from '@/data/quests'

/**
 * Today's Study Plan bonus waiting to be collected: the exam (its progress
 * key, and its bank's label, which the database pays the bonus by) and the
 * gems it should come to. The database works out what is paid.
 */
export interface PlanBonus {
  examKey: string
  examLabel: string
  amount: number
}

/** How long the popup stays after Collect, so the balance can count up. */
const COLLECTED_HOLD_MS = 900

/**
 * Rewards, the last popup before the results (style guide §13.6): what the
 * quiz earned, in one place. Each quest it cleared is a row with the
 * CheckMark and what it pays; finishing Today's Study Plan is one more row,
 * the day's gems paid again; the gems the quiz's right answers already added
 * lead the list, marked Added; and the balance sits at the card's foot,
 * counting up when Collect is pressed. One Collect button pays the lot, and
 * Later leaves it to collect from You (quests) and Today (the plan bonus).
 * Signed out there are no gems, so the rows say XP and Collect collects it.
 *
 * Quest progress is recorded fire-and-forget while the app moves to /review,
 * so this reads the day-keyed "just completed" marker questStore parks in
 * localStorage and listens for QUEST_COMPLETED_EVENT for ones that land after.
 * It shows nothing, and resolves, when there is nothing to collect.
 */
export function RewardsOverlay({
  quizGems,
  quizDetail,
  planBonus,
  onResolved,
}: {
  /** Gems this quiz's answers added; 0 signed out. */
  quizGems: number
  /** What earned them, for the Added row: "3 right answers", "4.5 points". */
  quizDetail: string
  /** Today's Study Plan finished by this quiz, its bonus not yet paid; null otherwise. */
  planBonus: PlanBonus | null
  onResolved: () => void
}) {
  const { user } = useAuth()
  const gems = useGems()
  const [quests, setQuests] = useState<QuestDef[]>(() => readJustCompletedQuests())
  const [plan, setPlan] = useState<PlanBonus | null>(user ? planBonus : null)
  const [state, setState] = useState<'open' | 'collecting' | 'collected' | 'closed'>('open')
  const { play } = useSoundEffects()

  // A plan bonus known only after the popup mounted still joins it.
  useEffect(() => {
    if (user && planBonus) setPlan(p => p ?? planBonus)
  }, [user, planBonus])

  useEffect(() => {
    const handler = () => setQuests(readJustCompletedQuests())
    window.addEventListener(QUEST_COMPLETED_EVENT, handler)
    return () => window.removeEventListener(QUEST_COMPLETED_EVENT, handler)
  }, [])

  const empty = quests.length === 0 && !plan
  const open = state !== 'closed' && !empty
  useSoundOnMount('complete', open)

  // Tell the page when there is nothing (left) to show, so the save prompt waits.
  const onResolvedRef = useRef(onResolved)
  onResolvedRef.current = onResolved
  useEffect(() => {
    if (!open) onResolvedRef.current()
  }, [open])

  if (!open) return null

  const totals = questRewards(quests)
  const gemsToCollect = user ? totals.gems + (plan?.amount ?? 0) : 0
  const xpToCollect = totals.xp
  const collectLabel = [
    gemsToCollect > 0 ? `${gemsToCollect} gems` : null,
    xpToCollect > 0 ? `${xpToCollect} XP` : null,
  ].filter(Boolean).join(' and ')

  const close = () => {
    clearJustCompletedQuests()
    setState('closed')
  }

  const collect = () => {
    if (state !== 'open') return
    play('reward')
    setState('collecting')
    const claims: Promise<unknown>[] = []
    if (quests.length > 0) claims.push(claimQuestRewards(user?.id ?? null, quests.map(q => q.id)))
    if (user && plan) claims.push(claimPlanBonus(plan.examKey, plan.examLabel))
    void Promise.allSettled(claims).then(() => {
      setState('collected')
      window.setTimeout(close, COLLECTED_HOLD_MS)
    })
  }

  const title = user ? 'Rewards' : quests.length === 1 ? 'Quest done' : `${quests.length} quests done`

  return (
    <Popup onClose={close} label={title} layer="z-[100]">
      <PopupTitle>{title}</PopupTitle>

      <OutlineCard className="px-4">
        <ul>
          {user && quizGems > 0 && (
            <RewardRow
              name="This quiz"
              detail={quizDetail}
              tag="Added"
              gems={quizGems}
            />
          )}
          {quests.map(q => (
            <RewardRow
              key={q.id}
              done
              name={q.title}
              detail={q.description}
              gems={user ? q.gems : undefined}
              xp={q.xp}
            />
          ))}
          {user && plan && (
            <RewardRow done name="Today's Study Plan" detail="Gems doubled" gems={plan.amount} />
          )}
          {user && (
            <li className="flex min-h-[56px] items-center gap-2.5 text-[17px]">
              <Gem className="h-[22px] w-[22px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              Gems
              <span className="ml-auto text-[22px] font-bold tabular-nums">
                <AnimatedNumber value={gems.balance} />
              </span>
            </li>
          )}
        </ul>
      </OutlineCard>

      <div className="flex flex-col gap-2.5">
        <Button size="main" className="w-full" onClick={collect} disabled={state !== 'open'} autoFocus>
          {state === 'collecting' && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
          {state === 'collected' ? 'Collected' : `Collect ${collectLabel}`}
        </Button>
        <Button variant="edge" size="lg" className="w-full text-[17px]" onClick={close} disabled={state !== 'open'}>
          Later
        </Button>
      </div>
    </Popup>
  )
}

function RewardRow({
  name, detail, done = false, tag, gems, xp,
}: {
  name: string
  detail: string
  done?: boolean
  tag?: string
  gems?: number
  xp?: number
}) {
  return (
    <li className={cn('flex min-h-[64px] items-center gap-3 py-3.5', OUTLINE_ROW_RULE)}>
      {done && <CheckMark className="h-6 w-6 shrink-0 text-foreground" label="Done" />}
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] leading-snug">{name}</span>
        <span className="block text-[15px] leading-snug">{detail}</span>
      </span>
      {tag && (
        <span className="shrink-0 rounded-full border-[1.5px] border-foreground px-2.5 py-0.5 text-[13px] font-semibold">
          {tag}
        </span>
      )}
      <span className="shrink-0 text-right text-[15px] leading-snug tabular-nums">
        {gems !== undefined && gems > 0 && (
          <span className="block"><strong className="text-[17px]">{tag ? `+${gems}` : gems}</strong> gems</span>
        )}
        {xp !== undefined && xp > 0 && (
          <span className="block"><strong className="text-[17px]">{xp}</strong> XP</span>
        )}
      </span>
    </li>
  )
}
