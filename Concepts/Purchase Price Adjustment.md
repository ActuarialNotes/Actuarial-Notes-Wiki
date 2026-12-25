---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:20571b00089f8e1a9b28a9c9afdda0a90e1d41876673bdc85853ddf368b84435
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Purchase Price Adjustment.md
---

A **Purchase Price Adjustment** is a change to the price of a business to reflect something the first price didn't allow for, such as a deficit in the seller's pension plan. The buyer and the seller negotiate it. When pension liabilities pass to the buyer with too few assets, the buyer usually asks for a lower price, and a seller handing over a surplus usually asks for a higher one. If both sides agree to count the after-tax deficit, the adjusted price is

> $$P' = P - (1 - \tau)(L - A)$$

- $P$ is the price for a business with no pension deficit.
- $\tau$ is the buyer's tax rate, because contributions to a registered plan are deductible.
- $L$ and $A$ are the pension liabilities and assets the buyer takes on.

> [!example]- How much lower should the price be for this pension deficit on each basis? {Example}
> A buyer offers $\$200$ million for a company whose plan it will take over. Plan assets are $\$90$ million. The liability is $\$100$ million under [[IAS 19]] and $\$112$ million on the buyer's own assumptions, which use a lower discount rate and longer lifetimes. The tax rate is 25%.
>
> > [!answer]-
> > - On the accounting basis the deficit is $100 - 90 = \$10$ million, or $0.75 \times 10 = \$7.5$ million after tax. The price is $\$192.5$ million.
> > - On the buyer's basis it is $112 - 90 = \$22$ million, or $0.75 \times 22 = \$16.5$ million after tax. The price is $\$183.5$ million.
> > - The assumptions are worth $\$9$ million of price, so they are part of the negotiation. Both sides should understand and approve them.

## Share sale or asset sale

- **Share sale.** The buyer acquires the whole company, so it takes the pension plan and any deficit with it.
- **Asset sale.** The buyer chooses what to take. It can leave the plan with the seller, provide benefits for future service only, take over the plan as it stands, or accept a transfer of assets and liabilities for the employees who move. A transfer needs the pension regulator's approval.

The filed actuarial valuation can be up to three years old, so a buyer often asks for an updated one.

## Accounting after the deal

The purchaser records everything it acquires at fair value on the acquisition date, with one main exception for pensions. IFRS 3 requires the acquired plan to be measured under IAS 19. The balance is **goodwill**:

> $$\text{Goodwill} = P' - \text{Net Assets}$$

- $\text{Net Assets}$ is the value of the identifiable assets acquired less the liabilities assumed, including the net pension liability. The formula assumes the buyer acquires all of the shares at once.

A larger pension liability therefore means more goodwill, and it doesn't reduce the buyer's profit on the day.

> [!example]- What goodwill does the buyer record? {Example}
> The buyer pays $\$183.5$ million for the company. Its other identifiable net assets are worth $\$150$ million. Under IAS 19 the plan has an obligation of $\$100$ million and assets of $\$90$ million. Ignore deferred tax.
>
> > [!answer]-
> > - The net pension liability is $\$10$ million. The buyer's own $\$22$ million figure isn't used, because the accounts must follow IAS 19.
> > - Net assets are $150 - 10 = \$140$ million.
> > - Goodwill is $183.5 - 140 = \$43.5$ million.

## The measurement period

If the figures aren't final at the reporting date, the buyer records provisional amounts. For up to one year from the acquisition it corrects them for new information about facts that *existed on the acquisition date*, with the other side of the entry in goodwill. A change caused by later events, such as a fall in the discount rate after the deal, is an ordinary remeasurement and goes to other comprehensive income.

Under U.S. rules the acquired plan is likewise recorded at its funded status. The seller's unamortized [[Past Service Cost|prior service cost]] and [[Actuarial Gain and Loss|gains and losses]] disappear, so the buyer's later cost doesn't include them.

> [!trap] Taking the deficit from the seller's balance sheet
> The accounting deficit is one measure. The funding and wind-up deficits decide the cash the buyer must contribute, and they can be much larger. The price should reflect the cash.
