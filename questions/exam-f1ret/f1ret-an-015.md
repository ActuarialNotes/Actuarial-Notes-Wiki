---
id: "f1ret-an-015"
exam: "Exam F1RET"
topic: "Life Income Fund"
learning_objective: "Pension legislation"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Life+Income+Fund
  - Concepts/Registered+Retirement+Income+Fund
  - Concepts/Locking-In
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:2981fe0d5b5323f9c2c7a712fe5cf63b1901f4581b3652d800283ebc9235c855
  sources:
    - "Ontario Regulation 909 under the Pension Benefits Act, Schedule 1.1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909"
    - "Justice Canada, Income Tax Act, s. 146.3, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Justice Canada, Income Tax Regulations, s. 7308(4), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-015.md
---

Marc turns 75 during the year. On January 1 he owns two funds, each worth \$240,000, and each earned \$9,000 last year.

- A registered retirement income fund (RRIF) built from his own savings.
- An Ontario life income fund (LIF) governed by Schedule 1.1 of Regulation 909, built from a former employer's pension.

He has made no election to use a spouse's age. The prescribed RRIF factors are 5.67% at 74 and 5.82% at 75. The yield on long-term Government of Canada bonds last November was 3.6%.

## Part a (1 point)

Calculate the minimum withdrawal from each fund, in dollars.

### Answer

13608

### Explanation

The factor uses his age on January 1, which is 74. The minimum is ${}0.0567 \times 240{,}000 = \$13{,}608$. A LIF is a kind of RRIF, so its minimum is the same.

## Part b (3 points)

Calculate the maximum withdrawal from the LIF, to the nearest dollar.

### Answer

22404

### Explanation

The maximum is the greater of last year's investment earnings and $C/F$.

- $F$ is the value of \$1 paid at the start of each year from this year to the year he turns 90. That is 16 payments.
- The interest rate is the greater of 6% and 3.6%, so it is 6%.
- $F = \ddot{a}_{\overline{16}|6\%} = 10.7122$.
- $C/F = 240{,}000/10.7122 = \$22{,}404$.

This is more than the \$9,000 of earnings, so it is the maximum.

## Part c (2 points)

Marc needs \$60,000 for repairs to his house this year. Which fund can supply it, and why does the law treat the two funds differently?

### Explanation

**Sample answer**

- The RRIF has no maximum, so it can supply the whole amount. The withdrawal is taxed as income.
- The LIF is limited to \$22,404, unless an unlocking rule applies.
- The LIF holds pension money, which pension law locks in so that it provides income for life. The RRIF holds his own savings, which were never locked in.

Source: [Regulation 909](https://www.ontario.ca/laws/regulation/900909) (Ontario), Schedule 1.1; [Income Tax Act](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/), section 146.3; [Income Tax Regulations](https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/), section 7308(4).
