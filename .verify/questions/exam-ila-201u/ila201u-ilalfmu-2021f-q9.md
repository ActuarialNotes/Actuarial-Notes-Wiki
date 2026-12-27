---
target: questions/exam-ila-201u/ila201u-ilalfmu-2021f-q9.md
created: 2026-12-23
---

## [F-001] A table was a picture and another had merged headings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c
- claim: The annuity values were a picture, and the plan and segment headings in part (c) were run together.
- evidence: Typed out from the SOA questions PDF p.140-141.
- source_rank: 1
- proposed_action: Copied from the source.
- applied: true
- fingerprint: 65f73f216bb7

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA document.

## [F-002] The two expense allowance labels are swapped
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer
- claim: The SOA labels 46.87 as the 20-pay allowance and 26.71 as the 10-pay allowance.
- evidence: SOA solutions PDF p.212. 7.79 is the 9-year annuity, so 365.14 / 7.79 = 46.87 is the 10-pay figure, and 365.14 / 13.67 = 26.71 is the 20-pay figure. The SOA also prints 356.14 for 365.14, and 4.64 for 3.78 in the last term at time 6. The reserve of 63,352.51 is right.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: 60bbcd05685c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Wording, tables, parts, point values and answers compared with the SOA documents by script and the differences read; the mean reserve was recalculated in code and the VM-20 totals by hand; both agree; each concept used for Exam ILA-101 looked up on its exam page.
- sources_checked: ILA201U Questions, Fall 2021 LFMU Question 9, p.139-141, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; ILA201U Solutions, Fall 2021 LFMU Question 9, p.212-214, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/c8f4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Answered by the editor's note under the answer. 365.14/7.79 = 46.87, 365.14/13.67 = 26.71 and 256.45 at time 6 recomputed. The two misprints were added to the note.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/c8f4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's note checked: its figures, wording and place. 365.14/7.79 = 46.87, 365.14/13.67 = 26.71 and 256.45 at time 6 recomputed. The two misprints were added to the note. The rest was compared with the SOA's documents and hasn't changed since.
- sources_checked: ILA201U Questions, Fall 2021 LFMU Question 9, p.139-141, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; ILA201U Solutions, Fall 2021 LFMU Question 9, p.212-214, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf
- note: Matches the SOA's question and answer, with the SOA's slip marked in a note.
