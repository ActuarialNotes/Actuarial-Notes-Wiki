---
id: "f1ret-an-136"
exam: "Exam F1RET"
topic: "Individual Pension Plan"
learning_objective: "Income tax legislation and regulation"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Individual+Pension+Plan
  - Concepts/Maximum+Funding+Valuation
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:e1533b9854346b10d56ef5920e6ae4a2d5e6598d10d9bcf926818b2ef51e7be4
  sources:
    - "Justice Canada, Income Tax Regulations, 8300(1), 8304(10), 8515(5)-(8), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Justice Canada, Income Tax Act, 147.3(3), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-136.md
---

Two business owners, aged 42 and 61, each pay themselves \$120,000 a year and ask whether to replace their RRSP with an individual pension plan (IPP) that accrues 2% of pay a year. Assume the plan would be a designated plan, and that its going-concern current service cost would be higher than the maximum funding cost.

The maximum funding valuation uses 7.5% interest and 5.5% pay growth, with no deaths or terminations before retirement at 65. The value at 65 of \$1 a year of pension is \$13.80. The defined benefit limit doesn't bind at this pay, and the RRSP limit is 18% of pay.

## Part a (3 points)

Calculate the current service cost for each owner on the maximum funding basis, and the difference from the RRSP limit.

### Answer

Age 42: 21,503, which is 97 less than the RRSP limit. Age 61: 30,723, which is 9,123 more.

### Explanation

A year of service earns a pension of ${}0.02(120{,}000) = \$2{,}400$ in today's pay. Growing at 5.5% and discounted at 7.5%, its value is ${}2{,}400(13.80)(1.055/1.075)^{65-x}$ for a member aged $x$:

- Age 42: ${}33{,}120(1.055/1.075)^{23} = \$21{,}503$
- Age 61: ${}33{,}120(1.055/1.075)^{4} = \$30{,}723$

The RRSP limit is ${}0.18(120{,}000) = \$21{,}600$ at any age.

## Part b (1 point)

Setting up the plan would cost \$6,000, and running it \$3,000 a year. Both owners pay tax at 45% now and expect the same rate in retirement. State which figure from part (a) you would compare with these costs, and why it isn't the whole gain.

### Explanation

**Sample answer**

Compare the costs with the value of sheltering the extra contribution, not with the extra contribution itself. The shelter defers tax and leaves investment income untaxed while the money is in the plan. If the tax rate is the same later, the gain is the tax saved on the investment income of the extra amount, which builds up slowly over the years. For the younger owner there is no extra contribution at first, so the plan costs \$3,000 a year for nothing until he is older.

## Part c (2 points)

Recommend a choice for each owner.

### Explanation

**Sample answer**

**Age 42: stay with the RRSP.** There is no extra room yet, and the plan has costs. The RRSP is flexible, can be withdrawn in a bad year and allows income splitting through a spousal plan. He can look again at about 50, and past service can be bought then by transferring RRSP savings.

**Age 61: consider the IPP, with conditions.** The extra room is over \$9,000 a year for current service, and the company may also be able to fund past service after 1990 for years when he was paid by it, and any early retirement features when he retires. But only four years are left to spread the costs over, so the plan is worthwhile mainly if there is a lot of past service. The company also needs steady profits, because it must fund any deficit that pension law requires.

Any recommendation that weighs extra room, cost, past service and flexibility earns full credit.

Source: [Income Tax Regulations](https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/), subsections 8300(1), 8515(5) to (7) and 8301(6).
