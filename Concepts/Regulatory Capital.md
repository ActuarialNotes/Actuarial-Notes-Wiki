---
aliases:
  - Required Capital
  - Capital Requirement
  - Capital Need
  - Financial Capital
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9da0ed6ea1c2db4c731a4c4d737f40a0a045cfe072d1f11eef36d6d44a8dbb65
  sources:
    - "NAIC, Risk-Based Capital for Insurers Model Act (MO312), sections 1 and 3, PDF pp. 2–4, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf"
    - "NAIC, Life Risk-Based Capital Working Group materials, June 18, 2025, PDF pp. 23–24, 27 and 54 (LR031: formula, 3% operational risk, authorized control level at 50%), sha256:b2cdab84d0e9599433d05101220564e4e7bd663fb4388582d97c9b967ad62cb4 — https://content.naic.org/sites/default/files/call_materials/Agenda&Materials%20LRBC%2006-18-25.pdf"
    - "NAIC, Life RBC instructions in proposal 2024-24-L, PDF p. 15, sha256:94eb365173f7df61b82921f83b60b6b3bd3eeb1114590b8710b30ad8b084752d — https://content.naic.org/sites/default/files/inline-files/2024-24-L%20Principle-based%20bond%20project%20(LRBC)%20(2025).pdf"
    - "SOA Research Institute, Regulatory Capital Adequacy for Life Insurance Companies: A Comparison of Four Jurisdictions, July 2023, PDF pp. 11–16 and 19, sha256:52bf075234ccced28653289e04b2c617ac1f73f769c27680dd1d2955482abd5e — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/erm-191-reg-capital-with-final-visuals.pdf"
    - "OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1.1, 1.1.5, 1.2, 2.1 and 11.3, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
    - "OSFI, Minimum Capital Test Guideline (2024), sections 1.1.1, 1.1.2 and 1.2.1, sha256:598ed65ac72d4b0259dd2d4a6435e119dfd8093acd1011496cf0950b70bbc3d0 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024"
    - "OSFI Guideline A-4, Regulatory Capital and Internal Capital Targets, pp. 3–5, sha256:f68346b481f701b9a9ccac13cac872c8e7c009c96d2a7a51b66e523c00e6b1fa — https://www.casact.org/sites/default/files/2021-03/6C_OSFI_Target_Capital.pdf"
    - "Directive 2009/138/EC (Solvency II), Articles 75, 101 and 112, sha256:860510f79ac4b4a072bbd04d2e44493e3cfe0b1127ac2628a8c0eb30232c5122 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32009L0138"
    - "IAIS, Insurance Capital Standard, Level 1 and Level 2 texts, December 2024, L1-79 and L1-80, PDF p. 44; market-adjusted valuation, p. 12, sha256:ca65a22394baa07d4241441d4fc267deedce5597ed96a28a82b1f83522c305e0 — https://iaisweb.org/uploads/2024/12/ICS-Level-1-and-Level-2-texts.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Regulatory Capital.md
---

**Regulatory Capital** is the capital a supervisor requires an insurer to hold, measured by a prescribed formula, together with the capital the supervisor will count against that requirement. The main frameworks are the NAIC's [[Risk-Based Capital|risk-based capital]] in the U.S., Canada's LICAT for life insurers and [[MCT]] for P&C insurers, the EU's [[Solvency II]], and the IAIS's Insurance Capital Standard (ICS) for international groups.

Available and required capital are compared as a ratio, which is

> $$\text{Capital ratio} = \frac{\text{Available capital}}{\text{Required capital}}$$

- Available capital is what the framework counts as able to absorb losses.
- Required capital is the formula's amount.

Falling below set levels of the ratio triggers supervisory action. Each framework sets its ratio against a different denominator, so a 150% MCT ratio and a 200% RBC ratio say nothing about which insurer holds more capital.

## Available and required capital

Available capital starts from the balance sheet and removes what would not absorb a loss, such as goodwill. The U.S. calls it total adjusted capital (TAC), the MCT [[Capital Available|capital available]] and Solvency II own funds. Required capital is built from charges for each risk, usually factors applied to assets, liabilities and premiums, or the result of a stress at a stated confidence level.

## Aggregation of risk charges

Most formulas add some charges in full and combine the rest by a square root, which assumes the main risks are independent or correlated by a set matrix. The square root is a [[Diversification Credit|diversification credit]]. Reducing one charge lowers the total by less than the reduction. Under a square-root aggregation, the saving from cutting one charge depends on how large that charge is relative to the others. See [[Risk Diversification|risk diversification]].

## U.S. risk-based capital

The NAIC has separate formulas for life, P&C and health insurers. The life formula, before operational risk, is

> $$\text{RBC}_{\text{life}} = C_0 + C_{4a} + \sqrt{Q}$$

- $C_0$ is affiliate risk.
- $C_{4a}$ is business risk.

The term under the square root is

> $$Q = (C_{1o} + C_{3a})^2 + (C_{1cs} + C_{3c})^2 + C_2^2 + C_{3b}^2 + C_{4b}^2$$

- $C_{1o}$ is asset risk for bonds and other assets, and $C_{1cs}$ is asset risk for unaffiliated common stock.
- $C_2$ is insurance risk.
- $C_{3a}$, $C_{3b}$ and $C_{3c}$ are interest rate, health credit and market risk.
- $C_{4b}$ is business risk for health administrative expenses.

$C_{1o}$ and $C_{3a}$ are added before squaring, because asset and interest rate risk are treated as moving together. Squaring them separately understates the requirement.

An operational risk charge is then added. It is 3% of the result above, less $C_{4a}$, which already covers some operational risk, and not below zero.

The RBC ratio is TAC divided by the authorized control level (ACL), which is half the total. Action levels fall at ratios of 200% (company action), 150% (regulatory action), 100% (authorized control) and 70% (mandatory control). An insurer whose ratio is between 200% and 300% must also pass a trend test.

> [!example]- What is this life insurer's RBC ratio, and what does a quota share ceding half its mortality risk do to it? {Example}
> A U.S. life insurer's TAC is $\$230$ million. Its RBC components, in $\$$ millions and illustrative, are:
>
> | $C_0$ | $C_{1o}$ | $C_{1cs}$ | $C_2$ | $C_{3a}$ | $C_{3b}$ | $C_{4a}$ |
> | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
> | 10 | 120 | 40 | 90 | 60 | 5 | 25 |
>
> $C_{3c}$ and $C_{4b}$ are zero. The quota share halves $C_2$. Ignore its effect on TAC and on other charges.
>
> > [!answer]-
> > - The interest rate charge combines with the asset charge before squaring, so $Q = 180^2 + 40^2 + 90^2 + 5^2 = 42{,}125$.
> > - The RBC is $10 + 25 + \sqrt{42{,}125} = 35 + 205.24 = 240.24$.
> > - The operational risk charge is zero, because 3% of 240.24 is 7.21, less than the $C_{4a}$ of 25.
> > - The ACL is $0.5 \times 240.24 = 120.12$, and the ratio is $230/120.12 = 191.5\%$.
> > - The ratio is between 150% and 200%, the company action level, so the insurer must file a plan to restore its capital.
> > - With $C_2 = 45$, $Q = 180^2 + 40^2 + 45^2 + 5^2 = 36{,}050$ and the RBC is $35 + 189.87 = 224.87$.
> > - The ACL is $112.43$, and the ratio rises to $230/112.43 = 204.6\%$.
> > - Halving a $\$90$ million charge cut the RBC by only $\$15.4$ million, because the larger asset and interest rate charges dominate. The ratio is still in the range where the trend test applies. The margin ceded and the reinsurer's credit risk are costs to weigh against the higher ratio.

## Canada

OSFI's LICAT compares available capital, plus a surplus allowance and eligible deposits, with a [[Base Solvency Buffer|base solvency buffer]] of risk charges, credits and a scalar of 1.0. It sets supervisory target ratios for total and core capital. The P&C test is the [[MCT]]. It adds up the risk charges at the target level and divides them by 1.5 to get the minimum [[Capital Required|capital required]]. Its [[Supervisory Target Capital Ratio|supervisory target]] is 150%.

## Solvency II and the ICS

Solvency II's solvency capital requirement is calibrated to a one-year 99.5% value at risk on a market-consistent balance sheet, and an approved internal model may replace the standard formula. The ICS applies the same kind of calibration to internationally active insurance groups, on a market-adjusted valuation.

## Regulatory and economic capital

The formula is the supervisor's floor, set for every insurer alike. [[Economic Capital|Economic capital]] is the insurer's own estimate, and through the [[ORSA]] the insurer sets an [[Internal Target Capital Ratio|internal target]] above the regulatory one.

## Managing the capital ratio

An insurer raises the ratio by adding capital, retaining earnings or cutting dividends. It lowers the requirement through [[Reinsurance|reinsurance]], a safer asset mix or a change of business mix. Each lever has a cost, such as ceded margin, lower investment return or forgone growth, so capital management weighs the ratio against return.

> [!trap] Dividing by the full RBC instead of the ACL
> The U.S. ratio divides TAC by the authorized control level, which is half the post-covariance RBC. Dividing by the full RBC halves the ratio and can put the insurer in an action level it has not reached.
