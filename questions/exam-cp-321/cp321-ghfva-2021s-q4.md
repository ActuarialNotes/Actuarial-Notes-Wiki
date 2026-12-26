---
id: "cp321-ghfva-2021s-q4"
exam: "Exam CP-321"
originally_exam: "Exam GHFVA"
topic: "Present Value of Amounts Not Yet Due"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Present+Value+of+Amounts+Not+Yet+Due
  - Concepts/Claim+Reserve
  - Concepts/Disability+Income+Insurance
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fd58ff60022867da350aa85169d485d6d5d3a847c99f86ef2c45ed66a16556a3
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 86-86, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 131-132, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfva-2021s-q4.md
---

You are a long-term disability (LTD) reserving actuary for Thunderball Corporation.

The SOA has taken this sitting's case study off its site.

## Part a (2 points)

List and describe common policy provisions that should be considered in LTD claim reserving.

### Explanation

- Cost of Living Adjustments (COLA) – COLA benefits increase the amount of claim payments for inflation.
- Partial and Residual Benefits – Benefits are paid at less than 100% of the monthly benefit if the claimant is able to work part-time during a period of disability.
- Survivor Benefits – Death benefit payment is paid to a beneficiary if the claimant dies while receiving benefits.
- Benefit Integration – Many LTD plans are integrated with benefits for social insurance or other benefits while on disability.
- Benefit limitations or exclusions – Many LTD benefits have a limited benefit period, such as two years, for some specified conditions.
- Waiver of Premiums – Some LTD benefits contain a provision that waives premiums if the insured is on claim or if a person's spouse has passed away.

### Examiner Report

For part (a), the question said 'list and describe'. Some candidates didn't describe the provisions they listed.

## Part b (3 points)

The SOA's solution takes two factors from Exhibit 4, each per \$1 of monthly benefit: 136.00 at age 35 and claim duration 48 months, and 135.35 at age 36 and claim duration 60 months.

Mary Smith is a female LTD claimant with a monthly benefit of \$3,000. To set the reserve for her policy, Thunderball Corporation uses the factors from Exhibit 4 of the case study.

Mary is age 35 and her claim duration is 48 months. The present value of Mary's next 12 monthly payments, discounted for interest and continuance probability, is \$34,465.

Calculate the probability that Mary will still be an active claimant in one year. Show your work.

### Explanation

Identify reserve factors to use from exhibit 4 (\$1 benefit)

F(35, 48): 136.00

F(36,60): 135.35

Scale the factors to Mary's benefit

F(35, 48): 136.00 x \$3,000 = \$408,000.00

F(36,60): 135.35 x \$3,000 = \$406,050.00

Set up formula relating the factors:

Age 35/48 factor = PV next 12 monthly payments + Age 36/60 factor x continuance x discounting

\$408,000.00 = \$34,465 + \$406,050.00 x continuance x discounting (1/1.05)

Continuance = 96.59%

### Examiner Report

Some candidates used the wrong exhibit for claim reserve factors while others didn't realize that looking at a duration 60 reserve would mean that the age of the claimant would then be 36. Other candidates ignored the given reserves, and instead tried to calculate reserves from scratch.
