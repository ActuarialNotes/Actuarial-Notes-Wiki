---
aliases:
  - Agency Bond
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:cc80fb32dabf93fb064e0274e9c0885107575fbe8a3cf7cae8e1940bf3f06456
  sources:
    - "CMHC, Guarantee of Canada Mortgage Bonds, text of the guarantee, sha256:cf8e257779a3371b308618acc220f9dd717866a21cb0e202a26de710a280e6c3 — https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/securitization/canada-mortgage-bonds/canada-mortgage-and-housing-corporations-guarantee-of-canada-mortgage-bonds"
    - "CMHC, Canada Mortgage Bonds Program User Guide (2018), programme overview and swap terms, sha256:4ab922b839cc6721b3f65cb4ce3a2125d859611c0c2a1813a0579bf37a15fd26 — https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/programguide/cmb-user-guide-2018-en.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Agency Security.md
---
An **Agency Security** is a debt security issued by a government agency, or by a separate issuer whose payments a government agency guarantees. Its [[Credit Risk|credit risk]] depends on the legal form of the government's support, and it is usually less liquid than the government's own [[Government Bond|bonds]], so it pays a somewhat higher yield.

## Forms of government support

| Support | What the holder can rely on |
| --- | --- |
| Direct obligation of the government's agent | The government itself owes the payments |
| Guarantee of timely payment | An agency pays on the due date if the issuer doesn't |
| Ownership or sponsorship only | No legal claim on the government; support is an expectation |

## Canada Mortgage Bonds

**Canada Mortgage Bonds** (CMBs) are issued by Canada Housing Trust No. 1, a special purpose trust, and Canada Mortgage and Housing Corporation (CMHC) guarantees the timely payment of their interest and principal. CMHC is an agent of the Crown, so the guarantee carries the full faith and credit of Canada.

The trust uses the money raised to buy insured residential mortgages packaged as National Housing Act [[Mortgage-Backed Security|mortgage-backed securities]] (NHA MBS). A CMB pays a fixed coupon every six months or a floating coupon every quarter, and all of its principal at maturity. The mortgages pay interest and principal every month, so the trust enters [[Swap|swaps]] that exchange the mortgage cash flows for the bond's. Principal received before the bond matures is reinvested, and the swap counterparties carry the risk that it earns less.

| | Government of Canada bond | CMB | NHA MBS |
| --- | --- | --- | --- |
| Backing | Canada directly | CMHC guarantee | CMHC guarantee |
| Principal | At maturity | At maturity | Monthly, with prepayments |
| [[Prepayment Risk\|Prepayment risk]] to the holder | None | None | On pools that allow prepayment |
| Main source of extra yield | None | Liquidity | Liquidity and prepayment |

> [!example]- How much can a CMB's spread widen in a year before it does worse than a Government of Canada bond? {Example}
> A 5-year CMB yields 3.30% and a 5-year Government of Canada bond 3.00%. The CMB's [[Modified Duration|modified duration]] at the end of the year will be 3.7.
>
> > [!answer]-
> > - The CMB earns $3.30\% - 3.00\% = 0.30\%$ more over the year.
> > - A widening of $\Delta s$ costs about $3.7\,\Delta s$ of its price.
> > - The two are equal at $\Delta s = 0.30\%/3.7 = 0.081\%$, about 8 basis points.
> > - Default isn't the concern, since both carry Canada's credit. The risk is selling when liquidity is poor and spreads are wide.

## Comparing agency securities

An investor looks at four things: who owes the payments and how firm the guarantee is, whether the principal can come back early, how easily the bond can be sold, and what capital or investment policy rules apply. A yield spread over government bonds that comes from prepayment is a payment for an [[Embedded Option|embedded option]] the holder has sold, so it isn't comparable with one that comes from liquidity.

> [!trap] Reading the guarantee as protection from every loss
> A guarantee of timely payment covers default. It doesn't cover a fall in price when yields rise, or an NHA MBS bought above par and prepaid at par.
