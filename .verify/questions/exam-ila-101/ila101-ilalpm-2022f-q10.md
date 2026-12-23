---
target: questions/exam-ila-101/ila101-ilalpm-2022f-q10.md
created: 2026-12-23
---

## [F-001] Tables had run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b
- claim: Three tables in the answer were joined into one and the examiners' comments were mixed into the answer.
- evidence: Separated as in the SOA solutions PDF p.181-186.
- source_rank: 1
- proposed_action: Copied from the source.
- applied: true
- fingerprint: 8b22b1e1074a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA document.

## [F-002] Portfolio dollar duration is averaged, not added
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: The answer takes the average of the assets' dollar durations as the portfolio's: 7,472 now, and 10,026, 9,060 and 7,664 for the three choices.
- evidence: Dollar durations add. The portfolio's is 21,750 now, and 21,280, 24,582 and 22,993 for the choices, all well above the liability's 8,000. The -6.6% in the question also comes from the average. SOA solutions PDF p.181-186.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: 5b3682c166a8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; the durations, dollar durations and shocked values recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Fall 2022 LPM Question 10, p.92-100, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Fall 2022 LPM Question 10, p.181-186, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:50Z/41a8
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note under the answer now gives the added dollar durations. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:50Z/41a8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note read against the question and the SOA answer, which does call proposal (iii) effective. Recalculated in code: added dollar durations of 21,750, 21,280, 24,582 and 22,993, and the SOA's averages of 7,472, 10,026, 9,060 and 7,664.
- sources_checked: ILA101 Questions, Fall 2022 LPM Question 10, p.92-100, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Fall 2022 LPM Question 10, p.181-186, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf
