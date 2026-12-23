---
id: "inv201-qfiqf-2021s-q1"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Market Price of Risk"
learning_objective: "Valuation of Derivatives"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Market+Price+of+Risk
  - Concepts/Girsanov's+Theorem
  - Concepts/Martingale
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:26a2700056a1fa14667e74b3fd0adfbc2fd6d6a7082e83f66747b714ee5480b4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021s-q1.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-1.png)

## Part a

Determine the market price of risk for all t ≤ 1.

### Explanation

The market price of risk is defined as

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-2.png)

### Examiner Report

The focus of this question is understanding the differences and implications of real-world versus risk-neutral probability measures by applying Ito's lemma, Girsanov's theorem, and the Radon-Nikodym ("R-N") derivative. Candidates struggled to show this understanding, especially for parts (c) and (d). Detailed commentaries are listed underneath each part.

There is a typo in the question, where the "S" is missing in the process of $\mathrm{dS}_{t}$ when 0 ≤ t ≤ 0.5. The correct process should be $\mathrm{dS}_{t}$ = 0.05$S_{t}$dt + 0.2$S_{t}$$\mathrm{dW}_{t}$. But most candidates identified the typo. Overall, most candidates were able to calculate the correct market price of risk. Credits were also given to the answers using the wrong process as stated in the question.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-5.png)

### Examiner Report

Candidates were able to apply Ito's Lemma to get $\mathrm{dlnS}_{t}$ and to express $S_{t}$ in terms of $S_{0.5}$. But they had difficulties calculating the expected value. Some candidates also demonstrated that they did not understand $S_{0.5}$ is a known quantity and can be treated as constant in the expectation.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-6.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-8.png)

### Examiner Report

Candidates performed poorly on this question. One source for this question (Chin et al) has many typos related to the Radon-Nikodym derivative. (page 222-223, 225, 239, 240). Whereas the other source - page 194-196, 203, 205, 218, 219 and 234 of (Chin el al) have the correct Radon-Nikodym derivatives. Credit was given to answers using the wrong R-N derivative as stated in the incorrect source.

For candidates that provided a general form of the R-N derivative, a common mistake made was to use $\lambda _{t}$ with the incorrect sign on the first integral component.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-9.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q1-10.png)

### Examiner Report

Candidates had the most difficulty with this part. Many were able to prove the no drift condition, but failed to mention Girsanov's theorem or the R-N derivative as justification for the substitution of a different standard Wiener process under an equivalent measure. A complete response should demonstrate and justify the relationship between the two Wiener processes.
