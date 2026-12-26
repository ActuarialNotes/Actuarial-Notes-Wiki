---
id: "f3gb-an-031"
exam: "Exam F3GB"
topic: "Employee Life and Health Trust"
learning_objective: "Employee benefits accounting"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Employee+Life+and+Health+Trust
  - Concepts/Medical+Cost+Trend
  - Concepts/Retiree+Group+Benefits
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:a59a366abe92fbfb6c4a487ef7f97fe9465480a88961bd246008d2da5d3aa285
  sources:
    - "Justice Canada, Income Tax Act, section 144.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-031.md
---

An Ontario employer has agreed to pay for the prescription drugs of its retirees until they reach age 65, for the next three years only. It will make one payment on January 1 of year 1 to an employee life and health trust. The payment isn't set by a formula in a collective agreement. An independent actuary will report on the amount.

- Expected drug cost in year 1: \$1,800 per retiree
- Trend: 7% from year 1 to year 2, and 6% from year 2 to year 3
- Average number of retirees covered: 200, 210 and 205
- The trust is expected to earn 3% a year, after tax and expenses
- Claims are paid on average in the middle of each year

## Part a (2.5 points)

Calculate the expected claims in each year and the single payment needed.

### Answer

Claims \$360,000, \$404,460 and \$418,520; payment \$1,130,345

### Explanation

- Year 1: ${}200 \times 1{,}800 = \$360{,}000$
- Year 2: ${}210 \times 1{,}800 \times 1.07 = \$404{,}460$
- Year 3: ${}205 \times 1{,}800 \times 1.07 \times 1.06 = \$418{,}520$

$$
\frac{360{,}000}{1.03^{0.5}} + \frac{404{,}460}{1.03^{1.5}} + \frac{418{,}520}{1.03^{2.5}} = \$1{,}130{,}345
$$

## Part b (2 points)

The finance director expects to deduct the whole payment in year 1. Explain what can be deducted in each year, assuming claims follow the forecast.

### Answer

\$360,000 in year 1, \$404,460 in year 2 and \$365,885 in year 3

### Explanation

Without a contribution formula in a collective agreement, a payment is deductible only as the trust needs it for benefits. Each year's deduction is the smaller of that year's need and the part of the payment not yet deducted.

- Year 1: \$360,000, which leaves \$770,345.
- Year 2: \$404,460, which leaves \$365,885.
- Year 3: claims are \$418,520, but only \$365,885 is left to deduct.

The deductions add up to the payment. The rest of the claims are met from the trust's investment income, which was never the employer's cost.

## Part c (2.5 points)

After the payment is made, drug costs rise by 9% in each of years 2 and 3. Calculate the extra amount that would have been needed on January 1 of year 1. Then explain who bears the shortfall, and suggest one protection that should have been agreed at the start.

### Answer

\$25,704

### Explanation

**Sample answer**

With 9% trend, claims are \$412,020 in year 2 and \$438,409 in year 3. Their present value with year 1's claims is \$1,156,049, so the payment was short by \$25,704.

Who bears it depends on the agreement. If the employer promised the drug benefit, it owes the difference. If it promised only the payment, the trustees have to manage with what the trust holds. They could add coinsurance, set a yearly maximum or end the coverage early, and the retirees bear the cost.

One protection is a margin in the payment, with any balance at the end used for benefits, because the employer has no right to take it back. Others are stop-loss insurance for high-cost drugs, or a clause that says how benefits will be cut if funds fall short.

**What earns credit:** the revised present value; an answer that turns on what was promised; a protection that fits the rules of the trust.

Source: [Income Tax Act](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/), section 144.1. CIA, [*Health Care Trend Rate*](https://www.cia-ica.ca/publications/212031e/) (Document 212031, May 2012), for the trend. The figures are the solution's own.
