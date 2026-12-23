---
id: "f3pc-an-028"
exam: "Exam F3PC"
topic: "Systemic Risk"
learning_objective: "Stress and scenario testing"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Systemic+Risk
  - Concepts/Contagion+Risk
  - Concepts/Liquidity+Risk
  - Concepts/Stress+Testing
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:5a51ce914a201b2ce4972034340eef88097f5b1796aad250b661e5f1ce0de6da
  sources:
    - "IAIS, Holistic Framework for Systemic Risk in the Insurance Sector (Nov 2019), paragraphs 29-32, sha256:ba5872a8bde2a1f4462a489acb87a1033a37e7cd80a38548e35ac6d77851b058 — https://www.iais.org/uploads/2022/01/191114-Holistic-Framework-for-Systemic-Risk.pdf"
    - "OSFI, Minimum Capital Test guideline (2026), supervisory target of 150%, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-028.md
---

A P&C insurer ran three separate stress tests. Amounts are losses in $\$$ millions.

| Test | Loss |
| :--- | ---: |
| Share prices fall 25% | 35 |
| Its largest reinsurer, owned by a bank, fails | 40 |
| D&O claims against financial companies triple | 20 |

The insurer has $\$300$ million of capital available and minimum capital required of $\$160$ million. The chief risk officer combines the losses as $\sqrt{35^2 + 40^2 + 20^2} = \$56.8$ million.

## Part a (2 points)

State the assumption behind the combined figure, and explain why a financial crisis would break it.

### Explanation

The square root of the sum of squares assumes that the three losses are **uncorrelated**. In a financial crisis one cause produces all three: markets fall, a bank-owned reinsurer fails and shareholders of financial companies sue their directors. The losses arrive together, so adding them is closer to the truth.

## Part b (3 points)

Estimate the MCT ratio after a crisis in which all three losses occur and the insurer also loses $\$15$ million by selling bonds quickly to pay claims. Ignore tax and any change in required capital.

### Explanation

Loss: $35 + 40 + 20 + 15 = \$110$ million.

$$\text{MCT ratio} = \frac{300 - 110}{160} = \frac{190}{160} = 119\%$$

The ratio was $300/160 = 188\%$ before. After the crisis it is above the 100% minimum and below OSFI's supervisory target of 150%. With the chief risk officer's figure it would have been $(300 - 56.8)/160 = 152\%$, which hides the breach.

## Part c (3 points)

Name two channels through which one insurer's distress can spread to the financial system. For each, state whether it is likely to matter for a mid-sized P&C insurer.

### Explanation

Any two of the three:

- **Asset sales:** forced sales lower prices and weaken others who hold the same assets. A mid-sized insurer is too small to move prices alone, but could add to the effect if many insurers sell together.
- **Exposures:** lenders, trading partners and policyholders lose when the insurer fails. This is usually limited for a mid-sized P&C insurer that borrows little.
- **Critical functions:** a cover the economy needs is withdrawn. This could matter even for a small insurer if it is one of few that write a line such as marine or mortgage guarantee insurance.

Source: IAIS, *Holistic Framework for Systemic Risk in the Insurance Sector* (November 2019), paragraphs 29 to 32.
