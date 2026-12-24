---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1f473b5f4164937fcdc9b26ca7ccf64172aa08e0a80b4240348d6a8f2c19695d
  sources:
    - "Dechow and Schrand, Earnings Quality (CFA Institute Research Foundation, 2004), printed pp. 1-8, 15-24, 41-43 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2004/rf-v2004-n3-3927-pdf.pdf (sha256 82a3f208a6a3d556705e98b8b6fb09b3a17cabd8d3423b609586c072e3d61302)"
    - "Journal of Accountancy, December 1998 special report, five practices — https://www.journalofaccountancy.com/issues/1998/dec/special-dec-1998/ (sha256 d4756369d3817641c71b8c72839d5c8a12cb91aeecf6fd9b709329995b0c8c37)"
    - "OpenStax: 9-4-discuss-the-role-of-accounting-for-receivables-in-earnings-management, whole page — https://openstax.org/books/principles-financial-accounting/pages/9-4-discuss-the-role-of-accounting-for-receivables-in-earnings-management (sha256 24a8011d1f5cad72fea09f248a1ada757d8f58716e74f180f27f11eb747d95fd)"
    - "Levitt, The Numbers Game, reprinted in the CPA Journal, December 1998, whole speech — http://archives.cpajournal.com/1998/1298/Features/F141298.html (sha256 7e068c291d487c1bef984fe8ff5b69e8debf57e0fa3c4edd48abbcaa338fd535)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 7, 7.4 (adjusting earnings) — https://financialmanagement.pressbooks.tru.ca/chapter/module-7-business-valuation/ (sha256 dca99574ece2c0774e4598287c19d111bbbeaaacce6dcbfcea9c1176bd63c723)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Earnings Quality.md
---

**Earnings Quality** is the degree to which a company's reported earnings reflect its current operating performance, indicate its future performance and measure its value. It depends on the user. A lender cares whether earnings turn into cash, a regulator whether they follow the accounting rules, and a compensation committee whether they reflect what the managers did.

The part of earnings that has not been received in cash is

> $$\text{Accruals} = \text{Earnings} - \text{Cash from operations}$$

Accruals rest on estimates, such as bad debts, useful lives and reserves, and errors in them reverse in later periods. In Sloan's 1996 study, a dollar of earnings from cash carried over into the next year's earnings at about 86 cents and a dollar from accruals at about 77 cents. Large accruals of either sign are therefore a warning.

> [!example]- What do this company's accruals suggest about its earnings? {Example}
> Net income rose from $\$40$ to $\$50$ million while cash from operations fell from $\$42$ to $\$20$ million. Revenue grew 10% and receivables grew 40%.
>
> - Accruals moved from $40 - 42 = -\$2$ million to $50 - 20 = \$30$ million.
> - The whole increase in earnings came from accruals.
> - Receivables growing faster than revenue can point to sales booked early, looser credit or slow collection.
> - The $\$50$ million is weak evidence of next year's earnings until the receivables are explained.

## Questionable practices

Earnings management uses the choices the rules allow. Manipulation breaks the rules. The chairman of the U.S. Securities and Exchange Commission named five common practices in 1998:

| Practice | How it works | Metric distorted |
| :--- | :--- | :--- |
| Big bath charge | An overstated restructuring charge now; the excess is released later | Later earnings are too high |
| Creative acquisition accounting | Too much of a purchase price is written off, or too large a liability is set up, at acquisition | Later earnings are too high |
| Cookie jar reserves | Liabilities are overstated in good years and drawn down in bad ones | Earnings look too smooth |
| Abuse of materiality | Small known errors are left in because each is "immaterial" | Earnings just meet the forecast |
| Premature revenue recognition | A sale is recorded before it is complete | Revenue, margin and receivables are too high |

An insurer's [[Case Reserves|loss reserves]] are an estimate too. A reserve set too high can work as a cookie jar reserve, and one set too low raises current earnings.

> [!example]- How much does a change in one estimate add to earnings? {Example}
> A company has receivables of $\$200$ million and lowers its allowance for bad debts from 5% to 3%. Pre-tax earnings before the change are $\$40$ million.
>
> - The allowance falls from $\$10$ million to $\$6$ million, so expense falls by $\$4$ million.
> - Reported pre-tax earnings rise to $\$44$ million, or by 10%, with no change in the business or its cash.

## Low quality without manipulation

Earnings can follow every rule and still be a poor guide. A volatile business has earnings that say little about next year. One-off gains and losses do not recur, though some "nonrecurring" charges come back often enough to be treated as normal costs.

## Reviewing earnings

1. Compare earnings with cash from operations over several years.
2. Compare the growth of receivables and inventory with the growth of sales.
3. Remove nonrecurring items, such as restructuring charges and gains on asset sales.
4. Allow for accounting policies that differ from those of the companies used for comparison ([[Financial Ratio|financial ratios]]).

> [!trap] Taking steady earnings as high quality
> Smooth earnings can come from reserves built and released to hide volatility. Enron's earnings were persistent before it failed.
