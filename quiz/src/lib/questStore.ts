// Persistence + sync glue for daily quests (roadmap P1.4). The mechanics live in
// lib/quests.ts (board generation, tallies, claiming) and the quests themselves
// in data/quests.ts; this module wires that pure engine to Supabase (source of
// truth for signed-in users) and a localStorage fallback (guests, and an
// offline-friendly cache), pays out rewards when the student collects a cleared
// quest, and broadcasts events so the useQuests hook and the post-quiz overlay
// refresh instantly. It mirrors lib/xpStore.ts and reuses its timezone/day
// helpers.
//
// Three entry points:
//   • ensureDailyQuests — seeds (or re-personalizes, while untouched) today's
//     board from the Dashboard's mastery/plan context.
//   • recordQuestProgress — advances the board on quiz completion. Completed
//     quests become *claimable*; nothing is paid here.
//   • claimQuestRewards — collects claimable quests: gems via the
//     claim_quest_gems RPC, which pays each quest from its own table once a
//     day (signed-in only), XP via recordXp (guests too).

import { supabase } from '@/lib/supabase'
import {
  trackDailyQuestsCleared,
  trackQuestClaimed,
  trackQuestCompleted,
} from '@/lib/analytics'
import { localDayKey } from '@/lib/streak'
import { resolveTimeZone } from '@/lib/streakStore'
import { recordXp } from '@/lib/xpStore'
import {
  applyQuizEvent,
  claimQuests,
  emptyQuests,
  questRewards,
  reseedDailyQuests,
  type QuestContext,
  type QuestQuizEvent,
  type QuestsState,
} from '@/lib/quests'
import type { QuestDef } from '@/data/quests'

/** Dispatched (same-tab) whenever persisted quest progress changes. */
export const QUEST_EVENT = 'actuarial_quests_updated'

/** Dispatched when a quiz completes one or more quests (detail: QuestDef[]). */
export const QUEST_COMPLETED_EVENT = 'actuarial_quests_completed'

const LOCAL_KEY = 'actuarial_quests_state'
const JUST_COMPLETED_KEY = 'actuarial_quests_just_completed'

function dispatch(event: string, detail?: unknown): void {
  try {
    window.dispatchEvent(new CustomEvent(event, { detail }))
  } catch {
    /* non-browser */
  }
}

// ── localStorage fallback ─────────────────────────────────────────────────────

export function readLocalQuests(): QuestsState {
  try {
    const raw = localStorage.getItem(LOCAL_KEY)
    if (!raw) return emptyQuests()
    const parsed = { ...emptyQuests(), ...(JSON.parse(raw) as Partial<QuestsState>) }
    // Tolerate stale/older persisted shapes (e.g. the first quests revision had
    // no stored board) — a malformed field degrades to its empty value.
    if (!Array.isArray(parsed.quests)) parsed.quests = []
    if (!Array.isArray(parsed.claimed)) parsed.claimed = []
    if (typeof parsed.progress !== 'object' || parsed.progress === null) parsed.progress = {}
    return parsed
  } catch {
    return emptyQuests()
  }
}

/** Whether the state carries a usable board for `todayKey`. */
export function hasTodayBoard(state: QuestsState, todayKey: string): boolean {
  return state.day === todayKey && state.quests.length > 0
}

export function writeLocalQuests(state: QuestsState): void {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state))
  } catch {
    /* quota exceeded */
  }
}

// ── "Just completed" marker (Rewards, after the quiz) ─────────────────────────
// recordQuestProgress runs fire-and-forget while the app navigates to the
// review screen, so newly completed quests are parked here (day-keyed) for
// RewardsOverlay to pick up whenever it mounts — plus the
// QUEST_COMPLETED_EVENT covers the already-mounted case.

interface JustCompleted {
  day: string
  quests: QuestDef[]
}

function appendJustCompleted(day: string, quests: QuestDef[]): void {
  try {
    const raw = localStorage.getItem(JUST_COMPLETED_KEY)
    const prev = raw ? (JSON.parse(raw) as JustCompleted) : null
    const kept = prev && prev.day === day ? prev.quests : []
    const merged = [...kept, ...quests.filter(q => !kept.some(k => k.id === q.id))]
    localStorage.setItem(JUST_COMPLETED_KEY, JSON.stringify({ day, quests: merged }))
  } catch {
    /* quota exceeded */
  }
}

/** Quests completed by recent quizzes today that haven't been surfaced yet. */
export function readJustCompletedQuests(): QuestDef[] {
  try {
    const raw = localStorage.getItem(JUST_COMPLETED_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as JustCompleted
    const today = localDayKey(new Date(), resolveTimeZone())
    return parsed.day === today ? parsed.quests : []
  } catch {
    return []
  }
}

export function clearJustCompletedQuests(): void {
  try {
    localStorage.removeItem(JUST_COMPLETED_KEY)
  } catch {
    /* ignore */
  }
}

// ── Supabase row mapping ──────────────────────────────────────────────────────

export interface QuestRow {
  day: string | null
  quests: QuestDef[] | null
  progress: Record<string, number> | null
  claimed: string[] | null
}

export function rowToQuestsState(row: QuestRow | null | undefined): QuestsState | null {
  if (!row) return null
  return {
    day: row.day,
    quests: Array.isArray(row.quests) ? row.quests : [],
    progress: row.progress ?? {},
    claimed: row.claimed ?? [],
  }
}

function questsStateToRow(userId: string, state: QuestsState, timeZone: string) {
  return {
    user_id: userId,
    day: state.day,
    quests: state.quests,
    progress: state.progress,
    claimed: state.claimed,
    time_zone: timeZone,
    updated_at: new Date().toISOString(),
  }
}

async function fetchQuestsState(userId: string): Promise<QuestsState> {
  const { data, error } = await supabase
    .from('user_quests')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle()
  if (error) throw new Error(error.message)
  return rowToQuestsState(data as QuestRow | null) ?? emptyQuests()
}

async function upsertQuestsState(userId: string, state: QuestsState, tz: string): Promise<void> {
  const { error } = await supabase
    .from('user_quests')
    .upsert(questsStateToRow(userId, state, tz), { onConflict: 'user_id' })
  if (error) throw new Error(error.message)
}

/**
 * The state to operate on for a signed-in user: the cloud row when it carries
 * today's board (the normal case), otherwise the localStorage mirror when *it*
 * does. This keeps quests fully functional when the cloud row can't hold a
 * board yet — user_quests missing or on the pre-board schema — because every
 * write path below mirrors to localStorage and tolerates a failed cloud write.
 */
async function effectiveState(userId: string, today: string): Promise<QuestsState> {
  const local = readLocalQuests()
  try {
    const cloud = await fetchQuestsState(userId)
    return hasTodayBoard(cloud, today) || !hasTodayBoard(local, today) ? cloud : local
  } catch (err) {
    console.warn('user_quests fetch failed, using local state:', err)
    return local
  }
}

/** Persist to the cloud when signed in (best effort) and always to localStorage. */
async function persistState(userId: string | null, state: QuestsState, tz: string): Promise<void> {
  if (userId) {
    try {
      await upsertQuestsState(userId, state, tz)
    } catch (err) {
      // Table may not be migrated yet, or the network is down — the local
      // mirror below keeps quests working; sync resumes once writes succeed.
      console.warn('user_quests upsert failed, keeping local state:', err)
    }
  }
  writeLocalQuests(state)
}

// ── Seeding / personalizing today's board ─────────────────────────────────────

/**
 * Make sure today's quest board exists, (re)personalized from the given context
 * — revive quests only when forgotten concepts are due, a focus quest from
 * today's study plan. Called by useQuests when the Dashboard has context; safe
 * to call repeatedly (no-ops and stays silent when nothing changes). Never
 * throws.
 */
export async function ensureDailyQuests(
  userId: string | null,
  context: QuestContext,
): Promise<void> {
  try {
    const tz = resolveTimeZone()
    const today = localDayKey(new Date(), tz)
    const current = userId ? await effectiveState(userId, today) : readLocalQuests()
    const next = reseedDailyQuests(current, today, context)
    if (next === current) return
    await persistState(userId, next, tz)
    dispatch(QUEST_EVENT)
  } catch (err) {
    console.warn('ensureDailyQuests failed:', err)
  }
}

// ── Recording quiz progress ───────────────────────────────────────────────────

/** Analytics + completion signals after a quiz advanced the board. */
function afterProgress(next: QuestsState, completed: QuestDef[], today: string): void {
  if (completed.length > 0) {
    for (const q of completed) {
      trackQuestCompleted({ quest: q.id, gems: q.gems, xp: q.xp })
    }
    if (next.quests.every(q => (next.progress[q.id] ?? 0) >= q.target)) {
      trackDailyQuestsCleared({ quests: next.quests.length })
    }
    appendJustCompleted(today, completed)
    dispatch(QUEST_COMPLETED_EVENT, completed)
  }
  dispatch(QUEST_EVENT)
}

/**
 * Advance today's quests with a completed quiz. Completed quests become
 * claimable (surfaced by the post-quiz overlay and the Dashboard card) — no
 * reward is paid here. Signed-in users go through Supabase (read-modify-write
 * on user_quests); guests use the localStorage fallback so progress still
 * accrues before sign-in. Never throws — a failed quest write must not break
 * quiz completion.
 */
export async function recordQuestProgress(
  userId: string | null,
  ev: QuestQuizEvent,
): Promise<void> {
  try {
    const tz = resolveTimeZone()
    const today = localDayKey(new Date(), tz)
    const current = userId ? await effectiveState(userId, today) : readLocalQuests()
    const { next, completed } = applyQuizEvent(current, ev, today)
    if (next !== current) await persistState(userId, next, tz)
    afterProgress(next, completed, today)
  } catch (err) {
    console.warn('recordQuestProgress failed:', err)
  }
}

// ── Claiming rewards ──────────────────────────────────────────────────────────

/**
 * Collect completed-but-unclaimed quests (optionally only the given ids) and
 * pay their rewards: XP for everyone via recordXp, gems for signed-in users via
 * the claim_quest_gems RPC. The claim is persisted *before* anything is paid, so a
 * retry after a payout failure can never double-pay. Returns the totals paid,
 * or null when nothing was claimable. Never throws.
 */
export async function claimQuestRewards(
  userId: string | null,
  ids?: readonly string[],
): Promise<{ gems: number; xp: number } | null> {
  const tz = resolveTimeZone()
  const today = localDayKey(new Date(), tz)

  let claimed: QuestDef[]
  try {
    const current = userId ? await effectiveState(userId, today) : readLocalQuests()
    const { next, claimed: c } = claimQuests(current, today, ids)
    if (c.length === 0) return null
    // Persist the claim (cloud best-effort + always local) BEFORE paying, so a
    // retry can never double-pay: both stores mark the quests claimed.
    await persistState(userId, next, tz)
    claimed = c
  } catch (err) {
    console.warn('claimQuestRewards failed:', err)
    return null
  }

  const totals = questRewards(claimed)
  trackQuestClaimed({ quests: claimed.length, gems: totals.gems, xp: totals.xp })

  // recordXp never throws and fires its own XP_EVENT for the goal ring. Quest XP
  // is deliberately not credited to leagues: quests are cross-exam, while leagues
  // are per-exam, so there's no single exam to attribute it to.
  if (totals.xp > 0) await recordXp(userId, totals.xp)

  // The database pays each quest's gems from its own table, once per day
  // (`claim_quest_gems`); what it paid is what the balance moves by.
  if (totals.gems > 0 && userId) {
    try {
      const { data, error } = await supabase.rpc('claim_quest_gems', {
        p_day: today,
        p_quest_ids: claimed.map(q => q.id),
      })
      const paid = typeof data === 'number' ? data : 0
      if (error) {
        console.warn('claim_quest_gems failed:', error.message)
      } else if (paid > 0) {
        // Same signal quizStore fires so useGems refetches immediately.
        dispatch('gems-awarded', { amount: paid })
      }
    } catch (err) {
      console.warn('claim_quest_gems threw:', err)
    }
  }

  dispatch(QUEST_EVENT)
  return totals
}
