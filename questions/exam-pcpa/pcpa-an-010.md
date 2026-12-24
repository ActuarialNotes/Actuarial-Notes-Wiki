---
id: "pcpa-an-010"
exam: "Exam PCPA"
topic: "Tidy Data"
learning_objective: "Dealing with Data"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Tidy+Data
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b50b3579498e62e8dc3eb35dfdf927342cca6574b5a25718cba80d043e098366
  sources:
    - "Wickham & Grolemund, R for Data Science, 1st ed. (authors' online edition), §12.2 three rules, §12.3 pivoting (one observation across several rows), §12.4 separate(), sha256:11cbff74baa595633b2d8bf8b99f41605a1c7c67e30887714e6e3873901e93af — https://r4ds.had.co.nz/tidy-data.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-010.md
---

An actuary imports a .csv file of experience by driver sex and age. Its first four rows are:

| sex_age | measure | value |
| :--- | :--- | ---: |
| F-25 | exposure | 410 |
| F-25 | claims | 37 |
| M-25 | exposure | 380 |
| M-25 | claims | 46 |

The actuary will fit a claim frequency model with sex and age as predictors and exposure as an offset. What must be done to make the data tidy for this model?

- A) Split `sex_age` into two columns, and leave `measure` and `value` as they are
- B) Turn `measure` into separate `exposure` and `claims` columns, and keep `sex_age` as one column
- C) Split `sex_age` into two columns, and turn `measure` into separate `exposure` and `claims` columns
- D) Split `sex_age` into two columns, and delete the rows that hold exposure
- E) Turn each value of `sex_age` into its own column, with one row for exposure and one for claims

## Explanation
In tidy data each variable is a column and each observation is a row. The model has four variables, sex, age, exposure and claims, and one observation is a combination of sex and age. The first four rows become two:

| sex | age | exposure | claims |
| :--- | ---: | ---: | ---: |
| F | 25 | 410 | 37 |
| M | 25 | 380 | 46 |

That takes both steps, so the answer is **C**.

**Why not the others**

- **A** leaves each observation spread over two rows, with exposures and claim counts mixed in one `value` column.
- **B** leaves two variables in one column. The model would treat "F-25" as a single category and could not estimate separate effects for sex and age.
- **D** puts one observation on each row by throwing away the exposure, which the offset needs.
- **E** puts the values of sex and age in the column headers, which makes the table wide and further from tidy.

**Reading:** Grolemund and Wickham, *R for Data Science*, on tidy data.
