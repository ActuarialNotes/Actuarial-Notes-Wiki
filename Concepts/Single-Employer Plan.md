---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a363b846104b6a343718ffda9abcc07ac209580c950fe287961e54363c371767
  sources:
    - "29 U.S.C. 1002 (Cornell LII), (41) — https://www.law.cornell.edu/uscode/text/29/1002 (sha256 867966d2a30b1d796e6ae2932dff424c26d3cf85ad57c3295972e5e138c8f3a3)"
    - "Pension Benefits Act, R.S.O. 1990, c. P.8 (consolidation from November 30, 2026), s. 1(3)-(4), s. 84 — https://www.ontario.ca/laws/docs/90p08_e.doc (sha256 62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751)"
    - "26 U.S.C. 430 (Cornell LII), (a)-(d), (c)(8) — https://www.law.cornell.edu/uscode/text/26/430 (sha256 613990b89a13f5883ba26b8b8ec8be7636ed325ea5e40af04f27389bf29e2781)"
    - "26 U.S.C. 436 (Cornell LII), (c), (d), (e) — https://www.law.cornell.edu/uscode/text/26/436 (sha256 f2837ce45b4721c50cbc9dba3cc9a1081cbc16096c1d96a5bb7d1495934db153)"
    - "PBGC, Premium rates (updated October 14, 2026), 2027 row — https://www.pbgc.gov/prac/prem/premium-rates (sha256 311d8eb15e527b2c5d6296ae77ed140adead5e33fd760a49679bd7cd1bf38c59)"
    - "PBGC, Maximum monthly guarantee tables, 2027 table and FAQs — https://www.pbgc.gov/workers-retirees/learn/guaranteed-benefits/monthly-maximum (sha256 56a814686fae5e38eb9ea65738604245aae94651cbd20ae220ab68a6f3ab20b6)"
    - "PBGC, Who we are, whole page — https://www.pbgc.gov/about/who-we-are (sha256 df15da432048671bf47f19ed25681e31ee71a81061a7dc258fbac281fb0a6508)"
    - "26 U.S.C. 412(b) (Cornell LII), liability for contributions — https://www.law.cornell.edu/uscode/text/26/412 (sha256 4044b5b505c724a46fdf4a4252fe4801551291ccd2d2a60b4dc472b2d6a46cb2)"
    - "PBGC, How PBGC Operates — https://www.pbgc.gov/about/operate (sha256 4eaab01f983c7dd7f67c08ec8a18979771a322d569d41cfffc41005e55baf855)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Single-Employer Plan.md
---

A **Single-Employer Plan** is a [[Pension Plan|pension plan]] maintained by one employer, or by a group of companies under common control, for its own employees. U.S. law defines it as any employee benefit plan that isn't a [[Multi-Employer Plan|multiemployer plan]]. In Ontario, a plan whose employers are all affiliates of one another isn't a multi-employer plan either.

In a U.S. [[Defined Benefit Plan|defined benefit plan]] of this type, the employer must pay the minimum contributions. If it belongs to a controlled group of companies, every member of the group is liable for them.

## Minimum contributions in the United States

For a plan whose assets are below its funding target, the minimum required contribution is

> $$\text{MRC} = \text{TNC} + \text{SAC} + \text{WAC}$$

- $\text{TNC}$ is the target normal cost, the present value of benefits expected to be earned in the year plus plan expenses, less members' required contributions.
- $\text{SAC}$ is the shortfall amortization charge.
- $\text{WAC}$ is the charge for any earlier contributions the tax authority waived.

The **funding target** is the present value of the benefits earned to date. Each new shortfall is spread in level instalments over 15 years, under a rule that applies to all plans for years beginning after 2021. The period used to be seven years. If the assets reach the target, the earlier instalments are cancelled, and the contribution is the target normal cost less any excess.

> [!example]- What is this plan's minimum required contribution? {Example}
> A plan has a funding target of $\$120$ million and assets of $\$100$ million, with no earlier shortfalls or waivers. Its target normal cost is $\$4$ million. Use a single rate of 5% and instalments at the start of each year.
>
> > [!answer]-
> > - The shortfall is $120 - 100 = \$20$ million.
> > - The value of 15 payments of 1 at the start of each year is $\ddot{a}_{\overline{15}|} = 10.8986$ at 5%.
> > - The shortfall amortization charge is $20/10.8986 = \$1.835$ million.
> > - The minimum required contribution is $4 + 1.835 = \$5.835$ million.
> > - An actual valuation uses three segment rates in place of the single 5%.

## Limits on underfunded plans

A U.S. plan's adjusted funding target attainment percentage (AFTAP) restricts what it can do:

| AFTAP | Effect |
| :--- | :--- |
| Below 80% | [[Plan Amendment#Limits when a plan is underfunded\|Benefit increases]] can't take effect without an extra contribution, and lump sums are limited |
| Below 60% | Lump sums stop, and members earn no further benefits |

## Insurance of the benefits

The Pension Benefit Guaranty Corporation (PBGC) insures private-sector defined benefit plans in the United States. A single-employer plan pays a flat premium for each participant, plus a variable premium on its unfunded vested benefits. For plan years beginning in 2027, the rates are $\$116$ per participant and $\$52$ per $\$1{,}000$ unfunded. The variable part is capped at $\$783$ per participant.

> [!example]- What is the 2027 premium for a plan with 5,000 participants and $\$12$ million of unfunded vested benefits? {Example}
> - The flat premium is $5{,}000 \times 116 = \$580{,}000$.
> - The variable premium is $12{,}000 \times 52 = \$624{,}000$.
> - The cap is $5{,}000 \times 783 = \$3{,}915{,}000$, so it doesn't apply.
> - The total premium is $\$1{,}204{,}000$.

## Risks to the members

If the sponsor fails while the plan is underfunded, the PBGC takes over and pays benefits up to a legal limit. The 2027 limit at age 65 is $\$8{,}113.64$ a month as a single-life pension. It is lower for younger ages and for pensions that continue to a survivor. Members with larger pensions can lose the excess. [[Plan Termination]] covers how a plan ends.

In Ontario, the Pension Benefits Guarantee Fund covers certain benefits earned in Ontario, within limits set by law. [[Canadian Pension Legislation]] sets out the funding rules in Canada.

> [!trap] Applying the multiemployer rules
> The two types have separate U.S. funding rules, premiums and guarantee limits. The AFTAP limits and the variable premium above belong to single-employer plans only.
