---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e4b910c5b17a5bda976b662bc0c1f460df51d4c255e6197954f8950c78c51a69
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Specified Individual.md
---

A **Specified Individual** is a member of a pension plan who, in a year, is either connected with a participating employer or paid more than 2.5 times the year's maximum pensionable earnings (YMPE). The label is used to test whether the plan is a [[Designated Plan|designated plan]].

A person is **connected** with an employer who:

- owns at least 10% of any class of its shares, directly or indirectly, or of a related company's
- doesn't deal at arm's length with it, as with an owner's spouse or child
- is a specified shareholder under a rule for some personal service companies

Shares held by someone who doesn't deal at arm's length with a person count as that person's own.

> [!example]- Which of these four members are specified individuals in 2026? {Example}
> The YMPE is $\$74{,}600$. Ana owns 60% of the shares and is paid $\$150{,}000$. Ben is her husband, works part time for $\$40{,}000$ and owns nothing. Cal is an engineer with no shares, paid $\$195{,}000$. Dee is a manager with 4% of the shares, paid $\$160{,}000$.
>
> > [!answer]-
> > - The pay test is $2.5(74{,}600) = \$186{,}500$.
> > - Ana is connected through her shares.
> > - Ben is connected twice over. He doesn't deal at arm's length with a company his wife controls, and her shares count as his.
> > - Cal isn't connected, but his pay is above $\$186{,}500$.
> > - Dee is under both limits, so she isn't one.

The test is made each year. Someone connected on any day of the year counts for the whole year, and a large bonus can make an employee one for that year only.

## What follows from being connected

Being connected matters beyond the designated plan test:

| Rule | Effect on a connected person |
| :--- | :--- |
| Maximum pension | Tested year by year against each year's indexed pay, not on the best three years for all service |
| Downsizing benefits | Not allowed |
| [[Phased Retirement\|Phased retirement]] | Not allowed |
| [[Deferred Profit-Sharing Plan\|DPSP]] | A related person can't be a member |
| Reporting | Form T1007 within 60 days of joining the plan or starting to earn benefits |

A person who is specified only because of high pay faces none of these.

> [!example]- How does the year-by-year rule change a pension? {Example}
> An owner was paid an indexed $\$40{,}000$ in each of 9 years and $\$180{,}000$ in each of the last 3. The plan pays 2% of the best average pay for each year, and the defined benefit limit is higher than 2% of any of these amounts.
>
> > [!answer]-
> > - For a member who isn't connected, the limit is $0.02(180{,}000)(12) = \$43{,}200$.
> > - For the owner it is $0.02(40{,}000)(9) + 0.02(180{,}000)(3) = \$18{,}000$.
> > - The rule stops an owner from raising the whole pension with a few years of high pay.

> [!trap] Treating every executive as connected
> A highly paid executive with no shares is a specified individual but not a connected person.
