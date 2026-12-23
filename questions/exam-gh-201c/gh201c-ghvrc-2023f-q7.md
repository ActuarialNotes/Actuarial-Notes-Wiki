---
id: "gh201c-ghvrc-2023f-q7"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "Key Financial Measures"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Key+Financial+Measures
  - Concepts/Regulatory+Capital
  - Concepts/Long-Term+Insurance+Coverage
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e8b799109b22a41fd8e0ca91d39a3ec0f2dcd740eb8759ee6ee7ed85726c1ff0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2023f-q7.md
---

You are the valuation actuary at XYZ Life Insurance company (XYZ) responsible for overseeing the annual filing process of the Life Insurance Capital Adequacy Test (LICAT).

## Part a (2 points)

(i) List and describe each component in the formulas for the Total Ratio and Core Ratio.

(ii) State the minimum and the supervisory target for the ratios in (i).

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghvrc-2023f-q7-1.png)

Available capital: available Capital comprises Tier 1 and Tier 2 capital, and involves certain deductions, limits and restrictions.

Surplus Allowance is equal to the net risk adjustment (i.e. the risk adjustment net of all reinsurance) reported in the financial statements in respect of all insurance contracts other than risk adjustments arising from segregated fund contracts with guarantee risks. The risk adjustment refers to the risk adjustment for non-financial risks reported in the financial statements.

Eligible deposit: collateral and letters of credit placed by unregistered reinsurers and claims fluctuation reserves may be recognized as Eligible Deposits subject to criteria for risk transfers

Base Solvency Buffer:

- Aggregate capital requirement is calculated by regions. (Canada, US, UK, Europe, Japan and other)
- Consist of 5 risk components (credit risk, market risk, insurance risk, segregated fund guarantee risk, operational risk)
- Aggregate requirements are reduced by credits for participating and adjustable products, risk diversification.
- Multiplier to aggregate requirement = 1
- OSFI has established a Supervisory Target Total Ratio of 100% and a Supervisory Target Core Ratio of 70%.
- Insurers are required, at minimum, to maintain a Total Ratio of 90% and a Core Ratio of 55%.

### Examiner Report

Candidates were asked to understand the various insurance risk components related to insurance. Candidates were generally able to list and describe the components, however they were unable to provide the details by risk. Candidates were also asked to be able to calculate the DTA amounts.

## Part b (4 points)

XYZ offers a bundled group plan consisting of Long-Term Care (LTC) and term life insurance with the following characteristics:

- The LTC coverage provides up to 48 months of benefits should the insured require assistance with activities of daily living (ADLs)
- The term life coverage provides a payment of \$1,000,000 on the death of the insured
- The plan includes a waiver of premium provision and is subject to individual medical underwriting
- Premiums are guaranteed for 5 years

(i) List and describe the insurance risk components required for the bundled plan.

(ii) Describe the steps to calculate each component in (i), including shock factors.

### Explanation

Mortality risk: required for term life business. This is the risk associated with the incidence of death. It includes components of level, trend, volatility, and

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghvrc-2023f-q7-2.png)

Steps

1. Determine if the business if life supported or death supported. Apply -15% shock to mortality rate and +75% shock to Mortality improvement rate, discounted at 5.3%.

- Death supported if PV of shocked CF > PV of BE CF
- Life supported if PV of shocked CF &lt; PV of BE CF

2. Calculate Level Risk

- Life supported business: (1+Factor) x BE Mortality. Factor is 11% + 20% volatility component / net expected claim (of the following year), capped at 25%
- Death supported: 15% decrease in BE Mortality

3. Calculate Trend risk

- Life supported: -75% to MI assumption for 25 years and no mortality improvement after 25 years
- Death supported: +75% permanent MI assumption shock

4. Volatility risk: RC = 2.7 x A x (1-V/F)

- A: standard deviation of upcoming years projected death claims
- V: total BE liability net of registered reinsurance
- F: total face amount net of registered reinsurance

5. Catastrophe risk: shock1.0 number of deaths per thousand life

Morbidity risk: required for LTC. This is the risk associated with the incidence of health claim and from termination rate.

Steps

1. As the business is individually underwritten, individual business shocks apply.

2. Calculate Level Risk

- Active life: +30% of LTC incidence rate assumption
- Disabled LTC: -25% shock to LTC termination rate assumption

3. Calculate Trend risk

- Permanent 100% decrease in BE for morbidity improvement; or use 0% morbidity improvement assumption

4. Volatility risk: shock first year incidence rate by +30%

5. Catastrophe risk: shock first year incidence rate by +10%

Lapse risk: As the business is individually underwritten, lapse shocks are applied.

Steps

1. Level and trend risk: +/-30% shock applied dynamically.

- At durations where net cash surrender values are higher than Best Estimate Liabilities, lapse rates are shocked upwards, and at all other durations they are shocked downwards.

2. Volatility risk: +/-30% shock applied in the first year

3. Catastrophe risk:

- For lapse sensitive products, an absolute increase of 20 percentage points in the Best Estimate Assumption for lapse for the first year only.
- For lapse supported products, a 40% proportional reduction of the Best Estimate Assumption for lapse in the first year only.

Expense risk: The combined shock is an increase of 20% in the first year followed by a permanent increase of 10% in all subsequent policy years. Expense shocks are applied to maintenance expenses. Premium taxes and investment income tax are excluded.

### Examiner Report

Most candidates were able to list the various insurance risk components. However additional details on how to calculate each component, including shock factors in order to get full marks.

## Part c (3 points)

You are provided with the following balance sheet information:

| Gross Tier 1 Assets | \$4,500,000 |
|---|---|
| All deductions from Gross Tier 1 except those relating to Deferred Tax Assets (DTA) | \$2,402,000 |
| DTA arising from temporary differences | \$300,000 |
| DTA other than those arising from temporary differences | \$100,000 |
| Deferred Tax Liability (DTL) associated with goodwill | \$50,000 |
| Other DTL | \$120,000 |

Calculate the DTA Temporary amount included in available capital. State any assumptions and show your work.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghvrc-2023f-q7-3.png)

### Examiner Report

Generally, candidates were able to recall the formula for the calculation. However, in order to get full marks, they were required to be able to apply the calculation to the provided example.
