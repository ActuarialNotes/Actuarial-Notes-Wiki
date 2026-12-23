---
id: "inv201-qfiqf-2021f-q11"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Delta Hedging"
learning_objective: "Applications and Risks of Derivatives"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Delta+Hedging
  - Concepts/Option+Greeks
  - Concepts/Local+Volatility
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:95a6fddb61f1b67d392f697442158a19662252db4f188398ec5a26fd77df95eb
  sources:
    - "SOA INV 201 curated past questions, Fall 2021, Question 11, PDF pp. 53-54, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2021, Question 11, PDF pp. 114-116, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021f-q11.md
---

Table 1 below shows the market data of a European call option on a non-dividend paying stock XYZ.

Table 1: Market data on XYZ stock price and its call option

| Option maturity as of Day 1 = 3 years Option strike price = 80 Option size = 1 (i.e. One option contract has 1 underlying share) No changes in interest rate from Day 1 to Day 30 | | | | | | |
|---|---|---|---|---|---|---|
| Day | 1 | 2 | 3 | 4 | ... | 30 |
| Stock price | 80 | 70 | 75 | 82 | | 80 |
| Option price | 12.25 | 12.25 | 12.22 | 12.30 | | 12.07 |
| Option delta | 0.610 | 0.535 | 0.562 | 0.638 | | 0.608 |

On Day 1, you sold 1000 of this option and immediately started delta-hedging. On Day 4, you liquidated all your options and shares of the XYZ stock. All your trades are conducted at the prices shown in Table 1. Transaction cost (including the borrowing cost, if any, that you incurred as part of your hedging strategy) should be ignored for this question.

## Part a

Calculate your cumulative total profit or loss on Day 4 under the following circumstances, respectively:

(i) You rebalanced your hedge position daily.

(ii) You never rebalanced your hedge position.

### Explanation

The hedge is to buy stocks when the call option is sold. Total hedge position consists of short calls and long stocks

I. With daily rebalancing: total gain = 459, as shown below:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q11-1.png)

II. Without daily rebalancing:

Total gain = 600 \* (82 – 80) – 1000 \* (12.30 – 12.25) = 1170

> [!note] Editor's note
> In part (ii), the number of shares held is 610, from the Day 1 delta of 0.610, not 600. The result of 1,170 uses 610.

### Examiner Report

This question tests candidates' understanding of delta hedging and volatility smile.

Candidates performed below expectations in this part. Some were able to achieve full credit when they set up the Excel sheet correctly. Partial credit was awarded if the candidate's answer was correct for hedging of 1 option (rather than 1,000 options as asked by the question).

## Part b

Your analyst compiled Table 2 below that shows his explanations for the observations on the option and stock prices in Table 1. However, he was unable to explain observation 4.

Table 2:

| Observation of the option and stock price movement | Analyst's explanation |
|---|---|
| 1. The option price did not change from Day 1 to Day 2, while the stock price decreased from Day 1 to Day 2 | The sticky strike rule |
| 2. The option price decreased from Day 2 to Day 3, while the stock price increased from Day 2 to Day 3 | The sticky delta rule |
| 3. Both the option price and the stock price increased from Day 3 to Day 4 | The local volatility model |
| 4. The option price on Day 30 is lower than on Day 1, while the stock price on Day 30 is same as on Day 1 | |

Determine whether each of the three explanations provided is valid or not. Explain why.

### Explanation

Overall:

Because there is no change of interest rate and the effect of the time decay over 1 day is small (in light of the option maturity of 3 years), the answer below ignores the effect of interest rate and time decay.

Observation 1

For a given strike, the "sticky strike rule" says that the implied vol does not change with the stock price. If this were true, the option price on Day 2 should have decreased due to decrease of the stock price. Since this is not the case, the sticky strike rule cannot explain Observation 1.

Observation 2

For a given strike, the "sticky delta rule" says that the implied vol increases when the stock price rises. If this were true, the option price on Day 3 should have increased due to increase of the stock price and the implied vol from Day 2 to Day 3. Since this is not the case, the sticky delta rule cannot explain Observation 2.

Observation 3

For a given strike, the local volatility model says that the implied vol falls when the stock price rises. This has two effects on the call option price: (i) when stock price rises, it increases the call option value; (ii) when the implied vol falls, it decreases the call option value. When these two effects happen simultaneously as in the local volatility model, it's possible for the option price to increase due to (i) outweighing (ii). So "local volatility model" can explain Observation 3.

### Examiner Report

Candidates performed below expectations on this part. Only a small portion of candidates were able to justify why each of the analyst's three explanations is valid or not.

## Part c

Provide your explanation for observation 4.

### Explanation

Because there is no change in the stock price, interest rate and delta between Day 1 and Day 30, the decrease of the option price can be explained by option theta, or time decay.

### Examiner Report

Candidates performed as expected on this part.
