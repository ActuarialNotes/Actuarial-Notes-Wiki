---
id: "masi-an-124"
exam: "Exam MAS-I"
topic: "QQ Plot"
learning_objective: "Extended Linear Models"
difficulty: medium
type: matching
bloom: analyze
wiki_link:
  - Concepts/QQ+Plot
  - Concepts/Deviance+Residual
  - Concepts/Model+Fit
answer: "1B 2D 3A 4E 5C"
points: 5
verification:
  status: stale
  confidence: null
  last_checked: 2026-10-10
  last_checked_by: agent:validate-v1
  content_hash: sha256:2a86aeb64d4a7d79d9aefcbe890ec3c2126f0caa9a7eb89ca133886b00a19e26
  sources:
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.21.2 Data Have Short Tails (first few points above the fitted line, last few below), sha256:9cb4290bbb8df4d5770b7cc4780ea9d085e1e1b3f1dd5df902d0179ac2231d51 — https://www.itl.nist.gov/div898/handbook/eda/section3/normprp2.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.21.3 Data Have Long Tails (first few points below the fitted line, last few above), sha256:9e1d61f9f67ca884c116bb4f3aae6fadadf4c1437309e14c5337fdb1de906907 — https://www.itl.nist.gov/div898/handbook/eda/section3/normprp3.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.21.4 Data Are Skewed Right (quadratic pattern; left skew the mirror image), sha256:c46a60850a78b0125fab63f3fe02cdc1a27df1077315aa3ff8007290fcbdda08 — https://www.itl.nist.gov/div898/handbook/eda/section3/normprp4.htm"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (rank 3 for MAS-I), §6.3.1, PDF pp.78-79 (q-q plot of deviance residuals: theoretical quantiles on x, sample on y; right-most points above the line = more skewed than the assumed distribution; inverse Gaussian as the next try for a gamma model), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C 'Extended Linear Models' tasks 1-9 (PDF p.5); Complete Text References: Dobson & Barnett Ch 1-9, Hogg 9.1-9.6, James et al. Ch 1-7 as limited, Larsen (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-124.md
---

Five severity GLMs are each checked with a QQ plot of their deviance residuals. In every plot the **sample** quantiles are on the vertical axis, the theoretical quantiles on the horizontal axis, and a straight reference line is drawn. Match each description to the conclusion it supports. An option may be used more than once or not at all.

## Items
1. The lowest points fall below the reference line, the highest points rise above it, and the middle follows the line.
2. The lowest points lie on the reference line; the highest points rise well above it.
3. The points follow the reference line closely from end to end, with small random wiggles.
4. The highest points lie on the reference line; the lowest points fall well below it.
5. The lowest points sit above the reference line, the highest points sit below it, and the middle follows the line.

## Matches
- A) Residuals consistent with the assumed distribution
- B) Heavier tails than assumed at both ends
- C) Lighter tails than assumed at both ends
- D) Right tail heavier than assumed (more right-skewed)
- E) Left tail heavier than assumed (more left-skewed)

## Explanation
**Item 1: B.** At the low end the sample quantiles are *more negative* than the theoretical ones, and at the high end *more positive*: the residuals are spread further out in both directions than the assumed distribution allows, so both tails are heavier. **C** reverses the reading, and **D**/**E** each describe only one end.

**Item 2: D.** Only the upper end departs, and upward: the largest residuals are larger than the model expects. The claims are more right-skewed than the assumed distribution captures (for a gamma model, an inverse Gaussian is the natural next try). **B** would need the lower end to bend down as well.

**Item 3: A.** Sample and theoretical quantiles agree throughout, which is what a QQ plot of deviance residuals from a correctly specified continuous model should look like. Small wiggles are sampling noise, not a systematic departure.

**Item 4: E.** Only the lower end departs: the smallest residuals are more negative than the model expects, so the left tail is heavier than assumed. Reading "below the line" as "lighter" (**C**) forgets that, at the lower end, below the line means *further* from the centre.

**Item 5: C.** Both ends are pulled toward the centre: the extreme residuals are less extreme than the assumed distribution predicts, so both tails are lighter (shorter). This is the mirror image of item 1, and the two are told apart only by the *direction* of the departure at each end — both can bend the middle into an S-like shape.
