---
target: Concepts/Statistical Inference.md
created: 2026-12-23
---

## [F-001] Predictive example described a parameter
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: minor
- status: open
- locus: Table of forms, prediction row
- claim: The expected claim for a policy written next year is an example of prediction.
- evidence: Loss Data Analytics, model selection chapter, defines predictive inference as statements about new observations. An expected claim is a parameter, which estimation covers.
- source_rank: 3
- proposed_action: The example is now the claims of a policy written next year.
- applied: true
- fingerprint: 480ee8c853aa

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass. The example is now the claims of a policy written next year.

## [F-002] Three forms given as the whole list
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: nit
- status: open
- locus: Sentence above the table
- claim: A statistical inference takes one of three forms.
- evidence: Loss Data Analytics treats prediction as a type of inference as well, and the page says so further down.
- source_rank: 3
- proposed_action: The sentence now says there are three main forms.
- applied: true
- fingerprint: 76baf0f88c52

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass. The sentence now says there are three main forms.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence against its source; example recomputed (standard error 200, interval 4,808 to 5,592, test statistic 2.5); links
- sources_checked: Orloff and Bloom, Introduction to Statistics, 18.05 Class 10 prep, MIT OpenCourseWare (Spring 2022), pp.1-3, sha256:e410da384d1be284e55c35a8fc40547791ad67cbc84091a0f13ae00ab9b4810f — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class10-prep-a.pdf; NIST/SEMATECH e-Handbook 7.1.3, tests, sha256:7267707db04600e59d80dd2f9a10bcacd8014c6648ff800c1073d3a1e57ff704 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc13.htm; NIST/SEMATECH e-Handbook 7.1.4, intervals, sha256:c46b42028d5638f37399d3da235c7f0298f03582908e232de4d95c1afb743db1 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm; NIST/SEMATECH e-Handbook 7.1.5, tests and intervals, sha256:c47982140c2f157f45186de6e73c1feeca4bfa069dcda04e7ce65bbe2a388bb1 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm; Loss Data Analytics, model selection chapter, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html
- note: Read in full.
