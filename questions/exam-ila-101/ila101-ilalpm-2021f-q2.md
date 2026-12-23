---
id: "ila101-ilalpm-2021f-q2"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Premium Persistency"
learning_objective: "Assumption Development and Experience Studies"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Premium+Persistency
  - Concepts/Underwriting
points: 10
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3ae32e024d1ac35508082ea461275104d2cf9abaaa81b00420b4a50e0b8214bf
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2021f-q2.md
---

Your company sells Universal Life insurance with the following features:

- Sold by independent agents
- Paper application form containing 60 questions spread across 15 pages
- Vitals (such as blood pressure and pulse), urine, and blood sample to be collected by third party examiner visiting the insured's home
- 10-year no lapse guarantee (NLG):
  - A minimum monthly NLG premium based on the insured's age, sex, and smoker status is determined at issue
  - The policy will remain in force if the sum of the cumulative premiums paid is greater than the sum of the NLG premiums required
- Minimum guaranteed credited interest rate of 2%
- Current credited interest rate of 3%
- No riders are available

## Part a (4 points)

Critique each of the following statements:

A. (LO 3a) Accelerated underwriting will make it easier to sell our product because it offers the benefit of fully underwritten rates without all the hassle of blood tests and lengthy applications to fill out.

C. (LO 3a) Premium financing is a low risk way to expand availability of insurance to older individuals, provided that adequate medical underwriting is performed.

### Explanation

A. This is not entirely true/partially correct/partially true. Accelerated underwriting will introduce a simplified sales process. However, accelerated underwriting may misclassify risks compared to full medical underwriting at various steps such as predicting smokers, or the risk scoring model which could lead to "mortality slippage" which could result in a somewhat more expensive product. Additionally, there is usually a step in the triage process for accelerated underwriting which will result in some applicants getting redirected to traditional medical underwriting.

B. This is not true/incorrect. It is beneficial for policyholders as they would get higher cash value than life settlement. However, it is not beneficial for issuers/companies. While persistency is likely to be higher, it may be concentrated in business more exposed to mispricing (e.g. older issue age cells) where an aggregate % of industry table might understate old age mortality, or simply because for life settlements, higher persistency directly drives older mortality because of anti-selection (life settlement companies may carefully select policies to make offers on depending on the health of the insured). In addition, minimum premium would be paid to maintain the policy in-force.

C. This is not true/incorrect. If the financial/economic underwriting is inadequate, even if the medical risk is satisfactory, the company could be exposed to risk if the financial goal being sought does not align with what would otherwise be expected based on other information available at the time of underwriting. If the policy is ultimately expected to become stranger-owned life insurance (STOLI), it could lead to a higher prevalence of minimum funding combined with higher than expected persistency; if the product is lapse supported this could become a problem for the insurer.

### Examiner Report

Candidates generally did well in part a) and part b) but not in part c). Some candidates loss credit by not explicitly critiquing the statements. In part c), some candidates failed to identify the key difference between raising COIs and reducing the crediting rate by showing sufficient understanding under New York Regulation 210.

Most candidates performed better on parts A and B. For part C, the majority missed economic/financial underwriting. Some candidates failed to critique each statement. Additional credit was given to candidates who managed to correctly critique all parts. No credit was given if candidates did not explicitly conclude "false/incorrect" for part B and C.

## Part b (2 points)

The proposed pricing assumption for premium persistency is to use weighted average factors across two assumed funding patterns:

- Single premium to fund the policy until attained age 75
- Level premium required to keep the policy in force until attained age 100 at the current credited interest rate

(i) Critique the use of weighted average premium persistency factors for pricing.

(ii) Propose a sensitivity test that helps to understand the risk associated with using an approach of employing a weighted average premium persistency assumption for pricing purposes. Justify your proposal.

### Explanation

(i) It is not appropriate to use the weighted average premium persistency factors for pricing. The use of weighted average factors can produce significantly different results than if the different funding patterns are modeled distinctly. By blending the single premium to 75 with level to 100, the projection may produce funding that carries the overall liability to some attained age in between and not adequately capture the true tail liability for level solve to 100 funded policies.

(ii) An appropriate sensitivity test would be to test different weights to derive the weighted average - e.g. 100% level to 100 or 100% single pay. This could reveal how material of a cross subsidy might exist between different funding patterns that isn't adequately captured by a best estimate blended approach. The model must be adequately designed to respond to these sensitivity tests

### Examiner Report

Candidates generally did well in part i) but some candidates suggested sensitivity tests on interest rate or mortality assumption instead of the mix of funding pattern. No credit was given in this case.

## Part c (4 points)

The portfolio investment returns are expected to decrease; consequently a commensurate reduction in the credited interest rate is being considered.

(ii) (LO 2b) Recommend two ways to incorporate dynamic assumptions into a pricing model to more accurately capture the impact of the interest rate environment.

### Explanation

(ii) Two of the following examples of dynamic assumptions earned full credit:

- Dynamic lapse assumption: as interest rates are expected to rise and fall, the lapse rate of policies might move up or down depending on the company's general account performance in relation to what current and guaranteed rates other companies might offer
- Partial withdraw/surrender: premium withdraw behavior is also lined to external interest rate environment. Policyholder behavior would vary in relation to a raising/dropping interest rate environment.
- Premium adjustment/funding: In a declining interest rate environment, depending on how well informed the insurer or agent keeps their policyholders (e.g. inforce illustrations), policyholders may increase their premiums to achieve the original financial objective illustrated at issue.
- Dump-in activities: portfolio crediting may encourage dump ins, and accelerate the erosion of the portfolio rate in a declining/stagnant interest rate environment - take into consideration increased weighing of "new money"
- No lapse guaranteed cliff: depending on interest rates at the time the NLG expires at year 10, there might be a spike in lapses or an increase in funding to the extent the guarantee was keeping policies in force or depending on how favorable the inforce illustration looks at the time in relation to other options the policyholder has
- Policy loan utilization: a dynamic policy loan utilization assumption would capture the impact of interest rate more accurately by incorporating interest rate movement into the policy loan assumption .

### Examiner Report

Some candidates failed to identify the key difference between raising COIs and reducing the crediting rate in part i). Most candidates were able to recommend dynamic lapse assumptions in part ii) but some struggled to successfully identify a second dynamic assumption. Some candidates suggested stochastic modelling or scenario testing instead of specific assumptions. No credit was given in this case.
