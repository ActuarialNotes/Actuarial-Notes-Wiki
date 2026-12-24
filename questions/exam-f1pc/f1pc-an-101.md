---
id: "f1pc-an-101"
exam: "Exam F1PC"
topic: "Regulatory Capital"
learning_objective: "Pricing – overall rate level indication"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Profit+and+Contingency+Provision
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:a8602ff0cb09750b031ea25cf808bc086cf202324663ea24a2140e6028d9df5b
  sources:
    - "OSFI, Minimum Capital Test guideline (2026), sections 1.1.1, 1.2.1, 4.2.1, 4.2.2 and 8.1, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), pp. 110-114 and 138, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-101.md
---

You are pricing a commercial liability program for a federally regulated Canadian insurer. The technical premium must include the cost of the capital that the program ties up under OSFI's Minimum Capital Test (MCT) guideline.

All amounts are net of reinsurance.

| Item | Amount |
| --- | ---: |
| Net premiums, received in the past 12 months | \$50.0 million |
| Net liability for incurred claims, best estimate, excluding the risk adjustment | \$60.0 million |
| Net unexpired coverage | \$20.0 million |
| Investment income on policyholder funds | \$1.5 million |

- In the 2026 guideline, in force since January 1, 2026, the capital required for liability for incurred claims is 1.10 times the risk factor times the best estimate. For liability business the factor is 25%.
- The capital required for unexpired coverage is the risk factor times the greater of net unexpired coverage and 30% of net premiums received in the past 12 months. For liability business the factor is 30%.
- These amounts are at the supervisory target level. Dividing by 1.5 gives the minimum capital required.
- The insurer holds capital at its internal target, an MCT ratio of 200%.
- Shareholders require an after-tax return of 10% on that capital. The tax rate is 26%.
- Capital is invested at 4% before tax.
- Ignore operational risk, asset risk and the diversification credit.

## Part a (2 points)

Calculate the minimum capital required for the program, and the capital the insurer holds for it at its internal target.

### Explanation

Capital required at the target level:

- Liability for incurred claims: ${}1.10 \times 0.25 \times 60.0 =$ \$16.5 million.
- Unexpired coverage: 30% of premiums is \$15.0 million, which is less than \$20.0 million. The requirement is ${}0.30 \times 20.0 =$ \$6.0 million.
- Total: \$22.5 million.

The minimum capital required is ${}22.5 / 1.5 =$ **\$15.0 million**.

At an MCT ratio of 200%, the insurer holds ${}2.00 \times 15.0 =$ **\$30.0 million**.

The factors, the 1.10 multiplier and the division by 1.5 are in OSFI's Minimum Capital Test guideline (2026), sections 1.1.1, 4.2.1 and 4.2.2.

## Part b (2 points)

Calculate the underwriting profit provision, as a percentage of premium, that gives shareholders their required return.

### Explanation

1. Profit needed before tax: ${}30.0 \times 0.10 / 0.74 =$ \$4.054 million.
2. Investment income on capital: ${}30.0 \times 0.04 =$ \$1.200 million.
3. Investment income on policyholder funds: \$1.500 million.
4. Underwriting profit needed: ${}4.054 - 1.200 - 1.500 =$ \$1.354 million.
5. As a share of premium: ${}1.354 / 50.0 =$ **2.7%**.

Total profit is underwriting profit plus investment income, so the investment income is taken off before the provision is set (Werner and Modlin, *Basic Ratemaking*, p. 138).

## Part c (2 points)

The marketing manager says the provision should be based on the minimum capital required, because that is all the regulator demands. Calculate the provision on that basis, and explain to the manager why it isn't suitable for the technical premium.

### Explanation

With capital of \$15.0 million:

- Profit before tax: ${}15.0 \times 0.10 / 0.74 =$ \$2.027 million.
- Underwriting profit: ${}2.027 - 0.600 - 1.500 =$ **-\$0.073 million, or -0.1% of premium**.

**Sample answer.** The program would be priced to about break even on underwriting. That returns 10% on \$15.0 million, but shareholders have \$30.0 million committed to the program. On that amount the profit before tax would be ${}-0.073 + 1.500 + 1.200 =$ \$2.627 million, an after-tax return of ${}2.627 \times 0.74 / 30.0 = 6.5\%$.

An MCT ratio of 100% is a floor. OSFI's supervisory target is 150%, and it expects each insurer to set an internal target and to keep its capital above it. An insurer that expects to fall below its internal target must tell OSFI at once. The insurer therefore can't release the extra capital, and the premium has to pay for all of it (Minimum Capital Test guideline, section 1.2.1).

A full answer gives the lower figure, says which capital is really held, and connects the internal target to the return shareholders receive.
