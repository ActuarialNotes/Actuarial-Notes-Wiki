---
id: "inv101-qfipm-2024s-q2"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Passive Management"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Passive+Management
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f88118becaa357f1e2915bca57ef7b94373104fb0efe2364e84574baa8a9d9d5
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 33, pp. 130-132, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 33, pp. 219-222, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024s-q2.md
---

You are an investment analyst working at ABC Equities and are developing investment indices and passive investment vehicles.

You are given the following information on the four stocks that comprise the QXYZ index:

| Stock | Share Price, Dec. 31 2024 | Share Price, Dec. 31 2025 | Market Value (\$M) of Shares, Dec. 31 2024 | Market Value (\$M) of Shares, Dec. 31 2025 |
|---|---|---|---|---|
| Q Corp | 32.88 | 22.17 | \$11,349 | \$7,652 |
| X Corp | 19.54 | 28.96 | \$22,762 | \$33,735 |
| Y Corp | 23.84 | 44.79 | \$98,455 | \$184,975 |
| Z Corp | 58.47 | 50.23 | \$120,873 | \$103,839 |

## Part a

Calculate the returns of the QXYZ index using:

(i) Value-weighted method

(ii) Equal-weighted method

### Explanation

Value-weighted return:

(Sum of 12/31/2025 MV/Sum of 12/31/2024 MV) – 1 = 30.29%

Equal-weighted return = Average of Price Changes = 22.35%

### Examiner Report

This question was designed to test candidates' ability to perform traditional return calculations based on index weighting methods, as well as analyze aspects of those methods that would affect their application in practice, including biases and appropriateness in a hypothetical context.

Candidates performed above average on this section. Most candidates received full credit for their responses. A common error was incorrectly developing the value-weighted calculation development.

## Part b

Describe a key bias in the performance measurement for each of the two index weighting methods.

### Explanation

Value-weighted: The performance of a value-weighted index will be biased toward the shares of companies with the largest market capitalizations. This will create a general problematic bias toward larger more mature companies as well as a possibility of weighting toward overvalued companies with the most significant increases in share price.

Equal-weighted: The performance of an equal-weighted index will be biased toward smaller companies, which will be weighted the same as very large companies. This requires maintaining ongoing rebalancing and associated transaction costs.

### Examiner Report

Candidates performed above average for this section. Most candidates received full credit for correctly recognizing that the value-weighted method would overweight the returns of companies with the largest market caps, while the equal-weighted method would overweight the returns of smaller firms.

## Part c

An investment manager at your firm has a mandate for managing a G3000 index fund, which contains over 3,000 small-cap stocks. You're asked to consider the use of the full replication method and the stratified sampling method.

Explain why the return on an index fund constructed using the full replication method may be less than the return of the underlying index.

### Explanation

The index fund return may be less than the underlying index due to:

- Management and administration costs.
- Transaction costs for portfolio adjustments required to maintain consistency with the index.
- Transaction costs from investing and disinvesting cash flows.
- Performance drag from cash positions of uptrending markets.

### Examiner Report

Candidates performed below average on this section. Most candidates received partial credit for recognizing the impact of transaction costs. Candidates that also commented on the effects of management and administration costs and recognized the drag of cash positions received full credit.

## Part d

Describe the stratified sampling method.

### Explanation

Process Definition:

Using stratified sampling, a portfolio manager divides the index along a number of dimensions (e.g., market capitalization, industry, value, and growth), creating multidimensional cells. Each index stock is placed into the cell that best describes it.

OR

Specific Context Example: For instance, a simple cell structure could focus on market cap and industry. A manager trying to build a portfolio mimicking the TOPIX index would then place a stock such as Toyota into a cell that is defined by automobile stocks with market cap greater than ¥5 trillion. Next, she would characterize all stocks in the index in this way and determine the weight of each cell in the index by totaling the market cap for all stocks in that cell. The manager would then build a portfolio by selecting a random sample of stocks from each cell and ensuring that the sum of the weights of the stocks purchased from each cell corresponds to the cell's weight in the index.

### Examiner Report

Candidates performed as expected on this section. Candidates that effectively defined the method from inception received full credit. The most common error was not providing sufficient detail beyond broadly stating the method description.

## Part e

Recommend the most appropriate method for constructing the G3000 index fund.

### Explanation

The preferred method depends on portfolio size and the availability of active trading in an index basket by means of portfolio trades. Stratified sampling is preferred when a portfolio manager wishes to track an index containing a large number of stocks, particularly stocks that are more difficult and costly to trade. Replication may not be the most cost effective choice given the costs of transacting in small-cap issues.

### Examiner Report

Candidates performed above average on this question. Those candidates that recognized that the stratified sampling was preferable to full replication and commented on the transaction cost issue and the availability of securities received full credit. A common error was introducing methods other than the two available to be selected in the question context.
