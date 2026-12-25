---
target: questions/exam-f2fie/f2fie-an-215.md
created: 2026-12-25
---

## [F-001] Two prices are a dollar low
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- severity: nit
- status: open
- locus: Part a, explanation
- claim: Caplet 2 at 27% is $56,193 and the second cap is $87,296.
- evidence: Black’s formula recomputed in code with the printed inputs gives $56,194 and $87,297. The answer line, about $87,300, and the 29.2% in part b don’t change.
- proposed_action: Print $56,194, $87,297 and, in part b, 87,297 - 27,275 = $60,022.
- applied: false
- fingerprint: 13487db18434

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before reading the key; the answers agree. Every figure recomputed in code; the method and the facts read in the source.
- sources_checked: Haugh, Market Models, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — http://www.columbia.edu/~mh2078/market_models.pdf
