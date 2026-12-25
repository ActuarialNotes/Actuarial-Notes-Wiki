---
aliases: []
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0e4258ee446e523c6201d3b7624cbf34fb2758ecf41cf03d681d7049339ff64f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Event Risk.md
---
**Event Risk** is the risk that one sudden event sharply reduces an issuer's ability to pay its debt, and so the value of its bonds. A [[Corporate Bond|corporate bond]] is priced on the issuer's current finances. A takeover paid for with new debt, a large lawsuit, an industrial accident or a change in regulation can change those finances in a day. The usual case is the **leveraged buyout** (LBO), in which a company is bought mostly with borrowed money that the company itself must then repay.

An event that widens the bond's spread changes its price by approximately

> $$\frac{\Delta P}{P} \approx -D_s\,\Delta s$$

- $D_s$ is the bond's [[Corporate Bond#Spread duration|spread duration]].
- $\Delta s$ is the change in its credit spread.

The jump is often hundreds of basis points, so repricing the cash flows at the new yield is better than the approximation.

> [!idea] The idea
> Event risk is a loss on a bond whose issuer hasn't missed a payment and may never miss one.

> [!example]- What does the holder of this bond lose in an LBO, and what would a put at 101 save? {Example}
> An LBO lifts the yield on an 8-year 4.5% bond from 4.5% to 7.0%. The bond has annual coupons and a face value of 100. The put lets the holder sell it back at 101 after a change of control.
>
> > [!answer]-
> > - The bond was at par. Its coupons and principal discounted at 7.0% are worth $85.07$.
> > - Without the put, the holder loses $14.93$, about 15% of the value.
> > - With it, the holder sells back at $101$. The put is worth $101 - 85.07 = 15.93$ at that date.

## Who gains and who loses

The buyer of a company pays its shareholders a premium. Its bondholders keep the same promise from a company with more debt, so value can pass from them to the shareholders. When BCE agreed in 2007 to be bought by a group led by the Ontario Teachers' Pension Plan, its subsidiary Bell Canada was to guarantee about $\$30$ billion of new debt. Shareholders were offered a premium of about 40%. The price of Bell Canada's debentures fell by about 18%, and they were downgraded from investment grade. The debentureholders went to court. The Superior Court of Quebec approved the plan, holding that they had the rights their trust indentures gave them.

LBO losses aren't uniform. In a Federal Reserve Bank of Chicago study of 20 buyouts from 1984 to 1988, the bonds of 12 targets gained value and those of 8 lost it, by between 1.8% and 15.4%.

## Protection

- An **event risk covenant**, or poison put, lets the holder sell the bond back at a fixed price after a change of control, usually when it also brings a downgrade.
- A limit on new debt, or on pledging assets, makes a highly leveraged purchase harder.
- A coupon that rises on a downgrade pays the holder for part of the loss.
- Holding many issuers and industries keeps any one event small.

The protection has a price. A study of U.S. corporate bonds found that yields on bonds without event risk covenants were on average 21 basis points higher than on bonds with them from the same firm.

> [!trap] Relying on the rating
> A rating describes the issuer as it is. A strong company with steady cash flow and little debt can be an attractive target for a buyout, so a high rating alone doesn't mean low event risk.
