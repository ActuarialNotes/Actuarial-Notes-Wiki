---
id: "f1pc-an-011"
exam: "Exam F1PC"
topic: "Large Account Pricing"
learning_objective: "Pricing – large account pricing"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Large+Account+Pricing
  - Concepts/Experience+Rating
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:35ee3e0d95eba3d57d0b77195074437c183592fa7f9fb73539b873fdf9264b42
  sources:
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 298-303, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-011.md
---

You are pricing a one-year general liability policy, effective January 1, 2026, for a large retailer. Losses are capped at \$250,000 for each occurrence and include allocated loss adjustment expense (ALAE).

| Year | Reported losses and ALAE | Factor to ultimate | Sales (\$ millions) |
|---|---|---|---|
| 2021 | \$900,000 | 1.05 | 200 |
| 2022 | \$860,000 | 1.20 | 210 |
| 2023 | \$700,000 | 1.50 | 230 |

- Losses trend at 4% a year. Sales trend at 2% a year.
- The expected loss and ALAE ratio is 65%.
- Expected sales in 2026 are \$250 million.
- The retailer's experience is treated as fully credible.

## Part a (3.5 points)

Calculate the loss-rated composite rate for each \$1,000 of sales.

### Explanation

The years of trend are 5, 4 and 3.

| Year | Trended ultimate losses | Trended sales (\$ millions) |
|---|---|---|
| 2021 | 900,000 × 1.05 × 1.04⁵ = 1,149,737 | 200 × 1.02⁵ = 220.816 |
| 2022 | 860,000 × 1.20 × 1.04⁴ = 1,207,294 | 210 × 1.02⁴ = 227.311 |
| 2023 | 700,000 × 1.50 × 1.04³ = 1,181,107 | 230 × 1.02³ = 244.078 |
| Total | 3,538,138 | 692.205 |

The premium for the experience period at the 2026 level is

$$\frac{3{,}538{,}138}{0.65} = 5{,}443{,}289$$

The composite rate is

$$\frac{5{,}443{,}289}{692{,}205} = \$7.86$$

for each \$1,000 of sales.

Source for the method: Werner and Modlin, *Basic Ratemaking*, Chapter 15, pp. 298–301.

## Part b (1.5 points)

Calculate the deposit premium. Explain how the final premium is set and why no experience modification is applied.

### Explanation

$$250{,}000 \times 7.86 = \$1{,}965{,}000$$

The insurer audits the retailer's actual sales after the policy ends, and the final premium is the composite rate times those sales.

An experience modification would count the same losses twice, because the composite rate already comes from the retailer's own experience. The composite rate excludes losses above \$250,000, so coverage above that amount needs a separate charge.
