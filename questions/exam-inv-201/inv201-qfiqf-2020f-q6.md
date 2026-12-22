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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:64b8d37ff83458251c5a4e0783a3edc2d81d140932d4742b7a86478ea51ef4ce
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2020f-q6.md
---

Consider an exotic option A with the following payoff:

- K + S , if S > 2K
- 2S - K , if K &lt; S ≤ 2K
- 2(K - S) + S , if S ≤ K

where S is the underlying asset paying no dividend and K is a constant.

Let B denote the portfolio consisting of one long position in option A and one short position in the underlying asset S , i.e. B = A - S .

## Part a

(i) Sketch the payoff graph for the portfolio B .

(ii) Construct a static hedging strategy for option A , with plain vanilla options and the underlying asset S.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-1.png)

(i)

(ii) B can be replicated by Long 2 Puts at K, Long 1 Call at K, and Short One Call at 2K. Since B is A – S, we also need to Long 1 Share of S.

### Examiner Report

Overall, candidates did well on this part of the question. Most candidates were able to graph the option payoffs successfully for portfolio B and construct the hedging strategy for A.

## Part b

Construct a dynamic delta-hedging strategy for this exotic option A .

### Explanation

From(i),A=C(K)–C(2K)+2P(K)+S

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-3.png)

### Examiner Report

Most candidates knew how to take the derivative of the result in part (a) but were unable to proceed from there to correct the hedging strategy.

## Part c

List pros and cons of static hedging strategies and dynamic hedging strategies.

Assume that S follows

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-4.png)

### Explanation

StaticHedgingStrategy:

Pro:

1.Noneedtoberebalanced.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-5.png)

### Examiner Report

Most candidates did well on this question. Some candidates did not comment on the availability of assets or list both pros and cons.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-6.png)

### Explanation

SolvedΣthroughItolemma

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q6-7.png)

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
