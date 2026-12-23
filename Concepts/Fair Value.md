---
aliases:
  - Fair Value Accounting
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d533abc6ea2ac70f40f83360b05a593ada2a8272361108256d6cde475b9e53ba
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Fair Value.md
---
The **Fair Value** of an asset or liability is the price that would be received to sell the asset, or paid to transfer the liability, in an orderly transaction between market participants at the measurement date. This is the definition in [[IFRS]] 13 *Fair Value Measurement*.

The definition has five parts:

1. **An exit price.** It is the price to sell or transfer now, not the price paid at purchase, which is an entry price.
2. **A market-based measurement.** It uses the assumptions market participants would use, including those about risk. The holder's intention to keep the asset or settle the liability is not relevant.
3. **An orderly transaction.** It is not a forced sale.
4. **The principal market.** This is the market with the greatest volume and activity for the item. If there is none, the most advantageous market is used.
5. **The measurement date.** Market conditions on that date apply.

The price is not reduced for transaction costs. It is adjusted for the cost of transporting an asset whose location matters.

> [!example]- What is the fair value of this asset, which trades in two markets? {Example}
> The holder can sell in either market. The asset must be transported to the market where it is sold.
>
> | | Market A | Market B |
> | :--- | ---: | ---: |
> | Price ($) | 52 | 50 |
> | Transport cost ($) | 4 | 4 |
> | Transaction cost ($) | 6 | 2 |
>
> > [!answer]-
> > - If A is the principal market, the fair value is $52 - 4 = \$48$, even though selling in B would leave more cash.
> > - If neither is the principal market, compare the net proceeds, $52 - 4 - 6 = 42$ in A and $50 - 4 - 2 = 44$ in B. B is the most advantageous market.
> > - The fair value is then $50 - 4 = \$46$. Transaction costs help choose the market and are not deducted from the price.

## The fair value hierarchy

IFRS 13 ranks the inputs to a valuation by how observable they are:

| Level | Inputs | Example |
| :--- | :--- | :--- |
| 1 | Unadjusted quoted prices in active markets for the identical item | A listed share |
| 2 | Other observable inputs, direct or indirect | A bond priced from observable yield curves and credit spreads |
| 3 | Unobservable inputs | A private placement or an insurance liability valued with the entity's own assumptions |

A Level 1 price is used without adjustment, except in limited cases. The whole measurement takes the level of the lowest-level input that is significant to it. The level describes the inputs, not the technique.

> [!example]- Which level is this private placement bond in? {Example}
> The bond is valued by discounting its cash flows. The risk-free curve is observable. The credit spread is the insurer's own estimate, and it has a significant effect on the value.
>
> > [!answer]-
> > - The risk-free curve is a Level 2 input.
> > - The credit spread is unobservable, a Level 3 input, and it is significant.
> > - The whole measurement is in Level 3.

## Valuation techniques

When there is no quoted price, one or more of three approaches is used, with as many observable inputs as possible:

- The **market approach** uses prices from transactions in identical or comparable items.
- The **cost approach** uses the current cost of replacing the asset's service capacity.
- The **income approach** converts future amounts to one current amount, for example with a present value or an option pricing model.

Under the income approach with contractual cash flows, the fair value is

> $$FV = \sum_{t} \frac{CF_t}{(1+y)^t}$$

- $CF_t$ is the cash flow at time $t$.
- $y$ is the market rate of return on comparable cash flows with the same risk.

> [!example]- What is the fair value of a 3-year $\$1{,}000$ bond with 3% annual coupons when comparable bonds yield 5%? {Example}
> - The coupons are worth $30/1.05 + 30/1.05^2 + 30/1.05^3 = 81.70$.
> - The principal is worth $1{,}000/1.05^3 = 863.84$.
> - The fair value is $81.70 + 863.84 = \$945.54$.

## Fair value of a liability

The liability is assumed to be transferred to another market participant and to stay outstanding. It is not assumed to be settled. Its fair value reflects **non-performance risk**, which includes the entity's own credit risk.

> [!example]- How does an insurer's own credit downgrade change the fair value of its debt? {Example}
> An insurer owes $\$1{,}000{,}000$ in 5 years. Its market borrowing rate rises from 4% to 5.5% after a downgrade.
>
> > [!answer]-
> > - Before the downgrade the fair value is $1{,}000{,}000/1.04^5 = \$821{,}927$.
> > - After it the fair value is $1{,}000{,}000/1.055^5 = \$765{,}134$.
> > - The liability falls by $\$56{,}793$, a gain caused by weaker credit.
> > - If the debt is designated at fair value through profit or loss, IFRS 9 puts the part of the change due to own credit risk in [[Comprehensive Income|other comprehensive income]], unless that would create or enlarge an accounting mismatch.

## Where insurers use fair value

| Item | Measurement under IFRS |
| :--- | :--- |
| Debt held only to collect principal and interest | Amortized cost |
| Debt held both to collect and to sell, paying only principal and interest | Fair value through other comprehensive income |
| Other financial assets | Fair value through profit or loss |
| Insurance contracts under [[IFRS 17]] | Fulfilment cash flows plus the contractual service margin, not fair value |
| Assets of a pension or benefit plan | Fair value, deducted from the benefit obligation under IAS 19 |

[[Fulfilment Cash Flows|Fulfilment cash flows]] look at the insurer's own cost of fulfilling its contracts and leave out its own non-performance risk. A fair value looks at what a market participant would charge and includes that risk. Fair value still has a role in IFRS 17. Under the *fair value approach* at transition, the [[Contractual Service Margin|contractual service margin]] is the fair value of a group of contracts less its fulfilment cash flows.

## Strengths and weaknesses

- A Level 1 or Level 2 value rests on current market evidence that others can observe.
- A Level 3 value depends on the entity's own assumptions, which readers cannot observe. IFRS 13 therefore asks for more disclosure about it.
- Fair values move with market rates and spreads. If assets are at fair value and the related liabilities are not, profit shows an **accounting mismatch**.

> [!trap] Using the purchase price
> Purchase price is an entry price. It often equals fair value on the day of purchase, and it stops being relevant once market conditions change.
