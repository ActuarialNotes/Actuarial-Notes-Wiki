---
id: "gi301-giadv-2022f-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Types+of+Reinsurance
  - Concepts/Layer+of+Insurance
  - Concepts/Clash+Cover
points: 4
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d73112f7ff3b33478fe17c45bf7adbe139cf18e103bdb0337f45b54593daa8af
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022f-q1.md
---

You are using exposure rating to price a workers compensation treaty. The treaty covers the layer 500,000 excess of 250,000. You are given the following:

| State | Expected Loss Ratio |
|---|---|
| X | 55% |
| Y | 65% |

| State | Hazard Group | Standard Premium |
|---|---|---|
| X | C | 200,000 |
| X | D | 180,000 |
| Y | C | 170,000 |
| Y | D | 230,000 |

You assume that the NCCI excess loss factor (ELF) curves can be approximated by an inverse power curve of the form $\mathrm{ELF}_{L}$ = a $L^{-b}$.

| NCCI ELF Curve Estimation Parameter | Hazard Group C | Hazard Group D |
|---|---|---|
| a | 8,000 | 1,200 |
| b | 1.00 | 0.75 |

## Part a (2.5 points)

Calculate the loss cost rate for the treaty.

### Explanation

1. Calculate the ELF at the bottom of the layer (250,000) and the top of the layer (750,000) for each state/hazard group using the NCCI ELF parameters for the appropriate hazard group.

2. Calculate the layer loss cost for each state/hazard group as the ELF difference (bottom of the layer minus top of the layer) times the standard premium for the state/hazard group times the expected loss ratio for the state.

3. Calculate the loss cost rate for the treaty as the total loss cost divided by the total standard premium. This equals 2.52%.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

## Part b (1 point)

Casualty per occurrence excess treaties are often separated into three categories.

Describe the characteristics of the following categories:

(i) Working Layer

(ii) Exposed Excess

(iii) Clash Cover

### Explanation

(i) Working Layer: Layer that regularly has claims over the experience period.

(ii) Exposed Excess: Layer likely to have a small number of claims over the experience period.

(iii) Clash Cover: Layer may have only a few claims, or no claims over the experience period.

### Examiner Report

The model solution is an example of a full credit solution.

## Part c (0.5 points)

Compare the use of experience rating in pricing treaties in the three categories.

### Explanation

(i) Working Layer: Experience rating is generally used and is likely to give a rate representative of the risk.

(ii) Exposed Excess: Experience rating is of limited usefulness.

(iii) Clash Cover: Experience rating is generally not useful.

### Examiner Report

The model solution is an example of a full credit solution.
