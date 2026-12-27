---
id: "gh201u-ghvru-2023f-q6"
exam: "Exam GH-201U"
originally_exam: "Exam GHVRU"
topic: "GAAP"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/GAAP
  - Concepts/Statutory+Accounting+Principles
  - Concepts/Stakeholder
  - Concepts/Financial+Statements
  - Concepts/Key+Financial+Measures
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:89f7df22adfbea04301626e04b19efa77b21076dea8a34d974041be4ce08a252
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 73-75, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 101-105, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghvru-2023f-q6.md
---

## Part a (2 points)

Contrast GAAP financial statements and statutory financial statements

### Explanation

GAAP financial statements are produced by "registrants" who release equity and debt instruments, and regulated by the SEC. Statutory (STAT) financial statements are produced by licensed insurance entities and are regulated by the state insurance departments.

GAAP financial statements are produced on a consolidated (whole firm) basis with some breakouts into reportable segments, while STAT statements are produced "standalone" by each licensed entity.

GAAP financial statements are not pre-formatted and registrants have some flexibility with respect to nomenclature, segmentation, and other aspects. STAT statements are rigid and pre-formatted.

GAAP financial statements are much less detailed than STAT.

STAT statements include the requirement that a qualified actuary opines on the liabilities, while there is no analogous requirement for GAAP.

### Examiner Report

Candidates generally scored well on this section.

A wide range of answers were accepted, some of which are listed in the model solution. Four distinct contrasts were required for full credit.

## Part b (1 point)

List primary users of each type of financial statement.

### Explanation

GAAP: shareholders, company management

STAT: regulators, state departments of insurance

### Examiner Report

Candidates generally scored well on this section.

Two distinct users per financial statement type were required for full credit and credit was given for accurate responses other than those listed below.

## Part c (2 points)

You are given the following financial statement information for three companies:

| Income Statement (\$M) | Company A | Company B | Company C |
|---|---|---|---|
| Premium Revenue | \$400 | \$240 | \$15 |
| Operating Expenses | \$375 | \$224 | \$13 |
| Non-Operating Expenses | \$2.5 | \$2.5 | \$0.8 |

| Balance Sheet (\$M) | Company A | Company B | Company C |
|---|---|---|---|
| Total Current Assets | \$150 | \$80 | \$35 |
| Total Fixed Assets | \$50 | \$20 | \$15 |
| Total Current Liabilities | \$50 | \$50 | \$5 |
| Long-term Debt | \$25 | \$2 | \$1 |

Assume an effective tax rate of 20%.

Calculate the following financial metrics for each company. Show your work.

(i) Return on Equity

(ii) Total Leverage Ratio

(iii) Return on Assets

(iv) Net Profit Margin

(v) Total Asset Turnover

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghvru-2023f-q6-1.png)

### Examiner Report

Candidates generally scored well on this section. Partial credit was provided when the appropriate process was followed and minor mistakes were carried through. The most common mistakes were omitting the taxes from the net income calculation, miscalculating shareholder equity, and miscalculating total assets.

## Part d (2 points)

All three companies assume the following for next year:

- An increase of 8% in operating expenses
- An increase of 3% in non-operating expenses
- No change in liabilities

Calculate the increase in revenue required for each company to maintain the same return on equity as the current year. Show your work.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghvru-2023f-q6-2.png)

> [!note] Editor's note
> Company C's return on equity in part (c) is 2.18%, not 2.22%. At 2.18% the required revenue is \$16,090,766, an increase of \$1,090,766 or 7.27%. Companies A and B are right.

### Examiner Report

Many candidates attempted this question but neglected to increase the total assets and equity by the current period's net income. Partial credit was provided when the appropriate process was followed and minor mistakes were carried through. Many successful candidates used the Goal Seek Excel function to target the previous year's ROE by manipulating the current year's revenue.

## Part e (1 point)

Explain why the required revenue increase varies by company.

### Explanation

Each company's percent increase of revenues is different because each company has a different total leverage ratio (TLR). The ROE consists of both the return on assets and the total leverage ratio. The impact of additional net income (achieved through premium increases) on the ROA is magnified by a company's TLR. The higher the TLR, the more of an impact an increase in Net Income will have on a company's Return on Equity.

### Examiner Report

No credit was given when candidates mentioned the size of the company without further elaboration. Most candidates were not specific enough in their response.

## Part f (2 points)

Company C is considering adding an ASO component to its business.

Describe the differences in accounting for fully-insured and ASO contracts.

### Explanation

- In ASO contracts, the insurer only adjudicates claims and provides access to discounts, but does not retain risk like in fully insured contracts.
- Correct accounting treatment is to not reflect ASO benefit payments on income statement (since payments are just a pass through), just on balance sheet
- With this treatment, insurer would record no claim liabilities or claims reserves with ASO business
- More complicated ASO arrangements (related to risk sharing and termination of contract) may require actuarial involvement
- Under SAP, ASO fees are recognized as contra-expense, and not revenue
- ASO providers do not require as much assets compared to insured plans, and thus have lower asset turnover

> [!note] Editor's note
> Asset turnover is revenue divided by total assets, so needing fewer assets raises it. In part (g) the ASO business has the higher turnover, 1.11 against 0.32.

### Examiner Report

Candidates generally performed poorly on this section. Candidates provided a lot of detail of ASO and fully-insured contracts but not necessarily the differences in the accounting. Four distinct contrasts were required for full credit.

## Part g (1 point)

Company C adds \$5 million in ASO revenue with a 6% net profit margin to the projections developed in part (d). It plans to issue \$4.5 million in new equity to finance the expansion.

Calculate the following projected financial metrics for Company C. Show your work.

(i) Return on Equity

(ii) Total Leverage Ratio

(iii) Return on Assets

(iv) Net Profit Margin

(v) Total Asset Turnover

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghvru-2023f-q6-3.png)

> [!note] Editor's note
> With part (d)'s revenue corrected to \$16,090,766, the return on equity is 2.59%, the return on assets 2.31% and the net profit margin 6.08%. The other two don't change.

### Examiner Report

Most candidates knew how to approach this problem. The most common mistakes were updating equity without making an equivalent update to the total assets, and not properly adjusting the net income for the addition of the ASO.

## Part h (1 point)

Explain how the financial metrics in part (g) would change if Company C financed the expansion with debt instead of equity.

### Explanation

- Return on Equity is higher, because no additional equity issued.
- Leverage Ratio is higher, because debt has increased
- Return on Assets, Net Profit Margin, and Total Asset Turnover all unchanged, because total assets have not changed

### Examiner Report

Most candidates performed well on this question. Many candidates neglected to mention ROA, net profit margin and total asset turnover were unchanged.
