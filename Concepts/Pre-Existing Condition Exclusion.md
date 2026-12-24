---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ebadb57a505b7952db649be37c283803c398e7ccfef3a61ee2eca2f1e775bbcd
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pre-Existing Condition Exclusion.md
---

A **Pre-Existing Condition Exclusion** is a contract term that withholds a benefit for a loss that comes from a health condition the person already had when the cover began. In group insurance it is usually found in long-term disability cover, where members join without giving medical evidence.

A clause is described by two periods. In a **90/12** clause, no benefit is paid if

- the person was treated for the condition, or consulted or took medication for it, in the 90 days before cover began (the **look-back period**), and
- the disability begins within 12 months after cover began (the **exclusion period**).

Both tests must be met. A disability that begins after the exclusion period is covered, whatever its cause.

> [!example]- Which of these disabilities does a 90/12 clause exclude? {Example}
> Three employees became insured on 1 March 2026.
>
> | Employee | Treated for the condition | Disabled |
> | :--- | :--- | :--- |
> | Ana | 10 January 2026 | 1 October 2026 |
> | Ben | 10 January 2026 | 1 May 2027 |
> | Cleo | 5 August 2025, not since | 1 October 2026 |
>
> > [!answer]-
> > - The look-back period runs from 1 December 2025 to 28 February 2026, and the exclusion period to 28 February 2027.
> > - Ana meets both tests, so her claim is excluded.
> > - Ben became disabled after the exclusion period, so he is covered.
> > - Cleo wasn't treated in the look-back period, so she is covered.

## Why insurers use it

Without the clause, a person who expects to stop working could take a job, or join an optional plan, for its disability cover. The clause reduces this [[Adverse Selection|adverse selection]] without the cost of [[Underwriting|underwriting]] each member. It matters most where selection is easiest: small groups, optional cover, amounts above the limit issued without evidence, and employers with high turnover.

Its effect on the claim cost is confined to members in their first year. If $w$ is the share of the insured members who are new, and the clause removes a share $r$ of their claims,

> $$\text{Reduction in claim cost} = w\,r$$

> [!example]- How much does the clause save this group? {Example}
> - New members are 15% of the insured lives, and the clause removes 30% of their claims.
> - The saving is $0.15 \times 0.30 = 4.5\%$ of the claim cost.
> - In a group with 40% turnover the saving is $0.40 \times 0.30 = 12\%$.

## Legal limits in Canada

The rules are set by province. In Ontario:

- Section 311 of the *Insurance Act* stops an insurer from relying on a general pre-existing condition clause for a loss or a disability that begins after the person's cover has been in force for two years, except for fraud. It can't rely on the clause either if the condition was disclosed in the application.
- Section 25 of the *Human Rights Code* allows a reasonable and genuine distinction in an employee disability or life plan because of a pre-existing disability that substantially increases the risk.

In Québec, article 2417 of the *Civil Code* prevents an insurer from excluding or reducing accident or sickness cover because of a condition disclosed in the application, unless a clause names the condition.

## Other ways to limit the same risk

- An **actively-at-work** requirement delays cover for a person who is off work when it would begin.
- A **non-evidence maximum** limits the benefit a member can have without medical evidence.
- A **waiting period** for new employees keeps short-term hires out of the plan.
- A limit on optional or [[Flexible Benefit Plan|flexible]] choices reduces selection by members already insured.

> [!trap] Reading the exclusion as permanent
> The clause applies to disabilities that begin during the exclusion period. A person with a long-standing condition is covered for it once that period has passed.
