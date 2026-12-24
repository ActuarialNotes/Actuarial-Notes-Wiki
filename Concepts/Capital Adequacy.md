---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:5a130982464d85b4630e8e39b754434869b723791b71eade05cd982c7fbf2a1d
  sources:
    - "Conning, multistakeholder approach to capital adequacy, pp. 3-20 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf (sha256 818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635)"
    - "SOA, ERM191 study note (2025), pp. 6-9 — https://www.soa.org/globalassets/assets/files/resources/research-report/2025/erm191.pdf (sha256 3681add9e951267517e21b74d1d97df89dbc0ff1913b0f38d76c15ee78c02993)"
    - "OSFI Guideline A-4 (2025), part I — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025 (sha256 7f02589930c11db296461f6126d0e82af09e255f5ecd655ada5853ec8af3e53c)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital Adequacy.md
---

**Capital Adequacy** is the extent to which an insurer's [[Capital|capital]] is enough to meet the objectives of those with a stake in the insurer, given the risks it runs. Capital is assets less liabilities. The idea is broader than [[Solvency|solvency]], because an insurer able to pay its claims may still hold too little to keep its credit rating or fund its growth.

Each stakeholder judges adequacy differently:

| Stakeholder | What it wants from capital | Level it prefers |
| :--- | :--- | :--- |
| Policyholders | Claims paid in full | High, with little concern for its cost |
| Regulators | Claims paid, and warning before failure | High, with a required minimum |
| Debtholders | Interest and principal paid | As high as possible |
| [[Rating Agency|Rating agencies]] | All obligations met, including debt, over a longer view | The more the better |
| Shareholders | The highest return on capital | Enough for unexpected losses and growth, and no more |
| Management | A target that balances the others | Enough to stay open and avoid a downgrade |

Shareholders are pulled both ways. Extra capital lowers the return on each dollar, and too little puts the franchise and its growth at risk. Stakeholders also differ in the financial variable they watch, the time horizon and the chance of failure they accept.

> [!example]- Which stakeholders would support returning $100 million of this insurer's capital? {Example}
> An insurer has $\$500$ million of capital and expects income of $\$60$ million. The regulator's level for action is $\$200$ million. The agency's standard for the insurer's current rating is $\$450$ million. Returning $\$100$ million would leave income at about $\$56$ million.
>
> > [!answer]-
> > - The return on capital rises from $60/500 = 12\%$ to $56/400 = 14\%$, which shareholders favour.
> > - Capital of $\$400$ million is twice the regulator's level, so no regulatory action follows, though policyholders and the regulator would prefer more.
> > - It is $\$50$ million below the agency's standard, so debtholders and management would oppose it.
> > - A return of $\$50$ million keeps the rating and still raises the return on capital.

## Measures of adequacy

Measures have moved from simple ratios to models of the insurer's own risk:

1. **Leverage ratios**, such as [[Insurance Leverage|premium to surplus]], compare volume with capital. A ratio above 2.0 has been read as high. They ignore differences in risk between lines and in assets.
2. **Risk-based ratios** compare [[Capital Available|available capital]] with a formula amount built from charges for each risk. The [[Risk-Based Capital|RBC]] ratio, [[Best's Capital Adequacy Ratio|BCAR]] and Canada's [[MCT]] and LICAT ratios are of this kind. Standard factors make insurers comparable, but they may not fit one insurer's risks. Raising rates can also raise required capital, although it makes the insurer safer.
3. **[[Economic Capital|Economic capital]]** is the amount the insurer's own model says it needs over a chosen horizon at a chosen probability. It fits the insurer's risks, but falling below it has no outside consequence.

## Setting a level

Most jurisdictions set required capital at the level that triggers corrective action, so insurers hold more ([[Regulatory Capital]]). OSFI, in Canada, judges adequacy against the insurer's risk profile and business plan, its ability to raise capital at a reasonable cost, the quality of its capital, and its policies and processes. [[Capital Management|Capital management]] keeps the insurer at the level chosen.

> [!trap] Judging adequacy by one ratio
> A ratio well above the regulator's level can still be too low for the insurer's rating or business plan. The question is adequate for whom, and over what horizon.
