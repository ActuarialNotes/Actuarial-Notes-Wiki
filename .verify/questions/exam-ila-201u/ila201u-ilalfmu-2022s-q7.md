---
target: questions/exam-ila-201u/ila201u-ilalfmu-2022s-q7.md
created: 2026-12-23
---

## [F-001] Tables had lost their headings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Stem and part a
- claim: The policy details were a picture and the answer table had half of its column headings cut off.
- evidence: Typed out from the SOA questions PDF p.109 and solutions PDF p.160.
- source_rank: 1
- proposed_action: Copied from the source.
- applied: true
- fingerprint: a11be5918097

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA document.

## [F-002] The answer says interest rate where it means incidence rate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, statement B, answer
- claim: The answer says the reserve "should reflect the 0% interest rate".
- evidence: SOA solutions PDF p.161. Statement B is about an incidence rate of 0%, which is what the reserve should reflect.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: abd0d4067631

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Wording, tables, parts, point values and answers compared with the SOA documents by script and the differences read; the seven values and the reserve of 10,432.07 were recalculated in code and agree; each concept used for Exam ILA-101 looked up on its exam page.
- sources_checked: ILA201U Questions, Spring 2022 LFMU Question 7, p.108-109, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; ILA201U Solutions, Spring 2022 LFMU Question 7, p.159-161, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/c8f4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Answered by the editor's note under the answer. The statement is about an incidence rate.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:30Z/c8f4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's note checked: its figures, wording and place. The statement is about an incidence rate. The rest was compared with the SOA's documents and hasn't changed since.
- sources_checked: ILA201U Questions, Spring 2022 LFMU Question 7, p.108-109, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; ILA201U Solutions, Spring 2022 LFMU Question 7, p.159-161, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf
- note: Matches the SOA's question and answer, with the SOA's slip marked in a note.
