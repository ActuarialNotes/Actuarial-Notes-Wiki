---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:fe8c55beb773d68470c6c70d35e02015a8a6b98ae8158a8c204c8fcd0b21a818
  sources:
    - "Ontario Regulation 909, section 11.2 and Table 1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
    - "CIA, Standards of Practice (April 2026), paragraph 3230.01, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "CIA, Educational Note: Comparison of IFRS 17 to Current CIA Standards of Practice (June 2022), sections 7.1 and 9, pp. 20, 28-31, sha256:dad0c798ecf3320c7887ed8bdb2820811617951a5c94c1ede6b05da9706560db — https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educatitional_Note_Comparision_of_IFRS_17_to_CurrentCIA.pdf"
    - "CAS Exam 6C Fall 2017 — exam and examiner's report, Q27, booklet PDF pp.33-34, sample answers and examiner's report PDF p.97, sha256:a566c39a4cb65e54fa26a5a9a40596ddad222203cad74cbb263acdc4a4844cf3 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6c_f17-6c.pdf"
    - "CAS Exam 6C Fall 2018, exam and examiner's report, Q16, PDF pp. 21-22, 72-73, sha256:14cb76712ee6179b288091317af8a3472480c470d013da687f0fe45b474b39e8 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam6c_f18-6c.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Margin for Adverse Deviations.md
---

![[Media/Figures/Margin_for_Adverse_Deviations.svg|340]]

A **Margin for Adverse Deviations** (MfAD) is an amount added to a best estimate to allow for the possibility that experience is worse than expected. Actuaries use margins for pension plans, where they build a cushion into the funding, and used them for insurers' liabilities. Under the pre-[[IFRS 17]] Canadian regime, MfADs were the mechanism by which conservatism entered [[Insurance Contract Liabilities|policy liabilities]], and they have been replaced by the [[Risk Adjustment for Non-Financial Risk|risk adjustment]].

The old CIA standards set three MfADs, each with a prescribed range within which the actuary selected:

1. **Claims development**, a percentage load on the best estimate of unpaid claims.
2. **Reinsurance recovery**, a load reflecting the risk that ceded amounts are not collected.
3. **Investment return rate**, a deduction from the discount rate.

With these margins, the gross policy liability under the old regime is

> $$\text{Policy liability}_{\text{old}} = PV_i\,(1 + m) + (PV_{i - d} - PV_i)$$

- $PV_i$ is the best estimate of the payments, discounted at the best estimate rate $i$.
- $m$ is the claims development margin.
- $d$ is the investment return margin, so the last term is the amount added by discounting at the lower rate.

The reinsurance margin isn't in the gross liability. It is a percentage of the discounted recoveries, and it reduces the reinsurance asset.

MfADs remain on CAS Exam 6-Canada as the basis of comparison: candidates are asked to explain what replaced them and why.

## MfADs compared with the IFRS 17 risk adjustment

| | MfADs (old regime) | IFRS 17 |
| :--- | :--- | :--- |
| Non-financial risk | Applied assumption by assumption, in ranges set by standards | One entity-specific risk adjustment with a disclosed confidence level |
| Reinsurance collectability | Reinsurance recovery MfAD | Non-performance risk on the reinsurance asset ([[Reinsurance Contracts Held]]), a credit adjustment outside the risk adjustment |
| Interest rate | MfAD reduced the discount rate | Market-consistent discount rate ([[IFRS 17 Discount Rates]]) with no prudence in it, because financial risk is excluded from the risk adjustment |

The change was made because prescribed ranges made margins comparable but arbitrary, and mixing prudence into the discount rate confused financial and non-financial risk. Disclosing a confidence level makes an entity-specific margin comparable in a way a list of MfADs never was. What was lost is the floor the old ranges gave. A risk adjustment is the insurer's own judgement, and a low confidence level is permitted so long as it is disclosed.

> [!example]- How does this insurer's gross liability for unpaid claims change from the old regime to IFRS 17, and why? {Example}
> An insurer's best estimate of unpaid claims is $\$400$ million undiscounted, and discounting at $4\%$ reduces it to $\$370$ million. Reinsurance recoverable is $\$90$ million.
>
> | | Old regime | IFRS 17 |
> | :--- | :--- | :--- |
> | Claims margin | Claims development MfAD of $8\%$ | Risk adjustment at the 70th percentile, $\$26$ million |
> | Interest rate | MfAD of 50 basis points, adding $\$4$ million | None |
> | Reinsurance | MfAD of $2\%$ | Non-performance risk of $\$1.5$ million |
>
> > [!answer]-
> > - The claims development MfAD is $0.08 \times \$370\text{M} = \$29.6\text{M}$.
> > - The old gross policy liability is $\$370\text{M} + \$29.6\text{M} + \$4\text{M} = \$403.6\text{M}$.
> > - The old reinsurance asset is reduced by $0.02 \times \$90\text{M} = \$1.8\text{M}$, to $\$88.2\text{M}$.
> > - The IFRS 17 liability for incurred claims is $\$370\text{M} + \$26\text{M} = \$396\text{M}$, and the reinsurance asset is reduced by $\$1.5\text{M}$ (its own risk adjustment is ignored here for comparability).
> > - The gross liability falls by $\$7.6$ million.
> > - $\$4$ million of the fall is the interest rate MfAD, gone because the IFRS 17 discount rate carries no prudence.
> > - $\$3.6$ million is the risk adjustment ($\$26$M) being smaller than the claims development MfAD ($\$29.6$M), from the actuary's choice of the 70th percentile.
> > - A reader of the old figures saw an "$8\%$ claims development MfAD" and could not tell what confidence it represented. A reader of the IFRS 17 figures sees "70th percentile" and can compare it with any other insurer.

## Margins in a pension valuation

A pension plan's [[Going-Concern Valuation|going concern valuation]] uses best estimate assumptions. The CIA's standards add margins only as far as the law or the terms of the engagement require. A margin can be **implicit**, built into an assumption such as a lower discount rate, or **explicit**, a separate amount that readers can see.

Ontario requires an explicit provision. For most plans with defined benefits it is a percentage of the going concern liabilities and of the normal cost:

> $$\text{PfAD} = A + B + \max\left[0,\ D \times (i - i_b)\right]$$

- $A$ is 5% for a closed plan and 4% for any other plan.
- $B$ is read from a table and rises with the share of assets that isn't fixed income. For an open plan it is 2% at a 40% share, 4% at 60% and 8% at 80%.
- $D$ is the duration of the going concern liabilities.
- $i$ is the valuation interest rate and $i_b$ is the benchmark rate set by the regulation, which depends on long Government of Canada yields and the asset mix.

> [!example]- How much does moving from 60% to 40% in growth assets change this provision? {Example}
> An open Ontario plan has going concern liabilities of $\$500$ million at 5.5%. The benchmark rate is 7.0% with 60% of the target mix outside fixed income, and 6.3% with 40%.
>
> > [!answer]-
> > - The valuation rate is below both benchmarks, so the last term is zero.
> > - At 60% the provision is $4\% + 4\% = 8\%$, or $\$40$ million.
> > - At 40% it is $4\% + 2\% = 6\%$, or $\$30$ million.
> > - The new mix may also lower the expected return. If the discount rate falls with it, the liabilities rise and take back some of the saving.

A margin raises contributions now and gives the plan a cushion later. It de-risks the funding without changing the assets or the benefits, so the risk itself stays until one of those changes.

> [!trap] Putting the reinsurance margin in the risk adjustment
> The old reinsurance MfAD covered collectability. Under IFRS 17 that risk is non-performance risk, a credit adjustment to the reinsurance asset, and it is explicitly not part of the risk adjustment.
