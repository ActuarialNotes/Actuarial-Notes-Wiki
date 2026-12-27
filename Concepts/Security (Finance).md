---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:29ce30f5935e05256cf715fbe6a9e9088b85d4dcc51882d164ece575f75ffef4
  sources:
    - "Bonds | FINRA.org, buying and selling bonds; accrued interest, sha256:d6ac3165ca76e8a0e77c22e1e65bcf942af72c8825f63ee8125c2d9b1ccd371a — https://www.finra.org/investors/investing/investment-products/bonds"
    - "SEC, Investor Bulletin: What Are Corporate Bonds?, p.4, covenants, sha256:fcdfdef506909c8ddff4587923fdad418638510edea880df08bf514f3dbf1c37 — https://www.sec.gov/files/ib_corporatebonds.pdf"
    - "CALCULATION OF THE CLEAN PRICE OF A BOND IN A CASH MANAGEMENT BOND REPURCHASE OPERATION, p.1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf"
    - "Bid Price | Investor.gov, definition, sha256:d48b6893e751222be1695bbcf429218587b1969e3a2c032daf5c5cf9d4e9d172 — https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-price"
    - "U.S. Securities Act of 1933, section 3(a)(8), sha256:c67e553505b0329d7c00c49efc2503685cbb2b107883b025025320478522bfc8 — https://www.govinfo.gov/content/pkg/COMPS-1884/pdf/COMPS-1884.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Security (Finance).md
---

A **security** is a financial instrument that can be issued to investors and sold on by them, and that gives its holder a claim on the issuer's cash flows, assets or profits. A bond is a security that promises stated payments, and a share is one that carries what is left after every promised payment has been made.

| Type | What the holder has | Examples |
| --- | --- | --- |
| Debt | A promise of interest and principal, ranking ahead of shareholders | [[Government Bond\|Government bonds]], [[Corporate Bond\|corporate bonds]], [[Mortgage-Backed Security\|mortgage-backed securities]] |
| Equity | A residual claim, usually with a vote | Common shares |
| Hybrid | Features of both | Preferred shares, convertible bonds |

A [[Derivative Instrument|derivative]] takes its value from another asset, rate or index. It may be listed and traded like a security, or it may be a private contract that cannot be sold without the other party's consent.

## Financial products

A **financial product** is any contract sold to provide investment, protection or credit. Securities are financial products, and so are insurance policies, annuities, guaranteed investment contracts and bank deposits, which are usually agreements with one institution and not instruments traded among investors. The difference matters for [[Liquidity Risk|liquidity]]. The holder of a security raises cash by selling it to someone else, and its issuer pays nothing before maturity. The holder of a deposit or a cashable annuity raises cash by asking the issuer for it.

## Terms of a debt security

These terms are used in the same way by regulators, such as [FINRA](https://www.finra.org/investors/investing/investment-products/bonds) and the [U.S. Securities and Exchange Commission](https://www.sec.gov/files/ib_corporatebonds.pdf).

- **Par value**, also called face value or principal, is the amount repaid at **maturity**.
- The **coupon rate** is the annual interest as a percentage of par.
- **Seniority** is the order in which creditors are paid in a default. A **secured** bond also has named assets pledged to it.
- **Covenants** are promises that limit what the issuer may do, such as taking on more debt.
- An [[Embedded Option|embedded option]], such as a right to call the bond early, belongs to one of the parties and is part of the price.

## Terms of trading

- The **primary market** is where a security is first sold, and the issuer receives the money. The **secondary market** is where investors trade it with one another.
- The **bid** is the price at which a dealer will buy and the **ask** the price at which the dealer will sell. The gap between them is a cost to the investor.
- A **long position** is owning the security. A **short position** is having borrowed and sold it, with a duty to return it later.
- The **clean price** of a bond leaves out the interest earned since the last coupon. The **dirty price** adds it, and is what the buyer pays. The Bank of Canada calls it the [settlement price](https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf).

> [!example]- What does an investor earn from a bond bought and sold six months apart? {Example}
> A dealer quotes a 4% annual-coupon bond at a clean price of 98.40 bid and 98.80 ask, per 100 of par, on the day after a coupon. Six months later the quote is 99.10 bid and 99.50 ask. The investor buys on the first date and sells on the second.
>
> > [!answer]-
> > - The investor buys at the ask, 98.80, with no accrued interest.
> > - The sale is at the bid, 99.10, plus half a year of accrued interest, $4/2 = 2.00$, for a dirty price of 101.10.
> > - The gain is $101.10 - 98.80 = 2.30$, a return of $2.30/98.80 = 2.33\%$ for the six months.
> > - The mid price rose by 0.70, and the bid-ask spread of 0.40 took more than half of that.

> [!trap] Reading a quoted bond price as the amount paid
> Bond quotes are clean. Leaving out accrued interest understates what the buyer pays, by up to a full coupon just before a payment date.
