---
id: "f1pc-an-004"
exam: "Exam F1PC"
topic: "Data Mining"
learning_objective: "Pricing – segmentation"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Data+Mining
  - Concepts/Decision+Tree
points: 3.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4de851d3ef65d87f0ea18b230e9afb540d5cf5244cbdce5bf7216eb163e591b5
  sources:
    - "James, Witten, Hastie and Tibshirani, An Introduction to Statistical Learning, 2nd ed. (2021), section 8.1.1, https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 183-185, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-004.md
---

An actuary fits a regression tree to homeowners claim frequency. Six bands of building age have equal exposure:

| Band | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Building age (years) | 0–5 | 6–10 | 11–20 | 21–30 | 31–50 | Over 50 |
| Claims per 1,000 houses | 30 | 32 | 34 | 48 | 50 | 52 |

The tree chooses the split into newer and older buildings that gives the smallest sum of squared differences from the two group means.

## Part a (2 points)

Calculate the sum of squared differences for a split after band 2 and for a split after band 3. State which one the tree prefers.

### Explanation

**After band 2.** The means are 31 for bands 1–2 and 46 for bands 3–6.

$$(1 + 1) + (144 + 4 + 16 + 36) = 202$$

**After band 3.** The means are 32 for bands 1–3 and 50 for bands 4–6.

$$(4 + 0 + 4) + (4 + 0 + 4) = 16$$

The tree prefers the split after band 3, at a building age of 20 years, because its sum of squares is much smaller.

Source for the technique: James, Witten, Hastie and Tibshirani, *An Introduction to Statistical Learning*, section 8.1.1; Werner and Modlin, *Basic Ratemaking*, Chapter 10, pp. 183–185.

## Part b (1.5 points)

Describe how the actuary could use this result in a generalized linear model (GLM) for the same frequency, and one check to make first.

### Explanation

The split suggests grouping building age into two levels, up to 20 years and over 20 years, instead of six. The GLM then estimates the differential for the older group with the other rating variables in the model. The tree's own group means are not used as differentials, because they ignore the effect of correlated variables such as construction type and territory.

One acceptable check is to see whether the same split appears in data the tree did not use, such as a holdout sample or another year. Another is to ask whether there is a sensible reason for it, such as older wiring and plumbing.
