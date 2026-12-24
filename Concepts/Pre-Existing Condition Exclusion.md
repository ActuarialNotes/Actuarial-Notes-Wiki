---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f2gb
  content_hash: sha256:8df20140de983d839516f90eae9e072f90e1089d21b072537d69626fa107ee7e
  sources:
    - "CUPE Local 399, group policy 813823, LTD limitations, item 5(a), sha256:43fe68978c6a7516717d5e228cfa127565c6ccd108c975df1a8dbde3e8006e78 — https://399.cupe.ca/wp-content/uploads/sites/45/2023/10/813823-Policy-1.pdf"
    - "Ontario, Insurance Act, R.S.O. 1990, c. I.8, section 311, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d — https://www.ontario.ca/laws/docs/90i08_e.doc"
    - "Ontario, Human Rights Code, R.S.O. 1990, c. H.19, section 25(3), sha256:01fcac0bc6651c6f6105b89d6613e440fa278c78e3f66675ddcece62982a4f9c — https://www.ontario.ca/laws/docs/90h19_e.doc"
    - "Civil Code of Québec, articles 2416 and 2417, sha256:d3a3c4b5e6bfdba7e2ffec3755de4631fd518255dce8d767e4ce869b4266d8e4 — https://ccq.lexum.com/w/ccq/en"
  open_findings: 1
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

In Québec, article 2417 of the *Civil Code* prevents an insurer from excluding or reducing accident or sickness cover because of a condition disclosed in the application, unless a clause names the condition. If the condition wasn't disclosed, a general clause works only when the condition appears within the first two years of the insurance. A group plan can insure an employee up to a set amount without evidence of health. That employee has disclosed nothing, so the two-year rule is the one that applies. Neither limit protects a person who commits fraud.

## Other ways to limit the same risk

- An **actively-at-work** requirement delays cover for a person who is off work when it would begin.
- A **non-evidence maximum** limits the benefit a member can have without medical evidence.
- A **waiting period** for new employees keeps short-term hires out of the plan.
- A limit on optional or [[Flexible Benefit Plan|flexible]] choices reduces selection by members already insured.

> [!trap] Reading the exclusion as permanent
> The clause applies to disabilities that begin during the exclusion period. A person with a long-standing condition is covered for it once that period has passed.
