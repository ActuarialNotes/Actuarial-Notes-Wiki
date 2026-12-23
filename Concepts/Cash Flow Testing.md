---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:cb934aa6aa9150483f6913f491b55c71fb5480dc99d3670d283ada4b9c5c3168
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cash Flow Testing.md
---

**Cash Flow Testing** is a form of [[Asset Adequacy Analysis|asset adequacy analysis]] that projects the timing and amount of the [[Cash Flow|cash flows]] from a set of assets and from the liabilities they support, and compares them under a range of scenarios. It shows whether the assets will be able to pay the obligations as they come due.

In each scenario the asset balance is carried forward year by year. At the end of year $t$ it is

> $$A_t = A_{t-1}\,(1 + i_t) + P_t - B_t - X_t$$

- $i_t$ is the net investment return earned in year $t$, which depends on the scenario's interest rates and on how maturing assets are reinvested.
- $P_t$, $B_t$ and $X_t$ are the premiums received, benefits paid and expenses paid at the end of year $t$.

The scenario passes when the balance is not negative after the last liability has been paid. A company may also look at the balances in between, because a shortfall in one year has to be met by borrowing or by selling assets.

> [!example]- Does this block pass both interest rate scenarios? {Example}
> A closed block of claims will pay $\$30$, $\$40$ and $\$50$ million at the end of the next three years. It is backed by a one-year bond that costs $\$110$ million and pays $\$115$ million at the end of year 1. Any balance after year 1 is reinvested for a year at a time, at 4.5% in the level scenario and 2% in the falling scenario.
>
> > [!answer]-
> > - After the first payment, $115 - 30 = 85$ million is left in both scenarios.
> > - In the level scenario, year 2 ends with $85(1.045) - 40 = 48.8$ and year 3 with $48.825(1.045) - 50 = 1.0$, so the block passes.
> > - In the falling scenario, year 2 ends with $85(1.02) - 40 = 46.7$ and year 3 with $46.7(1.02) - 50 = -2.4$, so it fails.
> > - The shortfall is worth $2.366/1.02^2 = 2.27$ million at the end of year 1 and $2.27 \times 110/115 = 2.18$ million today, which is the extra asset needed to pass.
> > - The block fails because its assets are shorter than its liabilities, which is [[Asset-Liability Mismatch Risk|mismatch risk]].

## Risks tested

The National Association of Insurance Commissioners names six risks as important to cash flow testing:

- Morbidity and [[Mortality|mortality]] change the benefits paid.
- [[Lapse]] changes how many policies stay to pay premiums and claim.
- Asset credit quality covers defaults and downgrades.
- Reinvestment risk is that proceeds and new premiums are invested at lower yields.
- Disintermediation risk is that policyholders withdraw when rates rise, which forces assets to be sold at a loss.

The scenarios should include some in which conditions are moderately adverse. [[Scenario Analysis|Scenarios]] can be a small set of fixed interest rate paths or a large number of random ones.

## Building the projection

For the asset side, the actuary decides how finely to model the assets, the target mix, how sales and purchases keep to that mix, and how long assets with no maturity date, such as equities, are held. Actuarial standards also ask the actuary to reflect defaults, prepayment options and the cost of selling assets.

The two sides interact. Liability cash flows decide how much there is to invest or sell. Interest rates affect the liabilities in turn, through surrenders and through any profit shared with policyholders.

Other teams supply part of the model:

- Accounting explains the reserve rules and the disclosures the output must support.
- Finance and management give the expenses, the overhead and the questions the model must answer.
- Tax specialists give the tax rate and the treatment of each asset class.

## When cash flow testing is needed

The actuary considers it when the combined cash flows could differ materially across plausible economic scenarios. Other methods can be enough where they would not:

| Block | Suitable method | Reason |
|---|---|---|
| Individual long-term care | Cash flow testing | Long liabilities with large interest rate risk |
| Group long-term disability | Demonstration that the reserves are conservative | Moderate interest rate risk, on the disabled life reserve |
| Attained-age Medicare Supplement | Loss ratio method | Short liabilities whose main risk is morbidity |

A [[Asset Adequacy Analysis#Gross premium valuation|gross premium valuation]] suits a block where only the liability cash flows are sensitive.

> [!trap] Testing the assets and liabilities separately
> A test needs both sides in the same scenario. Projecting claims under falling rates while leaving the investment return level hides the reinvestment loss.
