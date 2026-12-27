---
id: "gi201-giadv-2022s-q2"
exam: "Exam GI-201"
originally_exam: "Exam GIADV"
topic: "Underwriting Profit"
learning_objective: "Financial Economics"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Underwriting+Profit
  - Concepts/Financial+Economics
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:da4db2ad124666ad8cc19f38fc782bcd649344e4a6e0d822e8480398f5675b36
  sources:
    - "SOA GI 201 curated questions, October 7, 2026, GIADV, 2022s, Q2, p. 46, sha256:ca11d2cf229ed4fb18b45a69f2e565374f02b6ef4290c2c5ea6863c4243f9254 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf"
    - "SOA GI 201 curated solutions, GIADV, 2022s, Q2, pp. 76-77, sha256:7fb890ecb893518499afbbbebc9906413df9e812704f416680b03f37fb07944f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-201/gi201-giadv-2022s-q2.md
---

You are calculating premiums and the underwriting profit margin (UPM) using the Risk Adjusted Discount Technique.

## Part a (0.5 points)

Define "Risk Adjusted" in the context of the Risk Adjusted Discount Technique.

### Explanation

The interest rate used for discounting accounts for the degree of risk in the given cash flow.

### Examiner Report

This question required the candidate to respond in Excel for parts (c), (d) and (e). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The solution in this file for parts (c), (d) and (e) is for explanatory purposes only.

## Part b (1 point)

You are given the following assumptions about a one-year policy:

- The premium (P) will be collected one month after policy inception.
- Expenses (E) of 24 will be paid at policy inception.
- Expected losses (L) are 120 and will be paid at policy expiration.
- The tax rate (t) on all income is 25% and taxes will be paid at policy expiration.
- Equity (S) of 90 supports the policy from inception to expiration.
- The risk-free rate is 4.2%.
- The risk-adjusted rate is 1.6%.

State the discount rate (risk-free or risk-adjusted) that should be used with each cash flow.

### Explanation

P: risk-free

E: risk-free

L: risk-adjusted

S: risk-free

## Part c (1.5 points)

The equation for the premium is PV(P) = PV(L) + PV(E) + PV(TUW) + PV(TII).

Calculate each of these five values using a trial premium of 150.

### Explanation

For P = 150:

PV(P) = P / (1 + $r_{F}$)^(1/12) = 150 / 1.042^(1/12) = 149.48661

PV(L) = L / (1 + $r_{A}$) = 120 / 1.016 = 118.11024

PV(E) = E = 24

PV(TUW) = [(P – E) t / (1 + $r_{F}$)] – [L × t / (1 + $r_{A}$)] = 0.70277

PV(TII) = (S + P – E) $r_{F}$ t / (1 + $r_{F}$) = 2.17658

### Examiner Report

PV(cash flow) is the present value of the cash flow, $r_{F}$ is the risk-free rate and $r_{A}$ is the risk-adjusted rate.

## Part d (0.5 points)

Calculate the premium for this policy. (Note: Using Excel's Goal Seek function is an acceptable approach.)

### Explanation

PV(P) = 0.99658P

PV(L) = 118.11024

PV(E) = 24

PV(TUW) = 0.23992P – 35.28572

PV(TII) = 0.01008P + 0.66507

PV(P) = PV(L) + PV(E) + PV(TUW) + PV(TII) so we have

0.74658P = 107.48959

P = 143.97649

### Examiner Report

This question could be answered using one of three approaches: solving for P from the formulas, using Goal Seek so the difference between PV(P) and PV(L) + PV(E) + PV(TUW) + PV(TII) is zero by adjusting P, or using trial and error instead of Goal Seek. The model solution in the Excel solutions spreadsheet used Excel's Goal Seek function. The model solution in this document used the direct solving for P approach.

## Part e (0.5 points)

Calculate the UPM for this policy.

### Explanation

UPM = 1 – (L + E) / P = –0.00016
