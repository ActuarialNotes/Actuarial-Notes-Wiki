---
paths:
  - "quiz/src/lib/{studyPlan,studyVacation,learningPath,plan}*"
  - "quiz/src/components/switcher/Plan*.tsx"
  - "quiz/src/hooks/useChangePlan.ts"
  - "quiz/src/stores/planChange.ts"
  - "quiz/src/hooks/{useStudyPlan,useLearningPath}*"
  - "quiz/src/components/today/{PlanSheet,VacationSheet,RestAdvice}.tsx"
  - "quiz/scripts/plan-bundle.mjs"
---

# The study plan

- `docs/study-plan-generation.md` — how daily study plans are scheduled/paced/cached,
  implemented in `quiz/src/lib/studyPlan.ts`. The *order* concepts are introduced in lives
  next door in `lib/studyPlanOrder.ts` — syllabus order, or heaviest topic first when the
  strategy is *Heaviest topics first*, or the knowledge graph's
  learning order when it is *Recommended path* (`lib/learningPath.ts`, `virtual:learning-paths`). Never alphabetical: on a fresh account every concept is
  New, so that tiebreak *is* the plan. Today's **Edit plan** opens *Your plan*
  (`components/today/PlanSheet.tsx`): the setup's steps as rows, **Refresh plan**, **Plan calendar**
  (`PlanForming` with `settled`: every day's concepts, each opening in the reader), and **Study
  vacation**: weekdays and dates the plan books nothing on (`lib/studyVacation.ts`, read by
  `generateStudyPlan`), with *Why plan days off* (`RestAdvice.tsx`) on rest and recall.
- **A setting a plan is built from is changed only through `hooks/useChangePlan.ts`**: it asks a
  Pro reader *Regenerate your study plan?* first, and writes nothing until they agree. Never call
  `updateTargetDate` or `updateStudyPlanConfig` for a change from a screen (Add an exam and a
  first date are the exceptions).
