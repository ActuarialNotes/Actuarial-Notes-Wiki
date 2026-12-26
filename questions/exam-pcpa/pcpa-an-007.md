---
id: "pcpa-an-007"
exam: "Exam PCPA"
topic: "Summary Statistics"
learning_objective: "Dealing with Data"
difficulty: medium
type: multiple-select
bloom: analyze
wiki_link:
  - Concepts/Summary+Statistics
  - Concepts/Missing+Data
  - Concepts/Statistical+Software
answer: "B, E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f37e3c885cf9c398dff05f1b266845bcdb16a1c27fa01f31052c6b1eb0a77a6f
  sources:
    - "McKinney, Python for Data Analysis, 3rd ed. (author's open edition), §5.3 Summarizing and Computing Descriptive Statistics (skipna True by default; describe), sha256:7dec934e5a9d7dec3119f081a19fd082f1affd5ceb765587e46b1d2b1aa61796 — https://wesmckinney.com/book/pandas-basics"
    - "pandas documentation, DataFrame.describe, describe excludes NaN; 25th, 50th, 75th percentiles, sha256:ed7b859394d549d28f5e5c6753a4f7943075dc3291ee75eb64dbfa6c45366980 — https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.describe.html"
    - "pandas documentation, DataFrame.count, count of non-NA cells, sha256:356b28abaec553c3680189887bde6f580002f91ad3ac32d008c24ccd4347f823 — https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.count.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-007.md
---

A personal auto data set has one row per policy. An actuary loads it into Python and runs `df.describe()`, rounded to one decimal place:

```
          loss  driver_age  veh_age
count  10000.0      9863.0  10000.0
mean     446.9        46.0      7.0
std     2610.5        15.4      6.7
min        0.0        17.0      0.0
25%        0.0        35.0      2.0
50%        0.0        46.0      5.0
75%        0.0        57.0     10.0
max    58835.0        94.0     25.0
```

`loss` is the policy's total loss for the year. Which conclusions does the output support?

Select every option that applies.

- A) The average loss of a policy that had a claim is about 447
- B) At least 75% of the policies had no loss
- C) The loss column contains an error, since its standard deviation is larger than its mean
- D) The driver age column is complete, since its minimum of 17 is a plausible age
- E) Driver age is missing for 137 policies

## Explanation
The answer is **B and E**.

- **A** is not supported. The mean of 446.9 is taken over all 10,000 policies, including those with no loss. The average for policies with a loss must be higher, and this output doesn't show it.
- **B** is supported. The 75th percentile of `loss` is 0 and no loss is negative, so at least three quarters of the values are 0.
- **C** is not supported. Most policies have no loss and a few have large ones, so a standard deviation several times the mean is what an insurer should expect.
- **D** is not supported. The minimum describes only the values that are present. Completeness is read from the count.
- **E** is supported. In pandas, `count` is the number of non-missing values, and 10,000 - 9,863 = 137.

**Reading:** McKinney, *Python for Data Analysis*, on descriptive statistics in pandas, which leave out missing values.
