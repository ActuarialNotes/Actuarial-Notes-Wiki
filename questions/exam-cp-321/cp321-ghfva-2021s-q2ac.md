---
id: "cp321-ghfva-2021s-q2ac"
exam: "Exam CP-321"
originally_exam: "Exam GHFVA"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Reserve
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:60cf3cc14570f6ee2458efa7d7bba57f54bb3791a3ff907bbd575f36eb36921b
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 94-96, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 148-151, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfva-2021s-q2ac.md
---

You are the reserving actuary for Northern Insurance Company, a small Canadian insurance company offering long-term disability (LTD) group insurance.

## Part a (2 points)

Describe challenges you may face in the valuation of Northern Insurance Company's group and health business.

### Explanation

- Different lines of business
  - Group insurance encompasses employer group, association, creditor and special risk
  - Contract features, underwriting and claims experience, reporting systems, compensation and other expenses, benefit provisions and reinsurance will usually differ among these different lines.
- Benefit Variety
  - There is a wide variety of benefits and financial arrangements.
  - There is a wide variety of benefit types, contract provisions and rating practices.
- Customization
  - For groups beyond a certain size, contracts are usually the result of negotiation and thus involve customization to meet the client's specific needs.
  - This customization creates additional complexity in the valuation.
- Third party administrators
  - TPAs are common and their record-keeping and administration practices do not always meet the actuary's needs.
- Refund Accounting
  - Large groups are commonly subject to refund accounting, which adds an additional degree of complexity to the valuation work.
  - Because the actuary's valuation is prospective in nature, the liability for future experience rating refunds reflects the refund accounting rules or bases, and may not be simply equal to the group's surplus at the valuation date.
- Data
  - Reliable and consistent experience data are often scarce. There are often data issues affecting the valuation of group life and health plans.
- Liability Term Length Results in Individual (Seriatim) Reserving
  - While group contracts are traditionally of a short-term nature, the term of the liability for some of these coverages ("group business that behaves like individual business") would be determined on a seriatim basis and related to the ages or lifetimes of the individual participants, similar to individual insurance.
  - Group administration practices apply even to groups that, for valuation purposes, behave like individual business. As a result, policy data and valuation systems may not be readily available for the actuary's valuation purposes. Moreover, while the seriatim valuation basis of the future claims liability is well accepted for some coverage (e.g., paid-up life and creditor insurance), it is not common practice for others like association group business.
  - If refund accounting applies in such cases, the refund accounting rules may not include a future claim liability of this nature. This may complicate the actuary's valuation of the liability for future experience rating refunds.

### Examiner Report

The focus of the entire question was on the material from the CIA Educational Note – Valuation of Group Life and Health Policy Liabilities. Questions were based on different sections which tested the candidates understanding of valuation challenges, experience rating refunds, and reserve adequacy.

Many candidates were able to recall many of the list items below and provide a one or two line description.

The list below includes all of the acceptable points, however candidates only had to provide the text in bold and one of the subpoints to achieve full credit. Listing just the items in bold without any description was not sufficient.

## Part c (1 point)

Employer B has been a policyholder for several years. You are given the following information on Employer B's claim reserve development during 2020. Amounts are in thousands of dollars.

| Claim Duration | Reserve at 1 Jan 2020 | Actual Claim Payments | Valuation Interest Amount | Reserve at 31 Dec 2020 |
|---|---|---|---|---|
| 5+ | 300 | 50 | 10.0 | 260 |
| 4 | 140 | 25 | 4.6 | 130 |
| 3 | 180 | 20 | 6.4 | 160 |
| 2 | 230 | 50 | 7.2 | 190 |
| 1 | 300 | 65 | 9.4 | 240 |

Evaluate the adequacy of the claim reserves:

(i) For each individual claim duration.

(ii) For the lifetime of the policy.

Show your work and justify your answer.

### Explanation

The gain/loss for each claim duration and the total overall needs to be calculated.

**Gain (loss)= Reserve at 1/1 – Reserve at 12/31 – claim payments + valuation interest**

| Claim Duration | Reserve at 1 Jan 2020 | Actual Claim Payments | Valuation Interest | Reserve at 31 Dec 2020 | 2020 Gain (loss) |
|---|---|---|---|---|---|
| 5+ | 300 | 50 | 10.0 | 260 | 0.0 |
| 4 | 140 | 25 | 4.6 | 130 | -10.4 |
| 3 | 180 | 20 | 6.4 | 160 | 6.4 |
| 2 | 230 | 50 | 7.2 | 190 | -2.8 |
| 1 | \$300 | 65 | 9.4 | 240 | 4.4 |

2020 total gain for the Lifetime of the Policy = 0 – 10,400 + 6,400 – 2,800 + 4,400 = -\$2,400

(i) As long as the gain is equal to or greater than zero, the reserve is adequate.

Therefore, the reserve was adequate for durations 1, 3 and 5 but not adequate for durations 2 and 4 as determined by the losses during those durations.

(ii) The reserve was not adequate for the lifetime of the policy as determined by the \$2,400 loss overall. The overall gain (loss) is the sum of the individual gains and losses.

### Examiner Report

Candidates did very well with this question. Many were able to articulate the formula correctly and calculate the gains and losses of each duration and then calculate the sum of the gains and losses to understand the reserve adequacy over the lifetime of the policy.
