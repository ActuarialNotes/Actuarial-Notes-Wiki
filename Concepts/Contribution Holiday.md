---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:4a61a5db85ad00312a3bef2a91a649e97ee811491746f4917a2fb6d8cd29ae91
  sources:
    - "Ontario, R.R.O. 1990, Regulation 909, ss. 7.0.2, 7.0.3 and 8, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
    - "Pension Benefits Standards Regulations, 1985 (Canada), s. 9(5), sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml"
    - "Québec, Supplemental Pension Plans Act, CQLR c. R-15.1, s. 146.6, sha256:becaf910a592d051b922edbcdd2c9936a1f28142ce587df7793c3397b98df92e — https://www.legisquebec.gouv.qc.ca/en/document/cs/R-15.1"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Contribution Holiday.md
---

A **Contribution Holiday** is a period in which a pension plan's employer, and sometimes its members, pay less than the [[Normal Cost|normal cost]] and let the plan's surplus cover the rest. No money leaves the plan, so the rules are looser than for withdrawing a surplus, but the law still asks for a cushion.

## How much surplus can be used

For most Ontario plans, section 7.0.2 of Regulation 909 defines the **available actuarial surplus** as the smaller of two amounts. It is zero if the plan owes special payments.

> $$S = \min\left[A_G - L_G - PfAD - PYCB,\ \ A_S - 1.05\,L_S\right]$$

- $A_G$ and $L_G$ are the going-concern assets and liabilities.
- $PfAD$ is the provision for adverse deviations on those liabilities.
- $PYCB$ is the prior year credit balance, which is contributions already paid in advance.
- $A_S$ and $L_S$ are the assets and liabilities behind the transfer ratio.

A single-employer plan that wants the holiday to continue in later years has its actuary file a cost certificate within the first 90 days of each year.

> [!example]- Can this employer skip its contributions for the year? {Example}
> An Ontario plan owes no special payments and has no credit balance. Its going-concern assets are $\$118$ million and liabilities $\$100$ million, with a provision of 9%. On the solvency basis, assets are $\$117$ million and liabilities $\$106$ million. The normal cost with its provision is $\$4.6$ million.
>
> > [!answer]-
> > - On the going-concern side, $118 - 100 - 9 = \$9$ million.
> > - On the solvency side, $117 - 1.05(106) = \$5.7$ million.
> > - The available surplus is the smaller, $\$5.7$ million. It covers the whole $\$4.6$ million, so no contribution is needed this year.
> > - About $\$1.1$ million is left, so next year's holiday depends on the next certificate.

## Other rules

- **Federal plans** have a similar test in section 9 of the *Pension Benefits Standards Regulations, 1985*. The reduction can't exceed the going-concern excess, or the solvency assets above 1.05 times the solvency liabilities.
- **Québec plans** must pass two tests. On a funding basis, assets must be at least the liabilities plus the target [[Stabilization Provision|stabilization provision]] and 5 more percentage points. On a solvency basis, assets must be at least 105% of the liabilities.
- **The plan's own text** can forbid a holiday or require contributions at a fixed rate. If it does, the law's permission doesn't help.
- **Notice.** An Ontario administrator must tell members and others about the reduction (Regulation 909, section 8).

## Required holidays

Under the *Income Tax Act* a very large surplus makes a holiday compulsory, because employer contributions to the plan stop being deductible. See [[Allowable Surplus]].

> [!trap] Paying the holiday from the going-concern surplus alone
> A plan can look healthy on a going-concern basis and have a solvency ratio near 1. The smaller of the two measures sets the limit, and a small solvency excess can leave no room at all.
