---
id: "ila201i-ilalfmc-2024f-q6"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/IFRS+17
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fc852b74cdeea533d582922539fd2fd7eed828dfb33f8fb67712478ab7ea175f
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 142–144, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 254–257, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F24 Q6 Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2024f-q6.md
---

JKL Life is setting IFRS17 discount rates for a newly acquired block of universal life (UL) policies.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx), tab *F24 Q6 Question*.

## Part a (2 points)

Describe the impact on the illiquidity premium for each of the following UL product features:

(i) No surrender charges

(ii) Market value adjustments

(iii) Level cost of insurance (LCOI)

(iv) Option to add term rider

(v) Variable interest option with guaranteed minimum interest rate

### Explanation

(i) The absence of surrender charge reduces the exit cost from the policyholder's persepective, hence causes illiquidity premiums to decrease

(ii) The presence of market value adjustment increases the exit cost from the policyholder's persepective, hence causes illiquidity premiums to increase

(iii) The level cost of insurance builds up the contract's inherent value, hence causes illiquidity premiums to increase

(iv) This option has no effect on the illiquidity premium because increasing coverage does not change the liquidity characteristics already present in the base policy.

(v) The interest guarantee increases up the contract's inherent value, hence causes illiquidity premiums to increase

### Examiner Report

The question tested the candidates' understanding of IFRS17.

This part of the question tested the candidates' knowledge of how the illiquidity premium is influenced by product features. Candidates generally performed well. To receive full credit candidates had to explain the impact on exit value/inherent value and the direction of impact on the illiquidity premium (ILP) (that is, explain why the product feature increased or decreased the ILP rather than just stating the impact). Common mistakes include failing to state the impact on ILP or only explaining the impact on the product's liquidity but not to the illiquidity premium. Few candidates were able to describe the impacts in part (iv).

## Part b (4 points)

Critique the following statements related to applying the Fair Value method under IFRS 17 for the acquired block of UL policies:

A. If this product generates a loss component at initial recognition, JKL should not expect a positive fair value CSM at acquisition since another potential buyer would experience similar losses.

B. OSFI's Supervisory Target Capital Ratios should be used as the capital basis for determining fair value. OSFI's Minimum Capital Ratios would not be appropriate since they do not include any margin for risks not included in the LICAT guideline.

C. The fair value for the reinsurance contracts held on this UL block of business may need to be determined using different assumptions since reinsurers are a different group of market participants than the direct writers.

D. JKL can use their own assumptions for the risk adjustment in determining the fair value since they use a margin approach and their margins for this product are consistent with other insurers.

### Explanation

A. When calculating a fair value, as per IFRS 13, the transaction is assumed to take place in the principal market or in the most advantageous market. This means that the transaction is expected to be priced such that profits will be enough to cover the cost of capital, or when PV IF = 0. The loss component at initial recognition from ABC is irrelevant. The profits needed to cover the cover the cost of capital will be profitable, leading to a positive transition CSM.

B. It's true that neither of OSFI's capital ratios would be appropriate. The appropriate target would be a market participant's internal target capital ratio and insurers are expected to operate at capital levels above their internal targets. This internal target represents a lower bound for fair value measurement.

C. Market participants for reinsurance contracts held would be the same as those for the underlying contracts. In most M&A transactions, the potential buyer of a block of business would acquire both the direct contracts and reinsurance contracts held. In other words, the fair value for a group of reinsurance contracts held could be seen as the amount that would bring the fair value of the direct contracts without reinsurance to the net fair value of the underlying contracts including reinsurance. Therefore, the assumptions would be consistent between the direct and reinsurance contracts.

D. JKL can use their own assumptions for the RA but will also need to consider diversification with other portfolios (e.g., annuities) to determine the level of risk premium to reflect the compensation required to bear the non-diversifiable risk from their point of view. Further adjustments, such as operational risk, will be needed to reflect differences in size between JKL and other market participants.

### Examiner Report

This part of the question tested the candidates' knowledge of a fair value measurement. Candidates generally did not do well on this part of the question and did not provide relevant justification to support their critiques. To receive full credit candidates had to explain why the statements were incorrect and specifically mention considerations related to fair value methodology.

## Part c (4 points)

Calculate the fair value CSM at acquisition under the Adjusted Fulfillment Cash Flow approach for the UL block using the information in the excel spreadsheet. Show all work.

### Explanation

The transition CSM under the adjusted fulfilment cashflow approach = fair value (FV) - PV fulfilment cashflows (FCF)

PV FCF is the PV of the 10 years of 1000 BEL cashflows + \$20 RA (2% of BEL) discounted at the IFRS 17 discount rate of 5% = 7876.17

To calculate the FV, the adjusted FCF, cost of capital, and release of risk provision are required.

The adjusted FCF is the PV of the 10 years of \$1000 BEL cashflows + 20 RA + 10 non-directly attributable expenses (1% of BEL) discounted at the fair value rate of 5.1% = 5% IFRS 17 discount rate + 0.10% own credit risk.

Adjusted FCF = 7914.90

To calculate the cost of capital, the target available capital at each year is required. The available capital each year is the base solvency buffer \* target capital ratio \* (1- diversification credit) - RA balance, where the BSB is the BEL balance \* capital requirement %. For example, at year 0 the available capital = \$1578.32 = PV BEL \$7721.73 \* 22% \* 120% \* (1-15%) - RA 154.43.

The cost of capital is the available capital at beginning of year \* WACC, where WACC = 40%\*12% + 60%\*6% = 8.4%. For example, the cost of capital at end of first year = \$1578.32 \* 8.4% = \$132.58. The PV of the 10 years of CoC discounted at the hurdle rate of 12% = \$508.10.

The risk provision is the PV of the 10 years of \$20 RA cashflows discounted at the hurdle rate of 12% = \$113.00

Putting it all together, fair value = 7914.90 + 508.10 - 113.00 = 8310.00.

Finally, fair value CSM = 8310 – 7876.17 = 433.83.

### Examiner Report

This part of the question tested the candidates' ability to calculate the fair value CSM. Candidates generally were able to correctly calculate the weighted average cost of capital (WACC) and PV fulfilment cashflows (FCF) but struggled to calculate the adjusted FCF, cost of capital, and release of risk provision, which are all components used to calculate the fair value.
