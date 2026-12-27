---
id: "f1pc-an-102"
exam: "Exam F1PC"
topic: "Regulatory Capital"
learning_objective: "Pricing – overall rate level indication"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Profit+and+Contingency+Provision
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:8d4afdf1ffd41946a1a3d400f40043c819ba62056d9577e77ecdb360a299da4e
  sources:
    - "OSFI, Minimum Capital Test guideline (2026), sections 1.1.1, 1.2.1, 4.2.1, 4.2.2 and 8.1, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-102.md
---

A Canadian insurer writes two lines, each with \$40 million of net premiums received in the past 12 months. The chief underwriter proposes one profit provision for both, based on \$1 of capital for every \$3 of premium.

You decide to test the proposal with capital from OSFI's Minimum Capital Test (MCT) guideline for 2026.

| | Personal property | Commercial liability |
| --- | ---: | ---: |
| Net liability for incurred claims, best estimate, excluding the risk adjustment (\$ millions) | 10.0 | 90.0 |
| Net unexpired coverage (\$ millions) | 16.0 | 16.0 |
| Risk factor, liability for incurred claims | 15% | 25% |
| Risk factor, unexpired coverage | 20% | 30% |

- The capital required for liability for incurred claims is 1.10 times the factor times the best estimate.
- The capital required for unexpired coverage is the factor times the greater of net unexpired coverage and 30% of net premiums received in the past 12 months.
- The asset risk margin, $A$, is \$18.0 million. The insurance risk margin, $I$, is the sum of the two lines' requirements.
- The diversification credit is $A + I - \sqrt{A^2 + I^2 + 2(0.5)AI}$.
- The amounts above are at the supervisory target level. Minimum capital required is the total divided by 1.5.
- The insurer holds capital at an MCT ratio of 200%.
- Ignore operational risk.

## Part a (2.5 points)

Calculate the insurance risk margin of each line and the diversification credit.

### Explanation

Personal property:

- Incurred claims: ${}1.10 \times 0.15 \times 10.0 =$ \$1.65 million.
- Unexpired coverage: 30% of premiums is \$12.0 million, so use \$16.0 million. ${}0.20 \times 16.0 =$ \$3.20 million.
- Total: **\$4.85 million**.

Commercial liability:

- Incurred claims: ${}1.10 \times 0.25 \times 90.0 =$ \$24.75 million.
- Unexpired coverage: ${}0.30 \times 16.0 =$ \$4.80 million.
- Total: **\$29.55 million**.

The insurance risk margin is $I = 4.85 + 29.55 =$ \$34.40 million. The diversification credit is

$$18.0 + 34.4 - \sqrt{18.0^2 + 34.4^2 + 18.0 \times 34.4} = 52.40 - 46.11 = 6.29$$

or **\$6.29 million**.

The factors are in sections 4.2.1 and 4.2.2 of the 2026 guideline, and the credit is in section 8.1.

## Part b (1.5 points)

Share the diversification credit among asset risk and the two lines in proportion to their margins. Calculate the capital the insurer holds for each line at its target ratio, as a percentage of premium.

### Explanation

The credit is ${}6.285 / 52.40 = 12.0\%$ of every margin.

| | Personal property | Commercial liability |
| --- | ---: | ---: |
| Margin after the credit (\$ millions) | 4.27 | 26.01 |
| Minimum, divided by 1.5 (\$ millions) | 2.85 | 17.34 |
| Held at 200% (\$ millions) | **5.69** | **34.67** |
| Share of premium | **14.2%** | **86.7%** |

## Part c (2 points)

The insurer needs a return of 12% before tax and before any investment income on the capital it holds. Compare the profit each line must earn with the profit under the chief underwriter's proposal, and recommend whether to accept the proposal.

### Explanation

| | Personal property | Commercial liability |
| --- | ---: | ---: |
| Needed, 12% of capital held (\$ millions) | 0.68 | 4.16 |
| Needed, share of premium | 1.7% | 10.4% |
| Proposal, 12% of ${}40/3$ (\$ millions) | 1.60 | 1.60 |
| Proposal, share of premium | 4.0% | 4.0% |

**Recommendation.** Reject the proposal. It charges personal property 2.3 points of premium too much and commercial liability 6.4 points too little.

Both lines have the same premium, but liability claims stay open for years. The insurer carries \$90 million of unpaid liability claims against \$10 million for property, and the higher factors apply to a larger amount. A ratio based on premium leaves this out.

If the proposal were used, the insurer could lose property business to competitors and attract liability business that doesn't pay for its capital. As the mix moved toward liability, the MCT ratio would fall.

A strong answer adds a limit of the method. Regulatory factors are industry averages, so the insurer's own capital model may support a different split.
