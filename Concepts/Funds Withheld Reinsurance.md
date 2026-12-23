---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1a7db0dd68803d4798e1d0ca2eaa621433c87a7491e09331842934a8ba1fd9bd
  sources:
    - "SOA, Exam CP-341 questions and solutions from earlier exams (PDF page numbers), Spring 2024 question 2, pp. 17-19, Spring 2023 question 6, pp. 53-56 (settlement and balance) and Spring 2021 question 6, pp. 66-67 (balance sheets), sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf"
    - "SOA, Exam CP-341 July 2026 solutions, question 1, p. 2, question 2, p. 6 (treaty investment guidelines), and question 7, p. 30 (security), sha256:acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf"
    - "SOA, Exam CP-341 November 2025 solutions, question 1, pp. 2-3, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), Chapter 10, Section 10.3.1 (collateral, funds withheld and the 5-year example), sha256:0ddfe31f86876948f1908a9c331d94546d6315d5faa5a308c61a315164a4a2d3 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-10-credit-reinsurance"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Funds Withheld Reinsurance.md
---

**Funds Withheld Reinsurance** is [[Coinsurance Reinsurance|coinsurance]] in which the insurer that cedes the business, the cedant, keeps the assets that would have gone to the reinsurer. The reinsurer sets up its share of the [[Reserve|reserve]]. The cedant records a liability for the assets it holds, the funds withheld payable, and the reinsurer records an asset of the same amount.

The cedant credits the reinsurer with investment income on the balance. When the balance is kept equal to the ceded reserve, the amount paid to the reinsurer at the end of a period is

> $$\text{Settlement} = F_0 + I + P - B - A - F_1$$

- $F_0$ and $F_1$ are the opening and closing balances of funds withheld.
- $I$ is the investment income credited on the balance.
- $P$, $B$ and $A$ are the ceded premiums, the ceded benefits and the allowance.

A negative settlement is paid by the reinsurer to the cedant.

> [!example]- What is the settlement for the year on this funds withheld treaty? {Example}
> The amounts for the ceded share, in millions, are:
>
> | Item | Amount |
> | --- | ---: |
> | Opening funds withheld | 100 |
> | Closing ceded reserve | 104 |
> | Premiums | 10 |
> | Benefits | 6 |
> | Allowance | 1 |
>
> The cedant credits $5\%$ on the opening balance, and the funds withheld always equal the ceded reserve.
>
> > [!answer]-
> > - The income credited is $0.05(100) = 5$.
> > - The settlement is $100 + 5 + 10 - 6 - 1 - 104 = 4$.
> > - The cedant pays the reinsurer $4$ million, which is the reinsurer's gain for the year before its own expenses.

## Why the assets are withheld

- **Security.** If the reinsurer fails, the cedant already holds the assets behind the ceded reserve. In the United States and Canada, funds withheld can serve as collateral for [[Credit for Reinsurance|credit for reinsurance]] with a reinsurer that isn't licensed there.
- **Fewer transfers.** Assets don't have to be sold or moved at the start, so the cedant avoids realizing gains and losses.
- **Control.** The cedant keeps managing the investments.

The reinsurer gives up control of the assets and depends on the cedant to pay what it owes. Its treaty may set investment guidelines for the withheld assets.

> [!example]- Does this funds withheld arrangement secure a 20-year treaty? {Example}
> A Canadian insurer cedes business to an unregistered reinsurer for 20 years. The funds are withheld for 5 years, and the balance is then paid to the reinsurer.
>
> - The liabilities last for 20 years, but the security lasts for 5.
> - After year 5 the insurer would again depend on the reinsurer's ability to pay.
> - The arrangement earns no capital credit, because the collateral must be available for the whole term of the treaty.

## Funds withheld and modified coinsurance

In both forms the cedant holds the assets. They differ in who holds the reserve:

| | Funds withheld | Modified coinsurance |
| --- | --- | --- |
| Ceded reserve held by | Reinsurer | Cedant |
| Cedant takes a reserve credit | Yes | No |
| Cedant's liability to the reinsurer | Funds withheld payable | None for the assets |

> [!trap] Expecting the balance sheet to shrink
> The cedant's reserve falls, but the funds withheld payable takes its place. Apart from any allowance, total assets and total liabilities don't change.
