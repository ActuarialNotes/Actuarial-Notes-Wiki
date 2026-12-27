---
target: Concepts/Change Management.md
created: 2026-12-23
---

## [F-001] The scale of the DICE measures was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: minor
- status: open
- locus: The DICE score
- claim: Each measure is scored in points.
- evidence: Sirkin, Keenan and Jackson score each factor from 1 to 4, so a project scores between 7 and 28. The scale was added.
- source_rank: 3
- proposed_action: Add the scale.
- applied: true
- fingerprint: 35a93ff76ffd

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement and formula checked against the sources; every example worked again in code; shape check run
- sources_checked: OpenStax, Organizational Behavior, section 16.3, sha256:348be932aea2089f258e5d48fadaa33145caad6e06c92a8230355545a1ec863e — https://openstax.org/books/organizational-behavior/pages/16-3-managing-change; OpenStax, Organizational Behavior, section 16.2, sha256:2319a9de19038e60492b124eb3bb35f2f67b9bb6f0322953eb5a06f6feba7229 — https://openstax.org/books/organizational-behavior/pages/16-2-organizational-change; Sirkin, Keenan and Jackson, The Hard Side of Change Management, as published by the Brightline Initiative of the Project Management Institute, sha256:c19ed61a7d5df9730ed399ad42f05962a68cb9f8a55b1de13750ad8bf3669c81 — https://brightline.org/resources/the-hard-side-of-change-management; SOA, CP 311 Curated Past Exam Solutions, pp. 63-67 (DICE score) and 85-86 (five principles) of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf; SOA, CP 311 Model Solutions, March 2026, pp. 17-19, sha256:687b168b053bf1777866dad46547775b1c15b94f7efee954a9bc17ac2b478fdd — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp311-solution.pdf
- note: The five principles rest on the SOA solution to Spring 2022 Question 2(c); the original article could not be opened.
