---
id: "inv201-qfiqf-2021s-q13"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Delta Hedging"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Delta+Hedging
  - Concepts/Indexed+Annuity
  - Concepts/Replicating+Portfolio
  - Concepts/Volatility
  - Concepts/Call+Spread
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:10f6a4b64cd76073b531bafef40a07e35bebddc10e8c7480e81c27f6b131c623
  sources:
    - "SOA INV 201 curated past questions, Spring 2021, Question 13, PDF pp. 51-53, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2021, Question 13, PDF pp. 108-114, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021s-q13.md
---

You are an actuary working on an investment product, where the interest credited is based on the growth rate of an underlying stock index S over a 1-year period, and crediting parameters

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-2.png)

## Part a

Derive the replicating portfolio using options for the interest credited above the guaranteed rate, i.e. $\text{Interest Credited}_t - g$. Specify each option, including position, option type, term, and strike ratio $K / S_{t-1}$.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-4.png)

### Examiner Report

Points are awarded for both deriving the formula and correct description of the replication portfolio. Detailed description of the portfolio is required, including, strike ratio, option term, option type.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-5.png)

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-6.png)

Turning point:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-8.png)

> [!note] Editor's note
> The graph shows the interest credited, which runs from 0.01 to 0.05. The portfolio in part a pays only the interest above the 1% guarantee, so its payoff is 0.01 lower throughout: 0 up to a growth rate of 1.11%, rising to 0.04 at 5.56%.

### Examiner Report

Correct shape of the curve as well as identification of both the turning points are required for full credit.

## Part c

(i) Calculate the interest credited on Dec 31, 2019.

(ii) Calculate the cost of the replicating portfolio for the interest credited above the guaranteed rate on Dec 31, 2018.

### Explanation

(i)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-10.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-11.png)

### Examiner Report

For part (i), interest percentage as well as dollar amount need to be specified.

For part (ii), each step needs to be shown clearly and demonstrate how each parameter is calculated.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-9.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-12.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q13-13.png)

### Examiner Report

For part (i), solutions using the variance formula $\sigma^2 \pm 2\sigma k\sqrt{\frac{2}{\pi dt}}$ are awarded full credit as well.

## Part e

(i) Describe the relationship between hedging frequency and the profit.

Describe strategies that can be used for rebalancing.

### Explanation

(i)

The more you rebalance:

- the smaller the hedging error, the more certain about the profit,
- but the greater the cost and the smaller the expected profit as the more of profit is given away in transaction costs.

(ii)

Rebalancing strategies:

- Rebalancing at regular intervals: set a time interval and rebalance at the end of every time step, no matter how little or how much additional options must be traded.
- Rebalancing Triggered by changes in the hedge ratio: set a trigger rate and rebalance only after a substantial change in the hedge ratio has occurred, where the trigger rate is hit.

### Examiner Report

For part (i), the candidate needs to mention smaller hedging error leads to more certainty regarding the profit. "Frequent rebalancing reduces hedging error" does not answer the question.

For part (ii), reasonable description of benchmarks that trigger rebalancing are accepted.
