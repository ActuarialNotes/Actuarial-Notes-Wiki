---
target: questions/exam-f2fie/f2fie-an-024.md
created: 2026-12-25
---

## [F-001] The operational risk charge has an offset that the question leaves out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: question text
- claim: The question adds an operational risk charge of 3%.
- evidence: The NAIC's instructions reduce the operational risk charge by the C-4a charge, to no less than zero. Here 3% of 437.7 is 13.1 and C-4a is 20, so the net charge would be zero and the ratio 480%, not 466%.
- source_rank: 1
- proposed_action: Add to the question: Ignore the offset for the C-4a charge.
- applied: false
- fingerprint: 73a5f5a9a822

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question was solved before the key was read, and the answer agrees. Every calculation was reworked in code. The sources listed were opened.
- sources_checked: NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR030 and LR031, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The stem now tells the reader to leave out the offset.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. Solved from the stem before reading the key, and every figure agrees.
- sources_checked: NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR030 and LR031, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf
