---
id: "f2pc-an-111"
exam: "Exam F2PC"
topic: "Contract Boundary"
learning_objective: "IFRS17 financial reporting"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Contract+Boundary
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:81ee2d6764ba02ee372ad4fcecf37d145c6ac61d658bd411fc2db86fbf07d5a3
  sources:
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued), paragraphs 2, 24, 33-35, 103 and B61-B66, sha256:25eef30a7e3b2fe68d57a1e3058da659e71f506d0818bb1d623941d02c25c1e2 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html"
    - "CIA educational note, IFRS 17 - Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts (June 2022), pp. 13-14 and 40, sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333 — https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-111.md
---

A Canadian insurer sells a home systems policy with a three-year term. Claims rise as furnaces and appliances age. Two versions are being considered. For one policy, the expected cash flows are:

| Year | Expected claims |
| --- | ---: |
| 1 | \$200 |
| 2 | \$300 |
| 3 | \$420 |

- **Version A.** The premium is \$330 a year. On each anniversary the insurer may change the premium for its whole portfolio of these policies, to any level that reflects the portfolio's risk. It can't change the premium of one policyholder alone.
- **Version B.** The premium starts at \$225. Repricing rights are the same as in Version A, and each year's premium is set to cover only that year's expected claims and expenses.

The insurer can't cancel either version during the term. Assume that no policyholder cancels. Ignore expenses, discounting and the risk adjustment.

## Part a (3 points)

Determine the contract boundary of each version.

### Explanation

Under IFRS 17, paragraph 34, the obligation to provide cover ends in either of two situations:

- (a) The insurer can reassess the risks of the particular policyholder and reprice to reflect them fully.
- (b) The insurer can reassess and fully reprice the portfolio that contains the contract, **and** the premiums charged up to that date don't take into account risks of later periods.

Situation (a) applies to neither version, because the insurer can't reprice one policyholder. Both versions give the insurer the right to reprice the portfolio, so the second condition of (b) decides.

- **Version A: the full three years.** The premium of \$330 in year 1 is well above the expected claims of \$200. It is a level premium that prepays part of the higher claims of years 2 and 3, so (b) fails.
- **Version B: the first anniversary.** Each premium covers its own year only, so (b) is met when the portfolio can be repriced. Years 2 and 3 are treated as new contracts when they are recognized.

## Part b (2 points)

For Version A, calculate the expected net inflow under your boundary. Show what it would be if the boundary were wrongly set at the first anniversary, and explain the consequence for the financial statements.

### Explanation

- Three-year boundary: ${}3 \times 330 - (200 + 300 + 420) =$ **\$70**.
- One-year boundary: ${}330 - 200 =$ **\$130**.

**Consequence.** With the wrong boundary, the contract would look almost twice as profitable, and the \$130 would be recognized as profit over the first year. Year 3, considered on its own, has a loss of \$90 (330 less 420). Early profit would be overstated, and the loss would appear in year 3. The correct boundary spreads the \$70 over the three years of service.

Paragraph 34 is quoted in the CIA's educational note on the liability for remaining coverage (June 2022, pp. 13–14).
