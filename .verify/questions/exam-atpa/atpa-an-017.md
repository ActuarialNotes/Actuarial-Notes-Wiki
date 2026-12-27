---
target: questions/exam-atpa/atpa-an-017.md
created: 2026-12-23
---

## [F-001] Dropping rows with a missing predictor doesn't always bias the model
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- severity: minor
- status: open
- locus: explanation, first paragraph
- claim: Dropping or naively filling these values biases the model.
- evidence: van Buuren, Flexible Imputation of Missing Data, section 2.7: when the chance of being missing doesn't depend on the outcome Y and the model is correct, complete-case regression coefficients are free of bias, and this covers some missing-not-at-random cases. Here the score is missing because of the score itself, so dropping the rows need not bias the coefficients. Section 1.3.3 supports the other half: mean imputation does distort them. The key is unaffected: option C still loses 12% of the file and leaves no way to price an applicant without a score.
- source_rank: 3
- proposed_action: Take out 'dropping or'.
- applied: true
- fingerprint: 253d61890fd7

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Took out 'dropping or', so the sentence speaks only of naive filling. Nothing else changed.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: solved from the stem before reading the key, answers agree; every option judged; classification and each treatment against the source; the edited explanation re-read
- sources_checked: van Buuren, Flexible Imputation of Missing Data, 2nd ed. (online), §1.2 MCAR, MAR, MNAR, sha256:db11c6ef06a0653928cd84a6aaf48929b064e7a1d27efbefb723e7cbe8ec4f45 — https://stefvanbuuren.name/fimd/sec-MCAR.html; van Buuren, Flexible Imputation of Missing Data, 2nd ed. (online), §1.3.3 mean imputation, §1.3.7 indicator method (keeps the full data, allows for systematic differences; can bias coefficients), sha256:cb82f987435cf0811a89c3a3f4b5b7a359edcc49cfb2d0c47a0f532d2218bdfe — https://stefvanbuuren.name/fimd/sec-simplesolutions.html; van Buuren, Flexible Imputation of Missing Data, 2nd ed. (online), §2.7 when complete cases give unbiased coefficients, sha256:5fb88589536e77f49ff0110f716951fd9f81ca4a5086feabda2852eaa8f92796 — https://stefvanbuuren.name/fimd/sec-when.html; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (CAS-hosted copy), §12.3 PDF p.517 (informative missingness), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.2 PDF p.48 (replace and add an error flag), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; SOA, ATPA syllabus and learning objectives, outcome 2(e): deletion, imputation, missing value flag, sha256:16d5e74841e90fdb61402248cb585dc8d7a3ceedbf678341478145a9e2fb4410 — https://www.soa.org/globalassets/assets/files/edu/2022/2022-01-atpa-learning-objectives.pdf
- note: E is the only option that both classifies correctly and keeps the rows. The indicator method has critics (van Buuren 1.3.7), so confidence is medium.
