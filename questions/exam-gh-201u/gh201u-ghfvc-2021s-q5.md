---
id: "gh201u-ghfvc-2021s-q5"
exam: "Exam GH-201U"
originally_exam: "Exam GHFVC"
topic: "Medicaid"
learning_objective: "Government Programs"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Medicaid
points: 8
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:1f99c8ba4f9c2c71c84e7765a647b1f150977bea3631e5c3a1af6a6d8311d892
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfvc-2021s-q5.md
---

You are the Medicaid Actuary for a Managed Care Organization (MCO) operating in Snowy State.

Snowy State recently received approval for a §1115 waiver that allows their Medicaid program to remove Early and Periodic Screening, Diagnostic, and Treatment (EPSDT) eligibility for 19-20 year-olds. This will require rate cells to be structured differently than in the past.

## Part a (1 point)

Describe the EPSDT benefit and its purpose.

### Explanation

- Mandatory pediatric benefit unique to Medicaid enrollees under age 21 – Early and Periodic Screening, Diagnostic and Treatment –
- Covers services particularly important on an ongoing basis for children with disabilities (PT, personal care, DME) that often have service limits in private insurance
- Includes diagnostic services and treatment necessary to correct or ameliorate chlidren's acute and chronic physical and mental health conditions
- Conception of medical necessity is expansive to promote children's health development – service limits that typically apply to adults do not apply to children

### Examiner Report

Describe Medicaid program structure and benefits and evaluate pricing and filing

Calculate the impact of changing the structure of rate cells, while exploring waivers and EPSDT benefit

Candidates did poorly on this section. While most got partial credit for stating something about EPSDT very few hit these specific bullets.

## Part b (1 point)

Explain public policy reasons why this waiver approval necessitates a change in rate cells.

### Explanation

- Waivers must be budget neutral for the federal government
- Federal costs under a waiver must not exceed what federal costs would have been for that state without the waiver
- Budget neutrality is enforced by establishing a cap on federal funds under the waiver, putting the state at risk for increases in per member per month costs.
- Capitation rates must be actuarially sound

### Examiner Report

Candidates did poorly on this section. While most candidates gave actuarial/rating reasons for the change in rate cells few addressed the "public policy reasons".

## Part c (2 points)

The current and projected enrollment in the impacted rate cells is distributed as follows:

| Age range | Statewide member months | Your MCO share of member months |
|---|---|---|
| 16-18 | 6,000 | 30% |
| 19-20 | 2,000 | 35% |
| 21-25 | 4,000 | 25% |
| Total | 12,000 | |

Projected statewide medical costs per member per month (PMPM) are distributed by cohort as follows:

| Age range | Medical (excluding EPSDT) | EPSDT portion |
|---|---|---|
| 16-20 | \$ 181.42 | \$ 2.50 |
| 21-25 | 250.45 | - |

Snowy State's actuary is pricing to a 90% medical loss ratio (MLR).

- Medical costs PMPM excluding EPSDT for 16 to 18 year olds average \$172.35.
- EPSDT costs are uniform for 16 to 20 year olds.

Calculate the projected 19-25 year old statewide medical cost without EPSDT. Show your work.

### Explanation

Medical (Excluding EPSDT) for Age Range 16-20 = 181.42 = (6,000/8,000)\*172.35 + (2,000/8,000)\* Medical (Excluding EPPSDT Costs) for Age 19-20

208.63 Solved for Medical (Excluding EPSDT Costs for Age 19-20)

| Age Range Medical (Excluding EPSDT) | | MMOS | |
|---|---|---|---|
| 19-20 | 208.63 | | 2,000 |
| 21-25 | 250.45 | | 4,000 |

| 236.51 | Medical (Excluding EPSDT) Cost PMPM for Age 19-25 = SUMPRODUCT(Medical Cost, MMOS)/SUM(MMOS) for Age 19-25 |
|---|---|
| 6,000 | MMOS Age 19-25 |

1419060 Statewide Projected Medical Cost age 19-25 no EPSDT =Medical Cost (Excluding EPSDT) PMPM \* MMOS

### Examiner Report

Candidates generally did well on this section. They did not have to calculate the PMPM to get full credit since the question asks for "medical cost" and not necessarily a PMPM. There were several ways to calculate the correct answer. Partial credit was given if they at least calculated the 21-25 cost.

## Part d (2 points)

Calculate the total statewide composite PMPM, including EPSDT and non-benefit costs.

(i) (1 point) Before the waiver approval

(ii) (1 point) After the waiver approval

Show your work.

### Explanation

**Before Waiver Approval**

**Medical**

Cost PMPM =

Medical

Age range EPSDT portion Excluding

**(excluding EPSDT)**

EPSDT +

EPSDT

| | | | Portion | MMOS |
|---|---|---|---|---|
| 16-20 | \$181.42 | \$2.50 | \$183.92 | 8,000 |
| 21-25 | 250.45 | - | \$250.45 | 4,000 |

206.0966667 Claim Cost PMPM Including EPSDT Before Waiver Approval

90% Medical Loss Ratio 229.00 Expected Total Composite Cost PMPM = Claim Cost PMPM / Medical Loss Ratio (Before Waiver Approval)

**After Waiver Approval**

**Medical**

Cost PMPM =

Medical

Age range EPSDT portion Excluding

**(excluding EPSDT)**

EPSDT +

EPSDT

| | | | Portion | MMOS |
|---|---|---|---|---|
| 16-18 | \$172.35 | \$2.50 | \$174.85 | 6,000 |
| 19-25 | 236.51 | - | \$236.51 | 6,000 |

205.68 Claim Cost PMPM Including EPSDT Before Waiver Approval 90% Medical Loss Ratio 228.53 Expected Total Composite Cost PMPM = Claim Cost PMPM / Medical Loss Ratio (After Waiver Approval)

### Examiner Report

Candidates generally did well on this section. A common mistake was to forget to gross up the final answer for the LR of 90% (did not divide final answer by .9).

## Part e (2 points)

Calculate your MCO's statewide composite PMPM, including EPSDT and non-benefit costs.

(i) (1 point) Before the waiver approval

(ii) (1 point) After the waiver approval

Show your work.

### Explanation

**Before Waiver Approval**

**Medical**

Cost PMPM = MCO's

| | Medical | MMOS = |
|---|---|---|
| Age range | EPSDT portion Excluding | Statewide |

**(excluding EPSDT)**

| | | | EPSDT + | MMOS \* |
|---|---|---|---|---|
| | | | EPSDT | MCO's |
| | | | Portion | Share |
| 16-20 | \$181.42 | \$2.50 | \$183.92 | 2500 |
| 21-25 | 250.45 | - | \$250.45 | 1000 |

\$202.93 Claim Cost PMPM Including EPSDT Before Waiver Approval

90% Medical Loss Ratio 225.48 Expected MCO Composite Cost PMPM = Claim Cost PMPM / Medical Loss Ratio (Before Waiver Approval)

**After Waiver Approval**

**Medical**

Cost PMPM = MCO's

| | Medical | MMOS = |
|---|---|---|
| Age range | EPSDT portion Excluding | Statewide |

**(excluding EPSDT)**

| | | | EPSDT + | MMOS \* |
|---|---|---|---|---|
| | | | EPSDT | MCO's |
| | | | Portion | Share |
| 16-18 | \$172.35 | \$2.50 | \$174.85 | 1,800 |
| 19-25 | 236.51 | - | \$236.51 | 1,700 |

204.7991429 Claim Cost PMPM Including EPSDT Before Waiver Approval

90% Medical Loss Ratio 227.55 Expected MCO Composite Cost PMPM = Claim Cost PMPM / Medical Loss Ratio (After Waiver Approval)

### Examiner Report

Candidates generally did well on this section. A common mistake was to forget to gross up the final answer for the LR of 90% (did not divide final answer by .9). Another common error was using the wrong population distribution.
