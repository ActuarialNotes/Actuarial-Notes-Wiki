---
target: questions/exam-f1fie/f1fie-an-018.md
created: 2026-12-25
---

## [F-001] The source line names no document
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: source line
- claim: Worked from the contract terms given.
- evidence: Investor.gov describes a surrender charge that falls each year until it reaches zero, which is the kind of contract in the question. The arithmetic needs no source.
- source_rank: 1
- proposed_action: Cite the definition: https://www.investor.gov/introduction-investing/investing-basics/glossary/surrender-charge
- applied: false
- fingerprint: ab524af6a7a2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the question before reading the key. Every figure, including those in the working, was recalculated in code and agrees. The sources listed were opened.
- sources_checked: Surrender Charge | Investor.gov, definition, sha256:49392ccf30771e29d7e3bd023f667319726d1677f52a8129112bdbafd4ce2952 — https://www.investor.gov/introduction-investing/investing-basics/glossary/surrender-charge

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Investor.gov describes a surrender charge that decreases each year until it becomes zero. It is the official page.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new source opened
- sources_checked: Surrender Charge | Investor.gov, definition, sha256:49392ccf30771e29d7e3bd023f667319726d1677f52a8129112bdbafd4ce2952 — https://www.investor.gov/introduction-investing/investing-basics/glossary/surrender-charge
