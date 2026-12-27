---
id: "cas5-practice-5"
exam: "Exam 5"
topic: "Experience Rating"
learning_objective: "Ratemaking"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Experience+Rating
  - Concepts/Credibility
points: 1.75
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:700b6e4fb50fe085934944075651e508725dad45148f83731a858126b51618b6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-practice-5.md
---

Given the following:

Partial credibility is determined based on the square root rule.

The experience rating plan for an insurance company uses 3 years of unlimited loss and allocated loss adjustment expenses (ALAE).

The insured's policy renews each year on January 1.

**Insured's Experience**

| Policy Year | Sales Revenues | Earned Car Years | Manual Premium | Ultimate Loss & ALAE |
|---|---|---|---|---|
| 2015 | 5,000,000 | 100 | 500,000 | 300,000 |
| 2016 | 10,000,000 | 100 | 500,000 | 375,000 |
| 2017 | 7,500,000 | 100 | 500,000 | 450,000 |
| Total | 22,500,000 | 300 | 1,500,000 | 1,125,000 |

| 2,000 | Earned car years for full credibility standard |
|---|---|
| 6% | Annual loss and ALAE trend |
| 70% | Expected loss and ALAE ratio underlying manual rates |
| 500,000 | Policy year 2019 manual premium |

### Explanation

Expected Losses = 70% x \$1,500,000: \$1,050,000

**Trended Losses**

| Policy Year | Exposures | Ultimate Loss & ALAE | Trend Years | 6% Trend | Trended L&ALAE |
|---|---|---|---|---|---|
| 2015 | 100 | 300,000 | 4 | 1.262 | 378,743 |
| 2016 | 100 | 375,000 | 3 | 1.191 | 446,631 |
| 2017 | 100 | 450,000 | 2 | 1.124 | 505,620 |
| Total | 300 | 1,125,000 |  |  | 1,330,994 |

| Experience Ratio | 1,330,994 | / | 1,050,000 | 1.268 | 26.8% |
|---|---|---|---|---|---|
| Credibility | sqrt(300 / 2,000) |  |  | 38.7% |  |
| Experience Mod | Z x Experience Ratio + (1-Z) |  |  | 1.104 | 10.4% |
| 2019 Premium | 1.1036 x Manual Premium |  |  | 551,823.12 |  |

### Examiner Report

Reference: Basic Ratemaking, 5th edition (May 2016) Werner, G. & Modlin, C./Casualty Actuarial Society
