---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:edce6635de77a94a4a277097e6be6154ccca79bb1a818b3da6f748d63c2dc963
  sources:
    - "TreasuryDirect, Understanding Pricing and Interest Rates, Bills; Bonds and Notes — https://www.treasurydirect.gov/marketable-securities/understanding-pricing/ (sha256 2d90f07c0be88de66d54fcc72828402b64ab09617a0c32d9640ecc7544e51af0)"
    - "TreasuryDirect, Treasury Bills, whole page — https://www.treasurydirect.gov/marketable-securities/treasury-bills/ (sha256 6f3a282740092a133616a92c4b9b95f45390fb713bddcc988ada369b72959296)"
    - "TreasuryDirect, Treasury Notes, whole page — https://www.treasurydirect.gov/marketable-securities/treasury-notes/ (sha256 820c41b5fe7782394f6cba35dfe646a57df2b33873fabc256a845244b8acdcb7)"
    - "TreasuryDirect, Treasury Bonds, whole page — https://www.treasurydirect.gov/marketable-securities/treasury-bonds/ (sha256 b5d110f3157949d79c58761f092dd235d6bbf7df01c71755a9bf50a4173cacf7)"
    - "TreasuryDirect, TIPS, whole page — https://www.treasurydirect.gov/marketable-securities/tips/ (sha256 d112c21f984f7e983435b09402bec0030bebea821c6e7cac702a1ce7d898fde4)"
    - "TreasuryDirect, Floating Rate Notes, whole page — https://www.treasurydirect.gov/marketable-securities/floating-rate-notes/ (sha256 3f11e1ca284f30408c15599e1ed9b5f7410dd06e00e49421bbd9601f729d63f3)"
    - "TreasuryDirect, STRIPS, whole page — https://www.treasurydirect.gov/marketable-securities/strips/ (sha256 267dc36e63e517e14f68f93c9cc02f22a94baaf4ef11430d48be7d4a1fa1bb38)"
    - "Government of Canada, Spring Economic Update 2026, Annex 3: Debt Management Strategy, Tables A3.2-A3.5 — https://budget.canada.ca/update-miseajour/2026/report-rapport/anx3-en.html (sha256 2e01ad321b96a71b886a6ebe41d7bb1e62326ed46a618ba70a413fe1aee44024)"
    - "SEC Investor Bulletin: Municipal Bonds, An Overview, whole page — https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products-0 (sha256 6f6633586537414a85c6fa24d4c9a5c9d44bc3ff6a80187697c6d0732d40c8f0)"
    - "SEC, Investor.gov: Bonds, What are the benefits and risks of bonds? — https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds (sha256 b139d2ad367c886511ab6f914e23c437e96f54af575d35ca0105c7f72e420868)"
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), p. 57 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "31 CFR Part 356, Appendix B, section II.A (price of a security with semiannual interest) — https://www.law.cornell.edu/cfr/text/31/appendix-B_to_part_356 (sha256 13bb94cbc11e93e029090d50c182c62bf2cc79467dbfd228a4334007814d0eed)"
    - "FINRA, Spread the Word: What You Need to Know About Bond Spreads — https://www.finra.org/investors/insights/spread-word-what-you-need-know-about-bond-spreads (sha256 8dd702f4a78127412a4543e1c9748ecb3ddd936d6d8998a9405e49752eaef719)"
    - "Siegel, Benchmarks and Investment Management (AIMR Research Foundation, 2003), printed pp. 89-92 (duration and pension liabilities) — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2003/rf-v2003-n1-3922-pdf.pdf (sha256 dab97a00ea1085fd8d81bf7606008c652f80a57e32a9f8172320cc26b42878ec)"
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), p. 59 (bonds held to maturity) — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Government Bond.md
---

A **Government Bond** is a debt security issued by a national, regional or local government. The issuer pays interest on a stated schedule, if the bond carries interest, and repays the face value at maturity. The price per 100 of face value is the present value of those payments:

> $$P = \sum_{k=1}^{2n} \frac{c/2}{(1+y/2)^k} + \frac{100}{(1+y/2)^{2n}}$$

- $c$ is the annual coupon per 100 of face value, paid in two halves.
- $y$ is the yield to maturity, compounded semi-annually.
- $n$ is the number of years to maturity.

A bond sells at par when its yield equals its coupon rate, below par when the yield is higher and above par when it is lower.

> [!example]- How far do a 10-year and a 30-year Treasury fall if yields rise from 3.5% to 4.5%? {Example}
> - Both pay a 3.5% coupon and start at par.
> - The coupon is $1.75$ every six months, now discounted at $2.25\%$.
> - The 10-year price falls from $100$ to $92.02$, a loss of $8.0\%$.
> - The 30-year price falls from $100$ to $83.63$, a loss of $16.4\%$.
> - The longer bond has the greater [[Interest Rate Risk|interest rate risk]].

## U.S. Treasury securities

The U.S. Treasury sells five types of marketable security, with these terms as of December 2026:

| Security | Term | Cash flows |
| :--- | :--- | :--- |
| Bills | 4 to 52 weeks | Sold at a discount, with face value paid at maturity |
| Notes | 2, 3, 5, 7 or 10 years | Fixed interest every six months |
| Bonds | 20 or 30 years | Fixed interest every six months |
| Inflation-protected securities (TIPS) | 5, 10 or 30 years | Fixed rate on a principal that follows consumer prices |
| Floating rate notes | 2 years | Quarterly interest at a rate tied to the 13-week bill |

Notes and bonds can be split into **STRIPS**, where each payment trades as a separate security with a single cash flow.

A bill is quoted on a discount rate. Its price is

> $$P = F\left(1 - \frac{d\,t}{360}\right)$$

- $F$ is the face value.
- $d$ is the annual discount rate.
- $t$ is the number of days to maturity.

> [!example]- What does a $\$1{,}000$ bill with 182 days to run cost at a discount rate of 4%? {Example}
> - The discount is $1{,}000 \times 0.04 \times 182/360 = 20.22$.
> - The price is $1{,}000 - 20.22 = \$979.78$.

The interest on a TIPS moves with its principal. If prices rise 3%, a principal of $\$1{,}000$ becomes $\$1{,}030$, and a 2% coupon pays $0.01 \times 1{,}030 = \$10.30$ for the half-year. At maturity the holder gets the adjusted principal or the original, whichever is greater.

## Government of Canada securities

The Government of Canada issues treasury bills with terms of 3, 6 and 12 months. For the 2026-27 fiscal year, its plan for regular bonds has terms of 2, 5, 10 and 30 years, along with some green bonds.

## State and municipal bonds

U.S. states and local governments issue municipal bonds. A **general obligation bond** is backed by the issuer's credit or its power to tax. A **revenue bond** is paid from one source, such as highway tolls, and isn't backed by taxes. Their interest is often exempt from U.S. federal income tax.

## Risks

- Interest rate risk grows with the bond's [[Duration|duration]].
- [[Inflation|Inflation]] erodes the value of fixed payments, except on inflation-linked bonds.
- Liquidity risk is that no buyer is found when the holder wants to sell.
- [[Credit Risk|Credit risk]] is the risk that the issuer misses a payment. U.S. Treasuries carry the full faith and credit of the government. A revenue bond depends on its one source of income.

## Role in a portfolio

Treasuries are the usual reference for [[Corporate Bond|corporate bond]] yields. The yield on a corporate bond less that on a Treasury of the same maturity is its credit spread, the extra yield an investor could earn for taking on more risk. A pension plan with long fixed liabilities may see long bonds as low-risk, because their duration is close to that of the liabilities.

> [!trap] Treating a government bond as free of risk
> A Treasury held to maturity repays its face value. A holder who sells earlier can lose money, as the 30-year bond above shows.
