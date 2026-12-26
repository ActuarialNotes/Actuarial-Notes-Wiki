---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:91dab7a5283b6b163268c69c2446dcc76ad30b42bfee9a7c68583690b72870f5
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 82 to 86, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario, R.R.O. 1990, Regulation 909, s. 37, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Benefits Guarantee Fund.md
---

The **Pension Benefits Guarantee Fund** (PBGF) is an Ontario fund that pays part of the benefits of an underfunded [[Defined Benefit Plan|defined benefit plan]] when the plan is wound up and its employer can't make up the shortfall. Employers pay for it through yearly assessments. Ontario is the only Canadian province with such a fund.

The rules are in sections 82 to 86 of the *Pension Benefits Act* and section 37 of Regulation 909. The regulator must declare that the Fund applies, which it does when the plan is wound up and its funding requirements can't be met.

## What it covers

The Fund tops up the plan's assets for Ontario benefits only.

| Covered | Not covered |
|:--|:--|
| Pension up to a monthly limit: $\$1{,}500$ for wind-ups from May 19, 2017, and $\$3{,}000$ from March 26, 2026 | The part of a pension above the limit |
| Members' own contributions | Benefit increases made in the five years before the wind-up |
| Bridging benefits, for members with at least 10 years of employment | Plans less than five years old |
| | [[Multi-Employer Plan\|Multi-employer]], [[Jointly Sponsored Pension Plan\|jointly sponsored]] and [[Target Benefit Plan\|target benefit]] plans |
| | Employment outside Ontario |

> [!example]- What does this retiree receive? {Example}
> A plan is wound up on June 30, 2026 with assets for 70% of its Ontario benefits, and its employer is bankrupt. A retiree's pension is $\$3{,}600$ a month. Take the simple view that the Fund brings the first $\$3{,}000$ up to 100%, and the rest is paid at the plan's 70%.
>
> > [!answer]-
> > - The guaranteed part is $\$3{,}000$, paid in full.
> > - The other $\$600$ is paid at 70%, or $\$420$.
> > - The retiree gets $\$3{,}420$ a month, against $\$2{,}520$ from the plan alone.
> > - The Fund pays the present value of the difference, $\$900$ a month.

## The assessment

The yearly charge rises with the plan's own underfunding, so well-funded plans pay little. For an Ontario plan it is

> $$\min\left[0.0075\,B_1 + 0.015\,B_2 + 0.0225\,B_3 + 0.00015\,L,\ \ 600\,N\right]$$

- $L$ is the **PBGF liability**, the solvency liability for Ontario members.
- $B_1$ is the part of the shortfall, called the PBGF assessment base, that is below 10% of $L$. $B_2$ is the part from 10% to 20%, and $B_3$ is the part above 20%.
- $N$ is the number of Ontario members and other beneficiaries at the end of the previous plan year.

A plan that leaves plant closure or permanent layoff benefits out of its solvency liability pays a further 3% of the amount left out. The assessment is due nine months after the plan's year-end.

> [!example]- What is this plan's assessment? {Example}
> An Ontario plan has a PBGF liability of $\$60$ million and assets of $\$45$ million on the same basis. It has 900 Ontario beneficiaries and leaves no benefits out.
>
> > [!answer]-
> > - The shortfall is $\$15$ million, which is 25% of the liability.
> > - The first $\$6$ million costs $0.75\% \times 6{,}000{,}000 = \$45{,}000$.
> > - The next $\$6$ million costs $1.5\% \times 6{,}000{,}000 = \$90{,}000$.
> > - The last $\$3$ million costs $2.25\% \times 3{,}000{,}000 = \$67{,}500$.
> > - The charge on the liability is $0.015\% \times 60{,}000{,}000 = \$9{,}000$.
> > - The total is $\$211{,}500$. The cap is $600 \times 900 = \$540{,}000$, so it doesn't apply.

> [!trap] Treating the PBGF as insurance for every member
> It covers Ontario service only, up to a monthly limit. A member in Alberta of the same plan has no guarantee, even when Ontario's regulator supervises the plan.
