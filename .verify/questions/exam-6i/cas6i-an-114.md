---
target: questions/exam-6i/cas6i-an-114.md
created: 2026-12-23
---

## [F-001] Basis of the 4% cap
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- severity: minor
- status: open
- locus: Stem, last bullet
- claim: The reinsurer can't lose more than 4% of premium, with no basis stated.
- evidence: Part b point 3 rescales the 4% from 2.5% to 4% discounting, which only works if the 4% is on the 2.5% basis.
- proposed_action: State the basis in the stem.
- applied: true
- fingerprint: eeff745db944

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The stem now says the 4% is measured on the same discounted basis.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: 1.05% recomputed. At 4% the largest loss becomes 1.04 x 0.9435 = 98.1% of premium, so there is no net loss and the ERD is zero.
- sources_checked: Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), pp.11-16, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf; CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), pp.306-308, 331-333, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf
