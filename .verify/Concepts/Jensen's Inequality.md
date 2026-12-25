---
target: Concepts/Jensen's Inequality.md
created: 2026-12-25
---

## [F-001] The page names no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: whole page
- claim: The page states its definitions and results without naming a document.
- evidence: Lorig's lecture notes state the inequality for convex and concave functions (Exercise 3.6).
- source_rank: 1
- proposed_action: Link the inequality to https://arxiv.org/pdf/2611.01355
- applied: false
- fingerprint: 789cf5e1f971

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Definitions and formulas were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.6, p.71, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355

## [F-002] Waiting is worth at least as much, not always more
- entry_type: finding
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- severity: nit
- status: open
- locus: section on convex payoffs, last sentence
- claim: An American option with a convex payoff is worth more held than exercised at once.
- evidence: Lorig, solution to Exercise 3.6, shows only that the expected payoff is at least the payoff now. The two are equal when the payoff is a straight line between the two outcomes, such as a call that is in the money at both.
- source_rank: 1
- proposed_action: Change "is worth more held" to "is worth at least as much held".
- applied: false
- fingerprint: b9bf61a3542a

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Lorig's Exercise 3.6 and its solution support the link with waiting to exercise. The copy was posted by the author.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new passage and link
- sources_checked: An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.6, p.71, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f1fie-d
- run_id: 2026-12-25T21:02Z/1aae
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The sentence now says 'at least as much'. The solution to Exercise 3.6 shows exactly that, for one step and a zero interest rate.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-d
- run_id: 2026-12-25T21:02Z/1aae
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: changed sentence read against Exercise 3.6 and its solution
- sources_checked: An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.6, p.71, and its solution, p.174, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355
