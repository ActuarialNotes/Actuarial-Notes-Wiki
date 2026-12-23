---
id: "pcpa-an-009"
exam: "Exam PCPA"
topic: "Tidy Data"
learning_objective: "Dealing with Data"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Tidy+Data
  - Concepts/Table+Join
  - Concepts/Frequency
answer: "8|7|1.50"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c8ca9899c3c4bfee389da16dedc3f30e36cf07f1ea86a229b0c7fdb7a8d55861
  sources:
    - "pandas documentation, DataFrame.merge, how='left' keeps every key of the left frame, sha256:33aaebc0a75532d2caca32ddc8fb41c679f4f662b7d7e0a1fe787a727ed732b3 — https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html"
    - "McKinney, Python for Data Analysis, 3rd ed. (author's open edition), §8.2 Database-Style DataFrame Joins, Table 8.1 and many-to-many merges, sha256:82e08312c6b091636e4fb62af050fdb40dfd4e0a4a9f77a6c742937295dcabdc — https://wesmckinney.com/book/data-wrangling"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.1 PDF p.46 (aggregate claims to the policy before merging; double counting), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-009.md
---

An actuary joins a policy table to a claim table in Python. The policy table `policies` has one row per policy:

| policy | exposure |
| :--- | ---: |
| P1 | 1.0 |
| P2 | 0.5 |
| P3 | 1.0 |
| P4 | 1.0 |
| P5 | 0.5 |

The claim table `claims` has one row per claim. P1 has three claims, P3 has one, P4 has two, and P2 and P5 have none. The code is:

```python
m = policies.merge(claims, on="policy", how="left")
```

The joined table `m` has {{1}} rows, and its `exposure` column adds to {{2}}.

The actuary then does it correctly, counting the claims by policy before the join. The claim frequency per unit of exposure is {{3}}, to two decimal places.

## Explanation
A left join writes one row for every matching claim, and one row for a policy with no claims:

| Policy | Rows in `m` | Exposure in `m` |
| :--- | ---: | ---: |
| P1 | 3 | 3.0 |
| P2 | 1 | 0.5 |
| P3 | 1 | 1.0 |
| P4 | 2 | 2.0 |
| P5 | 1 | 0.5 |
| Total | **8** | **7.0** |

P1's exposure is counted three times and P4's twice, so the table no longer has one row per policy. Counting claims by policy first gives a claim table with at most one row per policy. The join then keeps 5 rows and the true exposure of 4.0:

$$
\text{Frequency} = \frac{6}{4.0} = \mathbf{1.50}
$$

**Common wrong entries**

- **5** rows assumes that a left join always returns as many rows as the left table. That holds only when the key is unique in the right table.
- **6** rows is an inner join, which drops P2 and P5.
- **4** for the exposure is the true total, not the sum of the joined column.
- **0.86** is 6/7.0, the frequency with the repeated exposure.
