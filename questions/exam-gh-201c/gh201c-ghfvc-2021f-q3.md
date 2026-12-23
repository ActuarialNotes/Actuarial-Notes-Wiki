---
id: "gh201c-ghfvc-2021f-q3"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVC"
topic: "Key Financial Measures"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Key+Financial+Measures
  - Concepts/Regulatory+Capital
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f7a3a0c538bd9e42886cd491cc288104d13777b410119e423a7165ea54e16abf
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2021, Q3, pp. 52-53, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2021, Q3, pp. 91-94, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH FVCC Fall 21 #3, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
    - "OSFI, Life Insurance Capital Adequacy Test 2025, pp. 139-147 and 203-206, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfvc-2021f-q3.md
---

You are the actuary responsible for the reporting of the Life Insurance Capital Adequacy Test (LICAT) at XYZ.

## Part a (4 points)

Explain how the required capital component for morbidity risk is calculated for the following group insurance products:

(i) Short Term Disability

(ii) Long Term Disability

(iii) Health and Dental

### Explanation

The value of each morbidity risk component is the difference between the present value of the shocked cash flows and the present value of the best estimate cash flows.

Risk components are calculated at the policy level, summed by product and added across products by risk component. Total required capital for morbidity risk is calculated separately by geographic region using the following formula:

RC\_morbidity =

Sqrt(RC\_volatility^2 + RC\_catastrophic^2) +RC\_level +RC\_trend

(i) Short Term Disability:

- Active live reserves:
  - Level risk - If rates guaranteed > 12 months, +25% on incidence rates
  - Trend risk – If rates guaranteed >= 24 months, 100% decrease in the BEA for morbidity improvement
  - Volatility risk – +25% on first-year incidence rates
  - Catastrophic risk – +25% on first year incidence rates
- IBNR:
  - Level risk – -25% on termination rates
  - Trend risk – 100% decrease in the BEA for morbidity improvement

(ii) Long Term Disability:

- Active lives:
  - Level risk – If rates guaranteed > 12 months, +25% on incidence rates
  - Trend risk – If rates guaranteed >= 24 months, 100% decrease in the BEA for morbidity improvement
  - Volatility risk – +25% on first-year incidence rates
  - Catastrophic risk – +25% on first year incidence rates
- IBNR / Disabled live reserves:
  - Level risk – -25% on termination rates
  - Trend risk – 100% decrease in the BEA for morbidity improvement

(iii) Health & Dental:

- Level risk - If rates guaranteed > 12 months, +20% on incidence rates
- Trend risk – If rates guaranteed >= 24 months, 100% decrease in the BEA for morbidity improvement
- Volatility risk - +15% medical / +20% dental on first-year incidence rates

### Examiner Report

This was a rather lengthy question on Canadian Life Insurance Capital Adequacy Testing (LICAT), requiring significant recall of items from the study note, as well as calculations. Candidates generally did not score well on this question.

Required capital components for morbidity risk for each of the group insurance products was taken from chapter 6 of the study note. Candidates were required to identify/describe the 4 risks for determining the capital components while also being able to explain how the required capital components for the morbidity risk is calculated for each product. Candidates were not penalized for providing the incorrect % changes for incidence and termination and received points for stating correctly on which best estimate assumptions (BEA) the shocks were applied depending on risk component and insurance product. Most candidates scored well on this part compared to other components of the question.

## Part b (2 points)

Describe the two adjustments to the insurance risk required capital formula to account for special policyholder arrangements.

### Explanation

**Adjustments to group business:**

- Required capital may be reduced if a group benefit included in the calculation of the insurance risk requirement carries one of the following risk-reduction features that provides for a full transfer of risk: 1) "guaranteed no risk", 2) deficit repayment by policyholders, or 3) a "hold harmless" agreement where the policyholder has a legally enforceable debt to the insurer.

- The amount by which required capital may be reduced is equal to a scaling factor multiplied by the sum of the marginal policy requirements for the policy calculated net of all reinsurance.
- The scaling factor to be used is 95% if the group policyholder is the Canadian Government or a provincial or territorial government in Canada, and 85% for all other policyholders.

**Policyholder deposits:**

- Qualifying policyholder deposits, excluding actuarial and claim reserves and any due refund provisions, may be used to reduce the insurance risk requirement for a policy.
- Such deposits must be: 1) made by policyholders, 2) available for claims payment (e.g., claims fluctuation and premium stabilization reserves, and accrued provision for experience refunds), and 3) returnable, net of applications, to policyholders on policy termination.
- When an insurer can recover excess losses from a deposit for a particular policy on a first dollar, 100% coinsurance basis, the amount by which required capital may be reduced is the lower of the deposit amount, or the sum of the marginal policy requirements for each of the insurance risks mitigated by the deposit, calculated net of all reinsurance.
- If a risk-sharing arrangement is eligible for credit, the amount by which required capital may be reduced is the lower of the deposit amount, or the portion of the marginal policy requirements for the policy that would be allocated to the policyholder under the risk-sharing formula.

### Examiner Report

In general, candidates did not score well on this question. Candidates that did not score well failed to identify the two adjustments to the insurance risk required capital formula to account for special policyholder arrangements. A few candidates were able to describe specific policyholder arrangements and as such received partial credit for doing so.

## Part c (3 points)

You are given the following:

| Insurance risk | Gross component (IRi) | Level and trend components (LTi) |
|---|---|---|
| Mortality | \$900,000 | \$600,000 |
| Longevity | \$2,000 | \$2,000 |
| Morbidity – incidence | \$60,000 | \$20,000 |
| Morbidity – termination | \$5,000 | \$3,000 |
| Lapse sensitive | \$400,000 | \$250,000 |
| Lapse supported | \$150,000 | \$90,000 |
| Expense | \$20,000 | \$0 |

| Risk | Component |
|---|---|
| Credit risk | \$400,000 |
| Market risk | \$150,000 |
| Property and casualty risk | \$50,000 |

- Insurance Risk Requirement = \$761,903

Calculate the following:

(i) Diversified Risk Requirement (D)

(ii) Undiversified Risk Requirement (U)

(iii) Adjusted Diversified Requirement (K)

State any assumptions and show your work.

### Explanation

- Minimum value of I = Σ($\mathrm{IR}_{i}$-0.5$\mathrm{LT}_{i}$) + P&C risk = 650 000
- I = Insurance risk requirement = 761,903
- A = Requirement for credit risk = credit risk + market risk = 550,000

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghfvc-2021f-q3-1.png)

- U = $\Sigma IR_{i}$ + P&C risk + A = 2,137,000
- LT = $\Sigma LT_{i}$ = 965,000
- K = 0.8U + 0.1LT + Max[0;0,233U-0,116LT-1,033D+$D^{2}$/(U-0,5LT)] = 1,806,100

### Examiner Report

The majority of candidates did not receive any points on this question. Calculations for this question came from Chapter 11 of the study note – the example listed in the study note provided a similar calculation of the required components.

## Part d (1 point)

Assess the impact of K on LICAT ratios. Justify your response.

### Explanation

- A higher value of K means a higher base solvency buffer (BSB) and thus a lower LICAT ratio
- Results in a reduction to account for "double-counting" since individual risks are related to each other. In other words, risk aggregation creates a diversification benefit/credit – the sum of individual risks (U) is greater than the aggregated diversified risk (K)
- Using U of K in the BSB formula would produce a higher BSB and thus reduces the LICAT ratio. In other words, the diversification credit reduces the BSB and in turn increases the LICAT ratio.

### Examiner Report

Most candidates generally did not score well on this question. Candidates were expected to describe how required capital and LICAT ratios would be impacted by changes in the adjusted diversified requirement (K) and by the difference between the Undiversified Risk Requirement (U) and K. The impact that K had on the LICAT ratio was discussed in chapter 1 of the study note and illustrated in the example in chapter 11.
