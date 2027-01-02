---
target: Concepts/Schedule Rating.md
created: 2026-09-13
---

## [F-001] Unsourced regulatory claim that most jurisdictions cap schedule modifications at plus or minus 25%
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/03f2
- date: 2026-09-13
- severity: minor
- status: open
- locus: Bullet 2 ('The filed schedule lists eligible categories...')
- claim: 'most jurisdictions cap the total modification at +/-25%'
- evidence: Werner & Modlin Ch. 15 p.297 (PDF p.309) supports the existence of a cap but not its attribution to jurisdictions or its level: 'Schedule credits and debits are typically subject to an overall maximum modification', and separately 'state insurance laws and regulations require that the filed schedule rating guidelines are applied consistently, and documentation is often required to support the application of each credit and debit' - i.e. the regulatory requirement Werner names is consistency and documentation, while the cap belongs to the plan. The 25% figure appears once, as the illustrative plan's own limit: Table 15.6 (p.298, PDF p.310) shows five categories (Premises -10/+10, Classification -15/+15, Medical Facilities -5/+5, Safety Organization -15/+15, Employees -15/+15) with 'Total Maximum = 25% (Credit) / Debit'. The page's per-category and documentation claims are both correct; only 'most jurisdictions' is unsupported. sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf
- source_rank: 2
- proposed_action: Say that filed plans are typically subject to an overall maximum modification and cite Werner's illustrative workers compensation plan at 25%, rather than asserting a jurisdiction count.
- applied: false
- fingerprint: 6ed8aca8a0e4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-001
- status: resolved
- note: Werner Ch.15 pp.297-298 (PDF pp.309-310): 'Schedule credits and debits are typically subject to an overall maximum modification'; Table 15.6's illustrative plan has a 25% total maximum; state laws require consistent application and documentation. Bullet rewritten to that; 'most jurisdictions cap at +/-25%' deleted.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- status_set: verified
- confidence: medium
- checks_run: Purpose and the double-counting caution against Werner p.297 (unsourced 'new operation with no experience' removed); cap and documentation p.297-298; order of application rewritten to Werner's 'manual rate as modified by experience rating' — unsourced sequencing/reproducibility claim removed; consistency bullet rewritten to Werner's objective vs subjective characteristics — unsourced regulator-review claim removed; rate-leakage bullet tied to Werner Ch.5 p.73 (subjective credits complicate on-level; review distributions of credits). Examples recomputed: 20,000 x 0.95 x 0.90 = 17,100 (14.5% off manual); 1.08 x 0.87/0.94 = 0.9996.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.15 pp.289, 297-298, 323 (PDF pp.301, 309-310, 335); Ch.5 p.73 (PDF p.85); Ch.2 p.16 (PDF p.28), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: F-001 fixed. Medium: examples are vault-authored.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:18Z/46f7
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: delta check of the one c7887a25 bullet (avoiding overlap with experience rating) against Fisher Ch.1 §9; unchanged text not re-checked (verified 2026-10-09 against Werner, C-001)
- sources_checked: Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.1 §9, PDF pp.13-14, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.15 pp.289, 297-298, 323 (PDF pp.301, 309-310, 335); Ch.5 p.73 (PDF p.85); Ch.2 p.16 (PDF p.28), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Fisher pp.13-14: a recent change warrants a schedule credit/debit; a risk that always had a full-time safety manager would be double-counted, first by the schedule credit and second by the experience mod; a risk too small for fully credible experience may get some credit, but less, since the mod partially credits it. The bullet transcribes this; its closing sentence ('credit or debit only the part ... the experience mod does not already carry') is a plain restatement. Fisher gives no sizing rule (fraction of experience period x maximum modification), so cas8-2017-q10:r4 is not closed by this page.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Purpose, the condition when experience rating applies, double counting, filed guidelines, documentation and overall maximum against Werner p.297; the 25% maximum against Table 15.6 p.298; objective and subjective characteristics p.297; recent and long-standing safety managers, and the smaller credit for a small risk, against Fisher §9; on-level premium against Werner Ch.5 p.73. Recomputed: net -5%, 19,000, 17,100, 14.5% below manual; 1.08 x 0.87/0.94 = 0.9996.
- sources_checked: Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.1 §9, PDF pp.13-14, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.15 pp.289, 297-298 (PDF pp.301, 309-310); Ch.5 p.73 (PDF p.85); Ch.2 p.16 (PDF p.28), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: No issues found. Medium because the worked examples and the term 'rate level leakage' are the page's own.
