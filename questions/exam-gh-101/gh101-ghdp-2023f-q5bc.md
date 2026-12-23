---
id: "gh101-ghdp-2023f-q5bc"
exam: "Exam GH-101"
originally_exam: "Exam GHDP"
topic: "Medical Cost Trend"
learning_objective: "Manual Rates"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Medical+Cost+Trend
  - Concepts/Pharmacy+Benefit
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0e17d18a44a434ba78a03241b108992dde202e80c7ea55fc29793fa3aa0e4b0d
  sources:
    - "SOA Exam GH 101 curated past questions, GHDP, Fall 2023, Q5bc, pp. 45-46, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf"
    - "SOA Exam GH 101 curated past solutions, GHDP, Fall 2023, Q5bc, pp. 59-61, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "SOA Exam GH 101 curated workbook, tabs LO2 Q15 and LO2 A15, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdp-2023f-q5bc.md
---

You are a health actuary at QRS Insurance working on pharmacy pricing. You are given:

- No change in membership or plan design
- Average Wholesale Price (AWP) will increase 10% from Year 1 to Year 2

| Cost Component | Tier | Year 1 | Year 2 |
|---|---|---|---|
| Contracted Discounts | Brands | AWP - 14% | AWP - 15% |
| | Generics | AWP - 70% | AWP - 73% |
| Dispensing Fee (per script) | Brands | \$1.00 | \$1.06 |
| | Generics | \$0.50 | \$0.53 |
| Administrative Fee (per script) | Brands | \$0.10 | \$0.11 |
| | Generics | \$0.10 | \$0.11 |
| Member cost share | Brands | 40% | 40% |
| | Generics | 10% | 10% |

Claims Experience Year 1

| Tier | Scripts | Average Cost per Script Paid by Member |
|---|---|---|
| Brands | 80,000 | \$60.00 |
| Generics | 400,000 | \$7.00 |

## Part b (3 points)

Calculate the change in QRS's cost from Year 1 to Year 2. Show your work.

### Explanation

In year 1 begin with the given cost share and back into AWP

In year 2 trend forward AWP and then calculate pieces needed to arrive at the incurred cost

Note that administrative fees are not included in drug cost amounts shown

**Brand**

| Year 1 | Year 2 | |
|---|---|---|
| \$60.00 | \$65.22 | Cost share |
| \$150.00 | \$163.05 | Allowed |
| \$149.00 | \$161.99 | Ing. Cost |
| \$173.26 | \$190.58 | AWP |
| 80,000 | 80,000 | Scripts |

| \$8,000 | \$8,800 | Admin |
|---|---|---|
| \$7,200,000 | \$7,826,601 | Inc claims |

**Generic**

| Year 1 | Year 2 | |
|---|---|---|
| \$7.00 | \$6.93 | Cost share |
| \$70.00 | \$69.34 | Allowed |
| \$69.50 | \$68.81 | Ing. Cost |
| \$231.67 | \$254.83 | AWP |
| 400,000 | 400,000 | Scripts |

| \$40,000 | \$44,000 | Admin |
|---|---|---|
| \$25,200,000 | \$24,960,600 | Inc claims |

| Year 1 | Year 2 | |
|---|---|---|
| \$32,448,000 | \$32,840,001 | Total combined cost |
| | \$392,001 | Cost difference |
| | 1.2% | % difference |

### Examiner Report

Candidates generally performed well although there were a few common mistakes. Candidates often assumed administrative fees needed to be removed from the total drug cost to arrive at Ingredient cost rather than keeping administrative fees outside of AWP. Some candidates treated the cost paid by member as either AWP or Total Drug cost. Some candidates did not remember to account for updated member cost sharing in Y2. Full credit was given for solutions on either a % or \$ difference basis. Partial credit was given whether it was on a total \$ basis or on a per script basis.

## Part c (2 points)

QRS is considering either changing the formulary design or implementing a pharmacy value-based insurance design to address rising premium costs.

(i) Describe how each change will address rising premium costs.

(ii) Identify circumstances when each change will be preferable for addressing rising claims costs.

### Explanation

(i) Formulary Design:

Formulary design, such as which drugs to cover and formulary tier placements can be made with intention of using cost sharing differentials to steer members to certain drugs, such as low cost generics.

**VBID:**

Increasing out of pocket costs can effectively limit access to or discourage utilization of certain drugs that are important in controlling or preventing chronic diseases or other medical illnesses. By implementing value based insurance design, it will selectively reduce cost sharing on drugs and treatments identified as high value. This will reduce overall drug cost in the long run by avoiding unnecessary costs of treating conditions as they worsen without proper drug therapy.

(ii) Formulary Design:

Formulary design may be more beneficial if data shows there are many members that are using brand name drugs when there are cheaper generic equivalents available.

**VBID:**

Value based insurance design would be preferable when you have a material population that is not adhering to drugs for chronic diseases, such as diabetes, high blood pressure and high cholesterol.

### Examiner Report

Candidate performance was mixed. Full credit was not given when candidates did not effectively distinguish the difference between formulary design and VBID, answering "what" are the changes instead of "how" these changes drive lower cost, or paraphrased (i) in part (ii) instead of articulating the specific circumstances to which the solutions in (i) apply.
