---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:08cfb39ecc93670b5e683bd0562d2cefa8b3cc893eb16dac66e56fda9f7b6ac7
  sources:
    - "Pension Benefits Standards Regulations, 1985 (Canada), Schedule III, sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml"
    - "Ontario, R.R.O. 1990, Regulation 909, s. 78 and following, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Investment Rules.md
---

**Pension Investment Rules** are the legal limits and duties that govern how a pension fund's assets are invested. Canadian law sets a general duty of prudence, a written policy and a short list of numerical limits.

Most of the numbers are federal. Schedule III of the *Pension Benefits Standards Regulations, 1985* sets them for federal plans, and provinces such as Ontario adopt the federal rules by reference with some changes (Regulation 909, sections 66 and 79).

| Rule | Limit in Schedule III |
|:--|:--|
| Concentration | No loan or investment that would bring the total with one person and its associates and affiliates to 10% or more of the market value of the plan's assets |
| Control | At most 30% of the votes that elect a corporation's directors, with exceptions such as real estate corporations |
| Related parties | No loans to the employer or other related parties and no investment in their securities, with exceptions such as a pooled fund open to other investors |

> [!example]- Do these three investments break the limits? {Example}
> A plan has assets of $\$250$ million. It holds $\$18$ million of a bank's shares and $\$9$ million of the same bank's bonds. It owns 35% of the voting shares of a listed manufacturer, worth $\$6$ million. It is offered a $\$2$ million secured loan to its own sponsor.
>
> > [!answer]-
> > - The limit for one issuer is $0.10 \times 250 = \$25$ million. Shares and bonds count together, so the bank stands at $\$27$ million and breaks it.
> > - The manufacturer is only 2.4% of the fund, but 35% of the votes is above the 30% limit.
> > - The sponsor is a related party, so the loan isn't allowed, however good the security.

## The investment policy

The administrator must adopt a **statement of investment policies and procedures** (SIPP) and review it at least once a year. Section 7.1 of the federal regulations lists what it covers:

- the categories of investments and loans, including derivatives
- diversification, the target asset mix and the expected return
- liquidity
- lending of cash or securities
- the use of voting rights
- how investments without a market price are valued
- related party transactions

In a [[Defined Benefit Plan|defined benefit plan]] the actuary receives a copy, because the target mix feeds the discount rate. In Ontario the mix also sets part of the [[Margin for Adverse Deviations#Margins in a pension valuation|provision for adverse deviations]]. An Ontario SIPP must also say whether environmental, social and governance factors are considered, and how (Regulation 909, section 78(3)).

## Prudence

The limits don't make an investment suitable. An administrator can stay inside every one of them and still fail in the duty to invest as a prudent person would with someone else's money. A fund wholly in small technology stocks, with no issuer above 10%, is one example.

> [!trap] Measuring the 10% limit at the original cost
> Schedule III measures the limit on market value, both of the holding with that person and of the whole plan. It tests a new loan or investment: a holding that has grown past 10% by itself bars further purchases.
