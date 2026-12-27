---
target: questions/exam-inv-201/inv201-qfiqf-2021s-q10.md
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
- claim: The parameters and bond formula for part (b) were in part (a).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 037bb2131350

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Text run together or broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts (a) and (b)
- claim: The formulas had lost the bars over the long-run rates.
- evidence: The SOA's curated PDFs print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 1f09932646ef

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] The bond formula given is wrong, and so is the result of part (b)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: major
- status: open
- locus: stem and part (b)
- claim: A(t;T) is given as B − (T−t)(r̄* − σ²/2γ*) − σ²B²/4γ*, and part (b) finds an expected return of E(r) + (σ²B/2γ*)(1 − γ*).
- evidence: In the Vasicek model A = (B − (T−t))(r̄* − σ²/2γ*²) − σ²B²/4γ*. With it the extra term cancels and the risk-neutral expected return on the bond is E(r). The examiners' comment says the given equation for A(t;T) has a mistake. Part (c)'s 2.06% would be 2%.
- source_rank: 1
- proposed_action: Add a note with the correct A(t;T) and the result E(r).
- applied: false
- fingerprint: 649cba5f750f

## [F-005] Option price is slightly off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: major
- status: open
- locus: part (d), answer
- claim: The call is valued at 0.02425.
- evidence: With the d1 = 0.7298 and d2 = 0.6975 printed, 0.898 × 0.7672 − 0.8775 × 0.7573 = 0.0245.
- source_rank: 1
- proposed_action: Add a note: the value is 0.0245.
- applied: false
- fingerprint: ca144d9a0b3a

## [F-006] σ² missing from the arbitrage condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- severity: minor
- status: open
- locus: stem
- claim: The condition has ½ ∂²Z/∂r² with a stray 1 where σ² belongs.
- evidence: Itō's lemma on Z(r,t) gives ½σ²∂²Z/∂r².
- source_rank: 1
- proposed_action: Add a note with ½σ²∂²Z/∂r².
- applied: false
- fingerprint: e14b9eeb30ad

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:41Z/3fc0
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the bond dynamics, expected return and option price recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 10, PDF pp. 20-22, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 10, PDF pp. 36-39, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-006
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: the corrected A(t;T) checked numerically in the pricing equation, giving a 2% return at a 2% short rate; the call recomputed as 0.02451 unrounded and 0.02449 from the d1 and d2 printed, so 0.0245. The working in the earlier finding, with N(d) at four places, gives 0.0244; the note no longer uses it
- sources_checked: SOA INV 201 curated past questions, Spring 2021, Question 10, PDF pp. 20-22, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2021, Question 10, PDF pp. 36-39, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
