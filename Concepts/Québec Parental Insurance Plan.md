---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:41834f6fb5c9edd534b9c284d268c2d68798f7a51b66f74f2177f00adc3236c9
  sources:
    - "Gouvernement du Québec, Québec Parental Insurance Plan, benefit amount — https://www.quebec.ca/en/family-and-support-for-individuals/pregnancy-parenthood/financial-support-pregnant-women-families/quebec-parental-insurance-plan/pregnancy-childbirth/benefit-amount"
    - "Gouvernement du Québec, Québec Parental Insurance Plan, eligibility conditions — https://www.quebec.ca/en/family-and-support-for-individuals/pregnancy-parenthood/financial-support-pregnant-women-families/quebec-parental-insurance-plan/pregnancy-childbirth/eligibility-conditions"
    - "Gouvernement du Québec, Québec Parental Insurance Plan, choice of plan — https://www.quebec.ca/en/family-and-support-for-individuals/pregnancy-parenthood/financial-support-pregnant-women-families/quebec-parental-insurance-plan/pregnancy-childbirth/choice-plan"
    - "Québec, Act respecting parental insurance (CQLR, c. A-29.011), ss. 3 to 21, sha256:e0beddf536b1cf2595af67c5f08ac92af650355e36c61c3815f6a5b281421497 — https://www.legisquebec.gouv.qc.ca/en/document/cs/A-29.011"
    - "Justice Canada, Employment Insurance Act, S.C. 1996, c. 23, ss. 6, 7, 14, 152.07, sha256:21335cfa7e2ffbbced2e84a092d59b59dd4b78bd80c0a8c831caaf81091f15e0 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/E-5.6.xml"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Québec Parental Insurance Plan.md"
---

The **Québec Parental Insurance Plan** (QPIP) is a public insurance plan that pays benefits to eligible workers in Québec who take leave for a pregnancy, a birth or an adoption. It replaces the maternity and parental benefits that [[Employment Insurance]] pays in the rest of Canada, and it covers self-employed workers as well as employees.

Parents choose between two plans. For a birth, the main benefits are:

| Benefit | Basic plan | Special plan |
| :--- | :--- | :--- |
| Maternity | 18 weeks at 70% | 15 weeks at 75% |
| Paternity | 5 weeks at 70% | 3 weeks at 75% |
| Parental, which the parents may share | 7 weeks at 70%, then 25 at 55% | 25 weeks at 75% |
| More parental weeks, once each parent has taken a set number of the shareable weeks | 4 | 3 |

The percentages apply to average weekly earnings, up to the plan's maximum insurable earnings of $\$103{,}000$ a year in 2026 and $\$106{,}000$ in 2027. The choice of the first parent who applies binds the other.

> [!example]- What would this mother receive under each plan? {Example}
> A mother earns $\$1{,}500$ a week. She takes the maternity benefit and all the shareable parental weeks, without the additional ones.
>
> > [!answer]-
> > - The basic plan pays 25 weeks at 70%, which is $25 \times 1{,}050 = \$26{,}250$, and 25 weeks at 55%, which is $25 \times 825 = \$20{,}625$.
> > - Its total is $\$46{,}875$ over 50 weeks.
> > - The special plan pays 40 weeks at 75%, which is $40 \times 1{,}125 = \$45{,}000$.
> > - The special plan pays slightly less in total, but more each week. It suits a parent who plans to return earlier.

## Eligibility

A parent qualifies by meeting all of these:

- insurable earnings of at least $\$2{,}000$ in the qualifying period, whatever the number of hours worked
- residence in Québec when the benefits start
- a stop in work, or a fall of at least 40% in usual weekly earnings

The benefit is based on the average of the last 26 weeks of the qualifying period, which is normally the 52 weeks before the benefits begin.

> [!example]- What is the highest weekly benefit in 2026? {Example}
> - Maximum weekly earnings are $103{,}000/52 = \$1{,}980.77$.
> - At 70% the benefit is $\$1{,}386.54$ a week.
> - At 75%, in the special plan, it is $\$1{,}485.58$.

## Compared with Employment Insurance

| | QPIP | Employment Insurance |
| :--- | :--- | :--- |
| Where | Québec residents | The rest of Canada |
| Test of work | $\$2{,}000$ of earnings | Hours of insurable employment |
| Rate | 55% to 75% | 55% for standard benefits |
| Self-employed | Covered automatically | Only if they opted in |
| Weeks reserved for the other parent | Paternity weeks | Extra weeks when parents share |

Employees in Québec still pay Employment Insurance premiums for its other benefits, such as sickness and regular benefits, at a lower rate because QPIP covers parental leave.

## Effect on group plans

- An employer's **top-up** adds to the public benefit, so the same promise costs less in Québec. Topping up to 90% of pay takes 20% of pay in a QPIP week at 70%, and 35% in an Employment Insurance week at 55%.
- A short-term disability plan has to say how it treats absence around a birth. It can't refuse benefits for a health-related absence because it is linked to pregnancy ([[Human Rights Legislation]]).
- Group cover, such as life and health insurance, usually continues during the leave, and the plan says who pays the premiums.

> [!trap] Using the rate without the maximum
> The 70% applies to insurable earnings, and not to the whole salary. A parent earning $\$150{,}000$ receives 70% of $\$103{,}000$ in 2026, which is 48% of salary.
