---
id: "inv101-qfipm-2021f-q8"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Active Management"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Active+Management
  - Concepts/Portfolio+Construction
  - Concepts/Performance+Measurement
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:1f97b66c73b3ef53974d55424d98b9f085855199d778e87eb111f24e539a770f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021f-q8.md
---

You manage an equity portfolio for a large pension fund. You have three portfolio managers working for you, who have the following characteristics:

| | AUM (millions) | Expected Alpha (%) | Expected Tracking Risk (%) |
|---|---|---|---|
| Manager A | 500 | 2 | 2 |
| Manager B | 300 | 2 | 3 |
| Manager C | 200 | 4 | 5 |

The pension fund's trustees have stated objectives of achieving an information ratio of 1 or greater, with tracking risk of no more than 2% annually.

Assume the managers' expected alphas are uncorrelated.

## Part a

Assess if the current portfolio of managers is expected to meet the investment objectives.

### Explanation

The portfolio's expected alpha is (5/10)(2%) + (3/10)(2%) + (2/10)(4%) = 2.4%

The portfolio's tracking risk is [(5/10$)^{2}$(2%$)^{2}$ + (3/10$)^{2}$ (3%$)^{2}$ + (2/10$)^{2}$ (5%$)^{2}$ ]${}^{1/2}$= 1.68%

The portfolio's information ratio = 2.4/1.68 = 1.43 which is higher than the required ratio of 1, and the portfolio's tracking risk is lower than 2%. Both investment objectives are met.

### Examiner Report

This question tests candidates' understanding of equity selection strategies, investment styles of asset managers, and issues related to ESG.

The candidates performed above average on this section. Many candidates received full credit on this section. Some candidates assessed each portfolio manager separately against the stated investment objectives rather than the aggregation of all 3 portfolio managers and thus received partial credit.

## Part b

You realized that the benchmark used to measure managers' performance is outdated. This old benchmark has an expected annual return of 4%, and the managers' misfit risk is 1% annually. The revised benchmark for the three manager's investment universe has an expected return of 5% and the managers' misfit risk is 1% annually.

Assess if the current portfolio of managers is expected to meet the investment objectives, based on the revised benchmark and managers' true active return and active risks.

### Explanation

Manager's return - Manager's normal benchmark = Manager's true active return.

As the revised benchmark's return is 1% higher than the outdated benchmark, the true active return for Manager A, B, C are 1%, 1%, and 3%, respectively.

Manager's total active risk = [(Manager's true active risk$)^{2}$ + (Manager's misfit active risk$)^{2}$]${}^{\frac{1}{2}}$

Manager's misfit active risk = 1% for all three managers

Mangers' total active risks are 2%, 3%, and 5% from the table

Managers' true active risks are 1.73%, 2.83%, and 4.90%, respectively

The portfolio's expected alpha is (5/10)(1%) + (3/10)(1%) + (2/10)(3%) = 1.4%

The portfolio's tracking risk is [(5/10$)^{2}$(1.73%$)^{2}$ + (3/10$)^{2}$ (2.83%$)^{2}$ + (2/10$)^{2}$ (4.90%$)^{2}$ ]${}^{1/2}$= 1.56%

The portfolio's information ratio = 1.4/1.56 = 0.90. The portfolio's tracking risk is 1.56%. The information ratio objective is no longer met, but the tracking risk objective is still met.

### Examiner Report

The candidates performed below average on this section. Most candidates correctly calculated the managers' true active returns and the portfolio's expected alpha. Most candidates didn't correctly calculate the managers' true active risks and thus also came up with an incorrect portfolio tracking risk.

## Part c

To formulate expectations about the three managers' future performance, you would like to utilize the returns-based style analysis and the holding-based style analysis to assess each portfolio manager's investment style.

Compare and contrast these two types of techniques for identifying investment styles.

### Explanation

- Returns-based style analysis:
  - Focuses on characteristics of the overall portfolio as revealed by a portfolio's realized returns
  - Involves regression portfolio returns (generally monthly returns) on return series of a set of securities indices
  - Can be used to calculate the portfolio's beta with respect to various styles
  - The coefficient of determination can measure the style fit
  - Pro: Aggregates the effect of the investment process
  - Pro: Different models usually give similar results
  - Con: May be ineffective in characterizing current style
  - Con: Error in specifying indices in model may invalidate result
- Holding-based style analysis:
  - Categorizes individual securities by their characteristics
  - Aggregates results to reach a conclusion about the overall style of the portfolio at a given point in time
  - Pro: Characterizes each position and facilitates comparisons of individual positions
  - Pro: May capture style changes more quickly
  - Con: Not consistent with how portfolio managers select securities
  - Con: Different specifications will lead to different results
  - Con: More data intensive

### Examiner Report

The candidates performed above average on this section. Most candidates accurately compared and contrasted several aspects of these techniques. Partial credit was awarded for each valid statement about these techniques.

## Part d

You have conducted a holding-based style analysis on Manager B's portfolio and obtained the following result:

| | Manager B's Portfolio | Investment Universe Benchmark Index |
|---|---|---|
| P/E | 20.5 | 20 |
| P/B | 4.1 | 4 |
| Dividend yield | 1.4% | 1.5% |

Analyze Manager B's investment style.

### Explanation

The holdings-based analysis suggests a market-oriented portfolio with a slight tilt to growth.

The portfolio's P/E, P/B, are slightly higher than those of the benchmark, and the dividend yield is slightly lower than the benchmark. All three metrics suggests a slight tilt toward growth.

### Examiner Report

The candidates performed as expected on this section. Many candidates concluded that manager B's investment style was growth because of the P/E, P/B, and dividend yield metric; however, given these metrics are quite similar to the benchmark, manager B's investment style is more appropriately considered market-oriented with a slight tilt towards growth. Candidates that concluded the investment style was growth received partial credit.

## Part e

Manager C is considering incorporating ESG criteria in his investment decisions.

Describe four benefits of incorporating ESG criteria in portfolio management.

### Explanation

- A lack of an ESG framework can have a negative impact to these firm's image and hurt profits
- Establishing ESG criteria can be useful to identify firms that are inattentive to ESG issues
- Environmental crises can cause sudden changes in regulations, technology, and consumer tastes, which can cause large swings in asset prices
- With ESG criteria in place, portfolio managers can select firms that are well prepared to deal with these sudden changes
- ESG-related risks can be rare, large, and non-diversifiable
- ESG criteria will help investors assess exposure to risks better than a purely statistical model that relies on historical data

### Examiner Report

The candidates performed above average on this section. Many candidates received full credit on this section. Nearly all candidates provided at least two benefits of incorporating ESG criteria in portfolio management. Partial credit was awarded for each appropriate benefit provided.
