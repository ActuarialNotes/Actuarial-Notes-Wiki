---
id: "cia-f3fie-2025s-q4"
exam: "Exam F3FIE"
topic: "Economic Capital"
learning_objective: "Economic capital and ORSA"
difficulty: hard
type: multi-part
no_solution: true
year: 2025
session: Spring
wiki_link:
  - Concepts/Economic+Capital
  - Concepts/Risk+Measure
  - Concepts/Economic+Capital+Model
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7b1fad0967c65527bd366719c0c2646117e0d6490725d722e5d88992ffa715a0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3fie/cia-f3fie-2025s-q4.md
---

The senior management of OWL Life has scheduled a meeting with your manager to assess the profitability of its product lines. The modelling team has provided its internal model for you to analyze these product lines. To estimate profitability, your team is working on allocating the total capital to the five product lines and calculating their risk-adjusted returns on capital (RAROCs). Using the internal model, you have generated 10,000 simulations of annual claim losses for these five product lines, as well as their total. The following table summarizes the results:

| Simulation | Product A | Product B | Product C | Product D | Product E | Total |
|---|---|---|---|---|---|---|
| 1 | 68 | 1 | 0 | 0 | 0 | 69 |
| 2 | 54 | 2 | 0 | 11 | 0 | 67 |
| 3 | 104 | 5 | 1 | 22 | 0 | 132 |
| 4 | 157 | 5 | 1 | 32 | 0 | 195 |
| 5 | 162 | 6 | 1 | 56 | 0 | 225 |
| 6 | 217 | 8 | 1 | 95 | 0 | 321 |
| 7 | 150 | 12 | 2 | 64 | 0 | 228 |
| 8 | 196 | 15 | 1 | 91 | 0 | 303 |
| 9 | 255 | 10 | 2 | 161 | 0 | 428 |
| 10 | 207 | 16 | 2 | 145 | 0 | 370 |
| ... | ... | ... | ... | ... | ... | ... |
| 9,991 | 1,150,740 | 1,735,053 | 411,875 | 1,318,056 | 3,752,355 | 8,368,079 |
| 9,992 | 1,549,903 | 1,967,956 | 573,116 | 986,198 | 4,159,302 | 9,236,475 |
| 9,993 | 1,320,594 | 1,307,353 | 455,789 | 1,288,481 | 4,531,607 | 8,903,824 |
| 9,994 | 1,244,556 | 2,545,452 | 768,100 | 770,070 | 3,321,764 | 8,649,942 |
| 9,995 | 1,060,839 | 1,746,623 | 714,065 | 783,594 | 4,271,223 | 8,576,344 |
| 9,996 | 1,300,304 | 2,329,850 | 1,077,023 | 1,196,083 | 2,931,542 | 8,834,802 |
| 9,997 | 1,099,423 | 2,080,564 | 1,069,317 | 1,478,923 | 5,038,158 | 10,766,385 |
| 9,998 | 1,389,821 | 2,635,169 | 1,243,959 | 1,236,758 | 3,585,351 | 10,091,058 |
| 9,999 | 1,649,066 | 2,189,686 | 907,391 | 1,491,144 | 3,677,256 | 9,914,543 |
| 10,000 | 3,070,683 | 5,471,011 | 1,877,847 | 1,229,894 | 7,037,813 | 18,687,248 |

Note: All the numbers are available in the Excel sheet.

Additional information

- The total economic capital is determined at the CTE of the annual loss at 99% confidence level.
- The total economic capital is calculated to be \$3,623,573.
- This set of simulations is used to allocate the total economic capital to each product line.

Before allocating the total capital to each product line, you are given the following table:

| Risk metrics | Confidence level (alpha) | A | B | C | D | E |
|---|---|---|---|---|---|---|
| VaR | 99% | | | | | |
| VaR | 95% | | | | | |
| VaR | 90% | | | | | |
| CTE | 99% | | | | | |
| CTE | 95% | | | | | |
| CTE | 90% | | | | | |

## Part a (3 points)

Use the set of simulations in tab "F3FIE 4a" of the Excel sheet to complete this table. Please use the "F3FIE 4a" tab in the Excel sheet to provide your answer.

| Simulation | A | B | C | D | E | Total |
|---|---|---|---|---|---|---|
| 1 | 68 | 1 | 0 | 0 | 0 | 69 |
| 2 | 54 | 2 | 0 | 11 | 0 | 67 |
| 3 | 104 | 5 | 1 | 22 | 0 | 132 |
| 4 | 157 | 5 | 1 | 32 | 0 | 195 |
| 5 | 162 | 6 | 1 | 56 | 0 | 225 |
| 6 | 217 | 8 | 1 | 95 | 0 | 321 |
| 7 | 150 | 12 | 2 | 64 | 0 | 228 |
| 8 | 196 | 15 | 1 | 91 | 0 | 303 |
| 9 | 255 | 10 | 2 | 161 | 0 | 428 |
| 10 | 207 | 16 | 2 | 145 | 0 | 370 |

*The first 10 of the 10,000 rows on the CIA's worksheet.*

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (3 points)

In previous years, your manager used the Co-Var method only to allocate the total capital to the product lines. You suggest that the co-CTE allocation method should be used because the Co-VaR allocation method fails the "no undercut" criterion.

Use the same set of simulations to show this issue to your manager. Please use the "F3FIE 4b" tab in the Excel sheet to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (3 points)

You are given the risk-adjusted profit for each product line as follows:

| | A | B | C | D | E | Total |
|---|---|---|---|---|---|---|
| Risk-adjusted profit | 100,439 | 148,781 | 33,899 | 121,336 | 108,646 | 513,101 |

Your manager agrees to use the co-CTE allocation method for decision-making purposes, but she also wants to compare those results to the results based on the co-VaR allocation method. She would like you to first calculate the allocated capital for each product line and then determine the corresponding RAROC. The final results will be sent to senior management at OWL Life for decision making.

Your manager says, "I had a brief meeting with senior management today. They plan to allocate more funding to the most profitable product and less to the least profitable one. I did a quick estimation, and using both the co-VaR and co-CTE allocation methods, I arrived at the same conclusion: product D is the least profitable, while product E is the most profitable. Therefore, we should invest more in product E and less in product D."

Evaluate your manager's statement. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.
