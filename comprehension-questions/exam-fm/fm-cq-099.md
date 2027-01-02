---
id: "fm-cq-099"
exam: "Financial Mathematics"
topic: "Level Payment Annuity"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Level+Payment+Annuity
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e236bc3b3d8ffef6953fee3e8ccf916dcdd2e0cc6036f0aa4cb1129ce9db6b71
  sources:
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 2: Annuities (King Saud University lecture slides), §2.2, each payment at time t is multiplied by v^t, PDF p.8, sha256:87879381a7eab372acc4b2be98e1ef0c0f4889f32caa6d379d4f40e71d053aeb — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_4.pdf"
    - "Alps, Using Duration and Convexity to Approximate Change in Present Value (SOA study note FM-24-17), §2, formula (2.1), PDF p.4, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-099.md
---

A loan is repaid by $n$ level payments of $K$ at the end of each period, plus a lump sum $C$ paid with the last of them. At rate $i$ per period, what is the present value of the repayments?

- A) $K\,a_{\overline{n}|i} + C$
- B) $K\,a_{\overline{n}|i} + C\,v^n$
- C) $(K + C)\,a_{\overline{n}|i}$
- D) $K\,a_{\overline{n}|i} + C\,v^{n+1}$

## Explanation

The level payments are worth $K\,a_{\overline{n}|i}$. The lump sum is paid once, at time $n$, so it is discounted for $n$ periods and adds $C\,v^n$.

**Why not the others**

- **A** adds the lump sum without discounting it, as though it were paid at time 0.
- **C** treats $C$ as an addition to every payment. It is paid only once.
- **D** discounts the lump sum one period too far. It is paid at time $n$, with the last level payment.
