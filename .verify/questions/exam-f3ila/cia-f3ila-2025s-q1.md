---
target: questions/exam-f3ila/cia-f3ila-2025s-q1.md
created: 2026-12-24
---

## [F-001] An error in the published answer
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part a, answer
- claim: The published answer leaves out the Sharpe (beta) column the question asks for.
- evidence: The table in the question has a Sharpe (beta) column. The answer gives beta, marginal VaR, component VaR and the percentage contribution only. The figures it does give are right.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer itself stays as published.
- applied: true
- fingerprint: 631adc8c2374

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now gives the correction.

## [F-002] An error in the published answer
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part b, answer
- claim: The published answer states an expected return of 4.5% and names the wrong kind of bond.
- evidence: Reworked from the table in the question: the expected return is 4.95%. The asset class that contributes 29.26% of the VaR is high-yield Canadian corporate bonds; investment-grade bonds contribute 20.47%.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer itself stays as published.
- applied: true
- fingerprint: 4279b69e1676

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: A note under the answer now gives the correction.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Question and answers compared with the published paper; the English translation read against the French; every calculation in the answers reworked in code.
- sources_checked: CIA, F3ILA Exam (April 2025), question 1, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/; CIA, April 2025 F3ILA Sample Solutions, question 1, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/
