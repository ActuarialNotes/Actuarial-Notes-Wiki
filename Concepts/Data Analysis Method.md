---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:8b340b5660db8e30c5668ab6f22f2a45efd678dbc788c03bb61be64b251b294a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Data Analysis Method.md
---

A **Data Analysis Method** is a way of examining [[Experience Study|experience]] data to show how actual results differ from expected ones and why. The choice depends on the question, on the amount of data and on how many causes may be at work.

| Method | What it shows | When to use it |
| :--- | :--- | :--- |
| [[Actual vs Expected Analysis\|Actual-to-expected ratio]] | Whether results in total differ from the assumption | A first check on any assumption |
| [[Experience Study]] | The rate actually experienced, by age, duration or class | Setting or revising an assumption |
| [[Trend\|Trend analysis]] | Whether results are moving over time | Several periods on the same basis |
| [[Analysis of Surplus]] | How much of a change in surplus came from each source | Explaining a year's result |
| [[Linear Regression\|Regression]] | How a result varies with several factors together | Factors that overlap, with enough data |
| [[Stress Testing\|Sensitivity or stress test]] | How much the result would change if an assumption did | Deciding which deviations matter |

The SOA's Fundamentals of Actuarial Practice (FAP) module teaches six data analysis methods. Its public outline doesn't name them, so this table is a list of methods in common actuarial use and may differ from the module's six.

> [!example]- Which method answers each question? {Example}
> A life insurer asks: (1) Were deaths higher than priced for? (2) Why did profit fall by $\$2$ million? (3) Is the lapse rate rising?
>
> > [!answer]-
> > - (1) An actual-to-expected ratio for deaths.
> > - (2) An analysis of surplus, which divides the $\$2$ million between mortality, lapses, expenses and investments.
> > - (3) A trend analysis of lapse rates over several years.

## Finding a hidden mix change

A total can hide what is happening inside it. If the mix of business changes, the average can move although no group's own results have changed.

> [!example]- The average claim cost rose from $\$140$ to $\$160$. Did claims get worse? {Example}
> | Group | Cost per member | Share last year | Share this year |
> | :--- | :---: | :---: | :---: |
> | Younger | $\$100$ | 60% | 40% |
> | Older | $\$200$ | 40% | 60% |
>
> > [!answer]-
> > - Last year's average was $0.6(100) + 0.4(200) = \$140$.
> > - This year's is $0.4(100) + 0.6(200) = \$160$.
> > - Neither group's cost changed. The whole increase comes from the larger share of older members.

> [!trap] Drawing a conclusion from a small sample
> A ratio of 150% means little if it rests on 3 claims against 2 expected. The amount of data has to be considered with every method ([[Credibility]]).
