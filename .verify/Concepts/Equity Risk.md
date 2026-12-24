---
target: Concepts/Equity Risk.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Definition, the four LICAT factors, the joint equity and volatility shock, the guarantee as a survival-weighted put, futures delta hedging and basis risk matched to the sources. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: OSFI, Life Insurance Capital Adequacy Test (2025), sections 5.2 and 5.2.1, pp.110-111; section 7.2.2, p.150, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf; SOA, INV 201 March 2026 solutions, Question 7(b), p.27, sha256:e9bf394ca329d071b3a527a5fe3a79b81d6853d279c0ca36de62e6e3528e69cd — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-inv201-solution.pdf; Milliman, How effective is variable annuity guarantee hedging? (2016), pp.3 and 8, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf; Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 6, Propositions 6.1 and 6.4, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf
- note: The list under Ways to manage it, the indexed annuity comparison and the statement that volatility tends to rise when prices fall were not each matched to a source passage.
