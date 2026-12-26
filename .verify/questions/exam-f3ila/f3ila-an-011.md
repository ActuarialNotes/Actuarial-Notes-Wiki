---
target: questions/exam-f3ila/f3ila-an-011.md
created: 2026-12-24
---

## [F-001] A source was missing
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Source line
- claim: The second definition of risk had no source.
- evidence: The IAA's Note on ERM (2009), section 2.11, treats opportunities as upside risk, so outcomes better than planned count as risk under that view.
- source_rank: 3
- proposed_action: Name the source.
- applied: true
- fingerprint: f5e30b6bedc1

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The source is now named. The question and answer did not change.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Answered before reading the key, then compared; every number recomputed in code; the explanation and each wrong option read against the source; checked against its syllabus line.
- sources_checked: SOA, Actuarial Glossary (2022), Risk, sha256:9e6976838bc6d827be402fba326a3f977bc566bc5700470e9208ec59a93bf953 — https://www.soa.org/4a537f/globalassets/assets/files/edu/actuarial-glossary.pdf; IAA, Note on ERM for Capital and Solvency Purposes (2009), section 2.11, sha256:df5d8adc95bf28ef134f5356304d72cf90a5822d1462b269e1d1722d63127e20 — https://actuaries.org/app/uploads/2025/04/Note_on_ERM.pdf
