---
target: questions/exam-pcpa/pcpa-an-009.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: solved from the stem before reading the key, answers agree; every option judged; the page's code run in pandas 3.0.5: 8 rows, exposure 7.0, frequency 6/4.0 = 1.50
- sources_checked: pandas documentation, DataFrame.merge, how='left' keeps every key of the left frame, sha256:33aaebc0a75532d2caca32ddc8fb41c679f4f662b7d7e0a1fe787a727ed732b3 — https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html; McKinney, Python for Data Analysis, 3rd ed. (author's open edition), §8.2 Database-Style DataFrame Joins, Table 8.1 and many-to-many merges, sha256:82e08312c6b091636e4fb62af050fdb40dfd4e0a4a9f77a6c742937295dcabdc — https://wesmckinney.com/book/data-wrangling; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.1 PDF p.46 (aggregate claims to the policy before merging; double counting), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
