---
target: Concepts/Margin for Adverse Deviations.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: The pension section read against the regulation and the standard. The older insurance section read against the CIA's comparison note and the CAS 2017 report for the three margins. Both examples recomputed.
- sources_checked: Ontario Regulation 909, section 11.2 and Table 1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc; CIA, Standards of Practice (April 2026), paragraph 3230.01, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; CIA, Educational Note: Comparison of IFRS 17 to Current CIA Standards of Practice (June 2022), sections 7.1 and 9, pp. 20, 28-31, sha256:dad0c798ecf3320c7887ed8bdb2820811617951a5c94c1ede6b05da9706560db — https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educatitional_Note_Comparision_of_IFRS_17_to_CurrentCIA.pdf; CAS Exam 6C Fall 2017 — exam and examiner's report, Q27, booklet PDF pp.33-34, sample answers and examiner's report PDF p.97, sha256:a566c39a4cb65e54fa26a5a9a40596ddad222203cad74cbb263acdc4a4844cf3 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6c_f17-6c.pdf

## [F-001] The formula doesn't fit the interest rate margin
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: minor
- status: open
- locus: First formula
- claim: Policy liability = Best estimate x (1 + MfADs)
- evidence: The page's third margin is a deduction from the discount rate, and its own example adds it as a separate $4 million. Only the claims margin multiplies the discounted estimate, and the reinsurance margin applies to the ceded amount.
- proposed_action: Write the liability as the discounted estimate at the reduced rate times (1 + claims margin). For pension readers, open with a sentence that covers both insurers and pension plans.
- applied: false
- fingerprint: 0198878b114c
