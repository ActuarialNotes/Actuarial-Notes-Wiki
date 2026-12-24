---
id: "f2ila-an-018"
exam: "Exam F2ILA"
topic: "Premium Tax"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Premium+Tax
  - Concepts/Pricing
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:bd563ab774654523837a85d014f4b26d0595c21403b4a28ec0056a956375b5a7
  sources:
    - "PwC Canada, Insurance industry: Key tax rates and updates 2026, p. 13, sha256:e4d4c60d5d1f3d2442144418619170b7bd2b44819d74aad0bf75024bacb91450 — https://www.pwc.com/ca/en/insurance/publications/insurance-key-tax-rates-2026-en.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-018.md
---

An insurer sells one term product across Canada at the same premium in every province. The premium was set to cover premium tax of 2%. The expected sales, and the 2026 premium tax rates on life insurance, are:

| Province | Share of premium | Tax rate |
| --- | ---: | ---: |
| Ontario | 45% | 2% |
| Quebec | 25% | 3.3% |
| Alberta | 15% | 3% |
| British Columbia | 10% | 2% |
| Newfoundland and Labrador | 5% | 5% |

## Part a (1 point)

Calculate the average premium tax rate, as a percentage to three decimal places.

### Answer

2.625

### Explanation

$$0.45(2\%) + 0.25(3.3\%) + 0.15(3\%) + 0.10(2\%) + 0.05(5\%) = 2.625\%$$

## Part b (1.5 points)

All other costs and the profit are fixed dollar amounts. Calculate the percentage by which the premium has to rise to cover the average rate, to two decimal places.

### Answer

0.64

### Explanation

After a 2% tax, 98% of the premium is left for the other items. After 2.625%, it is 97.375%. The new premium has to leave the same amount, so it is

$$\frac{0.98}{0.97375} = 1.0064$$

times the old one, a rise of **0.64%**. Adding the 0.625 points directly gives 0.63%, which leaves out the tax on the increase itself.

## Part c (1.5 points)

A colleague suggests ignoring the tax in a year when the product makes a loss, since no income tax is due then. Comment.

### Explanation

**Sample answer.** The suggestion confuses two taxes. Income tax depends on profit. Premium tax is charged on premiums, so it is due in a year with a loss, and it makes the loss larger. It belongs in the pricing with commissions, as a percentage of each premium. Premium tax is also deducted in calculating income tax, so its cost after income tax is smaller in a profitable year.

Source: PwC Canada, *Insurance industry: Key tax rates and updates 2026*, page 13, https://www.pwc.com/ca/en/insurance/publications/insurance-key-tax-rates-2026-en.pdf
