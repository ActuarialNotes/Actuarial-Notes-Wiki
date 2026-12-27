---
id: "f3pc-an-043"
exam: "Exam F3PC"
topic: "Physical Risk"
learning_objective: "Risk measurement and assessment"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Physical+Risk
  - Concepts/Catastrophe+Modelling
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:0ecee05828927e3c00bf4170d4cbd018355d4ed7db31dde78ad73f412ef9e63e
  sources:
    - "PRA, The impact of climate change on the UK insurance sector (Sept 2015), chapter 3, sha256:c9f7286c3fcdd1e3fa50d12c8feba8b596a9813a26c7443ffc821ddf7069e777 — https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/publication/impact-of-climate-change-on-the-uk-insurance-sector.pdf?la=en"
    - "OSFI, Guideline B-15, Climate Risk Management, definitions and Annex 1, sha256:b9be656f0dcb6e56d0be49d31b1dce0ef1941950fdb8db99e37018f33142c838 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-043.md
---

An insurer covers a town where a damaging flood had a 1-in-50 chance each year. A new study puts the chance at 1 in 35. It also finds that each flood would cost 10% more.

## Part a (2 points)

Calculate the chance of at least one flood during a 25-year mortgage under each estimate.

### Explanation

- Old: $1 - (49/50)^{25} = 1 - 0.98^{25} = \mathbf{39.7\%}$.
- New: $1 - (34/35)^{25} = \mathbf{51.6\%}$.

## Part b (2 points)

Calculate the percentage increase in the average annual loss.

### Explanation

The average annual loss is frequency times severity:

$$\frac{1/35}{1/50}(1.10) = 1.4286(1.10) = 1.571$$

It rises by **57%**. Adding 43% and 10% to get 53% leaves out the effect of the two changes together.

## Part c (3 points)

The insurer renews its policies every year. Explain why physical risk still matters to it, and give two actions it could take.

### Explanation

Annual renewal lets the insurer reprice, but only if it knows that the risk has changed and customers and regulators accept the rate. A 57% rise may be refused or may drive customers away. The insurer also has exposures that do not renew each year, such as its own buildings, mortgages on property in the town and its investment in the local market.

**Actions** (two): set the flood model to present conditions and update it regularly, limit exposure in the town, buy more reinsurance, use higher flood deductibles, or offer discounts for flood protection.
