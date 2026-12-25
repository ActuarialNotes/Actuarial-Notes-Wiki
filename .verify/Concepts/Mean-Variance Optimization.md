---
target: Concepts/Mean-Variance Optimization.md
created: 2026-12-25
---

## [F-001] Not every target return gives an efficient portfolio
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: paragraph on the efficient frontier
- claim: Solving the problem for every target return traces the efficient frontier.
- evidence: A target below the return of the minimum-variance portfolio gives the lower half of the curve. Those portfolios are not efficient, since another one has the same risk and a higher return.
- source_rank: 2
- proposed_action: Write: Solving the problem for every target return, from that of the minimum-variance portfolio up, traces the efficient frontier.
- applied: false
- fingerprint: cc7a6592110f

## [F-002] The page names no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: whole page
- claim: The page states its definitions and rules without naming a document.
- evidence: The weaknesses agree with the SOA's solution to question 3 of the July 2026 INV 101 exam. Bai, Liu and Wong confirm Michaud's phrase, estimation-error maximizers (p.5 of the file).
- source_rank: 1
- proposed_action: Link Michaud's phrase to https://mpra.ub.uni-muenchen.de/74360/1/MPRA_paper_74360.pdf
- applied: false
- fingerprint: 127a09c03606

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Definitions, formulas and named examples were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: SOA, Course INV 101 Solutions, July 2026, question 3(a), pp. 7-9, sha256:962527308367d87a82148c3f240767642c6319edb31ebf845578eb875b2580c1 — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv101-solutions.pdf; Bai, Liu and Wong, Making Markowitz's Portfolio Optimization Theory Practically Useful, p.5 of the file, sha256:6d4f478759d601342a3c6e2d6a99b21e1544c3555f48bb1395f74861929cfb12 — https://mpra.ub.uni-muenchen.de/74360/1/MPRA_paper_74360.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now limits efficient portfolios to target returns at or above the minimum-variance return.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Bai, Liu and Wong is cited.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: SOA, Course INV 101 Solutions, July 2026, question 3(a), pp. 7-9, sha256:962527308367d87a82148c3f240767642c6319edb31ebf845578eb875b2580c1 — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv101-solutions.pdf; Bai, Liu and Wong, Making Markowitz's Portfolio Optimization Theory Practically Useful, p.5 of the file, sha256:6d4f478759d601342a3c6e2d6a99b21e1544c3555f48bb1395f74861929cfb12 — https://mpra.ub.uni-muenchen.de/74360/1/MPRA_paper_74360.pdf
