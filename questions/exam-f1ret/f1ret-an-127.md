---
id: "f1ret-an-127"
exam: "Exam F1RET"
topic: "Tax-Free Savings Account"
learning_objective: "Income tax legislation and regulation"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Tax-Free+Savings+Account
  - Concepts/Tax+Treatment+of+Retirement+Plans
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:6f26adbb3ac1c12651930a937cde7791b23b880700525baf125a07507d26a1c8
  sources:
    - "Justice Canada, Income Tax Act, 146.2, 207.01, 207.02, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-127.md
---

An employer's group plan lets members choose between an RRSP and a tax-free savings account (TFSA). The employer adds \$1,200 a year of pay for each member to save. Two members will save it for 20 years at 5% a year, with contributions at the end of each year.

| | Aisha | Tom |
| :--- | ---: | ---: |
| Marginal tax rate now | 43% | 20% |
| Income tax rate in retirement | 30% | 20% |
| Government benefits lost for each \$1 of taxable income in retirement | 0 | 50 cents |

## Part a (3 points)

Calculate each member's after-tax value at the end of 20 years under each account. Ignore the timing of withdrawals.

### Answer

Aisha: RRSP 27,775, TFSA 22,617. Tom: RRSP 11,904, TFSA 31,743.

### Explanation

The accumulated value of \$1 a year is $s_{\overline{20}|5\%} = 33.0660$.

In the RRSP the whole \$1,200 is contributed, since the deduction offsets the tax on it. It grows to ${}1{,}200(33.0660) = \$39{,}679$.

- Aisha keeps 70%: \$27,775.
- Tom loses 20% to tax and 50% in benefits, so he keeps 30%: \$11,904.

In the TFSA the member contributes what is left after tax, and nothing is lost later.

- Aisha: ${}0.57(39{,}679) = \$22{,}617$.
- Tom: ${}0.80(39{,}679) = \$31{,}743$.

## Part b (1 point)

Explain the results in terms of the EET and TEE treatments.

### Explanation

**Sample answer**

An RRSP is EET: exempt going in, exempt while invested, taxed coming out. A TFSA is TEE. Investment income is untaxed in both, so the comparison depends only on the rate at each end. Aisha's rate falls from 43% to 30%, so deferring tax pays. Tom's rate, counting lost benefits, rises from 20% to 70%, so paying tax now is far better.

## Part c (1 point)

The employer wants one default account for all members. Recommend how to set it.

### Explanation

**Sample answer**

Set the default by pay. Members below a pay level at which income-tested benefits are likely to matter in retirement go into the TFSA, and the rest into the RRSP. Every member can change the choice. A single RRSP default would harm the lowest-paid members, who are also the least likely to change it.

A TFSA for all with a prompt for higher-paid members to switch is also acceptable, if the reasons are given.

Source: [Income Tax Act](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/), sections 146 and 146.2.
