---
target: questions/exam-f3ret/f3ret-an-046.md
created: 2026-12-24
---

## [F-001] Model 3's extra predictor isn't known when the forecast is made either
- entry_type: finding
- author: agent:validate-chk3
- date: 2026-12-24
- severity: nit
- status: open
- locus: Stem table, option C and the reason against D
- claim: Model 4 can't be used because its fact doesn't exist when next year's forecast is made; Model 3 uses only facts known by then.
- evidence: The ratio of commuted value to salary on leaving also depends on next year's salary and interest rates. It differs from the form date because it can be estimated from the plan's records before anyone chooses. The key is still C.
- source_rank: 5
- proposed_action: In the explanation, add: "The plan can estimate each member's commuted value and salary in advance."
- applied: false
- fingerprint: c0d506c051e5

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem first. The use of new data to choose a model, and overfitting, read in section 4.3. That the date a form arrives is known only after the choice is reasoning from the stem.
- sources_checked: Goldburd, Khare, Tevet and Guller, Generalized Linear Models for Insurance Rating, 2nd ed., section 4.3, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The explanation now says the plan can estimate each member's commuted value and salary in advance. That is right: both can be worked out from the plan's records and assumed interest rates before anyone chooses, and the form date cannot. The key is still C.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the one added sentence, by a checker who did not word it. The stem was solved again: C. The rest is unchanged since the last pass.
- sources_checked: Goldburd, Khare, Tevet and Guller, Generalized Linear Models for Insurance Rating, 2nd ed., section 4.3, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
