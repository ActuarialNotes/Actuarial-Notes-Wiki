---
id: "gh201u-ghfva-2020f-q3"
exam: "Exam GH-201U"
originally_exam: "Exam GHFVA"
topic: "Completion Factor Method"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Completion+Factor+Method
  - Concepts/Claim+Reserve
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:69f097d9c9c77327cbe1ca66e208aac218bb8422030f4529825ab9abe8be145f
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 5-6, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 5-8, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tab LO1 Q2, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfva-2020f-q3.md
---

You are a valuation actuary for Ridge Run Consulting and have been asked to calculate the year-end reserves for your clients using the development method.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q2*.

## Part a (2 points)

Describe characteristics of coverage for which the development method is appropriate.

### Explanation

1. Ability to systematically record an incurred date and a payment date as each claim is adjudicated and paid. The difference between these dates across policies in a valuation cell defines the lag pattern.

2. Fairly consistent lag patterns in the progression of claims from their incurred date to a date on which they are ultimately paid in full. Methods exist to smooth and adjust patterns for some disruptions, but the inherent payment pattern cannot be too erratic.

3. Incurred periods should have a relatively short duration relative to the ultimate run-out. Monthly periods typically are used for medical claims. Quarterly periods are often used for disability and may even work for large blocks of term life coverage. Annual periods are usually limited to some property/casualty coverages in which run-out may last for years. Longer incurral periods also create complications due to the impact of inflationary or operational changes.

4. A sufficient volume of business must be included in a given valuation cell to obtain reasonable stable results. This amount varies by the nature of the benefits and the frequency of claim. Combining blocks of business to achieve credibility therefore requires that they exhibit similar patterns in reporting and processing.

5. The technique also requires either earned premiums or an exposed contract count to assist in the calculations. These values help with certain volume adjustments and with the smoothing of statistical fluctuations described in more detail below.

### Examiner Report

In general, the question was testing a candidate's comprehensive knowledge of the development reserving method. The question was divided into three sections where candidates were asked to demonstrate the following:

#3a – Successful candidates were able to provide the correct characteristics for which the development method was appropriate and describe why the characteristic was appropriate. Full points were awarded when candidates provided the characteristic and description. #3b – Successful candidates were able to provide a clear recommendation and provide at least 2 supporting arguments for their recommendation. It was important for candidates not to contradict their arguments.

#3c – Successful candidates were able to use the data provided and calculate the completion factors which were then used to calculate the total year end reserves. If an error was made in the first part of the problem, we did our best to follow the error through the entire problem

Key words have been highlighted in bold along with the description.

## Part b (2 points)

Skyline Health, Canyon Health, and Stagecoach Health are three insurance companies offering various types of healthcare coverage. Each company has provided claim patterns for their most recent twelve months of incurred claims.

Recommend whether or not the development method is appropriate for each company. Justify your answer.

### Explanation

Skyline Health: No, the development method is not appropriate. The lag patterns are not consistent in the progression of claims from incurred date to ultimate date. The claim pattern can be considered to be too erratic to use the development method.

Canyon Inc.: Yes, the development method is appropriate. The lag patterns appear to be consistent with smaller amounts of paid claims in later lag periods. The duration appears to be within a 1-year timespan which is considered a shorter duration. Claim levels indicate that this is a large enough block of business to deem credible.

**Stagecoach Healthcare, LLC:**

- No, the development method is not appropriate. It is not clear when the ultimate date will be or what the ultimate claims amount will be in order to calculate the completion factors to be used in the development method

**Or**

- Yes, the development method is appropriate. The lag patterns appear to be consistent with smaller amounts of paid claims in later lag periods.

### Examiner Report

It was very important for successful candidates to provide support for their recommendation and not to contradict their arguments. Successful candidates completed some analysis in Excel to help determine the best recommendation.

Candidates were able to provide either a positive or negative recommendation for Stagecoach Healthcare, LLC as long as their arguments stayed true to the recommendation. This was likely the most challenging company to make this determination as either could be justified.

## Part c (1 point)

Comet Health is another health insurance company that has provided its paid claims pattern for claims incurred in January as well as the total paid claims for incurred months January through December. It was determined that the development method is appropriate to use.

(i) Calculate the completion factor for each lag using January's completion pattern. Show your work.

(ii) Calculate the total year-end reserve using the completion factors developed in part (i). Show your work.

### Explanation

Calculate January cumulative claims for each lag – 1 point

Calculate completion factors – 1 point

Lag 0 cumulative claims = \$2,000

Lag 1 cumulative claims = \$2,000 + \$2,900 =\$4,900

Lag 2 cumulative claims = \$4,900 + \$1,100 = \$6,000

Etc.

| Lag | January Cumulative Claims |
|---|---|
| 0 | \$2,000 |
| 1 | \$4,900 |
| 2 | \$6,000 |
| 3 | \$6,700 |
| 4 | \$6,830 |
| 5 | \$6,900 |
| 6 | \$6,940 |
| 7 | \$6,970 |
| 8 | \$6,990 |
| 9 | \$7,020 |
| 10 | \$7,025 |
| 11 | - |

Lag 0 CF = \$2,000 / \$7,025 = 28.5%

Lag 1 CF = \$4,900 / \$7,025 = 69.8%

Lag 2 CF = \$6,000 / \$7,025 = 85.4%

Etc.

| Lag | CF |
|---|---|
| 0 | 28.5% |
| 1 | 69.8% |
| 2 | 85.4% |
| 3 | 95.4% |
| 4 | 97.2% |
| 5 | 98.2% |
| 6 | 98.8% |
| 7 | 99.2% |
| 8 | 99.5% |
| 9 | 99.9% |
| 10 | 100.0% |

Ultimate Claims = Cumulative Claims / CF

Cumulative Claims are given in the chart

December ultimate claims = \$1,800 / 28.5% = \$6.323

November ultimate claims = \$4,300 / 69.8% = \$6,165

October ultimate claims = \$7,200 / 85.4% = \$8,430

Etc.

Reserve = Ultimate Claims – Cumulative Claims

December reserve = \$6.323 - \$1,800 = \$4,523

November reserve = \$6,165 - \$4,300 = \$1,865

October reserve = \$8,430 - \$7,200 = \$1,230

Etc.

The total year-end reserve should be set at \$8,529,000.

| Month | Lag | CF | Cumulative Claims | Ultimate Claims | Reserve |
|---|---|---|---|---|---|
| January | 11 | 100.0% | \$7,025 | \$7,025 | \$0 |
| February | 10 | 100.0% | \$8,026 | \$8,026 | \$0 |
| March | 9 | 99.9% | \$8,220 | \$8,226 | \$6 |
| April | 8 | 99.5% | \$7,320 | \$7,357 | \$37 |
| May | 7 | 99.2% | \$7,510 | \$7,569 | \$59 |
| June | 6 | 98.8% | \$7,430 | \$7,521 | \$91 |
| July | 5 | 98.2% | \$7,480 | \$7,616 | \$136 |
| August | 4 | 97.2% | \$7,530 | \$7,745 | \$215 |
| September | 3 | 95.4% | \$7,600 | \$7,969 | \$369 |
| October | 2 | 85.4% | \$7,200 | \$8,430 | \$1,230 |
| November | 1 | 69.8% | \$4,300 | \$6,165 | \$1,865 |
| December | 0 | 28.5% | \$1,800 | \$6,323 | \$4,523 |
| Total Reserve (000's) | | | | | \$8,529 |

### Examiner Report

Successful candidates were able to use the given data and ultimately calculate the year-end reserve. In general, the parts of the question walk the successful candidate through the high-level steps to get the correct solution.
