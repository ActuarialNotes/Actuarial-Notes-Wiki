---
id: "f1ret-an-134"
exam: "Exam F1RET"
topic: "Maximum Funding Valuation"
learning_objective: "Income tax legislation and regulation"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Maximum+Funding+Valuation
  - Concepts/Designated+Plan
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:d9d65e7b1ea764b860471d24526241d327764ffdbabd2066232bf9cc13c4cf94
  sources:
    - "Justice Canada, Income Tax Regulations, 8515(5)-(8), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Justice Canada, Income Tax Act, 147.2(2)(d), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, Actuarial Bulletin No. 2, eligible employer contributions; Appendix 1, sha256:0ee84afb5b94e898c8779437d7b852e83dbad400e77872e78ae45e0df1227442 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/bulletins/actuarial-bulletin-2.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-134.md
---

A designated plan has one active member, aged exactly 50 on January 1, 2025 with 8 years of service. Her pay is high enough that she has earned the defined benefit limit in each year. The 2025 limit is \$3,756.67 a year for each year of service, and it is assumed to grow at the same rate as general wages.

The maximum funding valuation uses interest of 7.5% and wage growth of 5.5%. It assumes that she survives and works to 65 and retires then. The value at 65 of \$1 a year of pension, on the required indexing, survivor benefit and mortality, is \$14.20.

| | Going-concern basis |
| :--- | ---: |
| Actuarial liability | \$402,000 |
| Current service cost for 2025 | \$50,300 |

The plan's assets are \$290,000. Any deficit may be paid in full at once.

## Part a (3 points)

Calculate the actuarial liability and the current service cost on the maximum funding basis.

### Answer

Liability 321,989; current service cost 40,249

### Explanation

For each year of service the pension at 65 is ${}3{,}756.67(1.055)^{15} = \$8{,}386.68$ a year. Its value today is

$$\frac{8{,}386.68(14.20)}{1.075^{15}} = \$40{,}249$$

This is the current service cost. The liability for 8 years is ${}8(40{,}249) = \$321{,}989$, with rounding at the end.

## Part b (2 points)

Calculate the most the employer can contribute for 2025 as eligible contributions, for the deficit and current service together. Ignore interest within the year.

### Answer

72,238

### Explanation

- Maximum funding basis: ${}321{,}989 - 290{,}000 = \$31{,}989$ for the deficit, and with current service $\$72{,}238$.
- Going-concern basis: ${}402{,}000 - 290{,}000 = \$112{,}000$ for the deficit, and with current service \$162,300.

The eligible amount is the lesser total, \$72,238. The whole contribution has to be justified on one basis.

## Part c (1 point)

The plan promises an unreduced pension at 60. Explain how this affects each valuation.

### Explanation

**Sample answer**

The going-concern valuation can assume retirement at 60 and so includes the cost of the longer, unreduced pension. The maximum funding valuation must assume that the pension starts no earlier than 65 for a member who isn't yet receiving one, so the promise adds nothing there. It can be funded when she retires, because her real benefits are then valued.

Source: [Income Tax Regulations](https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/), subsections 8515(5) to (8); Canada Revenue Agency, [Actuarial Bulletin No. 2](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/bulletins/actuarial-bulletin-2.html); Canada Revenue Agency, [MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html).
