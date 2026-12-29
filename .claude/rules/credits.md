---
paths:
  - "quiz/src/components/credits/**"
  - "quiz/src/lib/{credit,examCreditClaims,routeFinder,ciaCourses}*"
  - "quiz/src/data/{examCredits,retiredExams,ciaPrograms}*"
  - "quiz/src/hooks/useExamCredits.ts"
  - "quiz/src/stores/yourPath.ts"
  - "scripts/cia_programs.py"
  - "quiz/e2e/credits.spec.ts"
---

# Exam credits and Your path

- `examCreditClaims.ts` / `creditGuide.ts` — **exam credits** (roadmap L36): the reader's record of
  requirements held by credit (with the route or CIA pathway rule each came by, `data/examCredits.ts`),
  designations held and the checker's answers, kept in the browser and `user_metadata.exam_credits`
  (`hooks/useExamCredits.ts`). A claim also saves the requirement as `completed`, so every surface
  treats it as done; the route marks it *By credit*. `creditGuide.ts` is the checker as questions: which
  to ask for the answers so far, the pinned one-line answer (`pathwaySummary`), what a pathway skips,
  the credit one save records (`pathwayClaim`), VEE route headings and an accredited program's courses as
  a checklist. **Your path** (`components/credits/YourPathSheet.tsx`, `stores/yourPath.ts`, mounted once
  by `YourPathHost`; 2026-12-13) is one popup: the credential as a card (its steps as squares,
  `credentialSteps`: an `or` pair one step, a fellowship's electives one step never counted done),
  **Completed** (`completedItems`: every `completed` requirement joined with the claims, a credit tagged
  *By credit* with its rule; what isn't on the credential under *Also done*), **Add** and **What's
  left**, each requirement opening its ways. It is Settings' one *Your path* row and You's (value
  `pathValue`: "ACAS · 3 of 13"), the exam switcher's Edit row, and opens at a view (`show({ kind })`):
  the credential (the Credential Path page's `%%credit-checker%%`), Add (Add an exam's "Already have
  credit"), or one requirement's ways (a VEE's or ACIA module's page). **Add starts from what the
  reader did** (`lib/creditSearch.ts`): one search over today's requirements, the retired exams, the
  VEE courses and the designations, a result saying what it counts for before it is picked ("MFE ·
  Counts for ATPA"); a retired exam's screen quotes its row with the source and saves every grant
  (`retiredPlan`, halves combining into Exam FAM), a designation is kept as itself. `waysFor` is the
  reverse: the retired exams, courses and CIA pathways that give one requirement. **The credential is
  chosen on its own view**, each with how much of it is done; *Help me choose* opens the **route
  finder** (`components/credits/CreditChecker.tsx`, `lib/routeFinder.ts`), which reads where the reader
  starts from Your path (`finderStart`: a designation held, one society's exams or both, or nothing)
  and asks only the field (not for a designation holder), where, and for Canada an accredited program,
  then suggests a route with a second option, or lists every pathway (`allPathways`); only Canada
  brings in the CIA's pathways. Choosing a route makes its designation the credential and records
  nothing else. **The ACIA is counted by a pathway** (`CreditAnswers.pathway`, an ACIA rule's id): choosing
  the ACIA asks for it next, a row under the credential card changes it, and Your path then lists what
  the pathway asks the reader to hold (a designation, or a society's exams) and the ACIA requirements it
  still names (`pathwaySteps`; the workshop and the like are `pathwayNotes`, listed under What's left but
  not counted). A CIA route chosen in Help me choose sets it. Retired exams are `data/retiredExams.ts`, the SOA's and
  CAS's transition tables transcribed with their sources (`retiredCredits`: an id once, under the
  first row of the table that grants it).
  Pure and tested; `e2e/credits.spec.ts`.

- `cia_programs.py` — the CIA's accredited programs and their mandatory courses → `quiz/src/data/ciaPrograms.json`
  (one page, hashed and dated; `--check` reports a stale copy; never hand-edit the JSON), searched by
  `lib/ciaCourses.ts` for the credit checker (roadmap L36, `data/examCredits.ts`). Stdlib. Tests:
  `scripts/test_cia_programs.py`.
