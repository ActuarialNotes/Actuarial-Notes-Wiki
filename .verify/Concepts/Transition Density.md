---
target: Concepts/Transition Density.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Vasicek mean, variance and limit, exact simulation, the Euler step, likelihood, and the chi-square density and regression problem for the Cox-Ingersoll-Ross model matched to the sources. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: SOA Research Institute, Calibrating Interest Rate Models (2023), sections 2 to 3.1, pp.11-14 and 20-21, sha256:a8f07c9529d77c6eaf08a4e1e38ed7ccf528f53f153f1b5e2cfbf3882d606dde — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/interest-rate-model-calibration-study.pdf; Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 17, equations (17.1)-(17.3), pp.610-611, sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf; SOA, INV 201 July 2026 solutions, Question 4(b), p.16, sha256:47693d9d238f42a08ff4d01d67d028c0b13f287adcff7992fb25df04bb04c4bf — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv201-solutions.pdf
- note: The words "scaled" and "noncentral" for the Cox-Ingersoll-Ross density go beyond the SOA solution, which says chi-square, and were checked by reasoning only.
