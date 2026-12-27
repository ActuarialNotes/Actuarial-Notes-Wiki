---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:094acda22b21c1ecf00456698cb48ff146d91e85e6ce292ecf8e095dab117a2c
  sources:
    - "OpenStax: 3-1-describe-principles-assumptions-and-concepts-of-accounting-and-their-relationship-to-financial-statements, whole page — https://openstax.org/books/principles-financial-accounting/pages/3-1-describe-principles-assumptions-and-concepts-of-accounting-and-their-relationship-to-financial-statements (sha256 38f27e1a2d1cec0cfc29700f26fedd8f53df0cf06582122a6e2e0ac03a8f1307)"
    - "IFRS Conceptual Framework (2026 issued standards), paras 1.17, 2.11, 2.16-2.17, 3.9 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/cf.html (sha256 8b6b3b2ea3d9af65a615f2102a086b02c495f86ec5e21a5469c139e3a8b27766)"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 5 (unearned premium) — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Accounting Principles.md
---

An **Accounting Principle** is a general rule or assumption that decides when a transaction is recorded, at what amount and with what disclosure. The principles underlie detailed standards such as U.S. [[GAAP|GAAP]] and [[IFRS|IFRS]] ([[Accounting Standards]]). Every recorded transaction keeps the accounting equation in balance, which is

> $$\text{Assets} = \text{Liabilities} + \text{Equity}$$

- **Assets** are the resources the business controls, such as cash, receivables and equipment.
- **Liabilities** are what it owes, such as loans and unpaid bills.
- **Equity** is the owners' interest, made up of the capital they paid in and the profits kept.

Recording each transaction in at least two accounts, by equal debits and credits, is double-entry bookkeeping.

> [!example]- How does each transaction change the accounting equation? {Example}
> A new company makes three transactions in its first month.
>
> | Transaction | Assets | Liabilities | Equity |
> | :--- | ---: | ---: | ---: |
> | Owners pay in $\$50{,}000$ | $+50{,}000$ | | $+50{,}000$ |
> | Borrows $\$20{,}000$ | $+20{,}000$ | $+20{,}000$ | |
> | Earns $\$8{,}000$ of fees, billed but not collected | $+8{,}000$ | | $+8{,}000$ |
> | **Total** | $78{,}000$ | $20{,}000$ | $58{,}000$ |
>
> - The two sides agree at $20{,}000 + 58{,}000 = \$78{,}000$.
> - The fees raise equity although no cash has come in.

## Principles of recording

| Principle | Rule |
| :--- | :--- |
| Revenue recognition | Revenue is recorded when the product or service has been provided, whenever the customer pays |
| Matching (expense recognition) | An expense is recorded in the same period as the revenue it helped to earn |
| Historical cost | An asset is recorded at the price paid; some financial instruments are carried at [[Fair Value\|fair value]] instead |
| Full disclosure | Anything that could affect a reader's view is reported, often in the [[Notes to Financial Statements\|notes]] |
| Prudence (conservatism) | Under uncertainty, assets and income are not overstated and liabilities and expenses are not understated |

The first two together make up accrual accounting. It records effects when they occur, which gives a better view of performance than cash receipts and payments alone.

> [!example]- What is this year's profit on an accrual basis and on a cash basis? {Example}
> On October 1 a company collects $\$12{,}000$ for a one-year service contract and pays $\$3{,}000$ for three months of staff costs. Its year ends on December 31.
>
> - Three of the twelve months have been provided, so revenue is $12{,}000 \times 3/12 = \$3{,}000$.
> - The staff costs belong to those three months, so expense is $\$3{,}000$ and accrual profit is $\$0$.
> - The other $\$9{,}000$ is a liability at year-end, since the service is still owed.
> - The cash basis shows a surplus of $\$9{,}000$, which overstates the year's performance.

An insurer's unearned premium reserve follows the same principle ([[Earned Premium]]).

## Assumptions

- **Separate entity.** The business is accounted for apart from its owners.
- **Going concern.** The business will continue for the foreseeable future. If it intends or needs to close, the statements may have to be prepared on another basis.
- **Monetary unit.** Transactions are recorded in money, ignoring changes in its purchasing power.
- **Time period.** The life of the business is divided into years, quarters or months so that results are timely.

## Materiality

Information is material if omitting or misstating it could reasonably be expected to influence the decisions of the people who rely on the statements ([[Materiality]]). The qualities that make information useful are listed under [[Qualitative Characteristics of Accounting Information]].

> [!trap] Prudence as a reason to understate profit
> The IASB's Conceptual Framework treats prudence as caution, not as a bias. Understating income or assets today overstates income in a later year.
