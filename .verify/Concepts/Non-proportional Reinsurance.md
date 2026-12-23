---
target: Concepts/Non-proportional Reinsurance.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Each form compared with the ACLI definitions; recovery formula compared with the SOA's stop loss calculation; both examples recomputed; links followed.
- sources_checked: ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, pp. 57-58 (proportional and nonproportional forms), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf; SOA, Exam CP-341 questions and solutions from earlier exams (PDF page numbers), Fall 2022 question 8, pp. 90-93, and Spring 2024 question 2(a)(iv), pp. 17-18, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; SOA, Exam CP-341 November 2025 solutions, question 4, pp. 8-9, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf
- note: ACLI lists excess of retention under proportional reinsurance, so the trap is right. The SOA solution of November 2025 calls a similar per life deal excess-of-loss, but never says it is non-proportional, and it calculates a fixed share of each policy.

## [F-001] The page doesn't mention the name the SOA uses for a retention on each life
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- severity: minor
- status: open
- locus: trap
- claim: Treating a retention on each life as non-proportional is an error.
- evidence: ACLI, Fact Book 2018, chapter 6, p. 57, lists excess of retention as proportional, which supports the page. The SOA solution to November 2025 question 4, p. 9, calls cover above 1 million per life excess-of-loss and contrasts it with quota share. A student who reads both will find different names for the same arrangement.
- source_rank: 1
- proposed_action: Add that some exam solutions call this arrangement excess-of-loss, although each policy's share is fixed at issue.
- applied: false
- fingerprint: fdf02cd25660

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The trap now says this arrangement is sometimes called excess of loss, the name in the SOA solution to November 2025 question 4, p. 9.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The edited trap read against the SOA's November 2025 solution, p. 9; both examples recomputed; the rest is as last checked.
- sources_checked: ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, pp. 57-58 (proportional and nonproportional forms), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf; SOA, Exam CP-341 questions and solutions from earlier exams (PDF page numbers), Fall 2022 question 8, pp. 90-93, and Spring 2024 question 2(a)(iv), pp. 17-18, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; SOA, Exam CP-341 November 2025 solutions, question 4, pp. 8-9, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf
- note: The open issue is answered by the edit.
