---
id: "atpa-an-017"
exam: "Exam ATPA"
topic: "Missing Data"
learning_objective: "Working with Data"
difficulty: hard
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Missing+Data
answer: "E"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:62334911bfe4be0419dcaad1c4754af8585d953bd8be8d9a1448a359eedce231
  sources:
    - "van Buuren, Flexible Imputation of Missing Data, 2nd ed. (online), §1.2 MCAR, MAR, MNAR, sha256:db11c6ef06a0653928cd84a6aaf48929b064e7a1d27efbefb723e7cbe8ec4f45 — https://stefvanbuuren.name/fimd/sec-MCAR.html"
    - "van Buuren, Flexible Imputation of Missing Data, 2nd ed. (online), §1.3.3 mean imputation, §1.3.7 indicator method (keeps the full data, allows for systematic differences; can bias coefficients), sha256:cb82f987435cf0811a89c3a3f4b5b7a359edcc49cfb2d0c47a0f532d2218bdfe — https://stefvanbuuren.name/fimd/sec-simplesolutions.html"
    - "van Buuren, Flexible Imputation of Missing Data, 2nd ed. (online), §2.7 when complete cases give unbiased coefficients, sha256:5fb88589536e77f49ff0110f716951fd9f81ca4a5086feabda2852eaa8f92796 — https://stefvanbuuren.name/fimd/sec-when.html"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (CAS-hosted copy), §12.3 PDF p.517 (informative missingness), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.2 PDF p.48 (replace and add an error flag), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "SOA, ATPA syllabus and learning objectives, outcome 2(e): deletion, imputation, missing value flag, sha256:16d5e74841e90fdb61402248cb585dc8d7a3ceedbf678341478145a9e2fb4410 — https://www.soa.org/globalassets/assets/files/edu/2022/2022-01-atpa-learning-objectives.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-atpa/atpa-an-017.md
---

In an application file for a personal lines frequency model, a financial-responsibility score is missing for 12% of applicants. Underwriting notes say that applicants with poor scores often decline to provide one. Which classification of the missing values, and which treatment, is most appropriate?

- A) Missing completely at random; drop the rows with a missing score.
- B) Missing at random; impute the median score from the other variables, with no indicator.
- C) Missing not at random; drop the rows, since any imputed score would be invented.
- D) Missing completely at random; impute the mean score and proceed.
- E) Missing not at random; keep the rows, impute, and add a missing-value indicator.

## Explanation

The chance of a score being missing depends on the score itself, since applicants with poor scores decline to give one. That is missing not at random (MNAR), and naively filling these values biases the model. Keeping the rows with an imputed value **and** a missing-value indicator lets the model estimate the effect of missingness, which here is likely to carry higher risk. The treatment must be stated in the report and applied in exactly the same way when scoring new business. The answer is **E**.

**Why not the others**

- **A** and **D** call the data MCAR, which would require missingness to be unrelated to anything. The underwriting notes say it is related to the score.
- **B** calls the data MAR, where missingness depends only on other observed variables, and imputes without an indicator, so the model cannot see that a missing score is itself a signal.
- **C** classifies correctly but drops the rows, removing a group that is riskier than average and leaving the model unable to price applicants who give no score.
