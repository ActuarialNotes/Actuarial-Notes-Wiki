---
target: Concepts/Yearly Renewable Term Reinsurance.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:02Z/4b15
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every definition, table row and comparison read against the cited pages; both examples and the balance sheet recomputed by script; links followed.
- sources_checked: ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, p. 58 (yearly renewable term), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf; NAIC, Life and Health Reinsurance Agreements Model Regulation (Model 791), Section 4A(6), pp. 3-4 (risk categories by product), sha256:8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56 — https://content.naic.org/sites/default/files/model-law-791.pdf; SOA, Exam CP-341 questions and solutions from earlier exams, PDF pp. 7-8 (Fall 2024 question 5), p. 58 (Fall 2020 question 6) and pp. 85-87 (Spring 2022 question 7, net amount at risk), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; SOA, Exam CP-341 November 2025 solutions, question 8, p. 20, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf; SOA, Exam CP-341 March 2026 solutions, question 1, p. 2, sha256:c6a5ba25308bf6f2aa4c8a97b160998e32278603661a46d9b37d73dee63e6d57 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp341-solution.pdf
- note: The sources support that this form passes on mortality risk only, costs less, carries small allowances and is not the best form for surplus relief.

## [F-001] The relief row does not say when the relief is small
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:02Z/4b15
- date: 2026-12-23
- severity: minor
- status: open
- locus: comparison table, last row
- claim: Relief from reserves and surplus strain is Small under YRT and Large under coinsurance.
- evidence: The SOA solution to Fall 2024 question 5 supports the row for whole life: it says YRT is not the best form for surplus relief. The SOA solution to November 2025 question 8, p. 20, recommends YRT for a block of term policies because it reduces statutory reserve strain and transfers the reserves and risk-based capital for the mortality risk. The March 2026 solution, p. 2, says YRT transfers only the mortality part of risk-based capital. So the relief is small for policies that build up a reserve, but it can be useful for term, and the table does not mention capital for mortality risk.
- source_rank: 1
- proposed_action: Say that the relief is small for policies that build up a reserve, and that YRT also reduces the capital held for mortality risk.
- applied: false
- fingerprint: d74f13d53717

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The row now says the relief is for mortality risk only, small on whole life and larger on term insurance, and covers capital as well as reserves. This agrees with the SOA solutions cited in the finding.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The edited sentences and table row compared with the sources already cited; the examples recomputed and the links followed.
- sources_checked: ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, p. 58 (yearly renewable term), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf; NAIC, Life and Health Reinsurance Agreements Model Regulation (Model 791), Section 4A(6), pp. 3-4 (risk categories by product), sha256:8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56 — https://content.naic.org/sites/default/files/model-law-791.pdf; SOA, Exam CP-341 questions and solutions from earlier exams, PDF pp. 7-8 (Fall 2024 question 5), p. 58 (Fall 2020 question 6) and pp. 85-87 (Spring 2022 question 7, net amount at risk), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; SOA, Exam CP-341 November 2025 solutions, question 8, p. 20, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf; SOA, Exam CP-341 March 2026 solutions, question 1, p. 2, sha256:c6a5ba25308bf6f2aa4c8a97b160998e32278603661a46d9b37d73dee63e6d57 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp341-solution.pdf
- note: Every earlier issue on this page is fixed.
