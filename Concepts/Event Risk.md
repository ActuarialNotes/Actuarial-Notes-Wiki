---
aliases: []
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-b
  content_hash: sha256:1c7fc4b1937c5fe5762250fa1e5b7e37b47c9c634b0c5e804a6ac266cbfcb006
  sources:
    - "Bennett Jones, BCE, Bondholders and the Oppression Remedy (2008), whole article, sha256:0916c0a26318852c5de42d7b06200813c854614da455785580ab41b2f0781219 — https://www.bennettjones.com/Publications-Section/Updates/BCE-Bondholders-and-the-Oppression-Remedy?sc_lang=en"
    - "Sallée and Tournier, Canadian Bar Review, passage on the BCE plan and the appeals, sha256:9ace653c461e26036503a24aacb1c002f5f2659a214f94892f84bed929142147 — https://cbr.cba.org/index.php/cbr/article/download/4127/4120/4127"
    - "Federal Reserve Bank of Chicago, Chicago Fed Letter, January 1989, results for 20 buyouts, table 4, sha256:ea1c3f514ae1e980eb58d1062699939e6903092eaacd3c5d93cee625e57686bd — https://www.chicagofed.org/publications/chicago-fed-letter/1989/january-17"
    - "Feldhütter and co-authors, paper on leveraged buyouts and bond spreads, introduction (21 basis points between protected and unprotected bonds), sha256:5abcaab91db861b43ef141d6a8b74510a2ad221e2af7cd01b5656b67dbfe72a2 — https://research-api.cbs.dk/ws/files/60082880/peter_feldh_tter_et_al_leveraged_buyouts_acceptedmanuscript.pdf"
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

The buyer of a company pays its shareholders a premium. Its bondholders keep the same promise from a company with more debt, so value can pass from them to the shareholders. When BCE agreed in 2007 to be bought by a group led by the Ontario Teachers' Pension Plan, its subsidiary Bell Canada was to guarantee about $\$30$ billion of new debt. Shareholders were offered a premium of about 40%. The price of Bell Canada's debentures fell by about 18%, and they were downgraded from investment grade. The debentureholders went to court. The Superior Court of Quebec approved the plan, holding that they had the rights their trust indentures gave them. The Quebec Court of Appeal reversed the decision, and the Supreme Court of Canada restored it in 2008.

LBO losses aren't uniform. In a Federal Reserve Bank of Chicago study of 20 buyouts from 1984 to 1988, the bonds of 12 targets gained value and those of 8 lost it, by between 1.8% and 15.4%.

## Protection

- An **event risk covenant**, or poison put, lets the holder sell the bond back at a fixed price after a change of control, usually when it also brings a downgrade.
- A limit on new debt, or on pledging assets, makes a highly leveraged purchase harder.
- A coupon that rises on a downgrade pays the holder for part of the loss.
- Holding many issuers and industries keeps any one event small.

The protection has a price. A study of U.S. corporate bonds found that yields on bonds without event risk covenants were on average 21 basis points higher than on bonds with them from the same firm.

> [!trap] Relying on the rating
> A rating describes the issuer as it is. A strong company with steady cash flow and little debt can be an attractive target for a buyout, so a high rating alone doesn't mean low event risk.
