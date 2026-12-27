---
id: "cia-f2ret-2025f-q5"
exam: "Exam F2RET"
topic: "Defined Benefit Obligation"
learning_objective: "Accounting standards"
difficulty: hard
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Defined+Benefit+Obligation
  - Concepts/Duration
  - Concepts/Convexity
  - Concepts/Mortgage-Backed+Security
  - Concepts/Prepayment+Risk
points: 9
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:d5f623b7457fea27379d23caf6d2c44614f118da4cb99ddab3324fcc0d4ec722
  sources:
    - "CIA, FCIA Exam 2-RET, Fall 2025, question paper, pages 10-11, sha256:a03f13b82492e4bb51e4126e99ba130182af381fd33278f3d2db9bf14d40284d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/F2-2025-1-RET-EQ-EN-FR.pdf"
    - "CIA, FCIA Exam 2-RET, Fall 2025, sample solutions, page 9-10, sha256:bff31fc9a18f41c92e34fb8a3b356ccbb685988ecd8802a37a196108b54b6433 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/Fall%202025%20F2RET%20Exam%20Sample%20Solutions.pdf"
    - "Federal Reserve Bank of New York, Staff Report 674, Understanding Mortgage Spreads, section 2, sha256:915a587b23ef8db0ffd136e5d9d2cfb9a535a3583b694d2a608be85f988ba95b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr674.pdf"
    - "Freddie Mac, 2024 Form 10-K, page 76, Interest-Rate Risk, sha256:fbf240901eced310757472f6ddd7743303d8f391c87d5ac794108aa410c4d50e — https://www.freddiemac.com/investors/financials/pdf/10k_021325.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f2ret/cia-f2ret-2025f-q5.md
---

You are responsible for measuring the pension obligation of a defined benefit (DB) pension under accounting standard FASB 87 (US GAAP). Consider the following provisions regarding two pension plans:

| | DB plan A – average participant | DB plan B – average participant |
|---|---|---|
| Wage multiplier | 2.50% | 2.50% |
| Number of years already worked | 10 | 30 |
| Current annual wage | \$100,000 | \$250,000 |
| Annual discount rate | 4.50% | 4.50% |
| Expected number of years until retirement | 30 | 5 |
| Remaining expected lifetime | 45 | 25 |
| Annual growth rate in wages until retirement | 3.50% | 3.50% |

## Part a (3 points)

**(i)** (1 point) Describe and distinguish between the accumulated benefit obligation (ABO) and the projected benefit obligation (PBO) accounting measures. Please use the textbox in Brightspace to provide your answer.

**(ii)** (1 point) Calculate the differential between the PBO and the ABO for each of the above plans. Please use the "F2RET Q5aii" tab in the Excel answer sheet to provide your answer.

**(iii)** (1 point) Explain how the relative size of the PBO and ABO (as obtained in part (a)(ii)) can influence the sponsor's asset allocation decision for each of these plans. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** Projected Benefit Obligation (PBO) - The actuarial present value, at a given date, of all future pension benefits earned by employees up to that date, assuming future salary increases where benefits are based on final or career-average pay. Accrued Benefit Obligation (ABO) - The actuarial present value of all pension benefits earned by employees up to the measurement date, based on current salary levels (i.e., without projecting future salary increases). It reflects the value of benefits that employees would receive if the plan were terminated today, using only their service and current pay as of the measurement date. The PBO expands on the ABO as it assumes future salary increases while the ABO is based on current salary levels. Therefore the PBO is always greater than or equal to the ABO.

**(ii)**

| Plan A |  |  |  |
|---|---|---|---|
| PBO | 358900.8558 | difference |  |
| ABO | 127868.6265 | 231032.2293 | 0.6437215894 |

| Plan B |  |  |  |
|---|---|---|---|
| PBO | 2649782.737 | difference |  |
| ABO | 2231045.962 | 418736.7744 | 0.1580268331 |

**(iii)** The relative size of the PBO and ABO can influence the sponsor's asset allocation decision because if the ABO is relatively close to the PBO in size that means most of these benefits have already accrued and will need to be paid out in short order. Therefore, the plan likely requires an asset allocation that is less risky and more liquid as they will need the funds to meet benefit obligations very quickly. On the other hand, if the ABO is significantly less than the PBO this means benefits still have to accrue and there is room for more growth seeking assets.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In (ii), the pension is valued as if it were paid for 45 years (plan A) and 25 years (plan B) after retirement. The table gives these as the remaining expected lifetime. Counted from today, they leave 15 and 20 years of pension. The PBO less the ABO would then be about \$129,523 for plan A and \$367,334 for plan B.
> - In (iii), the gap between the PBO and the ABO isn't benefits still to accrue. Both measure service already given. The gap is the effect of future pay growth on that service, so plan A's obligation moves more with wages, which is the usual argument for some equity.

## Part b (3 points)

For the rest of the question, you will focus on DB plan B. Your actuarial student suggested that "DB plan B is exposed to changes in the yield curve, and duration alone is not appropriate to quantify this exposure. It has to be supplemented by the convexity measure."

**(i)** (0.5 points) Calculate the duration of the PBO for plan B. Please use the "F2RET Q5bi" tab in the Excel answer sheet to provide your answer.

**(ii)** (0.5 points) Approximate the percentage change in the PBO for plan B due to an increase of 0.5% in the level of interest rates. Please use the "F2RET Q5bii" tab in the Excel answer sheet to provide your answer.

**(iii)** (0.75 points) Critique your actuarial student's statement. Please use the textbox in Brightspace to provide your answer.

**(iv)** (0.5 points) Explain how the key rate duration measure is used to assess the yield curve risk of this plan. Please use the textbox in Brightspace to provide your answer.

**(v)** (0.75 points) Explain how to estimate the key rate duration of the plan. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

| PBO | 2649782.737 |  |
|---|---|---|
| PBO (1% lower) | 3090283.986 | 0.035 |
| PBO (1% higher) | 2285582.197 | 0.055 |

duration: 15.18429753

**(ii)**

| PBO | 2649782.737 |  |
|---|---|---|
| PBO (1% lower) | 3090283.986 | 0.035 |
| PBO (1% higher) | 2285582.197 | 0.055 |

duration · 15.18429753 · 15.18429753

% change in PBO (inc+0.5%) · 0.07592148764 · 0.07592148764

**(iii)** This student's statement is accurate because convexity should be taken into account when focusing on changes in the yield curve. While duration can be used for parallel shifts, the convexity would be used to take into account the actual shape of the curve.

**(iv)** Key rate durations are calculated for different time horizons on the yield curve. They can be used to match duration all along the curve to help protect against non-parallel shifts of the yield curve rather than using effective duration which assumes parallel shifts in the yield curve.

**(v)** The key rate durations of the plan can be estimated by segmenting the yield curve into different sections and calculating the duration of changes to the liabilities for obligations that are expected to fall in that time period. The sum of key rate durations is equal to the effective duration.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In (ii), the sign is wrong. A rise of 0.5% in interest rates lowers the PBO, so the change is about -15.18 × 0.5% = -7.6%.
> - In (iii), convexity doesn't capture the shape of the yield curve. It improves the estimate for a large change that is the same at every maturity. The student is right that duration alone isn't enough, but a change in the curve's shape needs key rate durations.
> - The duration of 15.18 also rests on the 25 years of payments used in part (a). With 20 years of payments it is about 13.52.

## Part c (3 points)

Looking at the above results, your actuarial student continues with the following suggestion: "Given the duration profile of DB plan B, the sponsors shall consider allocating to mortgage-backed securities (MBS) rather than traditional fixed income securities."

Please use the textbox in Brightspace to provide your answers to the following questions:

**(i)** (0.5 points) Describe volatility risk and explain why the allocation to MBS would expose the sponsors to this risk.

**(ii)** (1.5 points) Describe prepayment risk and explain how this risk applies to the MBS allocation and why it is problematic to the plan sponsors.

**(iii)** (1 point) Outline and explain one risk measure that is used to assess the plan's exposure to volatility risk and one to assess the prepayment risk.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** No solutions deemed sufficient were available.

**(ii)** No solutions deemed sufficient were available.

**(iii)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

An MBS passes on the payments of a pool of mortgages. The borrowers can usually repay early, so the investor has in effect sold them an option.

**(i) Volatility risk** is the risk that a change in the volatility of interest rates changes a security's value.

- Higher volatility makes the borrowers' option to repay worth more.
- An MBS is worth a bond without that option, less the option. Its price therefore falls when volatility rises, even if the level of rates is the same.
- The pension liability has no such option, so nothing on the other side offsets the loss.

**(ii) Prepayment risk** is the risk that borrowers repay sooner than expected.

- They do this mostly when rates fall, because they can refinance at a lower rate. The fund gets its principal back early and must reinvest at the lower rate.
- When rates rise, borrowers repay more slowly, and the fund is left with a low rate for longer. This is called extension risk.
- For plan B it works in the wrong direction both ways. When rates fall, the PBO rises by a lot because its duration is long, while the MBS gains little and its duration shortens. When rates rise, the MBS lengthens and loses more.
- The student's suggestion is therefore weak. Long bonds without an early repayment option match the liability better.

**(iii) Measures**

- **Volatility risk: vega**, also called volatility duration. It is the change in price for a one-point change in the volatility of interest rates, with the level of rates and the spread held constant.
- **Prepayment risk: prepayment duration.** It is the percentage change in price when the assumed speed of prepayment changes by a set percentage. Effective duration and effective convexity help as well, because they let the cash flows change with rates. Negative convexity shows that the repayment option is costing the investor.
