---
target: questions/exam-ila-101/ila101-ilalpm-2022s-q1.md
created: 2026-12-23
---

## [F-001] An exposure is slightly off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b (i), answer
- claim: The answer gives an exposure of 5.2567.
- evidence: 1,920.25 ÷ 365.25 = 5.2574. SOA solutions PDF p.112-117.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: 0f32889fe885

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; the exposures and rates recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Spring 2022 LPM Question 1, p.58-61, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Spring 2022 LPM Question 1, p.112-117, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:50Z/41a8
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer now gives 5.2574. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:50Z/41a8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note read against the answer. Recalculated in code: the days, the eight portions of a year and the total of 5.2574. The previous entry said rates were recalculated; the question gives no mortality rate, so there is none to check.
- sources_checked: ILA101 Questions, Spring 2022 LPM Question 1, p.58-61, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Spring 2022 LPM Question 1, p.112-117, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf
