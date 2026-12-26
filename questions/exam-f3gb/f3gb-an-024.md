---
id: "f3gb-an-024"
exam: "Exam F3GB"
topic: "Post-Employment Benefit"
learning_objective: "Employee benefits accounting"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Post-Employment+Benefit
  - Concepts/Employee+Future+Benefit
  - Concepts/Medical+Cost+Trend
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:290f2f03d78e086dd06e8e9f022b0cd342690fc5ead05ddebe8ec1fd23cab5db
  sources:
    - "Commission Regulation (EU) 2023/1803, IAS 19, paragraphs 120, 122 and 153 to 157, sha256:262cc31ac894ae7813cd1102bce8ec8b852307be358b8c64fb461c33cdfabb07 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-024.md
---

A Canadian company reports under International Financial Reporting Standards. It continues to pay for the health claims of employees on long-term disability, whatever their service, for up to three years. It has no insurance for this. An employee becomes disabled on 31 December 2026.

- Health claims for a disabled employee are expected to be \$3,000 in 2027, and to grow with a medical trend of 8% a year.
- The chance that the employee is still disabled is taken as 100% through 2027, 70% through 2028 and 50% through 2029.
- Payments are made on average in the middle of the year. The discount rate is 4.5%.

## Part a (2 points)

Calculate the liability at 31 December 2026 for this employee.

### Answer

\$6,625

### Explanation

$$
\frac{3{,}000}{1.045^{0.5}} + \frac{0.70 \times 3{,}240}{1.045^{1.5}} + \frac{0.50 \times 3{,}499.20}{1.045^{2.5}} = 2{,}935 + 2{,}123 + 1{,}567 = 6{,}625
$$

The claims are ${}3{,}000 \times 1.08 = \$3{,}240$ in 2028 and ${}3{,}000 \times 1.08^2 = \$3{,}499.20$ in 2029.

## Part b (2 points)

Explain why the company records the whole amount in 2026, and why it records nothing for employees who are healthy.

### Explanation

**Sample answer**

The benefit is the same for any disabled employee, whatever their service. IAS 19 recognizes the expected cost of such a benefit when the event that causes the disability occurs, which was in 2026. The cost isn't spread over working years, because further service doesn't increase the benefit.

A healthy employee has not had that event, so there is no obligation for them yet. If the benefit had grown with years of service, part of the cost would have been recorded each year, with an allowance for the chance that the employee becomes disabled.

## Part c (3 points)

On the same day the company raises the trend assumption to 10% a year. Calculate the effect on this liability. State where the change is recorded, and compare it with the same change in the company's plan of health benefits for retirees.

### Answer

An increase of \$98

### Explanation

**Sample answer**

With a 10% trend the later claims are \$3,300 and \$3,630, and the liability is

$$
2{,}935 + 2{,}162 + 1{,}626 = 6{,}723
$$

The increase is \$98. The effect is small, about 1.5%, because the payments last only three years and the first year's cost isn't affected.

Benefits during disability are *other long-term employee benefits* under IAS 19. Actuarial gains and losses on them go to profit or loss at once, so the increase is an expense of 2026.

Health benefits after retirement are *post-employment benefits*. A loss from a higher trend goes to other comprehensive income and isn't moved to profit later. It would also be far larger relative to the liability, since the payments run for decades and the trend compounds.

**What earns credit:** the revised liability; profit or loss for the disability benefit; other comprehensive income for the retiree plan; the longer term of the retiree plan.

Source: IAS 19, paragraphs 120, 122, 153 and 154 to 157, as adopted in [Commission Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803). The figures are the solution's own.
