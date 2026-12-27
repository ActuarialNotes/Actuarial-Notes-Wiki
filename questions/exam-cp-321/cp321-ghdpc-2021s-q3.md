---
id: "cp321-ghdpc-2021s-q3"
exam: "Exam CP-321"
originally_exam: "Exam GHDPC"
topic: "Cash Flow"
learning_objective: "Manual Rates"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Cash+Flow
  - Concepts/Long-Term+Care+Rate+Increase
  - Concepts/Long-Term+Care+Insurance
  - Concepts/Loss+Ratio
  - Concepts/Actuarial+Standards+of+Practice
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:14b8b5aab00bcbb9a01122ec10ce5abd8ecb62fe2f95f4a102b873e15f3b1e32
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 26-28, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 37-39, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO2 Q10 and LO2 A10, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghdpc-2021s-q3.md
---

The Thunderball Corporation is a large insurance company operating in the United States. Thunderball offers Group Long-Term Disability, Group Life, and Group and Individual Long-Term Care (LTC). Thunderball offers 3 LTC plans with different elimination periods and benefit periods with monthly premiums. The benefits and claim costs are seen below:

Thunderball has retained Skyfall to evaluate its LTC business.

You are given:

- Valuations are performed as of 12/31/2020
- Exhibits 1 – 3 (in the case study)
- Odd numbered policies were issued to females
- Even numbered policies were issued to males
- All premium and claim payments occur at mid-year
- Discount rate is 3.50% per year
- Lapse rate is 1.00% per year
- Deaths and lapses occur at mid-year
- The following mortality rates:

| Attained Age | Female | Male |
|---|---|---|
| &lt;60 | 0.002 | 0.004 |
| 60-64 | 0.005 | 0.007 |
| 65-69 | 0.008 | 0.010 |
| 70-74 | 0.012 | 0.015 |
| 75-79 | 0.020 | 0.027 |
| 80-84 | 0.037 | 0.047 |
| 85-89 | 0.071 | 0.086 |
| 90-94 | 0.121 | 0.153 |
| 95-99 | 0.200 | 0.240 |
| 100-104 | 0.304 | 0.343 |
| 105-109 | 0.391 | 0.400 |
| 110+ | 1.000 | 1.000 |

## Part a (4 points)

**Exhibit 2 – Policy Data**

| Policy # | Annualized Premium | Benefit Period | Elimination Period | Daily Benefit | Issue Year | Issue Age |
|---|---|---|---|---|---|---|
| 9 | \$2,144.93 | 5 Years | 6 Months | \$120 | 2001 | 52 |
| 10 | \$1,513.92 | Lifetime | 12 Months | \$180 | 2002 | 45 |

**Exhibit 3 – Claim Costs per \$100 Daily Benefit, by benefit level** (the ages the projection uses)

| Attained Age | Level 1 Male | Level 1 Female | Level 2 Male | Level 2 Female | Level 3 Male | Level 3 Female |
|---|---|---|---|---|---|---|
| 64 | \$108.58 | \$104.21 | \$217.16 | \$226.54 | \$347.46 | \$855.24 |
| 65 | \$119.44 | \$109.42 | \$229.69 | \$237.87 | \$356.02 | \$868.07 |
| 66 | \$137.36 | \$114.89 | \$264.15 | \$249.76 | \$409.43 | \$885.43 |
| 67 | \$164.83 | \$132.12 | \$305.24 | \$287.22 | \$473.12 | \$903.14 |
| 68 | \$206.04 | \$151.94 | \$381.56 | \$330.30 | \$591.42 | \$921.20 |
| 69 | \$267.85 | \$174.73 | \$496.02 | \$379.85 | \$768.83 | \$944.23 |
| 70 | \$361.60 | \$200.94 | \$645.71 | \$436.83 | \$968.57 | \$967.84 |
| 71 | \$488.16 | \$231.08 | \$871.71 | \$481.42 | \$1,307.57 | \$992.04 |
| 72 | \$659.02 | \$265.74 | \$1,176.82 | \$553.63 | \$1,765.23 | \$1,016.84 |
| 73 | \$889.68 | \$318.89 | \$1,533.93 | \$664.35 | \$2,300.90 | \$1,042.26 |
| 74 | \$1,156.58 | \$398.61 | \$1,994.10 | \$830.44 | \$2,991.15 | \$1,328.70 |
| 75 | \$1,503.55 | \$518.19 | \$2,505.92 | \$1,079.56 | \$3,633.58 | \$1,727.30 |
| 76 | \$1,879.44 | \$699.56 | \$3,132.40 | \$1,399.12 | \$4,541.98 | \$2,238.59 |

Calculate for policy numbers 9 and 10 using a 5-year projection period, the:

(i) Present value of future earned premium

(ii) Present value of future incurred claims

(iii) Loss ratio

Show your work. State your assumptions.

### Explanation

The claim costs in Exhibit 3 are annual. Lapses and deaths occur prior to premium and claims. All occur at mid-year. The lapse and mortality columns are the cumulative survival factors after each.

**Policy 9** (female, attained age 72, benefit level 2; claims factor 120/100 = 1.2)

| Year | Age | Lapse | Mortality | Continuance factor | v(t) | Premium | Claims |
|---|---|---|---|---|---|---|---|
| 0 | 72 | 0.9900 | 0.9880 | 0.9781 | 0.9829 | \$2,144.93 | \$664.36 |
| 1 | 73 | 0.9801 | 0.9761 | 0.9567 | 0.9497 | \$2,144.93 | \$797.22 |
| 2 | 74 | 0.9703 | 0.9644 | 0.9358 | 0.9176 | \$2,144.93 | \$996.53 |
| 3 | 75 | 0.9606 | 0.9451 | 0.9079 | 0.8866 | \$2,144.93 | \$1,295.47 |
| 4 | 76 | 0.9510 | 0.9262 | 0.8808 | 0.8566 | \$2,144.93 | \$1,678.94 |

**Policy 10** (male, attained age 64, benefit level 3; claims factor 180/100 = 1.8)

| Year | Age | Lapse | Mortality | Continuance factor | v(t) | Premium | Claims |
|---|---|---|---|---|---|---|---|
| 0 | 64 | 0.9900 | 0.9930 | 0.9831 | 0.9829 | \$1,513.92 | \$625.43 |
| 1 | 65 | 0.9801 | 0.9831 | 0.9635 | 0.9497 | \$1,513.92 | \$640.84 |
| 2 | 66 | 0.9703 | 0.9732 | 0.9443 | 0.9176 | \$1,513.92 | \$736.97 |
| 3 | 67 | 0.9606 | 0.9635 | 0.9255 | 0.8866 | \$1,513.92 | \$851.62 |
| 4 | 68 | 0.9510 | 0.9539 | 0.9071 | 0.8566 | \$1,513.92 | \$1,064.56 |

Each present value is the sum of amount × continuance factor × v(t).

| Policy | (i) PV of future earned premium | (ii) PV of future incurred claims | (iii) Loss ratio |
|---|---|---|---|
| 9 | \$9,197.74 | \$4,528.30 | 49.2% |
| 10 | \$6,578.65 | \$3,355.33 | 51.0% |

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO2 A10*.

### Examiner Report

This question tested candidates' understanding of LTC assumptions and projection methods. Full credit was given for correctly developing persistency and interest factors, applying them to premiums and claims, and calculating the loss ratios. Partial credit was given for correctly calculating the various components of the calculation of PV premium and PV claims. Many candidates did well on this question, but few received full credit due to calculation errors at various stages.

## Part b (1 point)

Identify Actuarial Standards of Practice to be considered when projecting and communicating the loss ratio to Thunderball management.

### Explanation

ASOP 18: Long-Term Care Insurance

ASOP 23: Data Quality

ASOP 25: Credibility Procedures

ASOP 41: Actuarial Communication

### Examiner Report

Candidates only needed to list the applicable ASOPs. Full credit was given for listing ASOP 18, ASOP 41, and at least one other applicable ASOP. Many candidates provided descriptions of various ASOPs, in addition to listing them. Generally, candidates did well on this part.

## Part c (2 points)

Describe steps that should be taken to evaluate the financial condition of Thunderball's LTC business.

### Explanation

Summarize historical experience, including policy counts, earned premium, and incurred claims. Analyze historical experience to evaluate assumptions. Morbidity, lapse, and mortality assumptions should be reviewed to confirm they are still appropriate and adjusted if needed.

Prepare lifetime projections of the business by combining historical experience with projected future experience.

Compare projected lifetime experience, including loss ratios, to pricing expectation and regulatory requirements.

### Examiner Report

This part tested candidates' ability to synthesize material from multiple sources covering repricing and general best practices. Many candidates noted reviewing assumptions or evaluating loss ratios.

## Part d (1 point)

Thunderball's management believes a rate increase is justified if the projected future loss ratio exceeds the lifetime loss ratio assumed in the original pricing of the business.

Evaluate Thunderball's assertion. Justify your response.

### Explanation

Thunderball's management is incorrect. It is not appropriate to compare a projected future loss ratio with a pricing lifetime loss ratio for LTC business. LTC policies are priced with level premiums, but claims are lower at younger ages and higher at older ages. In early durations, excess premiums are collected and used to prefund claims in later durations.

### Examiner Report

This part tested candidates' understanding of the interaction between LTC premium and claim levels over the life of a policy. Full credit was given if candidates stated an evaluation and provided an appropriate justification. Many candidates described the rate increase justification required as part of the 58/85 test in Rate Stability regulation, for which full credit was also given.

## Part e (2 points)

Thunderball's management is considering ways to grow its LTC book of business.

(i) Compare and contrast the premium and benefit structures of:

- stand-alone LTC products
- the LTC portion of life and LTC combination products

(ii) Describe characteristics of LTC combination products that incentivize a consumer to purchase a combination product over a stand-alone LTC product.

### Explanation

(i) Premiums. Premiums for stand-alone LTC policies are generally guaranteed renewable and priced to be level. As long as the policyholder pays the premium, the policy cannot be cancelled. However, there have been a lot of rate increases in the past. In combo policies, the premiums for LTC benefits can be an explicit additional premium (explicit premium method), they could be included as a charge in the discounting of an accelerated benefit (actuarial present value method), or they could be funded with a lien against the policy (lien method). Many combination products are sold as single-premium policies, which avoids rate increases for the consumer.

Benefits. Benefits for stand-alone policies can be indemnity or reimbursement and defined as either a time period or a pool of money. Benefit eligibility is generally based on ADL deficiencies or cognitive impairment and payments are made after the elimination period. LTC benefits for combination policies can also be indemnity or reimbursement and are usually defined as a pool of money. The LTC benefits may be an acceleration of the death benefit or an extension of additional benefits beyond the death benefit. Benefit eligibility triggers are often more diverse than for stand-alone LTC and could include terminal illness as a qualifying event.

(ii) Stand-alone LTC policies have a history of rate increases, even though they were priced as level premium products. The rate guarantees of combination products generally do not allow for rate increases and many are sold as single premium policies. This eliminates the possibility of a rate increase.

Stand-alone LTC policies also have a "use it or lose it" nature in that consumers can pay premiums for years and receive nothing in return if they do not receive qualifying LTC services. Combination policies pay a benefit upon death or the need for LTC services, so consumers receive a benefit no matter what.

Consumers may also need both life/annuity coverage and LTC coverage. Combination products can meet both of these needs in a single policy.

### Examiner Report

Part (i) tested candidates' understanding of the LTC benefit and premium structures of both stand-alone and combination products. Candidates were expected to provide both similarities and differences. Many candidates provided only differences. Full credit was given if at least one similarity and one difference were described for both premium and claims. Many candidates commented on the premium for the LTC portion of the combo product being lower than the premium for standalone LTC, but did not include commentary on the premium structure.

Part (ii) tested candidates' understanding of the history of stand-alone policies and the development of combination products. Full credit was given for candidates who identified at least two incentives for consumers to purchase a combination product. Many candidates correctly noted the "use it or lose it" nature of stand-alone LTC products.
