---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9da2a450ba368e32ba0186c3794734019562c1ca751ae096a3215ccf63c8e3f0
  sources:
    - "OSFI Guideline A-4, Regulatory Capital and Internal Capital Targets (2025), parts II-IV — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025 (sha256 7f02589930c11db296461f6126d0e82af09e255f5ecd655ada5853ec8af3e53c)"
    - "OSFI Minimum Capital Test guideline (2026), ch. 1-2 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026 (sha256 74d11762c0bbda56f03d5ffb17d43f43169f5918ec668a04e4da048c375fbe61)"
    - "OSFI LICAT 2025, ch. 1 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements (sha256 38eed5f9aad2d73c39b4991d1273fdee0644dcf460c2c904e090d4894bcbdf73)"
    - "SOA, ERM191 study note (2025), pp. 6-9 — https://www.soa.org/globalassets/assets/files/resources/research-report/2025/erm191.pdf (sha256 3681add9e951267517e21b74d1d97df89dbc0ff1913b0f38d76c15ee78c02993)"
    - "SOA, Economic Capital for Life Insurance Companies (2016), p. 26 — https://www.soa.org/globalassets/assets/files/research/projects/research-2016-economic-capital-life-insurance-report.pdf (sha256 a017087358c5fdda6cb39344b052e28a4af2ad6ffeab9a8a4bcb8efda3e880a7)"
    - "Milliman, Reinsurance as a capital management tool for life insurers (2020), PDF pp. 5, 29-33 — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/PDFs/Articles/reinsurance-capital-management-life-insurers.pdf (sha256 9228001330f56f91418ac6d59683c3bed1c0bc6431b453531b8f20b458d53771)"
    - "Conning, multistakeholder approach to capital adequacy, pp. 16-18 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf (sha256 818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital Management.md
---

A **Capital Management** process is an insurer's continuing work of determining and maintaining the amount and quality of capital that support its planned operations. It aims to keep the insurer financially strong, able to absorb losses and able to fund growth, without holding more capital than those purposes need.

The process has four parts:

1. **Policy**: a policy states who is responsible, how much capital is adequate for the risks taken, and the insurer's internal target ([[Internal Target Capital Ratio]]).
2. **Measurement**: available and required capital are calculated now and projected under the business plan, on the regulator's basis and often on an [[Economic Capital|economic capital]] basis as well.
3. **Comparison**: the projected ratio is compared with the target and with the regulator's minimum.
4. **Action**: excess capital is returned or put to use, and a shortfall is corrected before the ratio reaches the regulator's level.

## Tools

An action changes the ratio through available capital, required capital or both.

| Tool | Effect on available capital | Effect on required capital |
| :--- | :--- | :--- |
| Issue shares, subordinated debt or hybrid capital | Raises it | None directly |
| Pay smaller shareholder dividends | Raises it over time | None |
| Pay dividends or buy back shares | Lowers it | None |
| Reinsure in-force or new business | Less is generated later, by the reinsurer's margin | Lowers it, less a charge for reinsurer default |
| Move to lower-risk assets | Little at first, with a lower expected return | Lowers it |
| Write less new business, or reprice it | Less strain now, less profit later | Slows its growth |

Debentures and hybrid instruments cost less than equity, and regulators count them only within limits, as lower-quality capital.

> [!example]- How much can this insurer distribute, and how does reinsurance change the amount? {Example}
> An insurer has $\$1{,}500$ million of available capital against $\$1{,}200$ million required, and its operating target is a ratio of 125%. A quota share would cut required capital by $\$150$ million and cost $\$20$ million of available capital.
>
> > [!answer]-
> > - The ratio is $1{,}500/1{,}200 = 125\%$, exactly at target, so there is no excess to distribute.
> > - With the quota share, the ratio is $1{,}480/1{,}050 = 141.0\%$.
> > - The target needs $1.25 \times 1{,}050 = \$1{,}312.5$ million.
> > - The insurer could distribute $1{,}480 - 1{,}312.5 = \$167.5$ million and stay at target.

## Reinsurance as a tool

[[Reinsurance]] transfers risk and frees the capital held against it. Coinsurance moves assets and liabilities to the reinsurer, while yearly renewable term cedes the mortality risk alone and leaves the assets with the insurer. Relief is given only for an effective transfer of risk, and the insurer then holds capital for the chance that the reinsurer defaults ([[Reinsurance Credit Risk]]).

Capital and earnings can move in opposite directions. A quota share raises the solvency ratio now and passes part of the block's future profit to the reinsurer. In a 2020 Milliman illustration of a European life insurer, a 50% quota share on new business raised the dividends of the first ten years by 10% and lowered total dividends by 10%. A proposal is therefore judged on capital, on reported earnings and on long-term value.

## Canadian levels

In Canada, OSFI Guideline A-4, revised with effect from January 1, 2025, describes three levels for an insurer:

1. The **minimum** ratio.
2. The **supervisory target** above it, at which OSFI expects to be alerted to problems early ([[Supervisory Target Capital Ratio]]).
3. The insurer's own **internal target** above that, set from its [[ORSA|own risk and solvency assessment]].

For P&C insurers the minimum [[MCT]] ratio is 100% and the supervisory target 150%. For life insurers the LICAT total ratio has a minimum of 90% and a supervisory target of 100%, and the core ratio 55% and 70%. An insurer operates above its internal target. It tells OSFI promptly if it falls below the target or expects to within two years, with its plan to restore capital.

## U.S. levels

In the U.S., the [[Risk-Based Capital|risk-based capital]] ratio sets the levels at which regulators act. An insurer targets a higher ratio, to stay clear of regulatory action, to avoid a rating downgrade and to match its peers.

> [!trap] Treating the regulatory minimum as the target
> The minimum marks where the regulator intervenes. An insurer run at the minimum has no room for a bad year, so it plans against a higher target.
