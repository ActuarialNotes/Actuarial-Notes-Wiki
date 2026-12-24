---
id: "inv201-qfiqf-2020f-q6"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Static Hedging"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Static+Hedging
  - Concepts/Dynamic+Hedging
  - Concepts/Delta+Hedging
  - Concepts/Black-Scholes-Merton+PDE
  - Concepts/Exotic+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d398ffff5b1fc4e897ed6ad48d0e8ab77fbbac265706133b60d111fcfdfc04e9
  sources:
    - "SOA INV 201 curated past questions, Fall 2020, Question 6, PDF pp. 45-47, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2020, Question 6, PDF pp. 96-101, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2020f-q6.md
---

Consider an exotic option A with the following payoff:

- K + S , if S > 2K
- 2S - K , if K &lt; S ≤ 2K
- 2(K - S) + S , if S ≤ K

where S is the underlying asset paying no dividend and K is a constant.

Let B denote the portfolio consisting of one long position in option A and one short position in the underlying asset S , i.e. B = A - S.

## Part a

(i) Sketch the payoff graph for the portfolio B .

(ii) Construct a static hedging strategy for option A , with plain vanilla options and the underlying asset S.

### Explanation

(i)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-1.png)

(ii) B can be replicated by Long 2 Puts at K, Long 1 Call at K, and Short One Call at 2K. Since B is A – S, we also need to Long 1 Share of S.

### Examiner Report

Overall, candidates did well on this part of the question. Most candidates were able to graph the option payoffs successfully for portfolio B and construct the hedging strategy for A.

## Part b

Construct a dynamic delta-hedging strategy for this exotic option A .

### Explanation

From (i), A = C(K) – C(2K) + 2P(K) + S

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-3.png)

> [!note] Editor's note
> In the first line, the term $\partial P(K)/\partial S$ should be multiplied by 2, as it is in the next line. The cash position is delta times $S$ less $A$, not less $B$.

### Examiner Report

Most candidates knew how to take the derivative of the result in part (a) but were unable to proceed from there to correct the hedging strategy.

## Part c

List pros and cons of static hedging strategies and dynamic hedging strategies.

### Explanation

Static Hedging Strategy:

Pro:

1. No need to be rebalanced.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-5.png)

### Examiner Report

Most candidates did well on this question. Some candidates did not comment on the availability of assets or list both pros and cons.

## Part d

Assume that S follows

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-6.png)

### Explanation

Solve dΣ through Ito lemma

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-7.png)

> [!note] Editor's note
> Several lines leave out $S^2$. The term from Itō's lemma is $\tfrac12\sigma^2S^2\,\partial^2V/\partial S^2\,dt$, as in the last line.

### Examiner Report

Many candidates did not recognize that the rebalancing factor was also a function of stock price and treated it as a constant in solving this question. Candidates who received full points recognized this fact.

## Part e

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-8.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-9.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-10.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-11.png)

### Examiner Report

Many candidates were unsure how to complete the first proof or use the result in part (i) to determine the value in part (ii). Most candidates successfully listed several drivers of the P&L using realized and implied volatility.
