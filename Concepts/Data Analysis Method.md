---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:84053e3f745c5e3efb90ba45103914fb2330a60842e78012706637c5ab487e8a
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), p. 18; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "Maistry & Sharma, Experience Analysis and Its Feedback into the Actuarial Control Cycle (7th Global Conference of Actuaries, 2005), pp. 3, 11-13; sha256:9010df47d50440c20d5d0b439a4353ff7678cdbceea913b6f3a1c9532d7443f7 — https://actuariesindia.org/sites/default/files/2022-05/EA_ACC_GM_SS.PDF"
    - "SOA, Experience Study Calculations (2016), pp. 8, 58 and Ch. 12; sha256:8b190dffb097647a74b1a9eeb4d882002ee0fd7db9339a706ad289f70400eedd — https://www.soa.org/globalassets/assets/Files/Research/2016-10-experience-study-calculations.pdf"
    - "Werner & Modlin, Basic Ratemaking (CAS), PDF pp. 18, 20, 94-95, 187, 198; sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "ASB, ASOP No. 56, Modeling (2019), §§3.6.1-3.6.2; sha256:f3e159300fde3ff3f9db4198eb6b0a660f182875b2cc47a2da92c2567b7bd799 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195.pdf"
    - "IFoA, CP1 Actuarial Practice Syllabus 2027, objectives 4.1.4 and 5.2; sha256:3682f7576a21444831331c91788091df1fbd65a8a0ce31facebdf8fcee18894b — https://actuaries.org.uk/media/ewshee1n/cp1-actuarial-practice-syllabus-2027.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Data Analysis Method.md
---

A **Data Analysis Method** is a way of examining [[Experience Study|experience]] data to show how actual results differ from expected ones and why. The choice depends on the question being asked and on the amount of data.

The SOA's Fundamentals of Actuarial Practice (FAP) module teaches six data analysis methods. Its public outline doesn't name them. The table below is this page's own list of methods that actuaries use, and may differ from the module's six.

| Method | What it shows | Used for |
| :--- | :--- | :--- |
| [[Actual vs Expected Analysis\|Actual-to-expected ratio]] | How results compare with an assumption or a standard table | Checking whether an assumption still holds |
| [[Experience Study]] | The rate actually experienced, by age, duration or class | Setting or revising an assumption |
| [[Trend\|Trend analysis]] | Whether results are moving over time | Projecting past results to a future period |
| [[Analysis of Surplus]] | How much of the difference between actual and expected profit came from each source | Explaining a year's result |
| [[Linear Regression\|Regression]] and other multivariate methods | How a result varies with several factors together | Separating factors that overlap |
| [[Stress Testing\|Sensitivity or stress test]] | How much the result changes when an assumption does | Finding the assumptions that matter most |

> [!example]- Which method answers each question? {Example}
> A life insurer asks: (1) Were deaths higher than priced for? (2) Why was profit $\$2$ million below expected? (3) Is the lapse rate rising?
>
> > [!answer]-
> > - (1) An actual-to-expected ratio for deaths.
> > - (2) An analysis of surplus, which divides the $\$2$ million between sources such as mortality, lapses, expenses and interest.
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
> A ratio of 150% means little if it rests on 3 claims against 2 expected. If claims follow a Poisson distribution with mean 2, there is a 32% chance of 3 or more. Every method needs a look at the amount of data ([[Credibility]]).
