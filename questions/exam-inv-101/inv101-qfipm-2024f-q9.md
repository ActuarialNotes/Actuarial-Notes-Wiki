---
id: "inv101-qfipm-2024f-q9"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Passive Management"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Passive+Management
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:06aa80ae1e7f7ec86273a7b65b44905833e1327b910ddd19fb669e1f97d6d2e0
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 42, pp. 148-150, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 42, pp. 257-260, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024f-q9.md
---

Company FDE sells fixed index annuities. You have been asked by Company FDE management to manage the equity portfolio.

## Part a

Describe the following index weighting choices, including their respective biases.

(i) Price Weighted

(ii) Value Weighted

(iii) Equal Weighted

### Explanation

1\. Price Weighted

In a price weighted index, each stock in the index is weighted according to its absolute share price.

The index is the sum of the share prices divided by the number of shares in the index.

The price weighted index is biased towards companies with a high stock price, since the stocks with higher prices receive higher weighting regardless of market share.

2. Value Weighted

In a value weighted index, each stock is weighted according to its market capital. There may be float-weighted index, in which the market capitalization is based on outstanding shares available to investors.

A value weighted index is biased (overweighted) towards large market cap companies since they receive higher weighting.

3. Equal weighted

In an equal weighted index, each stock in the index is weighted equally. In an equal weighted index, small companies have the same weight in the index as very large companies.

Therefore, it is biased towards smaller companies.

### Examiner Report

This question tests the fundamentals of equity and alternative investments. The candidate need to demonstrate an understanding of different portfolio weightings and their relative bias. It also tests the candidates' ability to construct a portfolio with a benchmark index.

Overall, candidates performed as expected on this question.

The candidates performed above average on this section. Most candidates were able to identify what each index weighting choices is weighted on, and what they are biased towards, but failed to provide sufficient description on the weighting choices, hence only got partial credit.

## Part b

In your portfolio, you have a long position in S&P 500 index, which is a value-weighted index, as well as an equal and opposite short position in S&P 500 Equal Weight index. Suppose the share price of the second largest company in the index by market capitalization dropped by 10% and no other S&P 500 share price changes have occurred.

Explain the expected net change in your portfolio as the result of this drop.

### Explanation

- S&P 500 is a value-weighted index, where stocks are weighted according to its market capitalization. S&P 500 equal weight is an equal weighted index.
- 2nd largest is a large cap company; therefore, it is overweighted in the S&P 500. In the S&P 500 equal weighted index (S&P500 EWI), 2nd largest is weighted equally with other stocks.
- When 2nd largest drops by 10%, it has a larger impact on S&P500 than S&P 500 EWI. Therefore, S&P 500 index will drop more than S&P500 EWI.
- The portfolio has a long position in S&P500 and a short position in S&P500 EWI. Therefore, your portfolio will drop but expected to be less than 10%.

### Examiner Report

The candidates performed as expected on this section. Most candidates were able to conclude that the net change is a loss in the portfolio, because the drop in long position is larger than the gain in the short position. Full credit was only given to candidates who were able to discuss the impact of the 2nd largest company in each index.

## Part c

You are now asked to construct a portfolio to track the S&P 500 index utilizing full replication, stratified sampling, or optimization.

Compare these three methods.

### Explanation

Full replication: every component in the index will be represented in the portfolio, and each portfolio position will have approximately the same weight in the fund as in the index. Full replication has the least tracking error and highest transaction cost.

Stratified sampling: a portfolio manager divides the index along a number of dimensions (e.g., market capitalization, industry, value, and growth), creating multidimensional cells. Each index stock is placed into the cell that best describes it to mimic the index. Stratified sampling implicitly assumes that there is no correlation between the stratified cells and this portfolio does not provide enough diversification since only a few stocks are included in the portfolio.

Optimization uses a subset of the indexed fund to track the risk exposure and the return of the index. Optimization potentially has the greatest tracking error since it is based on mathematical models.

Given that the S&P500 is relatively easy to replicate, optimization is not the best choice.

### Examiner Report

The candidates performed as expected on this section. Most candidates were able to describe full replication, stratified sampling and optimization and compare the tracking error or transaction costs between the 3 methods, but only a few candidates were able to comment on some of the main differences between the methods. For example, stratified sampling assumes no correlation between cells, and there is not enough diversification, etc., hence only got partial credits.
