---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a400da0dc9d581d4d002ed16ae7f683632f7dd1d2b3d1bf2d817e63332678390
  sources:
    - "OpenStax: 19-1-what-is-working-capital, whole page — https://openstax.org/books/principles-finance/pages/19-1-what-is-working-capital (sha256 ff52aa3aa4ad37f534b729212473a7d0e771ae270e8000b641a555ae2632d5ca)"
    - "OpenStax: 19-2-what-is-trade-credit, whole page — https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit (sha256 045b5bd3e43fc07fcd153e561943d190445f3533edc7977774d95ec96df12bc0)"
    - "OpenStax: 19-3-cash-management, Table 19.3 — https://openstax.org/books/principles-finance/pages/19-3-cash-management (sha256 011ac8234479628f48d5a74ff7cf7c2e6c81edba375a71429b82b6d077675cfc)"
    - "OpenStax: 12-4-prepare-journal-entries-to-record-short-term-notes-payable, whole page — https://openstax.org/books/principles-financial-accounting/pages/12-4-prepare-journal-entries-to-record-short-term-notes-payable (sha256 51c3c688e5fe13644112b727386aa3d1dfe294d03809ce5e7fb56642c797fcab)"
    - "FDIC examination modules, Commercial and Industrial Lending (10/25), pp. 1-2 — https://www.fdic.gov/risk-management-manual-examination-policies/commercial-and-industrial-lending (sha256 be916f6079730f2ad6712ec3d6d0d003eb8c1b7847d24c71cac745015f59cd98)"
    - "Federal Reserve, Commercial Paper: About, about — https://www.federalreserve.gov/releases/CP/about.htm (sha256 2f33f962796e9e597a92171c583e1d59ddedeeae1306c892c5f618b215b09ce4)"
    - "BDC glossary, Factoring, whole page — https://www.bdc.ca/en/articles-tools/entrepreneur-toolkit/templates-business-guides/glossary/factoring (sha256 e4ca48fcf0c09818acb714f0b2a346689ac01003a586d98414b2e7ab551fdd86)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 2, 2.1-2.3 — https://financialmanagement.pressbooks.tru.ca/chapter/module-2-maturity-matching/ (sha256 cd534f218297836702fe9214a2acbc4fb621e2f61e501e256102941e04253485)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 4, 4.4 (factoring, commercial paper) — https://financialmanagement.pressbooks.tru.ca/chapter/module-4-working-capital-management/ (sha256 cf5fcba367622de68353017785e506fe6fe4817e3de4bb580d0f71ae2cbbba61)"
    - "Hahn, Commercial Paper, in Instruments of the Money Market (Federal Reserve Bank of Richmond), pp. 105-106 and backup liquidity — https://www.richmondfed.org/-/media/richmondfedorg/publications/research/special_reports/instruments_of_the_money_market/pdf/chapter_09.pdf (sha256 a0dc4e4e91eb47b604b6ba744bba6709fd1fc11da9db7bce126011f6ba417cc9)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Short-Term Financing.md
---

**Short-Term Financing** is money a business raises for a year or less, mainly to pay for inventory and receivables until customers pay. Current assets that current liabilities do not fund need financing. They are net working capital, which is

> $$\text{Net working capital} = \text{Current assets} - \text{Current liabilities}$$

- **Current assets** are cash and items expected to become cash within a year, such as receivables and inventory.
- **Current liabilities** are amounts due within a year.

## Sources

| Source | How it works | Security |
| :--- | :--- | :--- |
| Trade credit | A supplier allows time to pay | Usually none; a promissory note may be asked for |
| Working capital line of credit | A bank lends up to a limit; the loan is repaid as receivables are collected | Usually receivables and inventory |
| Asset-based loan | The limit is a percentage of eligible receivables and inventory, which the lender monitors | Those assets |
| Factoring | The business sells its receivables for less than their face value, and the buyer usually collects them | None beyond the receivables sold |
| Commercial paper | A company sells its own promissory notes to investors, for up to 270 days in the United States | None, except for asset-backed paper |

## Trade credit

Trade credit has no stated interest, but giving up an early payment discount is a cost. The approximate annual cost is

> $$\text{Annual cost} = \frac{d}{1-d} \times \frac{365}{N - D}$$

- $d$ is the discount for paying early.
- $D$ is the last day on which the discount is allowed.
- $N$ is the day the full amount is due.

> [!example]- Should a buyer offered 2/10, net 30 borrow at 9% to take the discount? {Example}
> The terms give 2% off for payment within 10 days, with the full amount due in 30 days. The invoice is $\$10{,}000$.
>
> - Waiting costs $\$200$ for the use of $\$9{,}800$ for 20 days.
> - The annual cost is $(0.02/0.98) \times (365/20) = 37.2\%$, or 36.7% on the 360-day year some textbooks use.
> - Borrowing at 9% to pay on day 10 costs $9{,}800 \times 0.09 \times 20/365 = \$48$.
> - The buyer saves about $\$152$ by borrowing and taking the discount.

## Borrowing against receivables

> [!example]- How much can this business borrow, and is factoring cheaper? {Example}
> A business has $\$400{,}000$ of receivables due in 60 days, of which $\$350{,}000$ is eligible as security. A bank lends 80% of the eligible amount at 10%. A factor offers to buy $\$280{,}000$ of the receivables at a 3% discount.
>
> - The bank line allows $0.80 \times 350{,}000 = \$280{,}000$.
> - Borrowing that for 60 days costs $280{,}000 \times 0.10 \times 60/365 = \$4{,}603$.
> - The factor's discount is $0.03 \times 280{,}000 = \$8{,}400$, for cash of $\$271{,}600$.
> - The bank is cheaper. The factor also does the collecting, which has a value of its own.

## Medium-term financing

A need that lasts more than a year is matched with a longer loan:

- **A term loan** is repaid by instalments over more than one year and often pays for equipment.
- **A revolving line of credit** is a committed facility that can run past one year. The business borrows, repays and borrows again, which suits working capital that never falls to zero.

Longer borrowing is covered in [[Long-Term Debt]].

## Issuer and investor

For the issuer, short-term borrowing usually carries a lower rate than long-term debt and can be repaid when the season ends. It has to be renewed often, and lenders may refuse if the economy or the company weakens. This is rollover risk.

For the investor, commercial paper is a place to hold cash for a few weeks or months at a known return. The risk is default by the issuer, so investors rely on its credit quality.

> [!trap] Funding a long-lived asset with short-term debt
> A factory bought with a 90-day loan earns its cost back over years. The loan falls due first. If the lender will not renew it, the business has to find other money quickly and at a higher cost.
