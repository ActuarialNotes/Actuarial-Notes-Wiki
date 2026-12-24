---
id: "f3ila-an-009"
exam: "Exam F3ILA"
topic: "Regulatory Capital"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Regulatory+Risk
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:517dd39488049c3becdb17786dec18f4860d76ac564a8084bf1e6e6aabd40699
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 1.1, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
    - "OSFI, Guideline A-4, Regulatory Capital and Internal Capital Targets, targets, sha256:649947849471b28b254424d557f829222f90233ae1634ffe60a3755e004a3120 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-009.md
---

A Canadian life insurer reports the following, in millions of dollars:

| Item | Amount |
| :--- | ---: |
| Tier 1 capital | 1,000 |
| Available Capital (Tier 1 and Tier 2) | 1,240 |
| Surplus Allowance | 180 |
| Eligible Deposits | 30 |
| Base Solvency Buffer | 1,050 |

The insurer's internal targets are 130% for the Total Ratio and 100% for the Core Ratio. OSFI's supervisory targets are 100% and 70%.

## Part a (3 points)

Calculate the Total Ratio and the Core Ratio under the Life Insurance Capital Adequacy Test.

### Explanation

$$\text{Total} = \frac{1{,}240 + 180 + 30}{1{,}050} = \frac{1{,}450}{1{,}050} = \mathbf{138.1\%}$$

$$\text{Core} = \frac{1{,}000 + 0.70(180) + 0.70(30)}{1{,}050} = \frac{1{,}147}{1{,}050} = \mathbf{109.2\%}$$

## Part b (2 points)

A change to the guideline raises the Base Solvency Buffer by 9%. Calculate the new ratios.

### Explanation

The buffer becomes ${}1{,}050(1.09) = 1{,}144.5$.

- Total: ${}1{,}450/1{,}144.5 =$ **126.7%**.
- Core: ${}1{,}147/1{,}144.5 =$ **100.2%**.

## Part c (1 point)

Calculate the extra Available Capital needed to bring the Total Ratio back to the internal target.

### Explanation

$$1.30(1{,}144.5) - 1{,}450 = 1{,}487.85 - 1{,}450 = \mathbf{\$37.9\text{ million}}$$

## Part d (3 points)

Explain what the insurer should tell OSFI, and evaluate two ways of closing the gap other than issuing capital.

### Explanation

OSFI expects to be told promptly when an insurer falls below its internal target, or expects to within two years, together with the plan to get back above it. The insurer is still well above the supervisory target of 100%, so it has time.

Any two, with a judgment:

- **Reinsure** part of the business, which lowers the buffer. It is quick, but it gives up profit and adds counterparty risk.
- **Reduce or stop dividends** to shareholders. It costs nothing to arrange, but it takes time to build \$38 million and may worry investors.
- **Change the mix** of assets or of new sales toward those with lower requirements. It works slowly and lowers the expected return.
- **Lower the internal target.** This closes the gap on paper only, and needs a sound reason from the own risk and solvency assessment.

Source: OSFI, *Life Insurance Capital Adequacy Test* guideline (2025), section 1.1; OSFI Guideline A-4, *Regulatory Capital and Internal Capital Targets*.
