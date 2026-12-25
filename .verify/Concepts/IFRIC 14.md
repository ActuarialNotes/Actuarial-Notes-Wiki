---
target: Concepts/IFRIC 14.md
created: 2026-12-25
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- status_set: in_review
- checks_run: Each rule was read in the source, and every worked example was recalculated. See the open findings.
- sources_checked: IFRIC 14, paragraphs 7 to 24, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803

## [F-001] The extra liability formula is wrong for a plan that starts in deficit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- severity: major
- status: open
- locus: When required contributions create a liability
- claim: L = max(0, C − (B1 − B0)), with B0 the asset the employer could recognize before paying the contributions.
- evidence: IFRIC 14, paragraph 24, sets the liability so that paying the contributions causes no gain or loss. The formula does that only if the plan has a surplus before the payment. Take a deficit of 100, required contributions of 300 and a right to 60% of any surplus. After the payment the surplus is 200 and the asset is 120. The liability must be 300 − 100 − 120 = 80. The page's formula has B0 = 0 and gives 180.
- source_rank: 1
- proposed_action: Define B0 as the net balance before the payment, negative for a deficit, so that B0 = −100 gives 300 − (120 + 100) = 80. The worked example starts in surplus and doesn't change.
- applied: false
- fingerprint: 120df5d48dc1
