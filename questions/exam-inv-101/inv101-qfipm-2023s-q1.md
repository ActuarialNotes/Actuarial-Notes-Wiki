---
id: "inv101-qfipm-2023s-q1"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Fixed Income Portfolio"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Fixed+Income+Portfolio
  - Concepts/Passive+Management
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:bbe88d500eb12d39ff58e6228171a30a07e04c86305830d41853b357a5278d7d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023s-q1.md
---

ABC company offers an U.S. 401(k) plan to its employees. The company recently added four indexed bond funds, named A, B, C, and D as shown below, to its 401(k) investment options. These four indexed funds are managed by XYZ Associates, an investment management firm.

Fund Tracking Index Duration Investment Grade?

| A | Barclay's Corporate High-Yield Bond Index | Medium | Below |
|---|---|---|---|
| B | Barclay's Corporate Intermediate Bond Index | Medium | Yes |
| C | Merrill Lynch 1 to 3 Year Corporate Bond Index | Short | Yes |
| D | Merrill Lynch Long-term Corporate Bond Index | Long | Yes |

Assume that people are more risk averse the older they become.

## Part a

Assess which index fund (or funds) from the above table is most suitable for each of the three types of employees: "young", "mid-aged", and "near retirement".

### Explanation

For young employees: the level of risk aversion is low, and the time-to-retirement is long. Therefore, the investment objective is mainly driven by achieving a long-term higher return in relation to bearing a higher risk. Fund A, B and D are suitable. Fund C may not be suitable

For mid-aged employees: both the level of risk aversion and time-to-retirement fall to medium range, so all of the four funds could be suitable.

For "near retirement" employees: the level of risk aversion is high, and time-to-retirement is short. Therefore, the investment objective is mainly driven by protecting the capital from the market loss. Fund B, C and D are suitable. Fund A may not be suitable.

### Examiner Report

This question tests the topics in constructing and managing portfolios of fixed income investments under various strategies, including indexing and target return.

Candidates performed as expected on this part. Many were able to recommend one fund (and some were able to recommend more than one funds) to each of the three types of employees.

## Part b

The tracking error for one of the funds managed by XYZ Associates over the last 10 years is 100bp, as shown below:

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Fund Return | 12.0% | 7.0% | X | -3.0% | 4.0% | 3.3% | 5.4% | 3.8% | 5.0% | 3.7% |
| Index Return | 12.6% | 6.5% | 1.2% | -5.0% | 4.1% | 3.2% | 5.1% | 5.7% | 4.6% | 3.8% |

Note: Tracking error over the 10-year period = 100bp

Explain how six different approaches could be used to reduce the tracking error.

### Explanation

1. Reduce the duration mismatch between the portfolio and the benchmark.

This helps when the yield curve exhibits parallel shift

2. Reduce the mismatch of key rate duration and the distribution of cash flows between the portfolio and the benchmark. This helps when the yield curve exhibits non-parallel shift.

3. Reduce the mismatch of "sector weight" and "quality weight" between the portfolio and the benchmark. This helps when the portfolio contains the same sector and quality exposure as the index. For example, a missing sector in the portfolio could lead to large tracking error if the sector is the main driver of the index movement.

4. Reduce the mismatch of sector duration. This ensures that the change in sector spreads has the same impact on both the portfolio and the index.

5. Reduce the mismatch of credit spread duration. Changes in the spread between qualities of bonds will also affect the index return. The easiest way to ensure that the indexed portfolio closely tracks the benchmark is to match the amount of the index duration that comes from the various quality categories.

6. Reduce the mismatch of sector/coupon/maturity cell weight with respect to callable bonds. This is more feasible than matching the convexity of the index especially for callable bonds which tend to be illiquid and expensive to trade.

7. Reduce the mismatch of issuer exposure. If the portfolio contains too few securities than the index, event risk could lead to large tracking error.

### Examiner Report

Candidates performed poorly on this part. Though some were able to correctly identify the approaches to reduce the tracking error, many answers were not directly related to tracking error reduction.

## Part c

XYZ Associates created a five-bond portfolio as below that meets its client's "target dollar duration" requirement. This portfolio is to be managed to maintain the "target dollar duration".

| | Portfolio at the inception | | | Portfolio at some time t after the inception | |
|---|---|---|---|---|---|
| | Market Value | Duration | | Market Value | Duration |
| Bond1 | \$10,800,000 | 1.25 | Bond1 | \$10,260,000 | 0.60 |

| Bond2 | \$10,300,000 | 4.45 | Bond2 | \$10,403,000 | 4.10 |
|---|---|---|---|---|---|
| Bond3 | \$10,600,000 | 5.05 | Bond3 | \$10,812,000 | 4.55 |
| Bond4 | \$10,000,000 | 5.65 | Bond4 | \$10,050,000 | 5.05 |
| Bond5 | \$10,100,000 | 5.95 | Bond5 | \$10,201,000 | 5.55 |

Propose two different trades (without using derivatives) that could be done at time t to meet the target dollar duration requirement.

### Explanation

Using the syllabus definition of portfolio dollar duration

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q1-1.png)

Using the common industry practice of portfolio dollar duration

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q1-2.png)

### Examiner Report

Candidates performed above expectations on this part. Two definitions of the "portfolio dollar duration" below were accepted as long as the proposed trade met the requirements:

a. Based on the syllabus material, the weighted average of dollar duration of each of the underlying securities.

b. Based on the common industry practice, the sum of the dollar duration of each of the underlying securities.

Since many trades were possible, shown below are just two examples.

## Part d

A proposal is made to trade U.S. treasury futures contracts to maintain the target dollar duration. At time t, the price of the cheapest-to-deliver bond is \$100,000, the conversion factor = 1.16 and the number of contracts to be traded to maintain the target dollar duration is 6.

Calculate the duration of the cheapest-to-deliver bond, indicating if the futures trade is a "buy" or "sell".

### Explanation

Use the formula below to calculate the duration of the cheapest-to-deliver (CTD) bond

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q1-3.png)

If using the syllabus definition of portfolio dollar duration:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q1-4.png)

If using the common industry practice of portfolio dollar duration:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q1-5.png)

The trade is to "buy" futures in order to increase the current portfolio dollar duration to its target level.

### Examiner Report

Candidates performed as expected. Full credit was given when either of the two "portfolio dollar duration" definition was used, as long as the resulting duration of the cheapest-to-deliver bond was computed correctly.
