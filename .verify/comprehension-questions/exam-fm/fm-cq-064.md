---
target: comprehension-questions/exam-fm/fm-cq-064.md
created: 2027-01-02
---

## [F-001] A rise in percentage points is written as a percentage
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: nit
- status: open
- locus: explanation, second sentence
- claim: The explanation says the force "is 4% at time 0 and rises by 0.2% each year."
- evidence: With a force of 0.04 + 0.002t, the values at times 0 and 1 are 4.0% and 4.2%. That is a rise of 0.2 percentage points. A rise of 0.2% of the 4% would give 4.008%. The SOA notation document (PDF p.2) gives basis points as the unit for such changes, with 100 basis points equal to 1.00%.
- source_rank: 1
- proposed_action: Under $\delta_t = 0.04 + 0.002t$ the force is 4% at time 0 and rises by 0.2 percentage points each year.
- applied: true
- fingerprint: c2d4c1ab25c3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Corrected on 2 January 2027. The question was then answered again without the key, and the answer matches.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: answered without seeing the key: B, matches; each option classed as constant or varying; values of 0.04 + 0.002t recomputed; every wrong option checked; answered again after the correction without seeing the key: B, matches
- sources_checked: SOA, Notation and terminology used for Exam FM, Force of interest, constant and varying by time, PDF p.1, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf; Alghamdi, ACTU 371 Financial Mathematics, Chapter 1: Basic Interest Theory (King Saud University lecture slides), §1.6, force of interest is the constant ln(1+i) under compound interest, PDF p.77, sha256:c1ff75e7d6084925b8e82d79355521156f38159da0cae503e0af10c4a7381a99 — https://faculty.ksu.edu.sa/sites/default/files/ACTU371_CH1_MN2.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
