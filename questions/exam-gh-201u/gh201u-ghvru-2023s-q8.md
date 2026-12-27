---
id: "gh201u-ghvru-2023s-q8"
exam: "Exam GH-201U"
originally_exam: "Exam GHVRU"
topic: "Risk-Based Capital"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Regulatory+Capital
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:26a923050776ee5839b0f48ce8ba38f91a695312bd8e06cc0c8162826636b3a3
  sources:
    - "Exam GH 201-U curated past exam questions, p. 99, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 141-142, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO3 Q8 and A8, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghvru-2023s-q8.md
---

You are hired as a risk expert by an insurance company.

In the Excel spreadsheet, the financials for the company are provided.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO3 Q8*.

## Part a (2 points)

Assess whether the company should be filing the Blue Blank or the Orange Blank. Show your work. Justify your answer.

### Explanation

From the SOA's solutions workbook, tab *LO3 A8*:

If the ratio of health premiums and reserves are greater than 95% for both the current and prior year, an insurer must file the Health blank (Orange blank) and be subject to the Health RBC formula.

| | Premiums | Reserves | Total |
|---|---|---|---|
| Comprehensive medical, hospital indemnity, Medicare Supplement and dental | \$144,000,000 | \$28,050,900 | \$172,050,900 |
| All coverages | \$325,000,000 | \$81,050,900 | \$406,050,900 |

Health share: \$172,050,900 / \$406,050,900 = 42.4%, less than 95%.

### Examiner Report

Many candidates are not familiar with guidelines for choosing blue blank vs orange

Many candidates are not familiar with the guidelines for blue vs orange blanks

## Part b (5 points)

Calculate the Authorized Control Level (ACL) for the company using the Orange Blank. Show your work.

### Explanation

From the SOA's solutions workbook, tab *LO3 A8*:

**H0**

Subsidiary, insurance, RU owned: \$3,000,000 x 30% = \$900,000

**H1** (making the assumption that all 10 of these securities get the 2 times factor)

| Investment | Book Value | Discount percentage | Factor | H1 component |
|---|---|---|---|---|
| Security 1 - Common Stock | \$1,678,496 | 15.0% | 2 | \$503,549 |
| Security 2 - Common Stock | \$4,876,694 | 15.0% | 2 | \$1,463,008 |
| Security 3 - Common Stock | \$2,998,266 | 15.0% | 2 | \$899,480 |
| Security 4 - Common Stock | \$3,266,105 | 15.0% | 2 | \$979,831 |
| Security 5 - Common Stock | \$4,710,968 | 15.0% | 2 | \$1,413,290 |
| Security 6 - Cash | \$4,083,279 | 0.3% | 2 | \$24,500 |
| Security 7 - Common Stock | \$429,014 | 15.0% | 2 | \$128,704 |
| Security 8 - Corporate Bonds | \$176,161 | 5.0% | 2 | \$17,616 |
| Security 9 - US Government Bond | \$1,377,289 | 0.0% | 2 | \$0 |
| Security 10 - Common Stock | \$7,027,671 | 0.0% | 2 | \$0 |
| Various All Other Investments | \$1,000,000 | 15.0% | 1 | \$150,000 |
| Total | | | | \$5,579,978 |

**H2: major medical and dental**

| Coverage | Premium | \$0 - \$3 M. | \$3 - \$25 M. | \$25+ M. | UW risk factor |
|---|---|---|---|---|---|
| Comp Med | \$100,000,000 | \$3,000,000 | \$22,000,000 | \$75,000,000 | 0.1050 |
| Med Supp | \$25,000,000 | \$3,000,000 | \$22,000,000 | \$0 | 0.0716 |
| Dental & Vis | \$17,000,000 | \$3,000,000 | \$14,000,000 | \$0 | 0.0838 |

| Category | Claims | Managed care risk factor |
|---|---|---|
| 0 - no RG | \$40,375,000 | 0% |
| 0 - 24mo RG | \$20,424,100 | 0% |
| 3 - Total | \$4,000,000 | 60% |
| 0 - Med Supp | \$20,000,000 | 0% |
| 0 - Dental | \$8,000,000 | 0% |
| Total, average discount and factor (1 – discount) | \$92,799,100 | 2.59%, 0.9741 |

| | UW factor | MC factor | Claims | Development of H2 | Add. Risks | H2 component |
|---|---|---|---|---|---|---|
| Category 0 - no RG. | 0.1050 | 0.9741 | \$40,375,000 | \$4,129,735 | \$0 | \$4,129,735 |
| Category 0 - w/ 24 mon. RG | 0.1050 | 0.9741 | \$20,424,100 | \$2,089,068 | \$342,000 | \$2,431,068 |
| Category 3 Total | 0.1050 | 0.9741 | \$4,000,000 | \$409,138 | \$0 | \$409,138 |
| Medicare Supplement | 0.0716 | 0.9741 | \$20,000,000 | \$1,394,186 | \$0 | \$1,394,186 |
| Dental | 0.0838 | 0.9741 | \$8,000,000 | \$652,787 | \$0 | \$652,787 |
| Total | | | | | | \$9,016,913 |

**H2: other coverages**

| | Development | H2 component |
|---|---|---|
| Hospital Indemnity & Specified Disease | 3.5% x \$2,000,000 + \$50,000 | \$120,000 |
| AD&D | 5.5% x \$6,000,000 + \$9,000,000 | \$9,330,000 |
| Long term care premium | 10% x \$50,000,000 + 3% x \$125,000,000 | \$8,750,000 |
| Long term care, additional for non-cancellable | 10% x \$157,500,000 | \$15,750,000 |
| Long term care claims | 25% x \$35,000,000 + 8% x \$120,000,000 | \$18,350,000 |
| Long term care reserves | 5% x \$50,000,000 | \$2,500,000 |
| **H2 Grand total** | | **\$63,816,913** |

**Authorized Control Level**

| | |
|---|---|
| H0 | \$900,000 |
| H1 | \$5,579,978 |
| H2 | \$63,816,913 |
| H(3) Credit Risk | \$2,000,000 |
| H(4) Administrative Risk | \$0 |
| RBCAC before OR: H0 + square root of (H1² + H2² + H3² + H4²) | \$64,991,611 |
| RBCAC after OR (3%) | \$66,941,359 |
| **ACL: 50% of RBCAC after OR** | **\$33,470,680** |

### Examiner Report

The solution includes multiple calculations to get to the final answer, many candidates had difficulties calculating the RBC numbers accounting for various discount factors.

## Part c (2 points)

The CFO of the company would like to lower the ACL.

Propose two options for lowering the ACL, including a numeric example for each that illustrates its potential impact.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghvru-2023s-q8-1.png)

> [!note] Editor's note
> In the first example, the charge isn't \$17,535,000. By part (b)'s method it is \$4,129,735, because it applies to claims, not premium. Moving that business's \$40,375,000 of claims to Category 3 lowers the authorized control level from \$33.47 million to \$32.28 million. In the second example, the bond charge should be doubled too, as in part (b), so the comparison is with \$471,097, not \$235,548.

### Examiner Report

Very open ended and straight forward question, though more than a few candidates didn't come up with the impacts,
