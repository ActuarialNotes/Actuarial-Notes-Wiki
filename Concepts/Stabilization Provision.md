---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:a5efc2b17f88bf1d34cb886f6dda488b8fa4ba90887df7b716e39d57b8ae7760
  sources:
    - "Québec, Supplemental Pension Plans Act, CQLR c. R-15.1, ss. 132 and 146.6, sha256:becaf910a592d051b922edbcdd2c9936a1f28142ce587df7793c3397b98df92e — https://www.legisquebec.gouv.qc.ca/en/document/cs/R-15.1"
    - "Québec, Regulation respecting supplemental pension plans, CQLR c. R-15.1, r. 6, s. 60.6, sha256:c0f23ea3ef6673f31298b419ad4365e5d37fbaa677e90dc402dfa32bb4340862 — https://www.legisquebec.gouv.qc.ca/en/document/cr/R-15.1,%20r.%206"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Stabilization Provision.md
---

A **Stabilization Provision** is an extra reserve, on top of a pension plan's [[Going-Concern Valuation|going-concern]] liabilities, that Québec law requires a [[Defined Benefit Plan|defined benefit plan]] to build. It replaced solvency funding in Québec under a law passed in 2015. The plan funds for a margin that depends on its investment risk, and no longer has to fund the [[Solvency Valuation|solvency]] shortfall.

With a stabilization provision, the funding goal is

> $$F = L\,(1 + s)$$

- $F$ is the target level of assets.
- $L$ is the going-concern liability.
- $s$ is the target level of the provision, as a share of the liability.

## Finding the target level

Section 60.6 of the *Regulation respecting supplemental pension plans* gives a scale with two scores. One is the share of the target portfolio in **variable-yield** investments, such as shares. The other is how far the duration of the assets matches the duration of the liabilities. Part of the scale is shown here.

| Variable-yield share | Durations 0% matched | 25% | 50% | 75% | 100% |
|:--|:--|:--|:--|:--|:--|
| 0% | 10 | 8 | 7 | 6 | 5 |
| 40% | 15 | 13 | 12 | 11 | 11 |
| 60% | 20 | 18 | 17 | 17 | 17 |
| 80% | 27 | 26 | 26 | 26 | 26 |

Values between the steps are interpolated in a straight line and rounded to one decimal. Matching durations helps a bond-heavy plan. It does little for a plan mostly in shares, whose main risk is the shares.

> [!example]- How much must this plan aim to hold? {Example}
> A Québec plan has liabilities of $\$200$ million and assets of $\$212$ million. Its policy puts 40% in variable-yield investments, and its asset duration is 60% of its liability duration.
>
> > [!answer]-
> > - At 40% in variable yield, the scale gives 12% at a duration match of 50% and 11% at 75%.
> > - At 60% it is $12 - \frac{10}{25}(12 - 11) = 11.6\%$.
> > - The target is $200 \times 1.116 = \$223.2$ million. The plan holds $\$212$ million, or 106% of its liabilities.

## Paying for it

Contributions include the provision on each year's new benefits, the **current service stabilization contribution**. The liability for past service can produce three kinds of deficiency (*Supplemental Pension Plans Act*, sections 130 to 138):

| Deficiency | Measured as | Paid off over at most |
|:--|:--|:--|
| Technical | Liabilities above assets | 10 years |
| Stabilization | The shortfall below the target level less 5 percentage points, after the technical deficiency | 10 years |
| Improvement | The cost of an amendment, with its provision | 5 years |

> [!example]- What does the plan above owe for its deficiencies? {Example}
> Use the plan in the first example.
>
> > [!answer]-
> > - Assets exceed liabilities, so there is no technical deficiency.
> > - The stabilization test uses $11.6 - 5 = 6.6$ points: $200 \times 1.066 = \$213.2$ million.
> > - The stabilization deficiency is $213.2 - 212 = \$1.2$ million, paid off over up to 10 years.

The 5 points are a buffer, so contributions don't change with every small movement. There is one on the other side as well. The plan generally needs the target level **plus** 5 points before surplus can be used to reduce contributions or be paid out.

## Compared with Ontario's provision

Ontario's [[Margin for Adverse Deviations#Margins in a pension valuation|provision for adverse deviations]] serves the same purpose and also rises with the share outside fixed income. Ontario still requires payments for solvency below 85%, and Québec doesn't. Québec plans must still measure and report their degree of solvency, which decides how much of a [[Commuted Value|commuted value]] is paid at once.

> [!trap] Adding the provision to a conservative discount rate
> The provision is an explicit margin, so the going-concern assumptions under it are meant to be best estimates apart from any margin the actuary has a reason to keep. Taking a margin in the discount rate for the same risk counts it twice.
