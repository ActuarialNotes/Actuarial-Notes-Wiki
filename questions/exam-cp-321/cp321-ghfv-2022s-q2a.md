---
id: "cp321-ghfv-2022s-q2a"
exam: "Exam CP-321"
originally_exam: "Exam GHFV"
topic: "In Course of Settlement Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/In+Course+of+Settlement+Reserve
  - Concepts/Claim+Reserve
points: 3
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:427d184bb33f9a01c1fffc5a7914bc80293dd82b7b7939f8ae2231443179d62e
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 83-83, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 125-126, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO3 Q9 and LO3 A9, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghfv-2022s-q2a.md
---

## Part a (3 points)

You are an actuarial manager at a Long Term Disability (LTD) insurer. You receive the following email from your direct report.

Hi, I was asked to help calculate the pending reserve for one of our members, age 40. We were informed of the claim one month after the end of the three-month elimination period. This member has a \$1000 monthly benefit payable for six months. I used our normal assumptions (interest rate at 4%, pending factor of 60%) and came up with a pending reserve of \$2747.27. Can you help review this to make sure I'm coming up with the correct answer?

(i) Critique the accuracy of your direct report's calculated pending reserve using your own estimate from the continuance table provided. Show your work.

| Claim Duration (months) | Age 40 at Claim |
|---|---|
| 0 | 1000 |
| 1 | 960 |
| 2 | 920 |
| 3 | 880 |
| 4 | 845 |
| 5 | 815 |
| 6 | 790 |
| 7 | 765 |
| 8 | 745 |
| 9 | 725 |
| 10 | 0 |

You receive a follow-up email from your direct report.

Hi, it turns out I had it backwards on when we were informed of the claim. Rather than one month after the end of the elimination period, it's supposed to be one month before the end of the elimination period. Sorry about that!

(ii) Evaluate how the pending reserves may change based on the follow-up email.

### Explanation

**(i)** For pending claims that have completed the elimination period, the claim reserve may be computed as the product of the pending factor and the sum of (a) the tabular reserve at the current claim distribution, and (b) the accumulated value of past claim payments that have not yet been made since the claim is not yet approved.

From the SOA's workbook, with benefit payments assumed to be made mid month and the claim at duration 4:

| Duration at payment (months) | Mid-month lives | Continuance | Interest | Benefit |
|---|---|---|---|---|
| 4.5 | 830.0 | 0.9822 | 0.9984 | \$1,000 |
| 5.5 | 802.5 | 0.9497 | 0.9951 | \$1,000 |
| 6.5 | 777.5 | 0.9201 | 0.9919 | \$1,000 |
| 7.5 | 755.0 | 0.8935 | 0.9886 | \$1,000 |
| 8.5 | 735.0 | 0.8698 | 0.9854 | \$1,000 |

| | |
|---|---|
| Tabular reserve at valuation date | \$4,578.79 |
| Accumulation of past benefits to valuation date | \$1,001.64 |
| Total reserve before applying the pending factor | \$5,580.42 |
| Pending factor | 60% |
| Estimated pending reserve | **\$3,348.25** |

The estimated pending reserve at valuation date is larger than pending reserve that was held, the pending factor needs to be increased.

**(ii)** For pending claims that are still in the elimination period, the claim reserve may be computed as the product of the pending factor and the tabular claim reserve at the end of the elimination period.

The correction means that the pending reserve comes down, as there are not yet any accumulated claims to pay out.

| Duration at payment (months) | Mid-month lives | Continuance | Interest | Benefit | APV |
|---|---|---|---|---|---|
| 3.5 | 862.5 | 0.9801 | 0.9984 | \$1,000 | \$978.51 |
| 4.5 | 830.0 | 0.9432 | 0.9951 | \$1,000 | \$938.57 |
| 5.5 | 802.5 | 0.9119 | 0.9919 | \$1,000 | \$904.51 |
| 6.5 | 777.5 | 0.8835 | 0.9886 | \$1,000 | \$873.47 |
| 7.5 | 755.0 | 0.8580 | 0.9854 | \$1,000 | \$845.43 |
| 8.5 | 735.0 | 0.8352 | 0.9822 | \$1,000 | \$820.35 |

Pending reserve = \$5,360.84 × 60% = **\$3,216.51**. The pending reserve would decrease as the benefit payments would be discounted further back in time.

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A9*.

> [!note] Editor's note
> In (i), the pending factor doesn't need to change. The direct report's \$2,747.27 is 60% of the tabular reserve of \$4,578.79, so the 60% is already applied. What is missing is the past month's payment, 60% of \$1,001.64, which brings the reserve to \$3,348.25.

### Examiner Report

Part (i) was very well answered by most candidates. Where most candidates went wrong, they didn't assume payments occurred mid-point. Points were still provided if their assumptions for beginning or end of month were clearly stated. Some candidates forgot to provide critique on the analyst's results after performing the calculations. Some candidates did not properly use the continuance factors at time 4, but rather another time period. Some candidates confused the pending reserve with the tabular reserves.

For Part (ii), most candidates had a good understanding as to the impact this change would have on the pending reserve. Some candidates provided contradictory statements without explicitly stating the impact on the pending reserve.
