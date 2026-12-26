---
target: questions/exam-f3ret/f3ret-an-012.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved before the answer was read. 0.0704, 1/6 and 4.26% recomputed.
- sources_checked: Siegrist, Random, Discrete-Time Markov Chains (n-step transition probabilities), sha256:808118b103e17cd5e31115b953663b0d8ff94da21f432e6fe7c104e9300380f0 — https://www.randomservices.org/random/markov/Discrete.html

## [F-001] Part c's stem gives away part b's answer
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part c
- claim: one standard deviation of 4.26% for every month
- evidence: Part b asks for this figure, 4.26%, and a multi-part question shows all its stems.
- proposed_action: Say 'one standard deviation equal to the long-run figure in part b'.
- applied: false
- fingerprint: 45aafb6df08d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The stem no longer gives part b's answer.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the answer; key agrees; arithmetic recomputed
- sources_checked: Siegrist, Random, Discrete-Time Markov Chains (n-step transition probabilities), sha256:808118b103e17cd5e31115b953663b0d8ff94da21f432e6fe7c104e9300380f0 — https://www.randomservices.org/random/markov/Discrete.html
