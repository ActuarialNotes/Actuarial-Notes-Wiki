---
aliases:
  - Termination Provision
  - Surrender Provision
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:2d6efc4ab0f0076e0465fb2bea3e342871ba7a57b9ca2fd237656c2f8f2614bd
  sources:
    - "IAIS, Liquidity Metrics as an Ancillary Indicator (2022), section on surrender values and Table 4, pp.31-33, sha256:470e7b105d0614868adcdbd029807383f5b045479348b821b029d9ced3761b84 — https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf"
    - "IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf"
    - "Surrender Charge | Investor.gov, definition, sha256:49392ccf30771e29d7e3bd023f667319726d1677f52a8129112bdbafd4ce2952 — https://www.investor.gov/introduction-investing/investing-basics/glossary/surrender-charge"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Liability-Termination Provision.md
---
A **liability-termination provision** is a term of an insurance or annuity contract that says when the holder may end it early or withdraw money, how much will be paid, and how quickly. It is an [[Embedded Option|option]] given to the holder, and it decides how much cash the insurer could be asked for in a [[Liquidity Risk|liquidity]] stress.

| Provision | What the holder receives | Effect on the insurer |
| --- | --- | --- |
| Non-surrenderable | Only the scheduled payments | No surrender risk |
| Market value adjustment | A value that moves with current interest rates | Cash may be needed, with little loss on the assets sold |
| Surrender charge | Book value less a charge, usually falling to zero over some years | The charge deters surrender and pays part of the loss |
| Book-value surrender | The full account value on demand | Cash is needed when assets are worth least |
| Instalments | Book value paid over several years | Time to pay from maturing assets |
| Put on a downgrade | The balance at book value, on short notice, if the insurer's rating falls | Many claims at once, when the insurer is weakest |

Two features matter most for liquidity: how long the holder must wait, and what it costs to leave. Institutional holders are also more likely than individuals to act together and quickly. The International Association of Insurance Supervisors sets its [surrender factors](https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf) by these three things, and the factors for institutions are twice those for individuals.

## Book-value surrender

With **book-value surrender** the holder can take the account value whatever has happened to interest rates. When rates rise, the assets fall in value and the account does not, so the holder gains by leaving and reinvesting at the higher rate. The insurer has to sell assets at a loss to pay. The holder has a put option on the assets, with the book value as its strike.

A **market value adjustment** removes most of this option. With a credited rate $i$, a current rate $j$ for new contracts and $n$ years left in the guarantee, a common form is

> $$\text{Surrender value} = \text{Book value} \times \left(\frac{1+i}{1+j}\right)^{n}$$

> [!example]- What does a book-value surrender cost when rates have risen? {Example}
> A contract with a book value of $\$100$ million is credited 3% a year and has five years left. New contracts pay 5%. The backing assets have the same yield and term as the contract.
>
> > [!answer]-
> > - The assets are worth about $100(1.03/1.05)^5 = \$90.83$ million.
> > - A holder with book-value surrender receives $\$100$ million, and the insurer loses $\$9.17$ million.
> > - With a market value adjustment the holder receives $\$90.83$ million. The insurer has no loss and the holder nothing to gain by leaving.
> > - A surrender charge of 5% would leave $100 - 5 = \$95$ million to pay. The holder still gains $\$4.17$ million by leaving, so the charge is too small to stop the surrender.

A market value adjustment protects the insurer's value and not its cash. Holders who fear for the insurer will still leave, and the $\$90.83$ million has to be found.

## Which clients leave

- **Rate-driven surrenders** follow the gap between the credited rate and what competitors pay. They can be modelled, as in [[Dynamic Policyholder Behavior]], and they build up over months.
- **Confidence-driven surrenders** follow a downgrade or bad news and can come within days. Surrender charges do little to slow them, because holders fear losing more than the charge.

## Effect on the investment strategy

A liability that can be surrendered at book value has to be backed by short, liquid assets, which earn less. One with a market value adjustment can be backed by longer assets, and one that can't be surrendered can back illiquid loans. The yield given up on liquid assets is a cost of the provision and belongs in its price. [[Liquidity Risk Management]] sets out how the limits are chosen.

> [!trap] Treating a surrender charge as protection in every case
> A charge that falls to zero protects the insurer only in the early years. A block of business sold in one year reaches the end of its charges together, so a rise in rates at that time meets a large balance free to leave at book value.
