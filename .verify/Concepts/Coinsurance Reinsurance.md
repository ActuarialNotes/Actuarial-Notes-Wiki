---
target: Concepts/Coinsurance Reinsurance.md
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
- sources_checked: ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, p. 57 (duty to policyholders) and p. 59 (coinsurance and modified coinsurance), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf; NAIC, Life and Health Reinsurance Agreements Model Regulation (Model 791), Section 3, p. 1, and Section 4A(1), (6) and (7), pp. 2-4, sha256:8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56 — https://content.naic.org/sites/default/files/model-law-791.pdf; SOA, Exam CP-341 questions and solutions from earlier exams, PDF pp. 7-8 (Fall 2024 question 5), pp. 36-37 (Fall 2023 question 4: who holds the reserve and the assets) and pp. 52-53 (Spring 2023 question 6: exposure to the reinsurer), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; SOA, Exam CP-341 March 2026 solutions, question 4, p. 12 (modified coinsurance reduces exposure to the reinsurer), sha256:c6a5ba25308bf6f2aa4c8a97b160998e32278603661a46d9b37d73dee63e6d57 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp341-solution.pdf; SOA, Exam CP-341 July 2026 solutions, question 2, pp. 5-6, sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf
- note: The balance sheet example matches the SOA solution to Fall 2023 question 4. The lower exposure to the reinsurer when the cedant keeps the assets is stated in two SOA solutions.

## [F-001] Modified coinsurance does not always share every risk
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:02Z/4b15
- date: 2026-12-23
- severity: minor
- status: open
- locus: Who holds the reserve and the assets, sentence after the table
- claim: Funds withheld and modified coinsurance share the same risks as coinsurance.
- evidence: The SOA solution to July 2026 question 2, p. 6, says coinsurance transfers all investment risks, while modified coinsurance may retain residual risks depending on asset-related agreements with the reinsurer. If the interest the cedant pays is a fixed rate and not what the assets earn, the cedant keeps the investment result.
- source_rank: 1
- proposed_action: Say that they share the same risks when the interest paid to the reinsurer follows what the assets earn.
- applied: false
- fingerprint: 083894757fd1

## [F-002] The claim about meeting the U.S. condition goes further than the sources
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:02Z/4b15
- date: 2026-12-23
- severity: minor
- status: open
- locus: Risks transferred, second paragraph
- claim: A cedant can reduce its reserve only if the treaty transfers all the significant risks, and coinsurance meets that condition more readily than most forms.
- evidence: Section 3 of NAIC Model Regulation 791 says the regulation does not apply to yearly renewable term reinsurance or to some nonproportional forms such as stop loss, so the condition does not test every form. The sources compare coinsurance only with modified coinsurance: the SOA solution to July 2026 question 2, p. 5, says it offers greater regulatory clarity.
- source_rank: 2
- proposed_action: Limit the comparison to modified coinsurance, and say that the condition does not apply to yearly renewable term reinsurance.
- applied: false
- fingerprint: bd612f9212f2

## [F-003] The gain formula leaves out the reinsurer's own expenses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:02Z/4b15
- date: 2026-12-23
- severity: minor
- status: open
- locus: gain formula and first example
- claim: The reinsurer's gain is its share of premium, investment income, benefits and reserve increase, less the allowance.
- evidence: The SOA solution to Fall 2024 question 5 (PDF p. 8) says the reinsurer has its own acquisition and maintenance costs, and that these are why its gain does not mirror the cedant's. The example adds the two gains to the block's total, which holds only if the reinsurer has no expenses.
- source_rank: 1
- proposed_action: Say that the gain is before the reinsurer's own expenses and tax.
- applied: false
- fingerprint: 6d01959d0d7e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The page now says the two forms are designed to share the same risks, though the treaty's terms can leave some investment risk with the cedant.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The comparison is now with modified coinsurance only, which is the comparison the SOA solution makes.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The gain is now described as before the reinsurer's own expenses, in the lead and in the example.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The edited sentences and table row compared with the sources already cited; the examples recomputed and the links followed.
- sources_checked: ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, p. 57 (duty to policyholders) and p. 59 (coinsurance and modified coinsurance), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf; NAIC, Life and Health Reinsurance Agreements Model Regulation (Model 791), Section 3, p. 1, and Section 4A(1), (6) and (7), pp. 2-4, sha256:8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56 — https://content.naic.org/sites/default/files/model-law-791.pdf; SOA, Exam CP-341 questions and solutions from earlier exams, PDF pp. 7-8 (Fall 2024 question 5), pp. 36-37 (Fall 2023 question 4: who holds the reserve and the assets) and pp. 52-53 (Spring 2023 question 6: exposure to the reinsurer), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf; SOA, Exam CP-341 March 2026 solutions, question 4, p. 12 (modified coinsurance reduces exposure to the reinsurer), sha256:c6a5ba25308bf6f2aa4c8a97b160998e32278603661a46d9b37d73dee63e6d57 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp341-solution.pdf; SOA, Exam CP-341 July 2026 solutions, question 2, pp. 5-6, sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf
- note: Every earlier issue on this page is fixed.
