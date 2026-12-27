---
id: "f1pc-an-104"
exam: "Exam F1PC"
topic: "Long Tail Lines"
learning_objective: "Pricing – overall rate level indication"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Long+Tail+Lines
  - Concepts/Short+Tail+Insurance
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:0c6e47d5958659f19c65fb4aa19b34c61ff7f5f668e1af67d457514ea378dc91
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), pp. 110-114 and 138, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-104.md
---

You are preparing rate indications for two lines at a Canadian insurer, both written on an occurrence basis:

- **Automobile physical damage**, where claims are reported and settled within months
- **Commercial general liability**, where claims can take many years to be reported and settled

| | Auto physical damage | General liability |
| --- | ---: | ---: |
| Reported claims per exposure, latest accident year | \$220 | \$90 |
| Development factor to ultimate | 1.02 | 3.20 |
| Annual pure premium trend | 5% | 5% |
| Trend period | 2 years | 2 years |
| Average time from premium receipt to claim payment | 0.5 years | 4 years |

## Part a (1.5 points)

For each line, recommend the claims data to use for the trend analysis, and explain the choice.

### Explanation

**Sample answer.**

- **Auto physical damage.** Use calendar-year paid claims, on a rolling 12-month basis. Claims are paid soon after the accident, so what is paid in a year is close to the cost of that year's accidents. The data need no development and include the most recent months.
- **General liability.** Use accident-year reported claims developed to ultimate. Payments made this year come from accidents over many past years, so calendar-year payments would mix old and new cost levels and exposures.

Werner and Modlin (*Basic Ratemaking*, p. 110) make the same choices for short-tailed and long-tailed lines.

## Part b (2 points)

Calculate the projected pure premium for each line. Then calculate how much each projection would rise if the latest accident year had one more reported claim of \$100,000, with 1,000 exposures in each line. Comment on the difference.

### Explanation

| | Auto physical damage | General liability |
| --- | ---: | ---: |
| Projected pure premium | ${}220 \times 1.02 \times 1.05^2 =$ **\$247.40** | ${}90 \times 3.20 \times 1.05^2 =$ **\$317.52** |
| Effect of the extra claim | ${}100 \times 1.02 \times 1.05^2 =$ **\$112.46** | ${}100 \times 3.20 \times 1.05^2 =$ **\$352.80** |

The extra claim adds \$100 of reported claims per exposure in each line. The liability projection moves by about three times as much, because the development factor multiplies whatever has been reported so far.

For general liability, the actuary should rely less on the latest year alone. Useful responses are to use more accident years, limit large claims and add a separate provision for them, or give weight to an expected claims ratio. For physical damage the latest year is nearly complete, so recent years can carry most of the weight if there are enough claims.

## Part c (1.5 points)

Premium is invested at 4% a year until claims are paid. Calculate the present value of \$1 of claims for each line, and explain what this means for the underwriting profit provision.

### Explanation

- Auto physical damage: ${}1.04^{-0.5} =$ **\$0.981**.
- General liability: ${}1.04^{-4} =$ **\$0.855**.

Total profit is underwriting profit plus investment income. Liability premium is invested for longer and earns much more before the claims are paid, so the line can meet the same target return with a lower underwriting profit provision, or even an underwriting loss. Physical damage earns little investment income and has to make most of its profit from underwriting (Werner and Modlin, p. 138).

A strong answer adds that liability also ties up capital for longer and its cost is less certain, so its required total return may be higher.
