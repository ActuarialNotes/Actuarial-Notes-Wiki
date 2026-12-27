---
target: questions/exam-inv-201/inv201-qfiqf-2021s-q12.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: examiner report
- claim: The examiners' comment on the question as a whole wasn't on the page.
- evidence: The SOA's curated solutions print it above the answer to part (a).
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 25f5fa6b6e14

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: Exhibit II, which belongs to part (d), was in part (c).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: f74353dda02c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] d2 and N(−d2) are wrong in part (c)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: major
- status: open
- locus: part (c), answer
- claim: The answer prints d2 = −0.8126 and N(−d2) = 0.7918.
- evidence: ln(0.85) / (0.2 × √(1/12)) = −2.815, and N(2.815) = 0.9976. These give the 8.30 the answer prints; 0.7918 would give 6.59.
- source_rank: 1
- proposed_action: Add a note: d2 = −2.815 and N(−d2) = 0.9976; the rho of 8.30 is right.
- applied: false
- fingerprint: 5145b3d70c73

## [F-004] Chart legend says 3 months
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), chart
- claim: Line B is labelled "Put Rho (3m)".
- evidence: Part (c) asks for one month, and the 8.3 plotted at 85 is the one-month value.
- source_rank: 1
- proposed_action: Read the label as 1 month.
- applied: false
- fingerprint: cc13493bdb0a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; every rho value and the price X recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 12, PDF pp. 50-51, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 12, PDF pp. 105-108, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: d2, N(−d2) and the rho recomputed with the interest rate left out, as in the answer
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 12, PDF pp. 50-51, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 12, PDF pp. 105-108, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.

## [C-003] How d2 was recomputed
- entry_type: correction
- author: agent:validate-v1
- date: 2026-12-23
- note: The last pass says the interest rate was left out. The 2% rate is in the question, and the drift term is zero because 2% − 0.2²/2 = 0, so d2 = −2.815 with the rate included. The rho is 100 × (1/12) × e^(−0.02/12) × 0.9976 = 8.30.
