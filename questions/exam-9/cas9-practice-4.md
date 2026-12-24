---
id: "cas9-practice-4"
exam: "Exam 9"
topic: "Shapley Value"
learning_objective: "Financial Risk Management (FRM)"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/Shapley+Value
  - Concepts/Risk+Capital
  - Concepts/Correlation
  - Concepts/Insurance+Pricing
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5cb9d86a1cde44832d0083e4f103697f2aeba61953567d24372a0819315298b5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-9/cas9-practice-4.md
---

Given the following information:

| Territory | Expected Loss | Standard Deviation |
|---|---|---|
| Coastal | 500 | 1,000 |
| Inland | 275 | 200 |
| Mountain | 100 | 25 |

| Correlation | Coastal | Inland | Mountain |
|---|---|---|---|
| Coastal | 1.00 | 0.35 | 0.15 |
| Inland | 0.35 | 1.00 | 0.25 |
| Mountain | 0.15 | 0.25 | 1.00 |

| Cohort | Premium |
|---|---|
| Coastal & Inland | 1,046.57 |
| Coastal & Mountain | 851.01 |
| Inland & Mountain | 426.92 |

The insurance company prices using the standard deviation premium calculation principle with π= 0.25

Losses are assumed to be normally distributed.

## Part a (2.25 points)

Find the Shapley allocation of premium to each territory.

### Explanation

| Coastal territory | 734.68 |
|---|---|
| Inland territory | 310.13 |
| Mountain territory | 102.98 |

Calculate the standard deviation PCP for all combinations. (C=Coastal, I=Inland, M=Mountain)

|  | E[L] | SD | Premium |
|---|---|---|---|
| C | 500.00 | 1,000.00 | 750.00 |
| I | 275.00 | 200.00 | 325.00 |
| M | 100.00 | 25.00 | 106.25 |
| CI | 775.00 | 1,086.28 | 1,046.57 |
| CM | 600.00 | 1,004.05 | 851.01 |
| IM | 375.00 | 207.67 | 426.92 |
| CIM | 875.00 | 1,091.16 | 1,147.79 |

Allocate:

**Coastal**

|  | added to | \|s\| | weight | Premium |
|---|---|---|---|---|
| Coastal | Nothing | 0 | 0.3333333333 | 750.00 |
| Coastal | Inland | 1 | 0.1666666667 | 721.57 |
| Coastal | Mountain | 1 | 0.1666666667 | 744.76 |
| Coastal | Inland+Mountain | 2 | 0.3333333333 | 720.87 |

Coastal: 734.68

**Inland**

|  | added to | \|s\| | weight | Premium |
|---|---|---|---|---|
| Inland | Nothing | 0 | 0.3333333333 | 325.00 |
| Inland | Coastal | 1 | 0.1666666667 | 296.57 |
| Inland | Mountain | 1 | 0.1666666667 | 320.67 |
| Inland | Coastal+Mountain | 2 | 0.3333333333 | 296.78 |

Inland: 310.13

**Mountain**

|  | added to | \|s\| | weight | Premium |
|---|---|---|---|---|
| Mountain | Nothing | 0 | 0.3333333333 | 106.25 |
| Mountain | Coastal | 1 | 0.1666666667 | 101.01 |
| Mountain | Inland | 1 | 0.1666666667 | 101.92 |
| Mountain | Inland+Coastal | 2 | 0.3333333333 | 101.22 |

Mountain: 102.98

Check: 1,147.79

## Part b (0.5 points)

Briefly describe two desirable properties of the Shapley allocation.

### Explanation

It is additive

It is symmetric

It is homogenous if the cost function is homogenous

if the cost function is sub additive, then no undercut is satisfied

no capital is allocated to a risk with no variance

## Part c (0.25 points)

Briefly describe one drawback of the Shapley allocation.

### Explanation

Requires many calculations. 2^n marginal impacts

If a unit is subdivided further into two new units (with their aggregate being identical to the original) then the allocations assigned to the other untis typically change. It is not decomposable.

### Examiner Report

Reference: Mildenhall, S. and Major, J., Pricing Insurance Risk: Theory and Practice. John Wiley & Sons, 2022 (pg 317-318)

Selection Criteria: Large point question

**Pitfalls/Mistakes**

Candidates did very well or very poorly on this question.

They scored either very low or very high on this question.

Of the candidates that scored high but not full credit, the most common mistake was a calculation error when calculating standard deviation.
