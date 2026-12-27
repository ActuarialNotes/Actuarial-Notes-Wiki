---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:06ec2271406653f2f09bfc03b1d638c333c821a3f0e1bff8690de9321a2566f4
  sources:
    - "IFRS 10, paras 7, 12, B35-B45 and Example 4; IFRS 3; IAS 28, paras 5, 10; IAS 36, para 10(b), as adopted in Commission Regulation (EU) 2023/1803, consolidated 30 July 2025, sha256:a2ac21328906593e998b16d5b69f377047007920cce6c0c15b7b10ae8a7425ca — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1803-20250730"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Consolidated Financial Statements.md
---

**Consolidated Financial Statements** are the accounts of a parent company and its subsidiaries presented as if they were one entity. They are also called group accounts. A parent consolidates every company it controls, whatever share of it the parent owns.

Under IFRS 10 an investor controls a company when it has all three of these:

1. Power over the company, meaning rights that let it direct the activities that matter most to its returns.
2. Exposure, or rights, to returns that vary with the company's performance.
3. The ability to use its power to affect those returns.

> [!idea] The idea
> Shareholders of the parent need to see all the assets and debts the group's managers control, and the parent's own accounts show only an investment.

## Which accounts include what

| Interest | Usual test | Treatment in the group accounts |
| :--- | :--- | :--- |
| Subsidiary | Control | All of its assets, liabilities, income and expenses are added |
| Associate | Significant influence, presumed at 20% or more of the votes | Equity method: one line |
| Joint venture | Control shared by agreement | Equity method: one line |
| Other shares | None of these | [[Fair Value\|Fair value]] |

The parent's own **separate** statements still show a subsidiary as an investment. Creditors usually have a claim on one company and not on the group as a whole, so they need the separate statements too.

## Consolidation

Consolidation takes four steps:

1. Add together like items of the parent and the subsidiaries in full, and not only the parent's share.
2. Replace the parent's investment and the subsidiary's equity at purchase with goodwill.
3. Eliminate balances, sales, dividends and unrealized profits between group companies.
4. Show separately the **non-controlling interest**, the part of a subsidiary's equity and profit that belongs to other shareholders.

Goodwill on the purchase of a subsidiary is

> $$\text{Goodwill} = \text{Price paid} + \text{Non-controlling interest} - \text{Net identifiable assets}$$

- $\text{Net identifiable assets}$ are the subsidiary's assets less its liabilities, generally at fair value on the purchase date.

Under IFRS, goodwill is tested for impairment each year and is not amortized.

> [!example]- What does the consolidated statement of financial position show? {Example}
> Parent buys 80% of Sub for $\$240$ million. Non-controlling interest is measured at its share of net identifiable assets. Sub owes Parent $\$30$ million. In $\$$ millions, at fair value for Sub:
>
> | | Parent | Sub |
> | :--- | ---: | ---: |
> | Investment in Sub | 240 | |
> | Other assets | 760 | 400 |
> | Liabilities | 400 | 150 |
> | Equity | 600 | 250 |
>
> > [!answer]-
> > - The non-controlling interest is $0.20 \times 250 = 50$.
> > - Goodwill is $240 + 50 - 250 = 40$.
> > - Other assets are $760 + 400 - 30 = 1{,}130$, after removing the loan between the two.
> > - Total assets are $1{,}130 + 40 = \$1{,}170$ million.
> > - Liabilities are $400 + 150 - 30 = \$520$ million.
> > - Equity is $600$ for the parent's owners and $50$ for the non-controlling interest, $\$650$ million in total.

## The equity method

An associate is shown at cost, adjusted for the investor's share of what has happened since. The carrying amount is

> $$\text{Cost} + \text{Share of profits since purchase} - \text{Dividends received}$$

The investor's profit includes its share of the associate's profit. A dividend received lowers the carrying amount and is not income.

> [!example]- What does the investor report after one year? {Example}
> An investor pays $\$90$ million for 30% of a company that then earns $\$40$ million and pays a dividend of $\$10$ million in total.
>
> - Its share of the profit is $0.30 \times 40 = \$12$ million, reported in profit or loss.
> - The dividend received is $0.30 \times 10 = \$3$ million.
> - The investment is carried at $90 + 12 - 3 = \$99$ million.

> [!trap] Consolidating only the parent's share
> With 80% of a subsidiary the parent still adds 100% of its assets, liabilities, revenue and expenses. The other 20% appears once, as the non-controlling interest.
