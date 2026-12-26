---
target: questions/exam-f3ila/f3ila-an-002.md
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
- claim: The method for the cost per policy had no source.
- evidence: CIA, IFRS 17 Expenses, pp.44 and 47-48, works out expenses as a unit expense times the average number of policies in force.
- source_rank: 2
- proposed_action: Name the source.
- applied: true
- fingerprint: dd11d82f5b67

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
- sources_checked: CIA, IFRS 17 Expenses explanatory report (December 2024, document 224129), pp.44, 47-48, unit expenses per policy in force, sha256:81cbc2011bc3310b74c82f1df9d35f1373be6ba412e2a6ede4183f2408d5c522 — https://www.cia-ica.ca/publications/224129e/; OSFI, Life Insurance Capital Adequacy Test (2025), section 6.6, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025
