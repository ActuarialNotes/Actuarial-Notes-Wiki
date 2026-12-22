---
id: "inv201-qfiqf-2022s-q12"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Option Greeks"
learning_objective: "Applications and Risks of Derivatives"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Option+Greeks
  - Concepts/Black-Scholes+Model
  - Concepts/Call+Option
  - Concepts/Put+Option
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d4ff64119176ebe9ec51153d7f2d17450a174e5642981d36f3642a410f7c3df1
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2022s-q12.md
---

Assume the Black-Scholes (B-S) framework.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-2.png)

## Part a

Show that the Gamma of the European call is:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-3.png)

### Explanation

Show that the Gamma of the European call is:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-4.png)

## Part b

Prove that the Gamma of a European call is equal to the Gamma of an otherwise

equivalent European put.

### Explanation

Prove that the Gamma of a European call is equal to the Gamma of an otherwise equivalent European put.

Apply the put-call parity equation:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-5.png)

## Part c

Identify whether each of the following statements is true or false. Briefly justify your answer.

(i) Gamma approaches 0 for deep-in-the money calls.

(ii) Gamma approaches 1 for deep-out-of-the-money puts.

(iii) For an out-of-the-money option with an underlying asset price that is exhibiting low volatility, Gamma is expected to be relatively low.

(iv) For an option that happens to be right at-the-money very near to the expiry date, a stable Gamma is likely to be observed.

### Explanation

Identify whether each of the following statements is true or false. Briefly justify your answer.

(i) Gamma approaches 0 for deep-in-the money calls.

(ii) Gamma approaches 1 for deep-out-of-the-money puts.

(iii) For an out-of-the-money option with an underlying asset price that is exhibiting low volatility, Gamma is expected to be relatively low.

(iv) For an option that happens to be right at-the-money very near to the expiry date, a stable Gamma is likely to be observed.

(i) True. For deep-in-the-money calls, the delta has to stay close to +1. The delta will not change much irrespective of the change in the price of the underlying, and thus the rate of change (i.e., gamma) must be close to 0.

(ii) False. For deep out-of-the-money puts, the delta has to stay close to 0. Changes in delta will be strictly limited and so gamma must be close to 0.

(iii) True. Due to low volatility, the probability that the price of the underlying will cross the strike price before the expiry date is relatively low, so we should not expect a strong sensitivity of the delta of the option to changes in the price of the underlying asset.

(iv) False. For small increases or decreases in the price of the underlying, the option delta will quickly converge to 1 or 0 for call or to -1 to 0 for put, so gamma is very unstable.
