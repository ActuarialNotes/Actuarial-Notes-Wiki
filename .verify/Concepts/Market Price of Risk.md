---
target: Concepts/Market Price of Risk.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Definition, change of Brownian motion and the risk-neutral long-run mean matched to the sources. The sign used for the short rate is the one in the SOA July 2026 solution, b minus sigma times lambda over a with a negative lambda. The SOA research report uses the opposite sign, which supports the warning on the page. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 7, equation (7.14), pp.284-285, sha256:2d96693eb19e6e0959f8df0d08fc07b916aca56ca5377ad5f3ee3f602503f0f6 — https://personal.ntu.edu.sg/nprivault/MA5182/martingale-pricing-hedging.pdf; SOA, INV 201 curated past solutions (Version 2025-1), PDF p.23, definition and calculation, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf; SOA, INV 201 July 2026 solutions, Question 4(a), pp.14-15, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf; SOA Research Institute, Understanding the Connection Between Real-World and Risk-Neutral Generators (2022), p.14 and footnote 6, sha256:1e9e1bbe7e266b4393d8078689462d73004836362b7a4991ec822545fcfee7fc — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/understanding-the-connection.pdf
- note: Hull (2021), the assigned text, is not freely available and was not opened. The argument that two assets with one source of risk share one market price of risk, and the option return example, were derived and not matched to a source passage.
