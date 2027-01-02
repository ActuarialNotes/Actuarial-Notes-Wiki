---
id: "fm-cq-221"
exam: "Financial Mathematics"
topic: "Reinvestment of Coupons"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Reinvestment+of+Coupons
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:52ddd646bd5cce229dafb145fc79663ee84be88c95eda289ec4fd86afb7c02ad
  sources:
    - "Silber, NYU Stern, Calculating the Annual Return (Realized Compound Yield) on a Coupon Bond, table of reinvested coupons, p.1 (1st coupon of a 4-year bond earns interest for 3 years), sha256:7d8b76de52e329180a5289a4a9e64f6d0aba3498a43d15b0b49a6a0b30ba5410 — https://pages.stern.nyu.edu/~wsilber/couponbonds.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 427, PDF p.111 (coupons accumulated at 5.70%, plus the 7,500 redemption value), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-221.md
---

Three payments are made at the ends of years 1, 2 and 3, and each is reinvested until the end of year 3. For how many years does the first payment earn interest?

- A) 0 years
- B) 1 year
- C) 2 years
- D) 3 years

## Explanation

Each payment is accumulated at the reinvestment rate from its own date to the end of the term. The first is paid at the end of year 1, so it earns interest for 2 years and grows to $K\,(1+j)^2$.

**Why not the others**

- **A** is the last payment, made at the end of the term.
- **B** is the second payment.
- **D** would be a payment made at the start of year 1.
