---
target: Concepts/Dynamic Hedging.md
created: 2026-12-23
---

## [F-001] Week 2 of the hedging table does not match its own deltas
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- severity: minor
- status: open
- locus: Rebalancing a hedge, table, week 2
- claim: The dealer trades −51 shares in week 2 and has a gain to date of $108.
- evidence: The table moves delta from 0.658 to 0.608, which is 50 shares for 1,000 calls. Trading whole shares, the gain to date is $107. The other rows agree with whole shares.
- source_rank: 5
- proposed_action: Change −51 to −50 and $108 to $107, and say that deltas are rounded to whole shares.
- applied: true
- fingerprint: d05e3d8c9a5d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected in the page: Change −51 to −50 and $108 to $107, and say that deltas are rounded to whole shares.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: LICAT conditions (three years in place, 70% to 130% in the quarters of the last 12 with changes above 10%, OSFI confirmation) matched to the 2025 guideline. The square-root rule and the zero average error matched to an SOA solution. The weekly table was rebuilt. The simulation was repeated with separate code and random numbers on 40,000 paths: 0.70, 0.36 and 0.18, and a mean loss of 0.60 at 36% realized volatility.
- sources_checked: OSFI, Life Insurance Capital Adequacy Test (2025), sections 7.3.1 to 7.3.3, pp.154-157, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf; SOA, INV 201 curated past solutions (Version 2025-1), QFI QF Spring 2022 Q11(a), PDF p.129; QFI QF Fall 2020 Q6(c), PDF p.98, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf; Milliman, How effective is variable annuity guarantee hedging? (2016), pp.3, 5 and 8, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf; Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 6, Proposition 6.1, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf
- note: Hull (2021), the assigned text, is not freely available and was not opened. The hedging-error table and the $0.60 loss are our own simulation, reproduced but not published. LICAT applies the 70% to 130% range in each geographic region, a detail the page leaves out. The point about illiquid markets was judged by reasoning only.
