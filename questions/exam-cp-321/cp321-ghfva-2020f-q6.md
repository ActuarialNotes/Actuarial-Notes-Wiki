---
id: "cp321-ghfva-2020f-q6"
exam: "Exam CP-321"
originally_exam: "Exam GHFVA"
topic: "Asset Adequacy Analysis"
learning_objective: "Asset Adequacy"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Asset+Adequacy+Analysis
  - Concepts/Cash+Flow+Testing
  - Concepts/Premium+Deficiency
  - Concepts/GAAP
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d23fa80ab1404cc05cfdebc71fd25bda66f9910646d9d0e34198867129e73d65
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 90-91, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 140-142, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO3 Q14 and LO3 A14, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfva-2020f-q6.md
---

You are a consulting actuary who works with a variety of clients on valuation and financial reporting projects.

## Part a (2 points)

(i) Define cash flow testing.

(ii) List the six risks identified by the National Association of Insurance Commissioners (NAIC) as being important to cash flow testing.

### Explanation

(i) Cash Flow Testing looks at both the assets and liability over a set period of time. Cash Flow testing is a way to evaluate the risk associated with the timing or amount of cash flows

(ii)

- Morbidity

- Mortality
- Lapse
- Asset credit quality
- Reinvestment
- Disintermediation

### Examiner Report

Most candidates had a general understanding of cash flow testing and provided a limited definition that allowed for partial credit. Only a few candidates were able to list all the risks identified by the NAIC as being important to cash flow testing. Although many candidates accurately identified morbidity, mortality and lapse, and were able to achieve partial credit.

## Part b (1 point)

You are the appointed actuary for a company that sells accident insurance. You do not have the staff to develop a full cash flow projection for this block, but you believe the conservatism in the policy reserve assumptions is more than adequate to handle moderately adverse deviations.

Describe asset adequacy analysis testing methods, other than cash flow testing, that you can apply.

### Explanation

Gross Premium Reserve Test

The actuary can demonstrate that the degree of conservatism in the reserves and other liabilities is so great that moderately adverse deviations in the actuarial assumptions are covered

The actuary can demonstrate that the product designs and/or investment strategies limit moderately adverse experience from happening.

Loss Ratio Method

### Examiner Report

Many candidates were able to fully list and describe the alternate asset adequacy analysis testing methods. Candidates typically were able to either achieve full credit on this part, or none at all.

## Part c (1 point)

You performed a year-end gross premium valuation on a client's projected future results for the in-force book. The results were as follows (in \$M):

| | \$M |
|---|---|
| Net Present Value (NPV) of Premiums | 121 |

| NPV of Claims | 109 |
| NPV of Premium Tax | 3 |
| NPV of Maintenance Expenses | 8 |
| NPV of Commissions | 22 |
| Current Statutory Reserves | 90 |

Evaluate whether a gross premium reserve is necessary. Show your work and justify your answer.

### Explanation

GPR=PV of Benefits & Expenses minus Current Reserve and Future Revenue

= (109 + 3 + 8 + 22) - (90 + 121) = 142 - 211 = **(69,000,000)**

GPR is negative so no GPR needed

### Examiner Report

This question was testing whether candidates knew the gross premium reserve (GPR) formula and could justify whether a GRP was required. Most candidates did not calculate the GPR correctly, but came to the correct conclusion that a GPR was not necessary. One of the more common errors was that candidates calculated +\$69M instead of -\$69M. Some candidates ignored the current statutory reserves in their calculations, but considered it in their justification for whether a GPR was necessary. Candidates received partial credit in these situations.

## Part d (3 points)

One of your clients sells an accident policy with the following assumptions:

- The deferrable initial costs of selling, underwriting, and issuing the policy were \$1,000.
- Premium is due at the beginning of each year.
- Projected lapse is 8% at each of the first 4 anniversaries and 100% at the 5th anniversary.
- Interest is 3% annually.

Calculate the projected value of the deferred acquisition cost (DAC) asset per original policy after 3 years, immediately prior to recognition of the premium payment. Show your work.

### Explanation

- The cost of selling, underwriting, and issuing the policy is deferrable as a DAC asset.
- DAC Formula = AV(deferrable Expenses) - AV(Net Expense Premium)
- Calculate sumproduct of persistency (0.920 a year) and discount (0.971 a year)

| Time t | Persistency | Discount | P * D |
|---|---|---|---|
| 0 | 1.000 | 1.000 | 1.000 |
| 1 | 0.920 | 0.971 | 0.893 |
| 2 | 0.846 | 0.943 | 0.798 |
| 3 | 0.779 | 0.915 | 0.713 |
| 4 | 0.716 | 0.888 | 0.637 |
| **Total** | | | **4.040** |

- Divide deferrable expenses by the sumproduct to get the net level expense premium. This is per year for 5 years and has present value equivalent to the deferrable expenses. \$1,000 / 4.040 = **247.52**
- After 3 years, immediately prior to recognition of the premium payment, there are 2 remaining net level expense premium amounts.
- Calculate PV of the remaining net level expense premium amounts and sum. Add them together - this is the prospective reserve "per surviving policy". 247.52 + 247.52 × 0.920 × 0.971 = **468.60**
- Convert to "per original policy" - this is the DAC asset at t=3 just prior to recognition of premium: 468.60 × 0.779 = **364.89**

### Examiner Report

This question was testing candidates understanding of DAC assets and their ability to calculate its value at a particular point in time. Most candidates had difficulty with this question and were unable to provide all the components necessary to achieve full credit. Many candidates correctly calculated the persistency and discount factors, and some were able to calculate the net level expense premium. A handful of candidates calculated the reserve on a "per surviving policy" basis, and a portion of these were adjusted to a "per original policy" basis. To receive full credit candidates need to show all the calculations and explain the steps.
