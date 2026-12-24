---
target: Concepts/Expected Reinsurer Deficit.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every example recomputed in a script and agrees. ERD = pT/P read against Ruhm & Brehm p.11, who call P the expected premium with everything on a present value basis, so the page's expected present value is the same quantity. The Working Party p.334 and SSAP 62R use premium before commission. Passing 10-10 on present values gives ERD of at least 1%: Ruhm & Brehm p.14, Working Party p.307.
- sources_checked: Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), pp.11-16, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf; CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), pp.280-281, 306-308, 331-334, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf; NAIC, Accounting Practices and Procedures Manual, March 2025, Part 1 (Indiana DOI copy), SSAP 62R Exhibit A Q&A 13-14 (PDF p.469), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf
- note: Added that Ruhm and Brehm name P the expected premium, and that it is before commission.
