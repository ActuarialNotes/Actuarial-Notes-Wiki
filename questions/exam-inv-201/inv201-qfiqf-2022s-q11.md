---
id: "inv201-qfiqf-2022s-q11"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Delta Hedging"
learning_objective: "Applications and Risks of Derivatives"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Delta+Hedging
  - Concepts/Volatility
  - Concepts/European+Option
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9f5ae20a2d13f5dd6e7ce7626f46ff437f0c75aef60b42927ffe73d12cdbfe72
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2022s-q11.md
---

Consider a European option on a non-dividend paying stock. Assume that

- The stock price S follows Geometric Brownian Motion:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q11-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q11-2.png)

## Part a

Explain which Strategy is associated with Figure 1 and Figure 2, respectively.

### Explanation

Hedging discretely rather than continuously at the correct realized volatility introduces uncertainty in the hedging outcome but does not bias the final P&L — the expected value is zero. The hedging error decreases as we increase the number of times that we re-hedge the portfolio (i.e., as we measure the volatility more accurately), but only with the square root of n. In order to halve the hedging error, we need to quadruple the number of re-hedgings.

Since Strategy 1 and Strategy 3 are based on realized volatility, and Strategy 1 has higher rebalancing frequency than Strategy 3, we have:

Figure 1 = Strategy 1 (Relative P&L is narrowly around 0)

Figure 2 = Strategy 3 (Relative P&L is widely around 0)

### Examiner Report

Candidates did well on this part of the question. Most candidates were able to identify the correct strategies.

## Part b

Explain why Figure 3 looks similar to Figure 4.

Assume that transaction cost is proportional to the value of the stocks traded.

### Explanation

Unless we rebalance an option at the realized volatility, increasing the frequency of replication will not significantly diminish the replication error in the P&L. The reason is evident from Chapter 5: If the option is not hedged at the realized volatility, the incremental P&L dP&L(I, R) in Equation 5.35 of Chapter 5 contains a term proportional to (ΔI - ΔR) dS. This dependence on dS introduces a random noise into the P&L whose standard deviation does not diminish with more frequent hedging.

We now know that Figure 3 and Figure 4 are associated with Strategy 2 and 4 because none of the two strategies is based on realized volatility. Therefore, the standard deviation of daily hedging histogram could be similar to that of weekly hedging histogram, thus Figure 3 and Figure 4 look similar to each other.

### Examiner Report

Candidates did well on this part of the question. Most candidates were able to explain the common point between both figures.

## Part c

(i) Sketch the histograms of relative P&L for Strategy 1 and Strategy 3, respectively. Note: You need not mark any values on your x-axis and y-axis. The key is to show the shape or contour of the histogram.

(ii) Explain the key drivers for the differences in the histogram.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q11-3.png)

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q11-4.png)

When introducing transaction costs, increasing the hedging frequency can lower the variance of relative P&L, but will also increase the hedging cost at the same time. Transaction costs will shift the mean of both distributions below 0.

### Examiner Report

Many candidates were able to identify key drivers for the differences between the strategies

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q11-5.png)

### Explanation

The more you rebalance, the more of your profit you give away in transaction costs, so that the mean of the P&L distribution decreases. Hence:

m1 &lt; m3 &lt; 0 (Strategy 1 has higher expected loss than Strategy 3)

### Examiner Report

Candidates performed fairly well on this question. Most candidates got the correct ranking.

## Part e

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q11-6.png)

### Explanation

The more frequently you rebalance, the more accurately you replicate the option and the smaller the standard deviation (SD) of the profit and loss (P&L) histogram. The less you rebalance, the less profit you relinquish, but the less certain that profit is. Hence:

s1 &lt; s3 (Strategy 1 has lower standard deviation than Strategy 3)

### Examiner Report

Most candidates identified the less volatile strategy.
