---
target: questions/exam-gh-201u/gh201u-ghvru-2023f-q6.md
created: 2026-12-23
---

## [F-001] Company C's revenue is set to the wrong target
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: major
- status: open
- locus: part (d), answer
- claim: The answer gives Company C a required increase of $1,110,000, or 7.40%, at a return on equity of 2.22%.
- evidence: Part (c) gives its return on equity as 2.18%, which is the target the question sets. At 2.18% the revenue is $16,090,766, an increase of $1,090,766 or 7.27%. Companies A and B are right.
- source_rank: 1
- proposed_action: Add a note that Company C's increase is $1,090,766 (7.27%) at the 2.18% target, and that part (g)'s return on equity becomes 2.59%.
- applied: false
- fingerprint: 76173a4df181

## [F-002] Asset turnover is said to fall
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (f), answer, last bullet
- claim: The answer says ASO providers need fewer assets and so have lower asset turnover.
- evidence: Turnover is revenue divided by total assets, as part (c) shows, so fewer assets raise it for the same revenue. In part (g) the ASO business has a turnover of 1.11 against 0.32 for the insured business.
- source_rank: 1
- proposed_action: Add a note that fewer assets make turnover higher.
- applied: false
- fingerprint: 5bd690f79fad

## [F-003] A stray word was left beside two exhibits
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts (c) and (g), answers
- claim: The word SOA stood alone under each image.
- evidence: It is the start of the SOA Answer heading in the PDF.
- source_rank: 1
- proposed_action: Remove it.
- applied: true
- fingerprint: 9da4cccfe55d

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. All fifteen ratios in part (c), the three required increases and the five ratios in part (g) recomputed in code against the exhibit images.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 73-75, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 101-105, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: Matches the source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer gives the right figure or rule. The SOA's text is unchanged.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note under the answer gives the right figure or rule. The SOA's text is unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/b754
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The editor's notes read against the evidence of the findings and the SOA's answer, their figures recomputed. The rest of the page is unchanged since the last check.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 73-75, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 101-105, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: The editor's notes are right.
