---
id: "ila101-ilalpm-2023s-q1"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Mortality Table Construction"
learning_objective: "Assumption Development and Experience Studies"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Mortality+Table+Construction
  - Concepts/Mortality
  - Concepts/Experience+Study
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:719970e3794f1f4218ef947c835be88027cf03d5a6fa1796a5bef94540872e37
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2023s-q1.md
---

You have been asked to develop a new mortality table.

*Parts (c), (d) are no longer on this exam and left out.*

## Part a (4 points)

You are given the following information for a group of policies with attained age 35 at the beginning of the study period:

| Situation | Number of policies |
|---|---|
| Active at beginning and end of study period | 1250 |
| Active at beginning of study period, death occurs after 6 months | 10 |
| Active at beginning of study period, withdrawal occurs after 9 months | 150 |
| Entered study 3 months after beginning of study period, active at end of study period | 200 |
| Entered study 3 months after beginning of study period, death occurs 3 months later | 5 |
| Entered study 3 months after beginning of study period, withdrawal occurs 3 months later | 75 |

(i) (3 points) Calculate an experience-based mortality rate for attained age 35 policies given this information.

(ii) (1 point) Calculate a 95% confidence interval for the mortality rate obtained in part (i).

### Explanation

| Situation | Number of policies |
|---|---|
| Active at beginning and end of study period | 1250 |
| Active at beginning of study period, death occurs after 6 months | 10 |
| Active at beginning of study period, withdrawal occurs after 9 months | 150 |
| Entered study 3 months after beginning of study period, active at end of study period | 200 |
| Entered study 3 months after beginning of study period, death occurs 3 months later | 5 |
| Entered study 3 months after beginning of study period, withdrawal occurs 3 months later | 75 |

(i)

(ii)

(i) To begin, calculate the exposures as shown in the table below: Total Exposures = Number of Policies \* Exposure Period

Note that the exposure period of the deaths is as follows:

- 1 for the policies that were active at the beginning of the study period and did not withdraw
- Reduce the exposure period only if the policyholder withdrew before the end of the study period or entered the study after the beginning of the study period.
- Note that deaths within the exposure period do not impact the exposure period.

| Situation | Number of policies (A) | Exposure Period (B) | Total Exposures = (A) x (B) |
|---|---|---|---|
| Active at beginning and end of study period | 1250 | 1 | 1250 |
| Active at beginning of study period, death occurs after 6 months | 10 | 1 | 10 |
| Active at beginning of study period, withdrawal occurs after 9 months | 150 | 0.75 | 112.5 |
| Entered study 3 months after beginning of study period, active at end of study period | 200 | 0.75 | 150 |
| Entered study 3 months after beginning of study period, death occurs 3 months later | 5 | 0.75 | 3.75 |
| Entered study 3 months after beginning of study period, withdrawal occurs 3 months later | 75 | 0.25 | 18 |
| Total (Sum of the rows above) | | | 1,545 |

Number of Deaths = 10 + 5 = 15

Experience Based Mortality Rate = Number of Deaths / Total Exposures

Experience Based Mortality Rate = 15 / 1,545

Experience Based Mortality Rate = 0.00970874

(ii) Expected Claims = Mortality Rate \* Exposure = 0.00970874 \* 1545 = 15

Variance = Exposure \* Mortality Rate \* (1 - Mortality Rate)

= 1545 \* 0.00970874 \* (1 - 0.00970874) = 14.8543

Confidence Internal

= Mortality Rate +/- [ 1.96 \* sqrt(Variance) ] / Exposure

= 0.00970874 +/- [ 1.96 \* sqrt(14.8543) ] / 1545

= 0.00970874 +/- 0.004889

= (0.004819, 0.014598)

### Examiner Report

Commentary listed underneath question component.

This question tested the candidate's ability to calculate a mortality rate and confidence interval, using a variety of exposure periods.

Most candidates did very well on both parts of this question. Candidates who made an error in calculating the exposures or the number of deaths were given partial credit for attempting to calculate a mortality rate. Candidates who did not calculate the expected mortality rate in part (i) correctly were given full credit in part (ii) if the methodology used to calculate the confidence interval was correct.

The most common error that candidates made was assuming that there were 3.75 deaths for policies that entered study 3 months after beginning of study period where the death occurs 3 months later. The full 5 deaths should be counted.

## Part b (1 point)

Your company is exploring the use of predictive analytics in the development of the new mortality table.

Compare the advantages of using a predictive analytics approach to those of the traditional approach for setting mortality rates.

### Explanation

Advantages of predictive analytics:

- Provides better insight into the interaction of various factors
- Allows for better use of available data
- Isolates the true impact of each factor by standardizing the effect of all other factors in the model
- Allows for the use of statistical tests to back up decisions made in the modeling process
- Easier to apply industry data to a company without significant data by adjusting the standard model based on the factors developed from the larger dataset

Advantages of traditional approach:

- Widely used in the life insurance business; processes used to support are well-established
- Relatively easy to produce new results
- Management is used to seeing the results and can determine how to apply the findings to undertake management action

### Examiner Report

This question tested the candidates' knowledge on the advantages of both the predictive analytics approach and the traditional approach.

The majority of candidates successfully listed the advantages of the predictive analytics approach, but many did not list the advantages of the traditional approach as a comparison. For full credit, candidates must identify the advantages of both approaches.
