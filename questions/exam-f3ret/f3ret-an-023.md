---
id: "f3ret-an-023"
exam: "Exam F3RET"
topic: "Margin for Adverse Deviations"
learning_objective: "Pension plan de-risking"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Margin+for+Adverse+Deviations
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:183738e0a4e2ded8b6559e14dcf4efc200bf7b97500d098416a371af3c3643ad
  sources:
    - "Ontario Regulation 909, section 11.2 and Table 1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-023.md
---

An Ontario plan that is closed to new members has going concern liabilities of \$300 million with a duration of 12. The valuation interest rate is 5.8%, and 60% of the target asset mix isn't fixed income.

For a closed plan, the provision for adverse deviations is 5% plus an amount that depends on the share that isn't fixed income: 7% at a share of 60%, and 2% at a share of 20%. A further amount applies only if the valuation rate is above a benchmark rate, which is

$$0.005 + H + 0.015J + 0.05K$$

Here $H = 3.3\%$ is the long Government of Canada bond yield, $J$ is the fixed income share and $K$ is the other share.

## Part a (2 points)

Calculate the provision for adverse deviations on the going concern liabilities, in \$ millions.

### Answer

36

### Explanation

The benchmark rate is ${}0.005 + 0.033 + 0.015(0.40) + 0.05(0.60) = 7.4\%$. The valuation rate of 5.8% is below it, so no further amount applies.

The provision is ${}5\% + 7\% = 12\%$, and ${}0.12 \times 300 = \mathbf{36}$.

## Part b (2.5 points)

The sponsor proposes moving to 20% outside fixed income to "cut the provision by more than half". The best estimate return on the new mix is lower, and the valuation rate would fall to 4.9%. Calculate the liabilities with the provision before and after the change. Use duration alone.

### Explanation

After the change:

- Benchmark: ${}0.005 + 0.033 + 0.015(0.80) + 0.05(0.20) = 6.0\%$, still above the valuation rate.
- Liabilities: ${}300(1 + 12 \times 0.009) = 332.4$
- Provision: ${}5\% + 2\% = 7\%$, or ${}0.07 \times 332.4 = 23.3$

| | Before | After |
| --- | ---: | ---: |
| Liabilities | 300.0 | 332.4 |
| Provision | 36.0 | 23.3 |
| **Total** | **336.0** | **355.7** |

## Part c (2.5 points)

Evaluate the sponsor's proposal in light of these results.

### Explanation

Points to make:

- The provision falls by about a third in dollars, and the total rises by \$19.7 million.
- The provision covers bad experience. The discount rate reflects expected experience. A safer mix lowers the need for the first and raises the cost from the second.
- The change still lowers risk, and that is the reason to consider it.

**Sample answer.** The provision falls by \$12.7 million, but the liabilities rise by \$32.4 million, so the plan would need more money and not less. The sponsor shouldn't make the change to save contributions. It may still be a good decision. The plan is closed, its members are ageing, and the new mix would make the funded status and the contributions much steadier. I would present it as paying about \$20 million more in funding now for lower risk, and offer a gradual move that follows improvements in the funded ratio.

Source: Actuarial Notes, *Margin for Adverse Deviations*; Ontario Regulation 909, section 11.2, https://www.ontario.ca/laws/regulation/900909
