---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:ef00f9c89fbeae0e603b2fce94f1e6eacf72b59f60472a9f32055176fea0b8da
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), sections 7.5.1, 7.5.2.4, 8.6 and 8.7, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 33 to 36 and B74 to B81, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Interest-Crediting Rate.md
---

An **Interest-Crediting Rate** is the rate of interest an insurer adds to the money it holds for a policyholder. In group insurance it applies under [[Refund Accounting|refund accounting]], to the [[Claims Fluctuation Reserve|claims fluctuation reserve]], refunds left on deposit and the reserves for claims. The interest credited in a year is

> $$I = r_c \times F$$

- $r_c$ is the interest-crediting rate.
- $F$ is the average of the funds held during the year, less any deficit the policyholder owes.

The insurer keeps the difference between what the assets earn, $r_e$, and what it credits. Its margin is $(r_e - r_c) \times F$. A deficit is charged interest in the same way.

> [!example]- What does the insurer earn on this group's funds? {Example}
> A group's average funds in the year are a disability reserve of $\$30$ million, a claims fluctuation reserve of $\$6$ million and an [[IBNR]] reserve of $\$4$ million. The agreement credits 3.0%, and the assets earn 3.6%.
>
> > [!answer]-
> > - The funds are $30 + 6 + 4 = \$40$ million.
> > - Interest credited is $0.030 \times 40 = \$1.20$ million.
> > - The insurer keeps $(0.036 - 0.030) \times 40 = \$0.24$ million.

## Ways of setting the rate

| Method | How it moves | Suits |
| :--- | :--- | :--- |
| Floating short-term rate | With the market, at once | Deposits and other funds that can be withdrawn |
| Portfolio average, less a margin | Slowly, with the insurer's whole portfolio | Stable funds, at the price of some subsidy between groups |
| Guaranteed deposits of set terms | Fixed for each deposit until it matures | Long disability reserves |

How these work for individual products is on [[Crediting Methodology]].

## Interest rate guarantees

A guarantee fixes the rate for a period, or sets a floor under it. It moves [[Interest Rate Risk|interest rate risk]] from the policyholder to the insurer, so the insurer has to choose assets that earn the guaranteed rate whatever happens to the market. The usual choice is bonds or mortgages with payments timed to the guarantee, called [[Cash Flow Matching|cash flow matching]], or with the same [[Duration Matching|duration]].

> [!example]- Which assets should back this guarantee? {Example}
> An insurer guarantees 4.0% for five years on $\$10$ million of refund funds. It can buy one-year deposits yielding 4.5%, or five-year bonds paying a 4.6% annual coupon. Suppose one-year rates fall to 2.5% after the first year.
>
> > [!answer]-
> > - Deposits earn $\$450{,}000$ in year 1 and $\$250{,}000$ in year 2, against $\$400{,}000$ credited. The insurer gains $\$50{,}000$ and then loses $\$150{,}000$ a year.
> > - Bonds earn $\$460{,}000$ every year, so the insurer keeps $\$60{,}000$ a year.
> > - The bonds match the guarantee.
> > - They carry another risk. If yields rise to 6% after a year and the policyholder may withdraw the full $\$10$ million, the bonds are worth only $\$9{,}514{,}885$.
> > - The insurer should limit withdrawals, or pay market value on them.

## Effect on pricing new business

A policyholder compares quotes on the total of premium and expected refund. A higher credited rate raises the refund, or lets the insurer charge less for benefits paid over many years. The effect is large for disability and tiny for dental, where money is held for weeks.

> [!example]- What does one point of interest do to the cost of a disability claim? {Example}
> A new claim pays $\$24{,}000$ at the start of each year for up to 10 years, and 85% of open claims stay open each year.
>
> > [!answer]-
> > - The present value is $24{,}000 \sum_{t=0}^{9} \left(\frac{0.85}{1+i}\right)^t$.
> > - At 3% it is $\$117{,}215$, and at 4% it is $\$113{,}896$.
> > - Crediting one point more lowers the claim cost in the price by 2.8%.
> > - If the insurer's assets earn only 3%, the lower price is a loss that builds up over ten years.

An insurer that credits more than new money earns, to win business, is paying for growth out of its margin or its capital.

## Effect on valuation

The refund agreement has its own reserve basis, with its own interest rate. When the rate credited is higher than the rate the policyholder's reserves need, the excess flows into future refunds, and those refunds are a liability of the insurer.

> [!example]- What does an excess credited rate add to the liability? {Example}
> The policyholder's disability reserve needs interest of 4%. Deposits guaranteed at 5% back it for two more years, when the reserve will average $\$10$ million and then $\$8$ million. Discount at 4.5%.
>
> > [!answer]-
> > - The excess is $0.01 \times 10{,}000{,}000 = \$100{,}000$ in the first year and $\$80{,}000$ in the second.
> > - With payments at year end, the present value is $100{,}000/1.045 + 80{,}000/1.045^2 = \$168{,}952$.
> > - The insurer adds this to its liability for refunds, unless a deficit would absorb it.

When the deposits mature before the claims end, the later rate is unknown, and the insurer bears reinvestment risk only as far as the agreement guarantees a rate. Under [[IFRS 17]], interest that the insurer must credit is part of the cash flows of the contract. The [[IFRS 17 Discount Rates|discount rate]] is set separately, from market rates.

> [!trap] Crediting a short rate on assets invested long
> A floating credited rate backed by bonds, property or shares can exceed what the assets earn in a year. The credited rate and the assets should move together.
