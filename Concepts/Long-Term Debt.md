---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d62715b48f3d27b10a2f666412341258753ffc6b2feeae576b27f004398a4a74
  sources:
    - "OpenStax: 13-1-explain-the-pricing-of-long-term-liabilities, whole page — https://openstax.org/books/principles-financial-accounting/pages/13-1-explain-the-pricing-of-long-term-liabilities (sha256 b2ab748a7e19e22aa368faf483e216f95e254bdfd371658c43cbb307ad77ae1f)"
    - "OpenStax: 17-2-the-costs-of-debt-and-equity-capital, whole page — https://openstax.org/books/principles-finance/pages/17-2-the-costs-of-debt-and-equity-capital (sha256 b18c9f050b8b279eb60463417939297a5ec82cf90e747f271950169fbc8040e6)"
    - "OpenStax: 17-6-alternative-sources-of-funds, convertible debt — https://openstax.org/books/principles-finance/pages/17-6-alternative-sources-of-funds (sha256 613b3344ebe4b4cb769a8bac2ccc97b72577fa58f4e45e92a2e818e28c49c11e)"
    - "OpenStax: 10-1-characteristics-of-bonds, whole page — https://openstax.org/books/principles-finance/pages/10-1-characteristics-of-bonds (sha256 6f1b261c7dc2179c0e2f4a27f5dcf3beec57e0ba404c102352f83cd750be475a)"
    - "OpenStax: 10-4-risks-of-interest-rates-and-default, whole page — https://openstax.org/books/principles-finance/pages/10-4-risks-of-interest-rates-and-default (sha256 1d6180d5d28af891edfd20060743800fb5c9bdeb4c762bb751bc346f94f1422f)"
    - "OpenStax: 6-4-solvency-ratios, think it through — https://openstax.org/books/principles-finance/pages/6-4-solvency-ratios (sha256 b9daceee644b98c2d83f586c372d0131a55e07e4fc01db158809f3be56a60b09)"
    - "FDIC examination modules, Commercial and Industrial Lending (10/25), p. 1 — https://www.fdic.gov/risk-management-manual-examination-policies/commercial-and-industrial-lending (sha256 be916f6079730f2ad6712ec3d6d0d003eb8c1b7847d24c71cac745015f59cd98)"
    - "OpenStax: 14-1-explain-the-process-of-securing-equity-financing-through-the-issuance-of-stock, debt against equity — https://openstax.org/books/principles-financial-accounting/pages/14-1-explain-the-process-of-securing-equity-financing-through-the-issuance-of-stock (sha256 21e5cfde5df76e5594dd39daf09d4fca294586eda16f6b59dbd76e03863f7a3e)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 2, 2.3 — https://financialmanagement.pressbooks.tru.ca/chapter/module-2-maturity-matching/ (sha256 cd534f218297836702fe9214a2acbc4fb621e2f61e501e256102941e04253485)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 5, 5.3 — https://financialmanagement.pressbooks.tru.ca/chapter/module-5-permanent-debt-and-equity-financing/ (sha256 a65d705061c3ca7479f05f5bcdb7a8e95710937bc5c9cdd00a51b9ddddf47655)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Long-Term Debt.md
---

**Long-Term Debt** is money a company has borrowed and must repay more than one year from now, usually with interest. It pays for assets that last, such as buildings and equipment, or for acquisitions. The main measure of its cost to the borrower is the after-tax rate, which is

> $$\text{After-tax cost of debt} = r_d\,(1-\tau)$$

- $r_d$ is the rate the company would pay to borrow today, which for a traded bond is its yield to maturity.
- $\tau$ is the corporate tax rate. Interest lowers taxable income, within any limit the law sets ([[Corporate Taxation]]).

> [!example]- What does this bond issue cost the company after tax? {Example}
> A company's bonds carry a 4% coupon and trade at a yield of 5%. Its tax rate is 21%.
>
> - The cost is based on the 5% yield, because new debt would have to offer that rate.
> - The after-tax cost is $0.05(1 - 0.21) = 3.95\%$.

## Forms

| Form | Lender | Features |
| :--- | :--- | :--- |
| Term loan | A bank or other single lender | Repaid by instalments from the business's cash flow; often funds fixed assets |
| Secured bond | Many investors | Backed by a named asset, which is sold for the bondholders if the company fails |
| Debenture | Many investors | Unsecured; rests on the company's credit |
| Zero-coupon bond | Many investors | No interest payments; sold below face value |
| Convertible bond | Many investors | Holder may exchange it for a fixed number of shares; carries a lower rate in return |
| Callable bond | Many investors | The company may repay early, for example to refinance at a lower rate ([[Callable Bond]]) |

Debt that lasts a few years is called intermediate or medium-term. A revolving credit facility, which usually runs for three to five years, is one form ([[Short-Term Financing]]). Seniority and covenants are explained under [[Corporate Bond#Seniority, security and covenants|corporate bonds]].

> [!example]- How much of each payment on a term loan is interest? {Example}
> A company borrows $\$500{,}000$ at 6% for four years, repaid by equal annual payments.
>
> - The payment is $500{,}000 \times 0.06/(1 - 1.06^{-4}) = \$144{,}296$.
> - Interest in the first year is $0.06 \times 500{,}000 = \$30{,}000$, so $\$114{,}296$ repays principal.
> - The balance after one year is $\$385{,}704$.
> - A bond on the same terms would pay $\$30{,}000$ each year and the full $\$500{,}000$ at the end.

## The issuer's view

- **Advantages.** Existing owners keep their votes and share of profit. Interest is deductible, and the cost is fixed when the rate is fixed.
- **Disadvantages.** Interest and principal are due whether or not the business does well. More debt raises the risk of default, and covenants can limit further borrowing.

> [!example]- Can the company borrow without breaking its covenant? {Example}
> A loan agreement limits debt to equity to 0.50. The company has liabilities of $\$3$ million and equity of $\$9$ million, and wants to borrow $\$2$ million.
>
> - Debt to equity is now $3/9 = 0.33$.
> - After the loan it would be $5/9 = 0.56$, above the limit.
> - The company can borrow at most $0.50 \times 9 - 3 = \$1.5$ million, and has to raise the rest as [[Equity Capital|equity]].

## The investor's view

A lender receives set payments and ranks ahead of shareholders, and gives up any share in the company's growth. The main risks are default, a rise in interest rates that lowers the price of a fixed-rate bond ([[Interest Rate Risk]]), and early repayment of a callable bond when rates fall. A bond that is hard to sell carries a higher yield to make up for it.

> [!trap] Using the coupon rate as the cost of debt
> The coupon was set when the bond was issued. The cost of borrowing today is the current yield to maturity.
