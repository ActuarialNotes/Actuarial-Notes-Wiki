---
target: questions/exam-acia-capstone/capstone-an-363.md
created: 2026-12-25
---

## [F-001] The $5 million floor is also subject to a 50% cap on new shares
- entry_type: finding
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- severity: nit
- status: open
- locus: ## Explanation, first paragraph
- claim: at least $5 million is allowed
- evidence: Section 5A.2(g) allows the greater of $5,000,000 and 10% of market value up to $10,000,000. Section 5A.2(h) also bars an increase of more than 50% in the listed equity securities outstanding, so a very small company may be allowed less than $5 million.
- proposed_action: Write: "The company may raise only a limited amount under it each year. The limit is at least \$5 million, as long as the issue does not raise the number of listed shares by more than 50%."
- applied: false
- fingerprint: bebf0502008e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before the key was opened, figures in code; the key agrees. Section 5A.2 and the $150,000 exemption read.
- sources_checked: National Instrument 45-106, consolidated to September 19, 2025, sections 2.10 and 5A.2, sha256:ec0a065118260c3406d183f1ef547274dbe7d359ca268cf6e8e1539817e116b1 — https://fcnb.ca/sites/default/files/2026-07/45-106-NI-CONS-2025-09-19-E.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:36Z/5627
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The answer now gives the 50% limit, as section 5A.2(h) does.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:36Z/5627
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file. Only one sentence changed since the last pass. The sentence was compared with section 5A.2(g) and (h).
- sources_checked: National Instrument 45-106, consolidated to September 19, 2025, sections 2.10 and 5A.2, sha256:ec0a065118260c3406d183f1ef547274dbe7d359ca268cf6e8e1539817e116b1 — https://fcnb.ca/sites/default/files/2026-07/45-106-NI-CONS-2025-09-19-E.pdf
