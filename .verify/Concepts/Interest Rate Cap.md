---
target: Concepts/Interest Rate Cap.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:40Z/6850
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. Both sources use the start of the period for the option's time and the payment date for discounting, as the page does. Cap less floor equals a payer swap was read in the arXiv paper. The claim that a cap is worth at least as much as a payer swaption was not found in a source; it follows because the holder of a cap can choose period by period. Every table and example figure was recomputed in code or by hand and matches.
- sources_checked: Haugh, Market Models lecture notes (Columbia, 2010), equation (3), p. 2, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — https://www.columbia.edu/~mh2078/market_models.pdf; Lesniewski, Interest Rate and Credit Models, Lecture 5 (Baruch, 2019), pp. 6-7, 25-26 and 73, equations (10) and (11), sha256:ed1cd78c926fef0e6d002d2fedfb47b3d4bbd9d984e35ed726d12cf772e7e99b — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture5_2019.pdf; Mahler and Ruckdeschel, arXiv 2606.20420, equation (23) p. 12 and Appendix A.1.3 pp. 33-34, sha256:3ed1a9e247a5d4251ef3d936ae12586cca7446c089897ae17be6863310cb77d5 — https://arxiv.org/pdf/2606.20420; NAIC Capital Markets Bureau, Developments in the Derivatives Markets with Respect to Hedging Costs and Practices in the U.S. Insurance Industry, pp. 3-4, surrenders, caps, floors and swaptions, sha256:d7522f61115d387ae3f2543ff03c339e7d7a97c04350e5d7e4ffd42c0aa9ae48 — https://content.naic.org/sites/default/files/naic_archive/1.pdf
