---
id: "cp321-ghfva-2020f-q2acd"
exam: "Exam CP-321"
originally_exam: "Exam GHFVA"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Data+Quality
  - Concepts/Long-Term+Care+Insurance
points: 4
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:80269fc4536f075d7169b9b3e75effe6826430f7025774ba67300d66f622d18b
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 89-89, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 137-139, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO3 Q13 and LO3 A13, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfva-2020f-q2acd.md
---

You are a Long-Term Care (LTC) actuary for an insurance company.

## Part a (1 point)

Describe data sources and considerations for creating an LTC claim continuance table.

### Explanation

- Different tables may be used for different purposes – reserve basis, experience analysis, management reporting
- Continuance table probabilities may vary by factors such as gender, age, and benefit period
- May be based on published industry data. Consider whether industry data is applicable to your own block.
- SOA published Wilkins tables for nursing homes based on national survey
- SOA publishes periodic reports of experience based on private LTC plan experience
- Experience for specific companies varies widely from population studies
- NAIC has not specified a table for stat use
- Claim termination rates for most companies decline over time
- Most LTC insurers use their own experience if credible. Consider whether your company's experience is credible.
- Regularly should compare actual experience to assumptions

### Examiner Report

Most candidates did well identifying both sources and considerations. Points were given for reasonable alternative answers.

## Part c (1 point)

Describe your ASOP 23 responsibilities regarding the review of data.

### Explanation

- The actuary should perform a review, unless, in the actuary's professional judgment, such review is not necessary or not practical.
- If no review is performed, the actuary should disclose this, the reason, and any limitation on the use of the actuarial work product.
- If no review is performed, the actuary should disclose this, the reason, and any limitation on the use of the actuarial work product.
- A reasonable effort to identify data values that are questionable or relationships that are significantly inconsistent.
- Consider comparing current with prior data for consistency.

### Examiner Report

In general, candidates had a good understanding of ASOP 23. However, candidates frequently listed the responsibilities when selecting data from ASOP 23 and not the responsibilities when reviewing data.

## Part d (2 points)

You will develop claim reserves for an LTC policy consisting of the following benefits:

- \$103,000 payable after 1 year of benefit eligibility
- \$103,000 payable after 2 years of benefit eligibility
- \$103,000 payable after 3 years of benefit eligibility

As of 12/31/2019:

- 100 policyholders first became eligible for benefits.
- You held a reserve of \$10,043,736 for these policyholders.
- The interest rate assumption was 3% per annum.
- The probability that a policyholder newly eligible for benefits would still be eligible for benefits after one year was 60%.

On 12/31/2020, 50 policyholders were still eligible for benefits.

Calculate the claim reserve at 12/31/2020 after the first benefit payment. Show your work.

### Explanation

Claims reserve per ORIGINAL policy at time 0

Present Value of Future Payments =

Vo(0) = B(1) \* c(0,1) \* v + B(2) \* c(0,2) \* v^2 + B(3) \* c(0,3) \* v^3

where B(t) is the benefit payable at time t, c(s, t) is the probability of remaining eligible for benefits from time s to time t, and v = 1 / (1 + i) i is the assumed interest rate.

Claims reserve per IN-FORCE policy at time 1 (based on initial assumptions)

Present Value of Future Payments =

Vi(1) = B(2) \* c(1,2) \* v + B(3) \* c(1,3) \* v^2

Claims reserve per ORIGINAL policy at time 1 (based on initial assumptions)

Present Value of Future Payments =

Vo(1) = Vi(1) \* c(0,1)

Formula for relationship between time 0 and time 1

Vo(0) = B(1) \* c(0,1) \* v + Vo(1) \* v

Solve for Vo(1)

| Time 0 reserve | \$ 10,043,736 | |
|---|---|---|
| n | 100 | number of policyholders at time 0 |
| i | 3% | |
| v | 0.971 | |
| Vo(0) | \$ 100,437 | |
| B(1) | \$ 103,000 | |
| c(0,1) | 60% | |
| Vo(1) = Vo(0) / v – B(1) \* c(0,1) | | |
| Vo(1) = | \$ 41,650 | |
| Time 1 reserve | \$ 4,165,048.08 | based on original 100 policies, and c(0,1) = 60% |
| Adjust for actual persistency | | |
| Actual experience differed from the assumption - only 50 policyholders remained eligible after 1 year. | | |
| Expected time 1 eligible policyholders | 60 | |
| Actual time 1 eligible policyholders | 50 | |
| Adjusted time 1 reserve | 4,165,048/60\*50 =\$3,470,873 | |

Or equivalently, solve for Vi(1)

| Vi(1) = Vo(0) /c(0,1) | |
|---|---|
| Vi(1) = | \$ 69,417 |
| Adjusted time 1 reserve | 69,417 \*50 = \$3,470,873 |

> [!note] Editor's note
> The formula should be $V_i(1) = V_o(1)/c(0,1)$, which is what the figures use: $41{,}650 / 0.6 = 69{,}417$.

### Examiner Report

Candidates generally struggled on this question. A common mistake was using 60% as the probability of remaining eligible for benefits for the second and third year. Some candidates confused the claim reserve per original policy with the claim reserve per in-force policy.
