---
id: "ila101-ilalpm-2020f-q10"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Lapse"
learning_objective: "Assumption Development and Experience Studies"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Lapse
  - Concepts/Credibility
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e7c96ddd61517e10086bca9e8422c759392c3603d44ca8032441ce0606744050
  sources:
    - "ILA101 Questions, Fall 2020 LPM Question 10, p.20-23, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2020 LPM Question 10, p.34-41, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2020f-q10.md
---

LMN Life Insurance Company is updating assumptions for a block of 5-year level term life insurance which is annually renewable after year 5. You are given:

| Policy Year | No. of Policies at beginning of policy year | Actual No. of lapses during the policy year |
|---|---|---|
| 4 | 8,900 | 372 |
| 5 | 8,300 | 7,835 |
| 6 | 450 | 394 |

**Current Assumption:**

| Policy Year | Expected Lapse Rate |
|---|---|
| 1 | 1% |
| 2 | 2% |
| 3 | 3% |
| 4 | 4% |
| 5 | 90% |
| 6 | 80% |
| 7+ | 20% |

*Part (d) is no longer on this exam and left out.*

## Part a (2 points)

(i) (LO 1a, 1b) Describe the pricing goals for the "shock" premium rate for year 6.

(ii) (LO 2a, 2b) Calculate the 95th percentile confidence interval of the policy year 5 lapse rate. Show all work, including writing out relevant formulas used in any calculations.

### Explanation

(i) The goal for the shock premium is to ensure appropriate pricing:

- As underwriting will have worn off, an increase in premium is needed to cover increased mortality risk.
- The jump in premium will cause anti-selection – only policyholders who cannot obtain cheaper coverage elsewhere will persist, worsening mortality deterioration.
- Goal is to increase the premium enough to cover increased mortality risk, but not too much which would drive all good risks away.

Some companies may have additional goals such as replacement or conversion to permanent products. Some companies may choose to use an aggregate rate design which is simpler to administer than a multi-class structure.

(ii) Expected # of lapses = expected lapse rate \* policy exposure

= 90% \* 8300 = 7470

Variance = Exposure \* expected lapse rate \* (1 – expected lapse rate)

= 8300 \*90% \*10% = 747

95th CI of # of lapses = Expected # lapses +/- 1.96 \* Std Deviation of # lapses

= 7470 +/- 1.96\*(747^0.5)

= (7416, 7542)

95th CI of lapse rate = 7470/8300 +/- 1.96\*(747^0.5)/8300

=(89.4%, 90.6%)

### Examiner Report

Commentary listed underneath question component.

Candidate generally performed well on this question.

In part (ii), various errors in calculating the standard deviation were common.

## Part b (2 points)

Recommend lapse assumptions for policy years 5 and 6 for the upcoming product repricing. Justify your assumptions.

### Explanation

**Credibility Approach:**

Applying limited fluctuation and using 5% error rate:

Z = min (1, (0.05\*(# lapses)^0.5)/1.96)

Year 5 Z = min (1, 0.05\*(7835^0.5)/1.96) = 1

Year 6 Z = min (1, 0.05\*(394^0.5)/1.96) = 0.506

Year 5 is fully credible, so the actual lapse experience can be used. Year 6 is not fully credible, so the actual lapse experience must be blended with industry or other data.

Recommend:

Year 5 = 7835/8300 = 94.4%

Year 6 = 0.506\*(394/450) + (1-0.506)\*80% = 83.8%, using the existing assumption in lieu of industry data

**CI Approach:**

Calculate the CI for Year 6:

Expected # of lapses = expected lapse rate \* policy exposure

= 80% \* 450 = 360

Variance = Exposure \* expected lapse rate \* (1 – expected lapse rate)

= 450 \*80% \*20% = 72

95th CI of # of lapses = Expected # lapses +/- 1.96 \* Std Deviation of # lapses

= 360 +/- 1.96\*(72^0.5)

= (343, 377)

95th CI of lapse rate = 360/450 +/- 1.96\*(72^0.5)/450

=(76.3%, 83.7%)

Actual lapses for both years 5 and year 6 are above the 95% CI, indicating that the lapse assumption is too low. The lapse assumption should be increased to the higher end of the CI of 90.6% for year 5 and 83.7% for year 6.

### Examiner Report

The candidates who performed well on this question tended to take one of two approaches: (1) apply credibility theory to derive new lapse assumptions or (2) calculating the 95% CI for year 6 and recommending lapse assumptions within the 95% CIs for both years

Other reasonable answers were accepted, as long as candidates justified their answer.

## Part c (2 points)

LMN is developing lapse assumptions for a new 10-year level term product, which is annually renewable after year 10. LMN has not sold 10-year level term products in the past. The Pricing Actuary has set the 10-year level term lapse assumptions based on the 5-year level term experience

Critique the Pricing Actuary's lapse assumption.

### Explanation

This recommendation is not appropriate.

- Shock lapses will occur after year 10, not after year 5. The amount of the shock lapse may be different.
- Industry data shows that lapses tend to be lower during the level term period for longer term products, so the level term lapses for the 10 year product will likely be lower than the 5 year product.
- Lapse rates on level term plans issued recently tend to be much lower than older plans from the 90s, so the data from LMN's existing 5-yr term products may not be applicable to a newly designed product.
- Other product features or differences in design may affect lapse rates, such as differences in policy size, distribution channel, ability to convert to permanent product.
- It would be more appropriate to source industry data or consult with a reinsurer to obtain appropriate and relevant data.

### Examiner Report

Most candidates recognized that the Pricing Actuary's recommendation was inappropriate. Candidates who performed well were able to clearly articulate why the recommendation was inappropriate and suggest alternatives.
