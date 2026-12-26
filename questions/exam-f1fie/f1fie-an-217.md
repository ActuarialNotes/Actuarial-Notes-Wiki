---
id: "f1fie-an-217"
exam: "Exam F1FIE"
topic: "Capital Market Expectations"
learning_objective: "Fixed-income securities"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Capital+Market+Expectations
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:9dfb53d8f9af952ce53b8f7dfc37b891b141172610daad85a3a3262629d912bb
  sources:
    - "FP Canada and the Institute of Financial Planning, Projection Assumption Guidelines 2026, guidelines table, p. 5, and the fixed income sources and margin, pp. 16-18, sha256:6cb348f3c2529063b36917a67dbaf7b6daa181279b382bf644686d525c987e6d — https://institutpf.org/assets/Documents/Normes-projection/InstituteFP-PAG2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-217.md
---

An insurer's investment committee is setting its expected return for a Canadian bond portfolio. The portfolio yields 3.90%. Its modified duration at the end of the year will be 6.4, roll-down is expected to add 0.20%, and the expected loss from defaults and downgrades is 0.15%.

## Part a (3 points)

(i) Calculate the expected one-year return if yields are expected to fall by 30 basis points.

(ii) Calculate the rise in yields at which the portfolio only matches a one-year Treasury bill yielding 2.60%.

### Answer

(i) 5.87%; (ii) about 21 basis points

### Explanation

**(i)** The return is the yield plus roll-down plus the price gain from the change in yields, less the credit loss:

$$3.90 + 0.20 + 6.4(0.30) - 0.15 = 5.87\%$$

**(ii)** With no change in yields the return is ${}3.90 + 0.20 - 0.15 = 3.95\%$. The portfolio matches the bill when the price loss is ${}3.95 - 2.60 = 1.35\%$, which happens when yields rise by ${}1.35/6.4 = 0.21\%$.

## Part b (2 points)

For the 20-year assumption used in planning, one member proposes 6.5%, the average return of Canadian bonds over the past 40 years. Assess the proposal.

### Explanation

The proposal should be rejected. Much of a long past return came from the higher yields at which bonds could then be bought, and from the price gains as yields fell. Someone who buys at 3.90% can't earn those yields, and a fall of the same size can't be repeated from here.

Over a long period most of the return of a bond portfolio comes from its starting yield, so 3.90% less credit losses is a far better base. The past average is still useful for studying risk, for example how bonds and equities moved together.

## Part c (3 points)

Another member suggests a blend, with a 40% weight on the yield of a bond index and 20% on each of three other sources:

| Source | Value |
| :--- | ---: |
| Yield of the bond index | 3.70% |
| Assumption in the Quebec Pension Plan report, after adjustment | 3.15% |
| Assumption in the Canada Pension Plan report, after adjustment | 3.25% |
| Survey of professionals | 3.40% |

(i) Calculate the blended assumption, rounded to 0.1%.

(ii) Give one advantage of a blend, one weakness, and one reason to deduct a margin from the pension plans' assumptions.

### Explanation

**(i)** The blend is

$$0.40(3.70) + 0.20(3.15 + 3.25 + 3.40) = 3.44\%$$

which rounds to **3.4%**.

**(ii)**

- **Advantage:** no single estimate decides the result, and the largest weight goes to the source with the best record as a predictor.
- **Weakness:** the sources aren't independent. The survey and the pension reports are both influenced by today's yields, so agreement among them says less than it seems to.
- **Margin:** the public plans can buy long bonds and hold them for longer than most investors. The guidelines for financial planners deduct 0.75% for that reason. An insurer with long liabilities might justify a smaller deduction.

Source: FP Canada and the Institute of Financial Planning, [*Projection Assumption Guidelines* 2026](https://institutpf.org/assets/Documents/Normes-projection/InstituteFP-PAG2026.pdf), for the weights, the margin and the reasons given for them. The values in the table and the portfolio figures are illustrative.
