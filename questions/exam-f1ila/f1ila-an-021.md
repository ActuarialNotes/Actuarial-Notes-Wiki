---
id: "f1ila-an-021"
exam: "Exam F1ILA"
topic: "Select and Ultimate Mortality"
learning_objective: "Principles of valuation - basic topics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Select+and+Ultimate+Mortality
answer: "3.40"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:81cf198eedcdf27990b7e836766aa518cfd895e121d336e205c625e7514d4589
  sources:
    - "Howard, CIA2014 mortality tables (CIA, 2022), p. 6, sha256:31208251761d2a9499fd7f4dc83795b61a9177febd6f1747f61757b36862d72a — https://www.cia-ica.ca/publications/rp222040e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-021.md
---

A mortality table has a three-year select period. Rates per 1,000 are:

| Issue age $x$ | $q_{[x]}$ | $q_{[x]+1}$ | $q_{[x]+2}$ | $q_{x+3}$ | Attained age $x+3$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 44 | 0.5 | 0.8 | 1.2 | 1.9 | 47 |
| 45 | 0.6 | 0.9 | 1.3 | 2.1 | 48 |
| 46 | 0.6 | 1.0 | 1.5 | 2.3 | 49 |
| 47 | 0.7 | 1.1 | 1.6 | 2.6 | 50 |

A policyholder now aged 47 was underwritten and issued a policy at age 45. Calculate the probability that this person dies within the next two years. Give your answer per 1,000, to two decimal places.

## Explanation

The person is in the third select year, so the row for issue age 45 applies.

- In the next year the rate is $q_{[45]+2} = 1.3$ per 1,000.
- In the year after, the select period is over and the rate is $q_{48} = 2.1$ per 1,000.

$$
1 - (1 - 0.0013)(1 - 0.0021) = 0.003397
$$

The probability is **3.40 per 1,000**.

**Common wrong entries**

- **1.80** uses the row for issue age 47, as if the person had just been underwritten.
- **4.00** uses the ultimate rates at 47 and 48 for someone who is still in the select period at 47.

Source: Howard, [*CIA2014 mortality tables*](https://www.cia-ica.ca/publications/rp222040e/) (CIA, 2022), p. 6, for the notation and the structure of a select table. The rates are the solution's own.
