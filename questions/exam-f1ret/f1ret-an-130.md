---
id: "f1ret-an-130"
exam: "Exam F1RET"
topic: "Past Service Pension Adjustment"
learning_objective: "Income tax legislation and regulation"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Past+Service+Pension+Adjustment
  - Concepts/Registered+Retirement+Savings+Plan
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk3
  content_hash: sha256:9d92c5cbc2878be8ada0c3dd3b1bc7eed2bfc4625170917b383dcddd9fd92373
  sources:
    - "Justice Canada, Income Tax Regulations, 8303(2)-(3), (6), 8307(2)-(4), 8402(1), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Canada Revenue Agency, Guide T4104, Past Service Pension Adjustment, certification formula, sha256:72383417c03712b402ae0ae156a7a1d00e6af1024b4caa31e8f4e1a426dfd92b — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4104/past-service-pension-adjustment-guide.html"
    - "Justice Canada, Income Tax Act, 147.2(4)(a), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-130.md
---

A defined benefit plan accrues 1.8% of pay a year. In June 2026 Wei, an active member, asks to buy three years of past service with his employer that don't count now. He earned \$72,000, \$75,000 and \$78,000 in those years and had no pension adjustment for them. All the years are after 1997, and the benefit for each is below the defined benefit limit.

Wei's unused RRSP room was \$11,300 at the end of 2025. He has \$90,000 in his RRSP. He is the only member buying service, and nothing else has affected his room in 2026.

The Canada Revenue Agency certifies a past service pension adjustment (PSPA) that is no more than \$8,000 plus unused RRSP room at the end of the previous year plus qualifying withdrawals.

## Part a (2 points)

Calculate the PSPA before any transfer.

### Answer

34,650

### Explanation

Each year's credit is ${}9(0.018 \times \text{pay}) - 600$:

- ${}9(1{,}296) - 600 = \$11{,}064$
- ${}9(1{,}350) - 600 = \$11{,}550$
- ${}9(1{,}404) - 600 = \$12{,}036$

The total is \$34,650. The offset of \$600 is taken for each year, because he had no credit before.

## Part b (2 points)

The cost of the service is \$41,000. Wei will pay it by a direct transfer from his RRSP and with cash. Calculate the smallest transfer that lets the PSPA be certified, and state his RRSP room after certification if he makes that transfer.

### Answer

15,350; negative 8,000

### Explanation

The limit is ${}8{,}000 + 11{,}300 = \$19{,}300$. A qualifying transfer reduces the PSPA one for one, so he must transfer ${}34{,}650 - 19{,}300 = \$15{,}350$.

The certified PSPA is \$19,300. Before new room for 2026, his unused room goes from \$11,300 to ${}11{,}300 - 19{,}300 = -\$8{,}000$. He can't deduct RRSP contributions until new room covers the \$8,000.

## Part c (1 point)

Wei asks whether he could withdraw \$15,350 from his RRSP and contribute it instead. Compare this with the transfer.

### Explanation

**Sample answer**

A qualifying withdrawal also allows certification, because it raises the limit by the same amount. But the withdrawal is taxed as income. The contribution he then makes to the plan is deductible, because it is for service after 1989, so the deduction offsets the income. The direct transfer has no tax effect at all, so it is simpler and usually better. After it he pays the remaining \$25,650 of the cost in cash.

Source: [Income Tax Regulations](https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/), subsections 8303(3), 8303(6) and 8307(2); Canada Revenue Agency, [Guide T4104](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4104/past-service-pension-adjustment-guide.html), *Past Service Pension Adjustment*.
