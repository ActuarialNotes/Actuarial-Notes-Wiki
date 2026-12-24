---
target: Concepts/Static Hedging.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Static and dynamic hedging pros and cons, matching a payoff made of straight lines with vanilla options, and the continuous form with the second derivative matched to the sources. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: SOA, INV 201 curated past solutions (Version 2025-1), QFI QF Fall 2020 Q6(a) and (c), PDF pp.97-98, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf; Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 9, Lemma 9.3, p.379, sha256:a08fa096cd4981de41f3012025a3f9c64b4cdbfe128338d6d19710b7cb2caed1 — https://personal.ntu.edu.sg/nprivault/MA5182/volatility-estimation.pdf; Lorig, An Introduction to Financial Derivatives, open lecture notes (2026), Chapter 11, pp.149-151, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355
- note: Hull (2021), the assigned text, is not freely available and was not opened. The slope rule for the number of options, the cash-or-nothing approximation and the up-and-out match at maturity were checked by comparing payoffs and not matched to a source passage.
