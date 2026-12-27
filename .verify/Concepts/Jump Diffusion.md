---
target: Concepts/Jump Diffusion.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Model, jump-size distribution, incompleteness, drift between jumps and the diversification argument matched to the sources. Merton's series on the page was compared with Proposition 21.4, where the adjustment sits in the rate and here it sits in the stock price; both give the same price. The price, the table of terms and all six implied volatilities were recomputed.
- sources_checked: Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 21, sections 21.2 and 21.3, Propositions 21.4 and 21.5, sha256:0256e0c9ac9051beb679f82263733ba235d8cde587e732cc51272df885217ffb — https://personal.ntu.edu.sg/nprivault/MA5182/pricing-hedging-jump-models.pdf; Kohn, PDE for Finance (2011), Section 8, PDF pp.4-8, sha256:d554877a1fbd61477685fcac77fe68d585e3788c4c89e83e6cbad2a4bbe99c49 — https://math.nyu.edu/~kohn/pde.finance/2011/section8.pdf; Lee, Implied Volatility: Statics, Dynamics, and Probabilistic Interpretation (2002), pp.11-15, sha256:c6fbf9bf1bbc7325da4b68af11eb53c8174a1367ac1a220c9fb3b10b277e7e28 — https://math.uchicago.edu/~rogerlee/impvol.pdf
- note: Hull (2021), the assigned text, is not freely available and was not opened. The implied volatility table is our own calculation. Lee supports the flattening of the skew with maturity in general.
