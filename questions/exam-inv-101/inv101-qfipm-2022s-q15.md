---
id: "inv101-qfipm-2022s-q15"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Credit+Risk+Modeling
  - Concepts/Credit+Risk
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7567b2ed01ed7ea6e8918c6b38f24cf29a06260a506168b73e4ac82771d56649
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022s-q15.md
---

You are reviewing the credit risk of a portfolio of 1,000 corporate bonds from various companies, with a total value of \$1,000,000.

## Part a

State a formula defining the default loss random variable in terms of the exposure at default and recovery rate of each bond, giving definitions for each term in the formula.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022s-q15-1.png)

that could be lost at default.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022s-q15-2.png)

recovered on default over the exposure at default.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022s-q15-3.png)

bond defaults and 0 if the n-th bond does not default.

### Examiner Report

This question tests the candidate's understanding of basic concepts of credit risk, and considerations when constructing credit risk models.

The candidates performed as expected on this section. To receive full credit, candidates needed to describe or give definition for each term in the formula.

## Part b

To start, you make some simplifying assumptions:

- the credit risks of the bonds are independent,
- each bond has a homogenous exposure of \$1000 and default probability of 2%, and
- the recovery rate is zero.

Calculate the variance of the default loss defined in part (a).

### Explanation

Var (# of defaults) = # of bonds \* probability of default \* (1 – probability of default)

Var (# of defaults) = 1000 \* 0.02 \* (1 – 0.02) = 19.6

Since the risks are independent, EAD = \$1000, and RR = 0%

Var (L) = Var [ 1000\*(1-0%) \* # of defaults ]

Var (L) = 1000^2 \* Var (# of defaults) = 19,600,000

### Examiner Report

The candidates performed above average on this section. Most of the candidates were able to show full calculation of the variance. The most common mistake candidates made was to not include the total number of bonds in the portfolio.

## Part c

You decide to calculate a VaR using a normal approximation to the binomial distribution.

Calculate the approximate 95th percentile VaR of the default loss.

### Explanation

For large number of investments N and small probability of default p, the default loss distribution can be approximated using the normal distribution. E(default loss) = E(# of defaults) \* \$1000 = N \* p \* \$1000

E(default loss) = 1000 \* 0.02 \* \$1000 = \$20,000

Stdev(default loss) = Stdev(# of defaults) \* \$1000 = sqrt [ N \* p \* (1-p) ] \*

\$1000

Stdev(default loss) = sqrt [ 1000 \* 0.02 \* 0.98 ] \* \$1000 = \$4427

VaR\_0.95 (default loss) = mean + z\_0.95 \* stdev = \$20,000 + 1.64 \* \$4427 = \$27,282

### Examiner Report

The candidates performed above average on this section. Most candidates were able to show full calculation. The most common mistake candidates made was to not include the total number of bonds in the portfolio.
