---
target: questions/exam-cp-311/cp311-cfesdm-2021s-q2.md
created: 2026-12-23
---

## [F-001] Part c had no points and its table and formulas were broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c
- claim: The points of part c were missing, the table had lost its header and two versions of the formula for volatility ran together.
- evidence: The SOA paper gives part c 7.5 points, which makes 12 in all. The table and the lines were restored from the print.
- source_rank: 1
- proposed_action: Copied from the SOA document.
- applied: true
- fingerprint: 2dfc136930e6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [F-002] The answer minimizes the Sharpe ratio
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c (i), answer
- claim: The answer says to minimize the volatility or the Sharpe ratio.
- evidence: The part asks for the highest Sharpe ratio, so the ratio is maximized. Part c (iii) says so. The answer to part b repeats the slip.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: a6d5dc6e8c92

## [F-003] The volatility formula leaves out a factor of 2
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c (i), answer
- claim: The variance of the portfolio adds AB x Cov(A, B) and two similar terms.
- evidence: Each covariance term in the variance of a sum is counted twice, as 2AB x Cov(A, B). The answer also writes C for M once, and prints a line with a correlation of -0.35 where the question gives -0.25.
- source_rank: 1
- proposed_action: Add a marked note giving the right figure. The published words stay.
- applied: false
- fingerprint: 926b195e1177

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, parts, points and answers compared with the print; calculations done again in code; tags and syllabus fit checked
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 66, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 106-109 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:18Z/b905
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note beside the answer now gives the right figure or wording. The note was worked again and is right.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:18Z/b905
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: An editor's note beside the answer now gives the right figure or wording. The note was worked again and is right.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:18Z/b905
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's notes compared with the SOA's print and worked again in code; the rest of the file is unchanged since the last check
- sources_checked: SOA, CP 311 Curated Past Exam Questions, p. 66, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 106-109 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf
