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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a9fe97f4d6f2d34d4dc18a786a1abfd2604e0b5d21c36ffa467fdfecae6d28ff
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 23, pp. 109-111, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 23, pp. 179-184, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023s-q1.md
---

ABC company offers an U.S. 401(k) plan to its employees. The company recently added four indexed bond funds, named A, B, C, and D as shown below, to its 401(k) investment options. These four indexed funds are managed by XYZ Associates, an investment management firm.

| Fund | Tracking Index | Duration | Investment Grade? |
|---|---|---|---|
| A | Barclay's Corporate High-Yield Bond Index | Medium | Below |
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
| Bond3 | \$10,600,000 | 5.05 | Bond3 | \$10,812,000 | 4.55 |
| Bond4 | \$10,000,000 | 5.65 | Bond4 | \$10,050,000 | 5.05 |
| Bond5 | \$10,100,000 | 5.95 | Bond5 | \$10,201,000 | 5.55 |

Propose two different trades (without using derivatives) that could be done at time t to meet the target dollar duration requirement.

### Explanation

Using the syllabus definition of portfolio dollar duration

|  |  Portfolio at the inception: Market Value | Duration  |  Bond Weight  |  Portfolio at time t: Market Value | Duration |  Bond Weight |
|---|---|---|---|---|---|---|
| Bond1 | \$10,800,000 | 1.25 | 20.8% | \$10,260,000 | 0.6 | 19.8% |
| Bond2 | \$10,300,000 | 4.45 | 19.9% | \$10,403,000 | 4.1 | 20.1% |
| Bond3 | \$10,600,000 | 5.05 | 20.5% | \$10,812,000 | 4.55 | 20.9% |
| Bond4 | \$10,000,000 | 5.65 | 19.3% | \$10,050,000 | 5.05 | 19.4% |
| Bond5 | \$10,100,000 | 5.95 | 19.5% | \$10,201,000 | 5.55 | 19.7% |
| Total | \$51,800,000 |  | 100.0% | \$51,726,000 |  | 100.0% |

Total dollar duration at inception = \$455,073 (sum of market value x duration x bond weight, x 0.01)

Total dollar duration at time t = \$411,082 (same formula)

Proposal 1: Purchase bonds proportionally to restore the target dollar duration of \$455,073. That is, each of the five bond positon is increased by 10.7% (=455073/411082 - 1)

Proposal 2: Adjust the controlling position of the portfolio. Since Bond 1 has the shortest duration, it can be designated as the controlling position and its position needs to be reduced by 37.9% (from \$10,260,000 to \$4,092,661) to restore the portfolio target duration

|  | Market Value | Duration | Bond Weight |
|---|---|---|---|
| Bond1 | \$4,092,661 | 0.6 | 9.0% |
| Bond2 | \$10,403,000 | 4.1 | 22.8% |
| Bond3 | \$10,812,000 | 4.55 | 23.7% |
| Bond4 | \$10,050,000 | 5.05 | 22.1% |
| Bond5 | \$10,201,000 | 5.55 | 22.4% |
| Total | \$45,558,661 |  | 100% |

Can use trial-and-error or "goal seek" function to arrive at \$4,092,661.

Total dollar duration at time t = \$455,073

Using the common industry practice of portfolio dollar duration

|  |  Portfolio at the inception: Market Value | Duration  |  Portfolio at time t: Market Value | Duration |
|---|---|---|---|---|
| Bond1 | \$10,800,000 | 1.25 | \$10,260,000 | 0.6 |
| Bond2 | \$10,300,000 | 4.45 | \$10,403,000 | 4.1 |
| Bond3 | \$10,600,000 | 5.05 | \$10,812,000 | 4.55 |
| Bond4 | \$10,000,000 | 5.65 | \$10,050,000 | 5.05 |
| Bond5 | \$10,100,000 | 5.95 | \$10,201,000 | 5.55 |
| Total | \$51,800,000 |  | \$51,726,000 |  |

Total dollar duration at inception = \$2,294,600 (sum of market value x duration, x 0.01)

Total dollar duration at time t = \$2,053,710 (same formula)

Proposal 1: Purchase bonds proportionally to restore the target dollar duration of \$2,294,600. That is, each of the five bond positon is increased by 11.7% (=2294600/2053710 - 1)

Proposal 2: Adjust the controlling position of the portfolio. Since Bond 5 has the longest duration, it can be designated as the controlling position and its position needs to be increased by 42.55% (from \$10,201,000 to \$14,541,369) to restore the portfolio target duration

|  | Market Value | Duration |
|---|---|---|
| Bond1 | \$10,260,000 | 0.6 |
| Bond2 | \$10,403,000 | 4.1 |
| Bond3 | \$10,812,000 | 4.55 |
| Bond4 | \$10,050,000 | 5.05 |
| Bond5 | \$14,541,369 | 5.55 |
| Total | \$56,066,369 |  |

Bond5 market value = \$10,201,000 + 100 x (\$2,294,600 - \$2,053,710) / 5.55

Total dollar duration at time t = \$2,294,600

> [!note] Editor's note
> In the first worksheet, going from \$10,260,000 to \$4,092,661 cuts Bond 1 by 60.1%, not 37.9%. The dollar amounts are right.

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

$$Duration_{CTD} = \frac{\text{Target dollar duration} - \text{Current dollar duration}}{\text{\# of Futures contract} \cdot Price_{CTD}} \cdot ConversionFactor$$

If using the syllabus definition of portfolio dollar duration:

$$Duration_{CTD} = \frac{455073 - 411082}{6 \cdot 100000 \cdot 0.01} \cdot 1.16 = 8.5$$

If using the common industry practice of portfolio dollar duration:

$$Duration_{CTD} = \frac{2294600 - 2053710}{6 \cdot 100000 \cdot 0.01} \cdot 1.16 = 46.57$$

The trade is to "buy" futures in order to increase the current portfolio dollar duration to its target level.

### Examiner Report

Candidates performed as expected. Full credit was given when either of the two "portfolio dollar duration" definition was used, as long as the resulting duration of the cheapest-to-deliver bond was computed correctly.
