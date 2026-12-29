---
target: Concepts/Annuities.md
created: 2026-09-28
---

## [F-001] Placeholder page with no content
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- severity: minor
- status: open
- locus: whole page
- claim: 'Annuities — concept summary to be written.' / 'Example to be added.'
- evidence: The page has no definition, formula or example; 10 question files under questions/exam-fm link to it (grep 'Concepts/Annuities'), and it is linked from Exam FM-2 (SOA).md and Concepts/Payment Amount.md. SYL p.3 (Topic 2, outcome a-b) lists the underlying terms as examinable. It embeds Media/Figures/Annuities.svg (exists).
- source_rank: 4
- proposed_action: Maintainer: write the page or redirect its links to the substantive page.
- applied: false
- fingerprint: 9687afe70d60

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: in_review
- checks_run: Read the page: placeholder text only, no claim to check against a source; links/figure resolve; no LaTeX.
- sources_checked: SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf
- note: Nothing verifiable on the page; left in_review with F-001 (stub) until content exists.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- resolves: F-001
- status: resolved
- note: Wrote the page: definition of an annuity (payments at equal intervals) and the annuity-certain/contingent distinction from Finan p.143, the value as the sum of payment values with current value per SOA's notation note p.1, the timing and amount families linked to their pages, and SOA's a/s/ä/s̈ notation with a_n=(1-v^n)/i (Finan p.144), ä_n=(1+i)a_n (Finan p.160), s_n=(1+i)^n a_n (Finan p.146). Two worked examples recomputed in python: 2000·a10 at 5% = 15,443.47 and 2000·ä10 = 16,215.64 (difference 772.17 = 5% of 15,443.47); 1000·s3 + 1000·a5 at 4% = 3,121.60 + 4,451.82 = 7,573.42 = 1000·a8·1.04^3. The existing figure embed was kept; all links resolve and every math node typesets in KaTeX.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-29T19:42Z/d7d3
- date: 2026-09-29
- status_set: verified
- confidence: medium
- checks_run: New page checked line by line: annuity/annuity-certain/contingent definitions against Finan p.143 and the syllabus's 'non-contingent payments' (p.3); current value against the notation note p.1; a_n=(1-v^n)/i, ä_n=(1+i)a_n, s_n=(1+i)^n a_n against Finan p.144-146, 160. Examples recomputed: a10@5%=7.72173, 2000a10=15,443.47, 2000ä10=16,215.64; s3@4%=3.12160, a5=4.45182, CV3=7,573.42, a8=6.73274, 1.04^3=1.124864. Links resolve (validate_links --studiable clean); 22 math nodes typeset in KaTeX.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.143-146, 160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-002] Annuity-due formula with d missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: Kinds of annuity table
- claim: Table gave only ä = (1+i)a; requirement faml-7-11:r2 (resolved to this page) needs ä = (1-v^n)/d with d = i/(1+i)
- evidence: Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.157-158
- proposed_action: Add (1-v^n)/d to the cell and define d
- applied: true
- fingerprint: 8836a2805fb0

## [F-003] Increasing annuity formula not taught here
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: Kinds of annuity
- claim: fm-409:r5 places (Ia)_n = (ä_n - n v^n)/i on Annuities; the page only links Arithmetic Increasing Annuity
- evidence: page text
- proposed_action: Re-home fm-409:r5 to Arithmetic Increasing Annuity
- applied: false
- fingerprint: ff2bcfaf7112

## [F-004] Life-table requirement not taught here
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- severity: minor
- status: open
- locus: whole page
- claim: faml-5-03:r5 (Standard Ultimate Life Table values of nEx) is placed on Annuities, which is an FM page and does not teach it
- evidence: page text
- proposed_action: Re-home faml-5-03:r5 to a FAM page
- applied: false
- fingerprint: 6d04ff76fa5b

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Every formula re-derived against Finan and the SOA notation sheet; every example number recomputed in Python; answerability requirements placed or resolved here checked as taught (re-homing findings left open for the coordinator); links validated.
- sources_checked: SOA, Notation and terminology used for Exam FM, p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.143-146, 160, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Financial Mathematics Exam syllabus, December 2026, p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, p.144-147, 157-161, 168, 176-178, 184, 192, 210-213, 218-220, 228-232, 237-239, 268, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA, Notation and terminology used for Exam FM, p.1-2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:23Z/b5ca
- date: 2026-12-11
- resolves: F-002
- status: resolved
- note: Table cell now reads ä = (1-v^n)/d = (1+i)a, with d = i/(1+i) defined under the table (Finan p.157-160).

## [C-004] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-003
- status: resolved
- note: The answerability record now quotes the passage on the page that teaches it: fm-409:r5 on Increasing Annuity. Checked in code: each quote is on its page today and within the question's reach. Nothing on this page was wrong.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-27T06:17Z/edaf
- date: 2026-12-27
- resolves: F-004
- status: superseded
- note: A gap in Exam FAM's record, not in this page: faml-5-03:r5 needs survival-weighted values, which this page rightly doesn't teach. It is outside FM and stays open in Exam FAM's own answerability check (`answerability_lib.py status --exam FAM`).
