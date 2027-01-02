---
target: questions/exam-mas-i/masi-an-174.md
created: 2027-01-02
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T01:34Z/c0e9
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: solved from the stem first, A, B, D; hazard of C (0.002t) and E (3/(100 + t)) rederived
- sources_checked: Siegrist, Random, Distribution and Quantile Functions, Reliability, failure rate h = f/F^c; the exponential is characterized by a constant failure rate, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html; Siegrist, Random, The Weibull Distribution, shape 1 is the exponential, failure rate constant 1/b, sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f — https://www.randomservices.org/random/special/Weibull.html; CAS Exam MAS-I Tables, A.2.4.1 Pareto density and distribution function, PDF p.10 (f/S = α/(x + θ)), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf
