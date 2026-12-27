---
id: "inv201-qfiqf-2022s-q14"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Target Volatility Fund"
learning_objective: "Applications and Risks of Derivatives"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Target+Volatility+Fund
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d581c692e78f8a1a98450d60a55a11f26c77f398cb4f80dfb387c3159ec6f456
  sources:
    - "SOA INV 201 curated past questions, Spring 2022, Question 14, PDF pp. 62-64, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2022, Question 14, PDF pp. 133-135, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2022s-q14.md
---

Volco VA company (VVA) is looking to manage the volatility associated with its Variable Annuity (VA) and Equity-Indexed Annuity (EIA) businesses. One of the fund managers suggested that the company consider managed-volatility funds as part of its new product line. He has asked the actuarial area to analyze the feasibility of these fund types, with a particular interest in target and capped volatility funds.

The fund manager is interested in the performance of a target volatility fund under a market scenario. He has asked an analyst to generate the following equity prices and forward volatilities for 4 years (Table 1), so that you can calculate the corresponding fund returns.

| Table 1 | Years (t) | | | |
|---|---|---|---|---|
| | 0 | 1 | 2 | 3 |
| $S_{t}$ | 100 | 88 | 105 | 110 |
| $\sigma _{t}$ | 20% | 40% | 10% | 30% |

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q14-1.png)

## Part a

Calculate the resulting target volatility fund prices X and Y in Table 2, assuming a continuously compounded risk-free rate of 3%, a target volatility of 15% and a maximum equity % of 200%.

### Explanation

| | t=0 | t=1 | t=2 | t=3 | T=4 |
|---|---|---|---|---|---|
| Equity % | 0.75 | 0.375 | 1.5 | 0.5 | 0.75 |
| Bond % | 0.25 | 0.625 | -0.5 | 0.5 | 0.25 |
| Equity Price | 100 | 88 | 105 | 110 | 93 |
| Bond Index Price | 100 | 103.0455 | 106.1837 | 109.4174 | 112.7497 |
| Target Vol Fund Price | 100 | 91.7614 | 100.1554 | 105.7843 | 99.2209 |

(See formula in QFI 132-21, page 1520.)

X = 91.76

Y = 105.78

### Examiner Report

Most candidates received at least partial credit. Some candidates did not use the correct formula to calculate X and Y and thus did not get the correct answers.

## Part b

The fund manager is concerned about how the fund volatility will perform under both high and low volatility scenarios.

| Table 3 | |
|---|---|
| Stock Returns | Realized Volatility |
| Negative | >$\sigma _{C}$ |
| Positive | = $\sigma _{T}$ |
| Negative | &lt;$\sigma _{T}$ |

Compare the relative performance of the target volatility fund, capped volatility fund, and underlying asset under the scenarios in Table 3, where the target volatility = $\sigma _{T}$ and cap volatility = $\sigma _{C}$ and $\sigma _{T}$ &lt; $\sigma _{C}$.

### Explanation

Scenario 1:

Since the volatility level is above the cap (and thus above the target volatility), the equity allocation for both the target and capped volatility fund will be less than 1. Because the target volatility is below the cap, the target fund will have a lower equity allocation than the capped fund. Since the market returns are negative, this will result in:

Target fund return > capped fund return > underlying stock return

Scenario 2:

When the market volatility equals the target volatility, all 3 funds will have an equity allocation = 1, thus:

Target fund return = capped fund return = underlying stock return

(Note: There was a typo in the Excel spreadsheet provided at the exam. Candidates who answered correctly based on Scenario 2 in the Excel spreadsheet received full credit.)

Scenario 3:

Since the volatility level is below target volatility (and thus below the cap volatility), the capped fund will have an equity allocation of 100% while the target volatility fund will have an allocation >100%, so:

Underlying stock return = capped fund return > target fund return

### Examiner Report

Most candidates did well on this part. Candidates need to justify their answers to receive full credit. Some candidates only compare the performance of two out of the three returns and thus received partial credit.

## Part c

As part of the analysis, the Hedging Actuary has asked you to perform an investigation of the properties of the target volatility fund.

Explain whether the following statements are True or False:

(i) Call options on a target volatility fund should be cheaper than or equal to the equivalent call options on the underlying risky-asset.

(ii) Call options on a capped volatility fund should be cheaper than or equal to the equivalent call options on the underlying risky-asset.

### Explanation

(i) False. While call option prices increase with volatility, prices of call options on target volatility funds are only cheaper if the target vol is less than the market vol.

(ii) True. Call option prices increase with volatility, and the volatility on a capped vol fund is always equal to or less than the vol of the underlying asset.

### Examiner Report

Candidates need to justify their answers to receive full credit.
