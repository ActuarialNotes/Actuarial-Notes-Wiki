---
id: "f1pc-an-013"
exam: "Exam F1PC"
topic: "Large Account Pricing"
learning_objective: "Pricing – large account pricing"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Large+Account+Pricing
  - Concepts/Credibility
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9744558b5f157bec5482e1a1ba59c44445528fe273b56774e73eaab7273552ae
  sources:
    - "Fisher et al., Individual Risk Rating (CAS study note), pp. 5-9, 17, https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-013.md
---

An actuary prices products liability for a large manufacturer in two layers. Pure premiums are for each \$1,000 of sales.

| Layer | Manufacturer's own pure premium | Industry pure premium | Credibility of own experience |
|---|---|---|---|
| First \$100,000 of each occurrence | \$6.00 | \$8.00 | 80% |
| \$900,000 above \$100,000 | \$0.00 | \$3.50 | 10% |

## Part a (2 points)

Calculate the credibility-weighted pure premium for each layer and in total.

### Explanation

$$\text{First layer} = 0.80(6.00) + 0.20(8.00) = \$6.40$$

$$\text{Second layer} = 0.10(0.00) + 0.90(3.50) = \$3.15$$

The total is \$9.55 for each \$1,000 of sales.

## Part b (1.5 points)

The manufacturer's broker argues that the second layer should be free, because no loss has ever reached it. Evaluate this argument.

### Explanation

The argument is weak. A loss above \$100,000 is rare, so a history without one is likely even when the true expected cost is well above zero. The low credibility of 10% reflects this. The calculation already gives the manufacturer some benefit, because \$3.15 is below the industry's \$3.50.

The broker could support a lower price with evidence that the manufacturer's products are safer than the industry's, such as a design change or a better testing programme.

## Part c (1.5 points)

The manufacturer will launch a new type of product next year. Explain how this affects the price in part a, and recommend a change to the calculation.

### Explanation

The past experience does not include claims from the new product, so it is a poorer guide to next year's losses. The credibility of 80% in the first layer is too high for the new product's sales.

The actuary can price the two groups of sales separately. The existing products keep the calculation above. The new product uses the industry pure premium for similar products, with little or no weight on the manufacturer's own experience. Lower credibility for the whole account is also acceptable if the new sales cannot be separated.

Source for the credibility weighting: Fisher et al., *Individual Risk Rating* (CAS study note), Chapter 1.
