---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:1fb44bb18efd3114cf155082d74c6312ca87aab3d49eabff322a2807fe37dc31
  sources:
    - "Milliman, Know the specifics of your stop-loss policy, Multiemployer Review (January 2019), sha256:27bba22480529ff6d21378d09f04bf6867b3a7c89568222573a2c6c9dd5e8586 — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/Periodicals/mer/know-specfics-stop-loss-policy.pdf"
    - "Milliman, white paper on aggregate-only stop-loss (2017), sha256:128bdc92a901c05bad2faeb99cae163fe4d9a5bb7aa3dead210b19815799623c — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2017/agg-only-top-loss.pdf"
    - "Canadian drug insurance pooling in Québec, Terms and conditions for 2027, sha256:74ef33940db521623ab2cde206fcdc0ea70657acdb3e5399836f7eb8db6e0f70 — https://mutualisation.ca/wp-content/uploads/2026/10/TermsConditions_TC2027_EN_final-1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Stop-Loss Insurance.md
---

**Stop-Loss Insurance** is insurance bought by an employer that pays its own benefit claims, to reimburse it when claims go above a stated amount. It covers the employer and not the plan members, whose benefits the employer still owes. An insurer's own version of the cover is [[Stop-Loss Reinsurance|stop-loss reinsurance]].

Specific, or individual, stop-loss applies the limit to each person. With $X_i$ the year's claims of person $i$ and $d$ the specific deductible, it pays

> $$\sum_i (X_i - d)_+$$

Aggregate stop-loss applies a limit to the whole plan. With $A$ the aggregate attachment point, and counting only the claims the specific cover left with the employer, it pays

> $$\Big(\sum_i \min(X_i, d) - A\Big)_+$$

The attachment point is often stated as a percentage of expected claims, such as 125%.

> [!example]- How much of this plan's claims does the employer keep? {Example}
> A self-insured drug plan has specific stop-loss with a deductible of $\$50{,}000$ a person, and aggregate stop-loss that attaches at $\$520{,}000$. Three members have claims of $\$82{,}000$, $\$61{,}000$ and $\$140{,}000$. All other claims total $\$410{,}000$, with none above $\$50{,}000$.
>
> > [!answer]-
> > - Total claims are $410{,}000 + 82{,}000 + 61{,}000 + 140{,}000 = \$693{,}000$.
> > - Specific stop-loss pays $32{,}000 + 11{,}000 + 90{,}000 = \$133{,}000$.
> > - The employer is left with $693{,}000 - 133{,}000 = \$560{,}000$.
> > - Aggregate stop-loss pays $560{,}000 - 520{,}000 = \$40{,}000$.
> > - The employer keeps $\$520{,}000$, the attachment point.

## Trend above a fixed deductible

When claims grow at a rate $r$ and the deductible stays the same, the cost of a claim $X$ that is already above the deductible grows by

> $$\frac{X(1+r) - d}{X - d} - 1 = \frac{rX}{X - d}$$

The growth is larger than $r$, and claims that were below the deductible start to cross it. A stop-loss premium therefore rises faster than the plan's own claims, unless the deductible is raised each year.

> [!example]- A person's claims are $\$80{,}000$ and grow 10%. By how much does the cost above a $\$50{,}000$ deductible grow? {Example}
> - This year the excess is $80{,}000 - 50{,}000 = \$30{,}000$.
> - Next year it is $88{,}000 - 50{,}000 = \$38{,}000$.
> - The growth is $38/30 - 1 = 26.7\%$, against 10% for the claims themselves.

## Terms to compare

- **Contract basis.** A "12/15" contract covers claims incurred in 12 months and paid within 15. A paid basis with a short run-in or run-out leaves some claims covered by neither year's contract.
- **Lasers.** The insurer may set a higher deductible for one person whose large claims are known. The employer keeps the predictable part of that claim.
- **Renewal.** The cover is renewed yearly, so a recurring specialty drug claim raises the next premium or is excluded.

In Québec, drug claims above a threshold are also shared between plans through the [[Québec Public Prescription Drug Insurance Plan#Pooling of large claims|industry's compulsory pool]], for insured and uninsured plans.

> [!trap] Applying the aggregate limit to total claims
> Claims already paid by the specific cover don't count toward the aggregate attachment point. In the first example, comparing the full $\$693{,}000$ with $\$520{,}000$ would count $\$133{,}000$ twice.
