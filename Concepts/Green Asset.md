---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:9ccb0a806a92c30ee73cb643710c5971103bd753f27b368940984e397c37c7fa
  sources:
    - "International Capital Market Association, Green Bond Principles (June 2022), four core components and Appendix I, sha256:0c70b7f1a0614d06766f420a1f610ce7cf877dfdb39a4090b3234b7d0451bea7 — https://www.icmagroup.org/assets/documents/Sustainable-finance/2022-updates/Green-Bond-Principles-June-2022-060623.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Green Asset.md
---

A **Green Asset** is an investment whose money pays for projects with an environmental benefit, such as renewable energy or clean transport. The best-known kind is the **green bond**. Others are green loans, shares in companies that earn most of their revenue from such projects, and [[Infrastructure Investment|infrastructure]] such as wind farms.

A green bond is an ordinary bond with a limit on how its proceeds are used. Under the Green Bond Principles of the International Capital Market Association it has four parts:

1. **Use of proceeds.** The money goes to eligible green projects, new or existing.
2. **Process for project evaluation and selection.** The issuer explains how it decides which projects are eligible.
3. **Management of proceeds.** The money is tracked until it is spent.
4. **Reporting.** The issuer says each year, until all the money is spent, where it went and what effect it is expected to have.

The principles are voluntary. An outside reviewer often checks the issuer's framework, but the issuer isn't bound by law to follow it unless the bond's own terms say so.

## Pricing

A standard green bond is a claim on the whole issuer, so its credit risk is the same as that of the issuer's other bonds. Any difference in yield, sometimes called a **greenium**, comes from demand:

> $$\text{Greenium} = y_{\text{conventional}} - y_{\text{green}}$$

- Both yields are for bonds of the same issuer, seniority and maturity.

> [!example]- What does the green label cost this insurer? {Example}
> - An issuer's ordinary 10-year bond yields 4.10% and its green bond 4.06%.
> - The greenium is 0.04%, or 4 basis points.
> - On $\$50$ million with a duration of 8, the green bond costs about $50{,}000{,}000 \times 8 \times 0.0004 = \$160{,}000$ more.
> - The cash flows and default risk are the same, so the insurer pays this for the label and for any demand it expects later.

## Why an investor holds them

- They help to meet a [[Responsible Investment|responsible investment]] policy, and can be reported on.
- Green infrastructure may have long, contracted income that suits long liabilities.
- They may lose less if carbon is taxed or regulated more heavily.

## Risks

- **Greenwashing.** The label can be used for projects with little benefit, or for spending that would have happened anyway.
- **Definitions differ.** What counts as green varies between countries and index providers.
- **Policy.** Many projects depend on subsidies, which a government can cut.
- **Concentration.** Issuers are mostly governments, utilities and banks, and trading can be thin.
- **Technology.** A new technology can fail or be overtaken.

> [!trap] Expecting the project to repay the bond
> In a standard green bond the issuer repays from its general funds. A failed project doesn't by itself mean a default, and a good project doesn't make a weak issuer safe.
