---
id: "f2gb-an-024"
exam: "Exam F2GB"
topic: "Medical Cost Trend"
learning_objective: "Product pricing"
difficulty: hard
type: multi-part
bloom: create
wiki_link:
  - Concepts/Medical+Cost+Trend
  - Concepts/Predictive+Analytics
  - Concepts/Trend
points: 8
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:3b9c4b52e43fd5f5f3e7381da8d7598d3688b111d8c41b0d136e62ff5bae5a10
  sources:
    - "SOA GH 301 curated solutions, cost per member re-weighted to a fixed membership, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-024.md
---

An employer's health and dental claims cost \$1,840 a member last year, up 10% on the year before. You fit a model of claims by age, province and type of service. It shows that changes in the members' ages and locations alone would have raised the cost by 3%.

## Part a (2 points)

Calculate the trend for a fixed membership, as a percentage to one decimal place.

### Answer

6.8

### Explanation

$$\frac{1.10}{1.03} - 1 = 6.8\%$$

## Part b (2 points)

The employer expects the membership's age and location to raise the cost by 1% a year from now on. Project the cost per member two years ahead, to the nearest dollar.

### Explanation

$$1{,}840 \times (1.10/1.03 \times 1.01)^2 = \$2{,}141$$

Rounding the trend to 6.8% first gives the same answer to within a dollar. Using 10% a year would give \$2,226, which is \$86 a member too much.

## Part c (4 points)

You are asked to design a yearly trend study for this block of business. Describe the data you would use, how you would separate the parts of trend, and how you would check the result.

### Explanation

Points to make:

- **Data.** Three or more years of eligible claims by month of service, with members by age, province and family status, plan design, and type of service. Use claims with enough time to be reported, or complete them.
- **Level changes.** Take out changes that happen once: plan changes, a province that stopped covering a service, a new large claim.
- **Split.** For each type of service, separate price (such as the provincial dental fee guide), use per member, and the mix of services. A model or a fixed membership removes changes in age and location.
- **Compare.** Set the result beside drug trend reports and consulting firms' surveys, and explain any difference in population or in what is measured.
- **Check.** Hold back the latest year, predict it from the earlier ones, and compare with a simple average trend. Repeat each year with actual against expected.
- **Report.** Give a best estimate and a range by service, and list what the past can't show, such as a patent about to expire.

Source: Actuarial Notes, *Medical Cost Trend*, *Trend* and *Predictive Analytics*. The figures are invented for the question.
