---
id: "cas8-practice-5"
exam: "Exam 8"
topic: "Experience Rating"
learning_objective: "Excess, Deductible, and Individual Risk Rating"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/Experience+Rating
  - Concepts/Credibility
  - Concepts/Limited+Expected+Value
  - Concepts/Individual+Risk+Rating
points: 3.25
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:22f604f5b2d22453e27554c15638037c6ef9b632983e32adadedbd147e1e0b45
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-8/cas8-practice-5.md
---

An experience rating plan has the following parameters:

| Maximum Experience Modifier | 1.40 |
|---|---|
| Minumum Experience Modifier | 0.65 |
| Experience Modifier Complement to Credibility | 1.00 |
| Number of claims for full credibility | 20 |

Partial credibility uses square root rule Z = Sqrt (Expected # Claims / Full Credibility Standard)

Maximum Single Loss Limit: 50,000

The following distribution applies to this portfolio of risks:

| Loss Limit | Limited Average Severity |
|---|---|
| 25,000 | 24,469 |
| 50,000 | 46,004 |
| 100,000 | 78,916 |
| 500,000 | 160,734 |
| 1,000,000 | 176,940 |
| Unlimited | 184,309 |

Loss Factors to adjust Expected Losses

| Policy Year | LDF | Detrend |
|---|---|---|
| 2nd Prior | 1.350 | 0.8900 |
| 3rd Prior | 1.050 | 0.8396 |
| 4th Prior | 0.975 | 0.7921 |

A policy being experience rated has the following parameters:

| Policy Limit | 1,000,000 |
|---|---|
| Manual Premium | 500,000 |
| Expected Loss Ratio | 70% |
| Expected # Claims | 6 |

The experience modifier is based on the 3 years of reported losses shown below:

| Claim # | 2nd Prior | 3rd Prior | 4th Prior |
|---|---|---|---|
| 1 | 2,000 | 1,000 | 2,000 |
| 2 | 2,500 | 2,500 | 2,500 |
| 3 | 5,000 | 4,000 | 6,000 |
| 4 | 25,000 | 75,000 | 65,000 |
| 5 | 125,000 | 150,000 | 200,000 |

## Part a (2.75 points)

Determine the Standard Premium.

### Explanation

a. 1. Calculate Expected Limited Losses (1.25 points)

Expected Losses @ \$1Million Limit = 350,000 MP x ELR

| Excess loss factor | 0.74 |
|---|---|
| Expected Excess of \$50k w Pol Lim | 259,000 |
| Expected Limited = 1-Excess | 26.0% |

| Policy Period | (1) E (Losses ) | (2) Detrend | (3) 1/LDF | (4) Subtotal | (5) Ltd % | (6)=(4)\*(5) E(Limited) | E(Excess) |
|---|---|---|---|---|---|---|---|
| 2nd Prior | 350,000 | 0.8900 | 0.74074 | 230,741 | 0.26000 | 59,993 | 170,748 |
| 3rd Prior | 350,000 | 0.8396 | 0.95238 | 279,867 | 0.26000 | 72,765 | 207,101 |
| 4th Prior | 350,000 | 0.7921 | 1.02564 | 284,344 | 0.26000 | 73,929 | 210,414 |
| Total | 1,050,000 |  |  | 794,951 |  | 206,687 | 588,264 |

a. 2. Subject Losses Total = 302,500

**Reported Losses**

| Claim # | 2nd Prior | 3rd Prior | 4th Prior |
|---|---|---|---|
| 1 | 2,000 | 1,000 | 2,000 |
| 2 | 2,500 | 2,500 | 2,500 |
| 3 | 5,000 | 4,000 | 6,000 |
| 4 | 25,000 | 75,000 | 65,000 |
| 5 | 125,000 | 150,000 | 200,000 |
|  | 159,500 | 232,500 | 275,500 |

**50,000 Limited Losses**

| Claim # | 2nd Prior | 3rd Prior | 4th Prior |
|---|---|---|---|
| 1 | 2,000 | 1,000 | 2,000 |
| 2 | 2,500 | 2,500 | 2,500 |
| 3 | 5,000 | 4,000 | 6,000 |
| 4 | 25,000 | 50,000 | 50,000 |
| 5 | 50,000 | 50,000 | 50,000 |
|  | 84,500 | 107,500 | 110,500 |

a.3. Calc credibility, Emod and apply to Manual Premium

| Expected # Claims | 6 |
|---|---|
| Credibility = | 54.8% |

| Actual | 302,500 |  |
|---|---|---|
| Expected | 206,687 |  |
| Raw Mod | 1.4636 | 46.36% |
| Credibility | 0.548 | 0.548 |
| Complement | 1.000 | 0% |
| Experience Mod | 1.254 | 25.4% |
| Capped Experience Mod | 1.254 | 25.4% |

Standard Premium = Manual Premium x Emod = \$626,952

## Part b (0.5 points)

Briefly describe two changes that could improve the experience rating plan.

### Explanation

1. Credibility standards - 20 claims for full credibility is potentially too responsive

2. Credibility formula - using E / (E+K) is preferable. Cred reflects difference between risk types vs. overall process

3. Split plan- there is large loss propensity with this risk. Some weight to A_Excess vs. E_Excess may be more predictive and equitable

4. Higher MSL might be more equitable across portfolio. \$100k may be more appropriate.

### Examiner Report

Reference: Fisher, G., et al., Case Study for "Individual Risk Rating Study Note" (Excel file). Pg 5-8

Selection Criteria: This question presents a variation on the Case Study, which candidates have historically struggled with.

Pitfalls/Mistakes: Not detrend losses

Not cap actual losses correctly
