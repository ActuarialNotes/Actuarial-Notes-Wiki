---
target: Concepts/Automatic Reinsurance.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Each of the six conditions matched to a filed treaty or an SOA solution; both limits compared with the treaty's definitions; both examples recomputed; links followed.
- sources_checked: Reinsurance Agreement between John Hancock Life and Generali USA Life, filed with the SEC (2013), Article II (automatic and facultative requirements), liability article, Exhibit E-I (pool capacity), Exhibit E-III (jumbo limit) and the residency rules, sha256:83a616655555c998bf4469c3a7364510d194f014deccd97ddae4295ef6d1019e — https://www.sec.gov/Archives/edgar/data/801019/000119312513464749/d629605dex99g2.htm; SOA, Exam CP-341 November 2025 solutions, question 3, pp. 6-7, and question 9, p. 21 (conditions for automatic reinsurance), sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf; SOA, Exam CP-341 July 2026 solutions, question 8, pp. 31-32 (automatic pool compared with facultative), sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf
- note: The filed treaty makes automatic cover depend on full retention, the underwriting requirements, the jumbo limit and the reinsurer's acceptance limit, for listed plans and residence. It counts insurance in force and applied for with all companies towards the jumbo limit. The SOA solution to November 2025 question 9 adds issue age and substandard limits. Actual treaties add further conditions.

## [F-001] The trap says cover is always lost
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- severity: minor
- status: open
- locus: trap
- claim: A policy issued outside the treaty's conditions isn't covered, even if the cedant has paid the premium.
- evidence: The SOA solution to November 2025 question 3(b), p. 7, says coverage could be denied, and for a policy over the face amount limit only the amount above the limit. The John Hancock and Generali treaty, Exhibit E-III, gives cover up to the reinsurer's available capacity when a policy over the jumbo limit is ceded by mistake, and its Oversight clause protects inadvertent administrative errors that are corrected.
- source_rank: 1
- proposed_action: Say that the reinsurer can deny the claim, in full or above the limit, unless the treaty's error clause protects the cedant.
- applied: false
- fingerprint: 680b6b25bf96

## [F-002] The cedant has choices other than facultative
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- severity: minor
- status: open
- locus: first example, last line of the answer
- claim: The cedant must submit B and C to a reinsurer as facultative cases.
- evidence: Exhibit E-I of the John Hancock and Generali treaty says that when the automatic capacity is exceeded the company can submit the whole risk facultatively, retain the excess, or reinsure the excess under another automatic treaty.
- source_rank: 3
- proposed_action: Say that B and C aren't covered automatically, and that the cedant can submit them as facultative cases.
- applied: false
- fingerprint: c4501bbdae8d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The trap now says the reinsurer may deny all of its share or the part above a limit, and that some treaties restore cover after an honest mistake. This agrees with the SOA solution to November 2025 question 3(b), p. 7, and the filed treaty's Oversight clause and Exhibit E-III.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The last line of the example now lists the three choices in Exhibit E-I of the filed treaty: submit the case facultatively, use another treaty or keep the amount.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The two edited passages read against the filed treaty (Oversight clause, Exhibits E-I and E-III) and the SOA's November 2025 solution, p. 7; both examples recomputed; the rest is as last checked.
- sources_checked: Reinsurance Agreement between John Hancock Life and Generali USA Life, filed with the SEC (2013), Article II (automatic and facultative requirements), liability article, Exhibit E-I (pool capacity), Exhibit E-III (jumbo limit) and the residency rules, sha256:83a616655555c998bf4469c3a7364510d194f014deccd97ddae4295ef6d1019e — https://www.sec.gov/Archives/edgar/data/801019/000119312513464749/d629605dex99g2.htm; SOA, Exam CP-341 November 2025 solutions, question 3, pp. 6-7, and question 9, p. 21 (conditions for automatic reinsurance), sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf; SOA, Exam CP-341 July 2026 solutions, question 8, pp. 31-32 (automatic pool compared with facultative), sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf
- note: Both open issues are answered by the edit.
