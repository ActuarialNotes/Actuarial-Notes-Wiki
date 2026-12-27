---
target: Concepts/Local Volatility.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Dupire's formula without dividends, the density of the stock price and the finite differences matched to Privault. Sticky strike, sticky delta and the rise of a fixed strike's implied volatility when the stock falls matched to the SOA solution. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 9, Lemma 9.1, Proposition 9.2, equations (9.10)-(9.18), section 9.3, sha256:a08fa096cd4981de41f3012025a3f9c64b4cdbfe128338d6d19710b7cb2caed1 — https://personal.ntu.edu.sg/nprivault/MA5182/volatility-estimation.pdf; SOA, INV 201 curated past solutions (Version 2025-1), QFI QF Fall 2021 Q11(b), PDF pp.115-116, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf; SOA, INV 201 July 2026 solutions, Question 4(c), p.16, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf
- note: Hull (2021), the assigned text, is not freely available and was not opened. The SOA solution states the local volatility rule for a rising stock and a falling implied volatility; the page gives the reverse case.
