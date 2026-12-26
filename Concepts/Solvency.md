---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:61c3829e081eb561e63cc2a687f88cab70624f9f9d5ddedcf3e5f0799d4f9749
  sources:
    - "PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf"
    - "KPMG for PACICC, Research Paper on the Actuaries' Role in Safeguarding the Solvency of P&C Insurers (2015), sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf"
    - "OSFI, Minimum Capital Test guideline (2024), sha256:671be765493de4f40950623d4412e37b6cab390726a3eec701510ce3d89a747d — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024"
    - "OSFI, Guide to Intervention for Federally Regulated Property and Casualty Insurance Companies (March 2018), sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies"
    - "OSFI, The OSFI story, sha256:e2f190f74f2208ae41980d49a303e20ca2a9ecb27c1902072f66f33eccbd863e — https://www.osfi-bsif.gc.ca/en/about-osfi/osfi-story"
    - "OSFI, Supervisory Framework, sha256:56b7cd4b7888492610f441449c69ffcb924bf15ef955ba398b2cba1be0223331 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/supervisory-framework"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Solvency.md
---

![[Media/Figures/Solvency.svg|340]]

**Solvency** is an insurer's ability to meet its obligations to policyholders as they fall due. An insurer is solvent when its assets exceed its liabilities by at least the [[Capital Required|capital its risk profile requires]], so solvency is positive equity with a **sufficient margin**, which [[Solvency Regulation|solvency regulation]] enforces.

In Canada the margin is measured by the [[MCT]], whose ratio is

> $$\text{MCT Ratio} = \frac{\text{Capital Available}}{\text{Minimum Capital Required}}$$

- $\text{Capital Available}$ is the insurer's [[Capital Available|capital available]], its equity after regulatory adjustments.
- $\text{Minimum Capital Required}$ is the capital the MCT requires for the insurer's risks.

> [!example]- Is this insurer solvent? {Example}
> An insurer reports assets of $\$820$ million, liabilities of $\$690$ million and minimum capital required under the MCT of $\$92$ million. Its supervisory target ratio is $150\%$ and its internal target is $175\%$. Its MCT ratio was $181\%$ two years ago and $168\%$ one year ago.
>
> > [!answer]-
> > - Capital available, before regulatory adjustments, is $\$820 - \$690 = \$130$ million.
> > - The MCT ratio is $\$130\text{M} / \$92\text{M} = 141\%$.
> > - The insurer is solvent on its balance sheet, with $\$130$ million of equity.
> > - At $141\%$ it is below both its $175\%$ internal target and the $150\%$ supervisory target.
> > - The ratio fell $13$ points, then $27$. At that pace it would fall below the $100\%$ minimum within two years.
> > - The [[Appointed Actuary]] must establish whether the fall comes from capital available (losses, dividends, unrealised investment declines) or from minimum capital required (growth in premium and reserves), because the responses differ.
> > - [[OSFI]] can require more frequent reporting, a plan to correct the problem and limits on dividends ([OSFI's guide to intervention](https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies)).

## Three levels of solvency

Solvency is used at three levels, which are kept distinct:

1. **Balance-sheet solvency**: assets exceed liabilities.
2. **Regulatory solvency**: capital exceeds the required amount, so the insurer may keep operating without intervention.
3. **Liquidity**: cash is available when claims are paid, even if the balance sheet is sound.

## Why insurers fail

[[PACICC]]'s research finds that **inadequate pricing and deficient reserves** are the leading causes of insolvency for Canadian P&C insurers ([KPMG's paper for PACICC](https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf)). Its [2022 report](https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf) also lists rapid growth into new markets, diversification into new lines of business, misuse of reinsurance, bad investments and natural disasters, each as a cause of its own. Bad investments are a primary cause of only one of the ten failures in its last table. Solvency also depends on pricing. Rates held below cost weaken an insurer, and a solvency regulator that doesn't set rates has to act in other ways, such as requiring more frequent reporting, a plan to correct the problem or limits on dividends.

## Assessing solvency

Solvency is forward-looking. A ratio measured at a point in time says little on its own. The questions are whether it is rising or falling, what would happen under adverse scenarios, and whether the business plan consumes or generates capital. The tools are the [[MCT]] ratio and its trend, [[FCT|financial condition testing]] under adverse scenarios, [[ORSA]]'s own view of required capital, [[Stress Testing|stress testing]] and reverse stress testing, key financial ratios from the [[Canadian Annual Return]] (the [[MSA Ratios]]), and [[Rating Agency|rating agency]] assessments.

The regulator does not promise zero failures. [[OSFI]]'s mandate is explicitly to allow reasonable risk-taking, and [[Guaranty Funds|guaranty funds]] handle the residual.

> [!trap] Reading the ratio without its trend
> A single ratio says little about where the insurer is heading. In the example the ratio fell $13$ points and then $27$, and that accelerating decline, more than the $141\%$ itself, is what would take the insurer below the $100\%$ minimum.
