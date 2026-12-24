---
id: "inv201-qfiqf-2023f-q10"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Equity-Linked Insurance"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Equity-Linked+Insurance
  - Concepts/Embedded+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:33e32a030f17d65de0974b2cb6cfbc594b375c52ac7bd6b90b6242b15095365f
  sources:
    - "SOA INV 201 curated past questions, Fall 2023, Question 10, PDF pp. 75-77, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2023, Question 10, PDF pp. 157-161, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023f-q10.md
---

For a variable annuity (VA) contract with a GMDB rider, the following are defined:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-2.png)

> [!note] Editor's note
> The force of mortality should have a minus sign: $\mu_{x+t} = -\frac{d\,{}_{t}p_x/dt}{{}_{t}p_x}$. A benefit paid on death at time $s$ is discounted by $e^{-r(s - t)}$, not $e^{-r(T - t)}$, in $\Omega_t$ and $\Upsilon_t$. The answer uses the right factor from the put price on.

## Part a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-5.png)

> [!note] Editor's note
> The put is on the fund, so $F_t = S_te^{-mt}$ belongs where the answer has $S_t$, inside $d_1$ as well. The delta given in the question should have $-e^{-ms}N(-d_1)$ in its first integral, with no $G$.

### Examiner Report

This question is testing the candidates' ability to recognize embedded option in a variable annuity contract with a GMDB rider and derive a delta-rho hedge for it. In addition, it tests the candidates' knowledge of how the difference between the model and actual outcomes affect the hedging results for this product. Overall, the attempt rate for this question was low, especially for parts a) and b) which involve calculations.

Most candidates did not attempt this part of the question. To earn points for this question, candidates needed to manipulate the given equation for $L_{t}$ and derive the equation for the expected value. Partial points were awarded to the candidates who successfully took the calculation further than copying down the given equation, mostly for recognizing that $E\left[e^{-r(s-t)}\max(G-F_s,0)\right]$ is a put option and writing down the value.

## Part b

Derive the positions of stock, zero-coupon bond and money market account for a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-6.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-8.png)

> [!note] Editor's note
> With the corrected delta (see the note in part a), the stock terms cancel and $B_t = \int_t^T \frac{T - s}{T - t}\,Ge^{-r(s - t)}N(-d_2)\,{}_{s}p_x\,\mu_{x+s}\,ds$. The term in $(1 - G)$ should not be there.

### Examiner Report

A lot of candidates did not attempt this part of the question. To earn points for this part, candidates needed to correctly describe the positions in underlying, bond, and money market account to set up the hedge, and derive the equation for the positions, especially for $\rho_t$ and $B_t$. Partial points were awarded for describing the hedge, although most candidates did not finish the derivation of the positions.

## Part c

Describe the hedging effectiveness you expect to observe under each of the 3 models of simulating interest rates (specified in the table above). Explain your reasoning.

### Explanation

For the control where interest rate is not simulated stochastically, and follows the

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-10.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-11.png)

### Examiner Report

Many of the candidates who attempted this question did relatively well, as they were able to correctly order the three models for their hedging effectiveness and describe reasoning for their response. But some candidates did not properly understand the question and directly compared the pros and cons of the three models for interest rate hedging, which did not earn points.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-9.png)

Describe changes in hedging effectiveness in comparison to part (c) for the Interest rate model 1 and the Interest rate model 2.

### Explanation

For interest rate model option 1, using the one-factor Vasicek model to develop the hedge should improve the hedging effectiveness when compared to using

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q10-12.png)

### Examiner Report

Some candidates did well on this part, though many did not properly understand the question and made general comparison of the two models for interest rate hedging, which did not earn points.
