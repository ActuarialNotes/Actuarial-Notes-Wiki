---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:1168af7a2960865bdac904dce193b8114bb0ba64e935e4758072bae33c878303
  sources:
    - "Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "26 USC 807, (a)-(f) — https://www.law.cornell.edu/uscode/text/26/807 (sha256 892db7d04130f99d989cc4585743e28a8ff29b4ee3f6299ee1e28f38382a5831)"
    - "26 USC 846, (a)-(d) — https://www.law.cornell.edu/uscode/text/26/846 (sha256 ca05b4423257f80c8f87e7549d336c12cccdf3d6d2554a8e9a5c769a0385cd2a)"
    - "26 USC 816, (b)(1)(B) — https://www.law.cornell.edu/uscode/text/26/816 (sha256 b42eabff72f4591655f941b7783e49c636c226d7389e43f7f4b66d585cdd3331)"
    - "Bill C-32 (44th Parl., 1st Sess.), royal assent, section 80, Income Tax Regulations 1404(3) — https://www.parl.ca/DocumentViewer/en/44-1/bill/C-32/royal-assent (sha256 d690e14607d1639536f9eac63eda3d1c8424fb30a36753861044922309ab75d6)"
    - "Budget 2022, Tax Measures: Supplementary Information, IFRS 17 section — https://budget.canada.ca/2022/report-rapport/tm-mf-en.html (sha256 528a477c86def6f6ccec062db8fe7be0066915d69f167f0ead3eee690c49e961)"
    - "Income Tax Regulations (C.R.C., c. 945), ss. 1404(3), 1406 and 1407, Justice Canada consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Tax Reserve.md
---

A **Tax Reserve** is the policy liability an insurer is allowed to use in computing its taxable income. It is set by tax law and is usually smaller than the reserve in the insurer's financial statements. An increase in tax reserves over the year is a deduction, and a decrease is income:

> $$D = V^{\text{tax}}_{1} - V^{\text{tax}}_{0}$$

- $V^{\text{tax}}_{0}$ and $V^{\text{tax}}_{1}$ are the tax reserves at the start and end of the year.
- $D$ is the reserve deduction, and a negative $D$ is income.

A smaller tax reserve delays the deduction and doesn't lose it, because the whole reserve is released as the policy ends. [[Life Insurance Company Taxation]] covers the rest of the tax calculation. The rules below are the U.S. ones and then the Canadian ones.

## U.S. life insurance reserves

Section 807(d) of the Internal Revenue Code sets the reserve contract by contract. For a contract that isn't variable, the tax reserve is

> $$V^{\text{tax}} = \min\left(\max(\text{NSV},\ 0.9281\,V^{\text{TRM}}),\ V^{\text{stat}}\right)$$

- $\text{NSV}$ is the net surrender value, after any surrender charge but before any market value adjustment.
- $V^{\text{TRM}}$ is the reserve by the tax reserve method, which is the [[Commissioners Reserve Valuation Method|CRVM]] for life insurance, the CARVM for annuities, or another method the NAIC prescribes for the contract.
- $V^{\text{stat}}$ is the statutory reserve held for the contract.

The method is the one in effect on the date the reserve is determined. Deficiency reserves are left out. [[Life Insurance Company Taxation#U.S. tax reserves|The taxation page]] works three contracts.

## Variable contracts

A variable contract is split, so that the 92.81% factor applies only to the reserve above the separate account. Its tax reserve is

> $$V^{\text{tax}} = \min\left(M + 0.9281\max(V^{\text{TRM}} - M,\ 0),\ V^{\text{stat}}\right)$$

- $M$ is the greater of the net surrender value and the part of the reserve that is separately accounted for under section 817.

> [!example]- What is this variable annuity's tax reserve, and what deduction does it give this year? {Example}
> At year-end the separate account portion is $\$100{,}000$, the net surrender value is $\$97{,}000$, and the tax reserve method and statutory reserves are both $\$110{,}000$. The tax reserve a year ago was $\$102{,}000$.
>
> > [!answer]-
> > - $M = \max(97{,}000,\ 100{,}000) = 100{,}000$.
> > - The excess reserve is $110{,}000 - 100{,}000 = 10{,}000$, of which 92.81% is $9{,}281$.
> > - The tax reserve is $\$109{,}281$, below the statutory cap of $\$110{,}000$.
> > - The deduction is $109{,}281 - 102{,}000 = \$7{,}281$.

## Other U.S. reserves

Section 807(c) lists the items whose increase is deductible. Beside life insurance reserves, they include unearned premiums, unpaid losses, discounted obligations that don't involve life, accident or health contingencies, dividend accumulations, premiums paid in advance, and special contingency reserves on group contracts. In measuring the increase, the closing balance is reduced by the policyholders' share of tax-exempt interest and of the year's increase in certain policy cash values.

| Item | Tax treatment |
| :--- | :--- |
| Unpaid losses | Discounted under section 846, with an interest rate and payment pattern the Treasury publishes ([[Loss Reserve Discounting]]) |
| Unearned premiums and premiums received in advance, except on life insurance, annuity and noncancellable accident and health contracts | Only 80% counts |

A change in the basis of computing reserves is treated as a change in method of accounting, and its effect on contracts issued earlier is an adjustment under section 481.

## Canada

For taxation years beginning after 2022, a Canadian life insurer's deductible policy reserve starts from its [[IFRS 17]] liabilities. The maximum amount is

> $$V^{\text{tax}} = (A + B - 0.9\,C) - (D - 0.9\,E)$$

- $A$ is the liability for remaining coverage.
- $B$ is the [[Liability for Incurred Claims|liability for incurred claims]].
- $C$ is the [[Contractual Service Margin|contractual service margin]] (CSM), leaving out segregated fund policies.
- $D$ is the amount of reinsurance contracts held, and $E$ is the CSM in it, also leaving out segregated fund policies.

The effect is that 90% of the CSM, the unearned profit in the liability, isn't deductible. The 2022 federal budget explained that a full deduction would defer tax on profit from underwriting that has already happened. The 10% was allowed for future expenses that aren't attributed to the contracts under IFRS 17, and it comes into income when those expenses are incurred. The CSM on segregated funds is deductible in full.

> [!example]- What is this Canadian life insurer's maximum tax reserve? {Example}
> The liability for remaining coverage is $\$500$ million, including a CSM of $\$60$ million. The liability for incurred claims is $\$40$ million. Reinsurance contracts held are $\$80$ million, including a CSM of $\$10$ million. No policies are segregated fund policies.
>
> > [!answer]-
> > - The direct part is $500 + 40 - 0.9(60) = \$486$ million.
> > - The reinsurance part is $80 - 0.9(10) = \$71$ million.
> > - The maximum tax reserve is $486 - 71 = \$415$ million, against a net accounting liability of $540 - 80 = \$460$ million.

## Group health and disability in Canada

Group health, dental and disability contracts aren't life insurance policies. Their reserve is set by section 1400 of the Income Tax Regulations. For ordinary group contracts, ignoring reinsurance, the maximum is

> $$V^{\text{tax}} = \text{LRC} + 0.95\,\text{LIC}$$

- $\text{LRC}$ is the liability for remaining coverage.
- $\text{LIC}$ is the liability for incurred claims, which includes claims incurred but not reported.

On non-cancellable or guaranteed renewable accident and sickness policies, 90% of the contractual service margin is also taken off.

> [!example]- What is the tax reserve for this group health block? {Example}
> - The liability for remaining coverage is $\$2.0$ million and the liability for incurred claims $\$12.0$ million.
> - The maximum reserve is $2.0 + 0.95 \times 12.0 = \$13.4$ million, against $\$14.0$ million in the accounts.
> - If last year's maximum was $\$12.6$ million, the deduction this year is $\$0.8$ million.

> [!trap] Applying 92.81% to the net surrender value
> The factor applies to the reserve by the tax reserve method alone. The net surrender value enters in full, as a floor.
