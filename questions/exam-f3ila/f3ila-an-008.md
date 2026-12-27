---
id: "f3ila-an-008"
exam: "Exam F3ILA"
topic: "Foreign Exchange Risk"
learning_objective: "Risk categories and risk identification"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Foreign+Exchange+Risk
  - Concepts/Political+Risk
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:2c7630c1f73c28fe96a73adf2882641637ca49c7219c828a8d77a4a07c506848
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), sections 5.6.1, 5.6.6, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
    - "CIA, Financial Condition Testing (August 27, 2025), Appendix A, section 9, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-008.md
---

A Canadian life insurer has these assets and liabilities outside Canadian dollars. Amounts are in millions of Canadian dollars at the spot rate. There are no currency derivatives.

| Currency | Assets | Liabilities |
| :--- | ---: | ---: |
| U.S. dollar | 800 | 650 |
| Pound sterling | 120 | 160 |
| Philippine peso | 200 | 140 |

OSFI's Life Insurance Capital Adequacy Test sets the capital for currency risk at 30% of the greater of (i) the sum of the net long positions and (ii) the sum of the net short positions, in absolute value.

## Part a (3 points)

Calculate the required capital for currency risk before any offset.

### Explanation

- U.S. dollar: ${}800 - 650 = 150$ long.
- Pound: ${}120 - 160 = 40$ short.
- Peso: ${}200 - 140 = 60$ long.

The long positions total 210 and the short position is 40. Required capital is ${}0.30 \times \max(210, 40) =$ **\$63 million**.

## Part b (3 points)

The guideline lets an insurer reduce a net long position by up to 120% of the Base Solvency Buffer for that currency's business, to no less than zero. The buffer is \$50 million for U.S. dollar business and \$20 million for peso business. Calculate the required capital with the largest offsets, and explain why the guideline allows them.

### Explanation

- U.S. dollar: ${}150 - 1.2(50) = 90$.
- Peso: ${}60 - 1.2(20) = 36$.
- Long positions total 126, still above the short 40.
- Required capital is ${}0.30(126) =$ **\$37.8 million**.

**Why:** the insurer needs capital in each currency to support the business it writes there. If the U.S. dollar rises, the capital that its U.S. business needs also rises in Canadian dollars. Holding extra U.S. dollar assets against that need reduces risk, so it isn't charged.

## Part c (3 points)

Suppose that the country where the peso business is written then stopped all payments to foreign owners. Explain why this isn't the same as currency risk, and state two effects on the insurer that the amounts above don't show.

### Explanation

**Currency risk** is a change in the exchange rate. Here the rate may not move at all. The insurer still owns the \$60 million net position but can't bring it home. That is **political risk**.

Any two effects:

- The insurer can't count on the subsidiary's cash to meet needs in Canada, so its **liquidity** is lower than the total suggests.
- New business may be stopped, which removes the value the insurer expected from future sales.
- Assets could be taken over or sold at a poor price.
- The insurer may be unable to buy currency hedges, or to settle those it has.

Source: OSFI, *Life Insurance Capital Adequacy Test* guideline (2025), sections 5.6.1 and 5.6.6; CIA, *Financial Condition Testing* educational note (August 2025), Appendix A, section 9.
