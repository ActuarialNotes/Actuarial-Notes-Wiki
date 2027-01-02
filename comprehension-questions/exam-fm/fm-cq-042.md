---
id: "fm-cq-042"
exam: "Financial Mathematics"
topic: "Effective Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Effective+Rate
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:54c87492e98bd4714fc4a64ea381e8cbe6838a45a5b98dfd9b1231037d2fd7b1
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), §2.2.3, PDF p.8, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
    - "Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus (SOA study note FM-23-05), PDF p.6, conversion to an effective annual rate, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-042.md
---

Bank X quotes 7% convertible semiannually and Bank Y quotes 6.9% convertible monthly. How are the two rates compared?

- A) By the quoted rates, 7% against 6.9%
- B) By the growth each one gives over a full year
- C) By the rates per period, 3.5% against 0.575%
- D) By the number of conversions, 2 against 12

## Explanation

Annual effective rates compare rates quoted with different frequencies. Each quoted rate is divided by its $m$ and compounded over the year, which gives the growth of a balance over a full year.

**Why not the others**

- **A** compares nominal rates with different conversion periods, which are not on the same footing.
- **C** compares a rate for half a year with a rate for a month.
- **D** looks at frequency alone and ignores the size of each rate.
