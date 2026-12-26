---
id: "f1ila-an-023"
exam: "Exam F1ILA"
topic: "Select and Ultimate Mortality"
learning_objective: "Principles of valuation - basic topics"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Select+and+Ultimate+Mortality
  - Concepts/Reserve
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:35ce4590d1b9126ed4252ee6cf4a3c5eb25585795888e08a6e5da7dfbf8cc6f6
  sources:
    - "Howard, CIA2014 mortality tables (CIA, 2022), section 4.3, sha256:31208251761d2a9499fd7f4dc83795b61a9177febd6f1747f61757b36862d72a — https://www.cia-ica.ca/publications/rp222040e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-023.md
---

The effect of underwriting on mortality in a set of life insurance data lasts for 20 policy years. An actuary builds a table from it with a select period of only 10 years. What is the likely result?

- A) The ultimate rates are too high, and reserves on policies past year 10 are too high
- B) The ultimate rates are too low, and reserves on much older policies are too low
- C) The ultimate rates are right, and only the select rates of the first ten years are wrong
- D) The select rates are too low, and reserves on new policies are too low
- E) The table is unbiased, and the only cost is that fewer data support each rate

## Explanation

The data in policy years 11 to 20 go into the ultimate rates. Those lives still have lower mortality because of their underwriting, so they pull the ultimate rates down. A policy past year 20 gets no such benefit. Its claims are understated, and so is its reserve. The answer is **B**.

**Why not the others**

- **(A)** The lives in years 11 to 20 are healthier than the truly ultimate group. They lower the rates.
- **(C)** The rates for the first ten years come from their own data and are the part that isn't affected.
- **(D)** For the same reason, the early select rates aren't biased by where the select period ends.
- **(E)** A shorter select period puts more data in the ultimate rates. Thin ultimate data is the cost of a select period that is too long.

Source: Howard, [*CIA2014 mortality tables*](https://www.cia-ica.ca/publications/rp222040e/) (CIA, 2022), section 4.3, on the choice of the select period.
