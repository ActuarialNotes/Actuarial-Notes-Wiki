---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:56a7742cb60a2da81b7f4e4498a4dc9ad925a8c4abbbd44f33abba311389746b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Qualitative Risk Analysis.md
---

**Qualitative Risk Analysis** is the assessment of risk on nonnumerical levels, such as very low, low, moderate, high and very high, rather than in numbers. A risk is a function of the likelihood that an event occurs and the adverse impact if it does, so each is given a level and the two levels are combined into a level of risk. It is one way of carrying out the analysis step of [[Risk Assessment|risk assessment]] in the [[Risk Management Process|risk management process]].

NIST's guide for risk assessments rates the likelihood of an error, accident or act of nature on this scale:

1. **Very high.** It is almost certain to occur, or occurs more than 100 times a year.
2. **High.** It is highly likely to occur, or occurs 10 to 100 times a year.
3. **Moderate.** It is somewhat likely to occur, or occurs 1 to 10 times a year.
4. **Low.** It is unlikely to occur, or occurs less than once a year but more than once every 10 years.
5. **Very low.** It is highly unlikely to occur, or occurs less than once every 10 years.

It rates the impact by the adverse effect the event could be expected to have:

1. **Very high.** Multiple severe or catastrophic adverse effects.
2. **High.** A severe or catastrophic adverse effect, such as major financial loss or loss of life.
3. **Moderate.** A serious adverse effect, such as significant financial loss.
4. **Low.** A limited adverse effect, such as minor financial loss.
5. **Very low.** A negligible adverse effect.

A table then combines the two into the level of risk. In NIST's table, for each likelihood, impacts from very low to very high give these levels of risk:

1. **Very high or high likelihood.** Very low, low, moderate, high, very high.
2. **Moderate likelihood.** Very low, low, moderate, moderate, high.
3. **Low likelihood.** Very low, low, low, low, moderate.
4. **Very low likelihood.** Very low, very low, very low, low, low.

> [!example]- What is the level of risk of this storm? {Example}
> A storm that floods a warehouse occurs less than once a year but more than once every 10 years. It would have a severe adverse effect.
>
> > [!answer]-
> > - Less than once a year but more than once every 10 years is a low likelihood.
> > - A severe adverse effect is a high impact.
> > - In the combining table, a low likelihood with a high impact gives a low level of risk.

Qualitative levels are easy to communicate to decision makers. Their range is small, which makes it hard to rank risks within the same level. Different experts relying on their own experience can also produce very different results unless each level is clearly defined. Recording the reason for each level, and combining levels with a table, makes the results more repeatable.

## Semi-quantitative risk analysis

A semi-quantitative analysis rates risk on bins, scales or representative numbers, such as a score of 1 to 10, whose values have no meaning outside the assessment. A score translates easily into a qualitative level, and it also allows risks within the same level to be compared. [[Risk Assessment#Likelihood and impact scoring|Likelihood and impact scoring]], with ratings of 1 to 5 multiplied into a score, is a semi-quantitative method.

A quantitative analysis uses numbers whose meanings and proportions hold inside and outside the assessment, such as probabilities and dollars of loss. It best supports a cost-benefit analysis of the responses to a risk.

> [!trap] Reading a level of risk as an expected loss
> A level of risk ranks risks within one assessment. A high risk does not have a known expected loss, and two risks rated high are not equal in dollars. Use a quantitative analysis when the decision needs a cost.
