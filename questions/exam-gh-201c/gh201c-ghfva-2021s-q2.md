---
id: "gh201c-ghfva-2021s-q2"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVA"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Reserve
  - Concepts/Disability+Income+Insurance
  - Concepts/Experience+Rating
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:78833faa88298a13de7aa96cbb183570c63603ba1b4b252ddd6ee5c2254a88b0
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVA, Spring 2021, Q2, pp. 11-12, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVA, Spring 2021, Q2, pp. 8-12, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH FVA Spring 21 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfva-2021s-q2.md
---

You are the reserving actuary for Northern Insurance Company, a small Canadian insurance company offering long-term disability (LTD) group insurance.

## Part b (1 point)

Employer A has an experience rating refund (ERR) provision in its contract. The future experience of Employer A through the end of its rate guarantee period is projected as follows:

- Premium: \$1,000,000
- Expense Premium: \$300,000
- Profit Charges: \$10,000
- Policyholder Liabilities on New Claims: \$600,000
- Interest Credited: \$10,000
- Interest Required on Existing Policyholder Liabilities: \$15,000
- Policyholder Margin on Existing Claim Liabilities: \$3,000
- Policyholder Margin on New Claim Liabilities: \$6,000
- Policyholder Valuation Expense: \$10,000
- Claims Administration Charges: \$20,000
- Discount Rate: 0%

Calculate the future ERR liability for Employer A. Show your work.

### Explanation

The future experience rating refund (ERR) liability is calculated by summing the present value of the following:

- Margins (over the term of the claim liability) from the benefit cash flow difference between the policyholder and statutory liabilities (the "policyholder margin") on existing claims and future claims incurred before the end of the rate guarantee period
- Guaranteed interest credited less interest required on the policyholder liabilities to the end of the interest guarantee period
- Policyholder valuation expense less claims administration charges
- Differences between premiums and expected policyholder charges for retention (excluding risk charge) and claims (using policyholder liability bases) to the end of the premium rate guarantee period.

**Future ERR Liability = PV(ERR) = ERR since discount rate is 0%**

= Policyholder Margin on Existing Claim Liabilities

+ Policyholder Margin on New Claim Liabilities

+ Interest Credited

– Interest Required on Existing Policyholder Liabilities

+ Policyholder Valuation Expense

– Claims Admin Charges

+ Premium

– Expense Premium

– Profit Charges

– Policyholder Liabilities on New Claims

= \$3,000 + \$6,000 + \$10,000 - \$15,000 + \$10,000 - \$20,000 +\$1,000,000 -

\$300,000 - \$10,000 - \$600,000 = \$84,000

### Examiner Report

Candidates found this question challenging and missed key components of the formula or applied components incorrectly.

Credit was given to candidates who described the formula that they were using and then for the calculation that was performed.

## Part c (1 point)

Employer B has been a policyholder for several years. You are given the following information on Employer B's claim reserve development during 2020. Amounts are in thousands of dollars.

| Claim Duration | Reserve at 1 Jan 2020 | Actual Claim Payments | Valuation Interest Amount | Reserve at 31 Dec 2020 |
|---|---|---|---|---|
| 5+ | 300 | 50 | 10.0 | 260 |
| 4 | 140 | 25 | 4.6 | 130 |
| 3 | 180 | 20 | 6.4 | 160 |
| 2 | 230 | 50 | 7.2 | 190 |
| 1 | 300 | 65 | 9.4 | 240 |

Evaluate the adequacy of the claim reserves:

(i) For each individual claim duration.

(ii) For the lifetime of the policy..

Show your work and justify your answer.

### Explanation

The gain/loss for each claim duration and the total overall needs to be calculated.

**Gain (loss)= Reserve at 1/1 – Reserve at 12/31 – claim payments + valuation interest**

| Claim Duration | Reserve at 1 Jan 2020 | Actual Claim Payments | Valuation Interest | Reserve at 31 Dec 2020 | 2020 Gain (loss) |
|---|---|---|---|---|---|
| 5+ | 300 | 50 | 10.0 | 260 | 0.0 |
| 4 | 140 | 25 | 4.6 | 130 | -10.4 |
| 3 | 180 | 20 | 6.4 | 160 | 6.4 |
| 2 | 230 | 50 | 7.2 | 190 | -2.8 |
| 1 | \$300 | 65 | 9.4 | 240 | 4.4 |

2020 total gain for the Lifetime of the Policy = 0 – 10,400 + 6,400 – 2,800 +

4,400 = -\$2,40

(i) As long as the gain is equal to or greater than zero, the reserve is adequate. Therefore, the reserve was adequate for durations 1, 3 and 5 but not adequate for durations 2 and 4 as determined by the losses during those durations.

(ii) The reserve was not adequate for the lifetime of the policy as determined by the \$2,400 loss overall.The overall gain (loss) is the sum of the individual gains and losses.

### Examiner Report

Candidates did very well with this question. Many were able to articulate the formula correctly and calculate the gains and losses of each duration and then calculate the sum of the gains and losses to understand the reserve adequacy over the lifetime of the policy.
