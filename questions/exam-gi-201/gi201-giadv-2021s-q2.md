---
id: "gi201-giadv-2021s-q2"
exam: "Exam GI-201"
originally_exam: "Exam GIADV"
topic: "Underwriting Profit"
learning_objective: "Financial Economics"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Underwriting+Profit
  - Concepts/Financial+Economics
  - Concepts/Internal+Rate+of+Return
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6c0812482ec28194fa857dceaea4cdba05489e5e2f5c5ba25fa0853c05dfff28
  sources:
    - "SOA GI 201 curated questions, October 7, 2026, GIADV, 2021s, Q2, p. 44, sha256:ca11d2cf229ed4fb18b45a69f2e565374f02b6ef4290c2c5ea6863c4243f9254 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf"
    - "SOA GI 201 curated solutions, GIADV, 2021s, Q2, pp. 73-74, sha256:7fb890ecb893518499afbbbebc9906413df9e812704f416680b03f37fb07944f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-201/gi201-giadv-2021s-q2.md
---

Discounted cash flow analyses may use a net present value (NPV) approach or the internal rate of return (IRR) method. However, there is a problem that exists with the IRR method.

## Part a (1 point)

Describe the problem with the IRR method.

### Explanation

The IRR equation is solved by trial and error. However, if the cash flows change sign more than once, then multiple solutions for the IRR can occur.

### Examiner Report

This question required the candidate to respond in Excel for parts (b) and (c). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (b) and (c) are for explanatory purposes only.

## Part b (2.5 points)

You are calculating the underwriting profit margin (UPM) for a one-year policy using the Risk Adjusted Discount Technique with the following assumptions:

- The premium will be collected at policy inception.
- Expenses of 24 will be paid as follows:
  - 35% paid six months before policy inception; and
  - 65% paid at policy inception.
- Losses are expected to be 120 and will be paid as follows:
  - 40% paid nine months after policy inception; and
  - 60% paid at policy expiration.
- The tax rate on all income is 25% and taxes will be paid at policy expiration.
- Equity of 90 supports the policy from policy inception to policy expiration.
- The risk-free rate is 3.4%.
- The risk-adjusted rate for losses is 0.6%.

Calculate the premium for this policy.

### Explanation

In this solution, the following abbreviations are used:

- PV = present value
- L = losses
- E = expenses
- C = equity
- TUW = tax on underwriting income
- TII = tax on investment income

The question did not state whether or not discounting was required for tax purposes. As such, the tax on underwriting income could be based on either undiscounted or discounted amounts. The model solution presented here assumes that the tax is on undiscounted underwriting income.

P = PV(E) + PV(L) + PV(TUW) + PV(TII)

PV(E) = 24 × (0.35 / $1.034^{-0.5}$ + 0.65) = 24.1416

PV(L) = 120 × (0.4 / $1.006^{0.75}$ + 0.6 / 1.006) = 119.3557

PV(TUW) = (0.25) (P – E) / 1.034 – (0.25) L / 1.006 = 0.2418P – 35.6238

PV(TII) = (C + P – E – (0.4)L / 4)(0.034)(0.25) / 1.034 = 0.0082P + 0.4439

P = 108.3174 + 0.25P

→ P = 144.42

## Part c (0.5 points)

Calculate the UPM for this policy.

### Explanation

UPM = 1 – L/P – E/P

UPM = 1 – 120 / 144.42 – 24 / 144.42 = 0.00291 = 0.291%
