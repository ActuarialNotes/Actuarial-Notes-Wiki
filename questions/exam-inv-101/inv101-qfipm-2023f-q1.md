---
id: "inv101-qfipm-2023f-q1"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Private Equity"
learning_objective: "Asset Classes"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Private+Equity
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9ef8967da8d883f36ff86634bfcb4c94efca07c5ead78359e2b2c6140e7b9da9
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 18, pp. 39-40, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 18, pp. 65-69, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023f-q1.md
---

You are an investment actuary at insurance company ABC. Your team is considering venture capital (VC) investments.

## Part a

Explain why venture capitalists are not passive investors.

### Explanation

Venture capitalists are not passive investors because:

- Once they invest in a company, they take an active role either in an advisory capacity or as a Director on the Board
- They monitor the progress of the company, implement incentive plans for the entrepreneurs and management, and establish financial goals for the company
- They provide management insight
- They usually have the right to hire and fire key managers, including the original entrepreneur
- They provide access to consultants, accountants, lawyers, investment bankers, and other business that may acquire the startup company's product

### Examiner Report

The candidates performed below average on this section. While most candidates correctly noted that venture capitalists take an active role in the company, many of them did not provide any additional explanation.

## Part b

Your company has committed \$50 million to a venture fund. The fund has a management fee of 2% and an incentive fee of 20%. During the first year of the investment, the venture capitalist invested \$30 million in a start-up company which generated profits of \$6 million.

Calculate the total compensation the venture capitalist will receive at the end of the first year.

### Explanation

Total Compensation = Management Fee + Incentive Fee

Management Fee = Management Fee Rate \* Committed Capital = 2% \* \$50m = \$1m

Incentive Fee = Max[20% \* Profits, 0] = 20% \* \$6m = \$1.2m

Total Compensation = \$1m + \$1.2m = \$2.2m

### Examiner Report

The candidates performed brilliantly on this section. Most candidates received full credit. A common mistake for those that did not receive full credit was to calculate the management fee using the \$30m of invested capital instead of the \$50m of committed capital. Partial credit was awarded in cases where candidates stated the correct formulas but made a calculation error.

## Part c

After the first year, the venture capitalist considers two investment options, both requiring a \$50 million investment:

Option 1 generates a 5% profit with 90% probability and a 5% loss with 10% probability

Option 2 generates a 50% profit with 20% probability and a 20% loss with 80% probability

(i) Assess which option is more likely to be chosen by the venture capitalist.

(ii) Assess whether the venture capitalist's selection benefits ABC or is optimal for ABC.

### Explanation

(i) Option 2 is more likely to be chosen by the venture capitalist because:

- They will earn a 20% incentive fee on any profit the investment generates. The first option is expected to generate an incentive fee of \$50m \* 5% \* 90% \* 20% = \$0.45m, while the second option is expected to generate a greater incentive fee of \$50m \* 50% \* 20% \* 20% = \$1m.
- The venture capitalist's incentive fee income is similar to the payout of a call option on the profits. This means that the venture capitalist is encouraged to make riskier investments. The venture capitalist will not be penalized if the investment incurs losses (i.e. the call option is free).

(ii) The venture capitalist's choice of Option 2 is not beneficial to ABC because it has a lower expected return.

- Option 2 has an expected return of \$50m \* 50% \* 20% + \$50m \* -20% \* 80% = -\$3m, while Option 1 has an expected return of \$50m \* 5% \* 90% + \$50m \* -5% \* 10% = \$2m.

### Examiner Report

The candidates performed below average on this section. Many candidates correctly identified Option 2 as the strategy most likely to be chosen by the venture capitalist in (i). Some candidates did not provide any supporting calculations and thus received partial credit. Some candidates incorrectly concluded that the venture capitalist would most likely choose Option 1 solely due to its higher expected return, which doesn't consider the "free" call option on the profits. Partial credit was awarded in such instances, provided the underlying expected return calculations were correct. Additionally, many candidates noted that Option 2 was not beneficial to ABC in (ii), but again, some candidates did not provide any supporting calculations and thus received partial credit.

## Part d

Recommend covenants that ABC should include in the venture capital partnership agreements given the answer to part (c).

### Explanation

Examples of recommended covenants are:

- Clawback: Previously paid incentive fees can be recouped at the end/liquidation of the fund if investors have not earned a profit.
- Escrow Agreement: Agreement where a portion of the incentive fees are held in a segregated account until the fund is liquidated. This ensures the venture capitalist does not walk away with profits unless the limited partners also receive profits.

- Prohibition on distribution of profit-sharing fees to the venture capitalist until all committed capital is paid back to the limited partners: The limited partners must be paid back their invested capital before profits are shared with the venture fund. A covenant such as this could also be extended to ensure that the limited partners receive all management fees before the venture capitalist can collect incentive fees.

### Examiner Report

The candidates performed below average on this section. Many candidates listed only one covenant, with the most common response being the clawback covenant.
