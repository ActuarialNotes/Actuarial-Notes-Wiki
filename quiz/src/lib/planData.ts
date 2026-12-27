// What the study planner reads of the vault, as the build writes it for the
// daily email's function (lib/planForDay.ts), and the version of the plans the
// planner writes. Imports are relative: the vite config reads this file.

import type { LearningPaths } from './learningPath'
import { wikiExamIdToProgressKey, type WikiExamSyllabus } from './wikiParser'

// Bump when the generation logic changes in a way that should invalidate
// already-cached plans (local + server), forcing one clean regeneration even
// within the same calendar day. v2: fixed plans generated from empty mastery
// records / aliased-concept lookups that left mastered concepts looking 'new'.
// v3: concept names now use the canonical page name instead of the syllabus
// display alias (e.g. "Callable Bond" not "Callable").
// v4: even daily-load distribution; proactive scheduling for level3 concepts
// approaching the decay threshold.
// v5: a concept linked from more than one syllabus topic is scheduled once
// instead of once per topic (which produced out-of-order level targets).
// v6: concepts are introduced in teaching order instead of alphabetically
// (see lib/studyPlanOrder.ts).
// v7: 'strong_key' orders by topic weight alone, heaviest first.
// v8: new concepts are paced evenly over the runway; no session is booked past
// the last study day or after its concept would decay; last_correct_at is read
// as a local day.
// v9: study vacation days (lib/studyVacation.ts) are kept free of every session.
// v10: only concepts the exam's bank can ask are booked (lib/bankConcepts.ts),
// and Behind also means progress 15+ points under the plan's line.
export const PLAN_CACHE_VERSION = 10

/** One exam's vault half of the planner: its syllabus pages (Exam 6 has one a region) and their Recommended paths. */
export interface PlanData {
  /** `PLAN_CACHE_VERSION` of the build that wrote it. */
  version: number
  /** Already cut to what the bank can ask (`askableSyllabus`). */
  syllabi: WikiExamSyllabus[]
  paths: LearningPaths
}

/** Every exam's plan data, by progress key. */
export function buildPlanData(syllabi: readonly WikiExamSyllabus[], paths: LearningPaths): Record<string, PlanData> {
  const out: Record<string, PlanData> = {}
  for (const s of syllabi) {
    const data = (out[wikiExamIdToProgressKey(s.examId)] ??= { version: PLAN_CACHE_VERSION, syllabi: [], paths: {} })
    data.syllabi.push(s)
    if (paths[s.examId]) data.paths[s.examId] = paths[s.examId]
  }
  return out
}
