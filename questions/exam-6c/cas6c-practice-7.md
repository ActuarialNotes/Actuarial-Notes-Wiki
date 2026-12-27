---
id: "cas6c-practice-7"
exam: "Exam 6C"
topic: "MCT"
learning_objective: "Canadian Financial Reporting, Solvency, and Professional Responsibility"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/MCT
  - Concepts/Capital+Available
  - Concepts/Insurance+Risk+Margin
  - Concepts/Market+Risk+Margin
  - Concepts/Supervisory+Target+Capital+Ratio
points: 5.25
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:52e74f8b2bb3388b1c7e7d546ea202ebac119185c5b3eff95b9c395d3b4269ef
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6c/cas6c-practice-7.md
---

The following information is available for a federally regulated property and casualty insurance company as at December 31, 2024.

All amounts are in thousands of dollars (\$000s).

Capital available:

| Common shares issued by the company | 30,000 |
|---|---|
| Surplus | 15,000 |
| Retained earnings | 75,000 |
| Accumulated other comprehensive income | 6,800 |
| Earthquake and nuclear reserves | 2,300 |
| Category B instruments | 20,000 |
| Category C instruments | 15,000 |
| Goodwill and other intangible assets | 3,000 |
| Unamortized insurance acquisition cash flows other than those arising from commissions and premium taxes | 8,700 |

Insurance risk margin:

|  | Capital required at target |
|---|---|
| Unexpired coverage | ? |
| Liability for incurred claims | ? |
| Earthquake and nuclear catastrophes | 2,300 |
| Reinsurance held with unregistered insurers | 0 |

|  | Liability for incurred claims (including risk adjustment) | Asset for incurred claims (including risk adjustment) | Risk Adjustment for Non-Financial Risk | Risk Factor | Liability for incurred claims multiplier |
|---|---|---|---|---|---|
| Auto - Liability | 355,000 | 125,000 | 10% | 10% | 1.1 |
| Auto - Personal Accident | 180,000 | 55,000 | 10% | 10% | 1.1 |

|  | Unexpired coverage for insurance contracts issued | Unexpired coverage for reinsurance contracts held | net premiums received in the past 12 months | Risk Factor |
|---|---|---|---|---|
| Auto - Liability | 155,000 | 30,000 | 280,000 | 15% |
| Auto - Personal Accident | 75,000 | 8,000 | 125,000 | 15% |

Market risk margin:

|  | Capital required at target |
|---|---|
| Interest rate risk | ? |
| Foreign exchange risk | 4,500 |
| Equity risk | 26,500 |
| Real estate risk | 1,000 |

| Interest rate risk shock factor | 1.25% |
|---|---|
| Bond and debentures fair value | 310,000 |
| Bond and debentures modified duration | 4.2 |
| Mortgages fair value | 150,000 |
| Mortgages modified duration | 2.5 |
| AIC modified duration | 1.7 |
| LIC modified duration | 2.4 |

Operational risk margin:

|  | 2024 | 2023 | Risk factor |
|---|---|---|---|
| Direct premiums received in the past 12 months for insurance contracts issued | 620,000 | 450,000 | 2.50% |
| Premiums received in the past 12 months for reinsurance contracts issued arising from third party reinsurance | 120,000 | 95,000 | 1.75% |
| premiums received in the past 12 months for reinsurance contracts issued arising from intra-group pooling arrangements | 0 | 0 | 0.75% |
| Premiums paid in the past 12 months for reinsurance contracts held arising from third party reinsurance | 95,000 | 76,000 | 2.50% |
| premiums paid in the past 12 months for reinsurance contracts held arising from intra-group pooling arrangements | 0 | 0 | 0.75% |
| Risk factor for growth in gross premiums received in the past 12 months above a 20% threshold | n/a | n/a | 2.50% |
| Risk factor for total capital required, before the operational risk margin and diversification credit | n/a | n/a | 8.50% |
| Risk factor for cap on total capital required, before the operational risk margin and diversification credit | n/a | n/a | 30.00% |

Other information

The company is using premium allocation approach for the measurement of insurance contracts liabilities

The company has no loss component as at December 31, 2024

| Correlation factor between asset risk margin and insurance risk margin | 50% |
|---|---|
| Capital required at target for credit risk margin | 25,500 |
| Capital required at target for operational risk margin | 33,500 |

## Part a (1 point)

Identify and briefly describe two considerations in defining Capital Available of the company for Minimum Capital Test (MCT) purpose

### Explanation

When defining the MCT Capital Available, we need to consider the following:

Available - Is the capital available fully paid in?

Permanence - how long will the duration of the capital be available for?

## Part b (3.5 points)

Calculate the Minimum Capital Test (MCT) ratio as at December 31, 2024.

### Explanation

First, we calculate the capital available:

| Category A | 129,100 |
|---|---|
| Category B | 20,000 |
| Category C | 15,000 |
| Total Capital Available | 164,100 |

Next, we deduct any regulatory adjustments

| Regulatory Adj | -11,700 |
|---|---|
| Net Capital Available | 152,400 |
| Net CapAv excl. AOCI | 145,600 |

Next, we assess whether Category B and C capital exceeds limits:

| Category | Actual | Limit | Deductions |
|---|---|---|---|
| B+C | 35,000 | 58240 | 0 |
| C | 15,000 | 10192 | 4,808 |

Need to deduct 4808 from capital available due to Category C limits:

Final Capital Available: 147,592

**Derive Insurance Risk Margin:**

Margin for LIC:

1.1 x class of risk factor \* (LIC excl. RA - AIC excl. RA)

| Coverage | LIC excl. RA | AIC excl. RA | Margin |
|---|---|---|---|
| Auto-Liability | 322,727 | 113,636 | 23,000 |
| Auto-Personal Accident | 163,636 | 50,000 | 12,500 |
| Total |  |  | 35,500 |

Margin for Unexpired Coverage

risk factor \* MAX(30%\*net prems, net unexpired coverage)

| Coverage | Net premiums | Net unexpired coverage | Margin |
|---|---|---|---|
| Auto-Liability | 280,000 | 125,000 | 18,750 |
| Auto-Personal Accident | 125,000 | 67,000 | 10,050 |
| Total |  |  | 28,800 |

| Earthquake and nuclear catastrophes | 2,300 |
|---|---|
| Reinsurance held with unregistered insurers | 0 |

Total Insurance Risk Margin: 66,600

**Derive Market Risk Margin:**

Interest Rate Risk:

need to obtain weighted duration for both assets and liabilities

|  | Value | Duration |
|---|---|---|
| Assets | 460,000 | 3.6457 |
| Net LIC | 355,000 | 2.75493 |
| Margin | 8,737.5 |  |

(LRC can be excluded given not onerous and LRC excl. LC is not interest rate sensitive)

| Total Market Risk Margin: | 40,737.5 |
|---|---|
| Credit Risk Margin | 25,500 |
| Operational Risk Margin | 33,500 |

SUM(IMCO): 166,337.5

**Calculate diversification credit:**

| Asset Risk | 66,237.5 |
|---|---|
| Insurance Risk | 66,600 |

| Diversification Credit | 17,797 |
|---|---|
| Capital Required | 148,541 |
| Minimum Capital Required | 99,027 |

MCT Ratio: 149.04%

## Part c (0.5 points)

Briefly describe minimum capital and supervisory target capital levels set by the Office of the Superintendent of Financial Institutions (OSFI).

### Explanation

The minimum capital ratio is set at 100%. There would be viability concern of the insurer if the MCT ratio falls below 100%.

The supervisiory target capital levels is set at 150%. This is to allow early intervention by OSFI.

## Part d (0.25 points)

Briefly describe the potential action OSFI may take regarding this company.

### Explanation

It is subjected to early intervention by OSFI as the MCT ratio is below the supervisory target of 150%.

OSFI may require insurer to submit an action plan on how to bring up the MCT ratio in the coming years.

### Examiner Report

Reference: OSFI Minimum Capital Test Guideline

Selection Criteria: This question tests understanding of the calculation and interpretation of the MCT ratio, a core concept of exam 6C. Candidates did not perform well, perhaps due to the number of steps involved.

Full Credit Narrative:

Candidates had a lot of trouble on part a.; many candidates did not know the considerations for Capital Available, and answered in overly general terms.

Candidates were also challenged by the calculation of the MCT Ratio, but generally did very well on parts c and d.

The candidate above demonstrated and clearly explained the steps and formulas used in the calculation.

Pitfalls/Mistakes:

1. These type of MCT Ratio calculation questions are very typical of exam 6C. Candidates should not be overwhelmed by the steps involved and have a game plan for these questions

2. Some candidates had trouble determining the correct additions/deductions in the Capital Available calculation

3. Some candidates did not remember the calculation of the margin for unexpired coverage, or used incorrect values in the calculation

4. Some candidates did not correctly calculate the interest rate margin. Candidates need to consider duration of the gross LIC and AIC to find the duration of the net LIC
