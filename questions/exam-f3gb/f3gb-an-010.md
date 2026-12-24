---
id: "f3gb-an-010"
exam: "Exam F3GB"
topic: "Seriatim Valuation"
learning_objective: "Reserving and claim liabilities"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Seriatim+Valuation
  - Concepts/Canadian+Asset+Liability+Method
  - Concepts/Group+Insurance
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:b5eb6a9c5aeb2a17aa716124cbc449b295b13114662af598563cc29dfd1359d4
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 210034, June 2010, archived September 2026), sections 6, 7 and 7.1, sha256:4edcf03acef786ead0fb3fdff69842f9e17b26ff31411a673196bec7c4ad075a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=37443&fid=33156"
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), sections 7.3 and 7.4.3, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-010.md
---

This question is set at 31 December 2021, when Canadian insurers valued their liabilities with the Canadian Asset Liability Method (CALM).

An insurer covers 1,000 members of an association for optional life insurance. Each member pays \$500 at the end of each year, whatever their age. The rate is guaranteed for three more years, and members can stop at any year end. The insurer expects these claims for each member, paid at the year end:

| Age band | Members | Year 1 | Year 2 | Year 3 |
| :--- | ---: | ---: | ---: | ---: |
| Under 45 | 900 | \$300 | \$330 | \$360 |
| 45 and over | 100 | \$600 | \$700 | \$820 |

The supporting assets earn 4% in the scenario being tested, now and on reinvestment. Leave out expenses, margins and deaths. A certificate's value may be negative.

## Part a (2 points)

Calculate the liability for one certificate in each age band, and the total for the 1,000 members, if no one leaves.

### Answer

Under 45: -\$473.94; 45 and over: \$565.54; total -\$369,993

### Explanation

Under CALM the liability is the amount of assets that will just meet the net payments. With a single 4% return in every year, that is the present value at 4% of claims less premiums.

$$
\text{Under 45: } \frac{-200}{1.04} + \frac{-170}{1.04^2} + \frac{-140}{1.04^3} = -473.94
$$

$$
\text{45 and over: } \frac{100}{1.04} + \frac{200}{1.04^2} + \frac{320}{1.04^3} = 565.54
$$

The total is ${}900 \times (-473.94) + 100 \times 565.54 = -\$369{,}993$. As a single block, the business looks profitable.

## Part b (2 points)

Recalculate the total if every member under 45 leaves after the first year's premium and claims, and all the older members stay.

### Answer

-\$116,523

### Explanation

A younger member's value now has only the first year in it: $-200/1.04 = -192.31$.

$$
900 \times (-192.31) + 100 \times 565.54 = -\$116{,}523
$$

The margin expected from the block falls by \$253,471. From year 2 the insurer has only the 100 older members, whose claims are above their premiums until the guarantee ends.

## Part c (3 points)

The insurer has been valuing this business as a block, using average claims per member and no withdrawals. Recommend an approach, and explain how your answer would change if premiums rose by age band each year in line with claims, or if the coverage were basic life insurance paid by an employer and renewed each year.

### Explanation

**Sample answer**

**Recommendation.** Value the certificates seriatim, or at least in cells by age, with withdrawal rates that differ by age. Each member decides alone whether to stay, at a rate that doesn't reflect their age. Younger members can probably find cheaper cover, and older or unhealthy members can't. The average hides this. It lets margins the insurer may never receive offset losses that it can't avoid. In effect the policy is a collection of individual policies.

**Premiums that rise with age.** Each member's premium would be close to their own claims, so few certificates would have a large positive or negative value. The seriatim liability would be small, and an aggregate method would do. Some allowance for healthy members leaving when the rate steps up may still be needed.

**Basic life insurance paid by the employer.** Members don't choose, so there is no selection by the individual. The insurer can also change the rate at the next renewal, so the liability for future claims is short. An aggregate valuation is suitable.

**What earns credit:** selection by individual members as the reason; withdrawal rates that vary by age; seeing that each change weakens the need for a seriatim valuation, with the reason.

Source: CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/210034e/) (Document 210034, June 2010, since replaced), sections 6, 7 and 7.1. The figures are the solution's own.
