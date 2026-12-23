---
target: Concepts/Option Price Bounds.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: European and American bounds, no early exercise of the call, the American put argument and the maturity comparison matched to the sources. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 7, Exercise 7.6, sha256:2d96693eb19e6e0959f8df0d08fc07b916aca56ca5377ad5f3ee3f602503f0f6 — https://personal.ntu.edu.sg/nprivault/MA5182/martingale-pricing-hedging.pdf; SOA, INV 201 July 2026 solutions, Question 2, pp.6-9, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf; Lorig, An Introduction to Financial Derivatives, open lecture notes (2026), sections 2.9 and 2.11, pp.32-34, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355; Čudina, University of Texas M339D Lecture 14, sections 14.2 to 14.4, sha256:45ece2e29e7ebba14e3e68894f97ddc60d2dafe7067c87ef0c3bff9e085247c6 — https://web.ma.utexas.edu/users/mcudina/m339d-lecture-14-bounds-bull-spreads.pdf
- note: The upper bound on the difference between two call prices was derived from the capped payoff of a call spread (Čudina) and the comparison rule (Lorig); the discounted form is not printed in either.
