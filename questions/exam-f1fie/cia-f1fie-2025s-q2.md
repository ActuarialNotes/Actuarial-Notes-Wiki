---
id: "cia-f1fie-2025s-q2"
exam: "Exam F1FIE"
topic: "Credit-Default Swap"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Credit-Default+Swap
  - Concepts/Credit+Spread
  - Concepts/Credit+Derivative
  - Concepts/Credit+Risk
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7cda5d64a976047cbd65e9bbb70ba64a0dd9311dd4361142b92f8eed83904682
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/cia-f1fie-2025s-q2.md
---

Issuer A, a Canadian material company, has been negatively impacted by the recent increase in tariffs, leading to a downgrade of its senior bond from BBB rating to BB rating last week. HIJ Life holds this bond in its asset portfolio. The investment manager believes the impact of the tariffs will be temporary and that Issuer A will stabilize within a few months. The investment manager does not foresee a default, citing Issuer A's strong balance sheet. Therefore, if HIJ Life can hold this bond until maturity, it is expected to avoid any losses.

The senior management at HIJ Life seeks a second opinion from you, the head of the enterprise risk management department. They are looking for a way to reduce their default exposure to Issuer A without physically removing this bond from the balance sheet. You suggest using a credit default swap (CDS) in this case.

Please use the textboxes in Brightspace to provide your answers to (a), (b) and (c):

## Part a (1 point)

Explain your suggestion.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The CDS is a useful insurance contract which protects the user from credit loss on bonds issued from a sovereign entity. the seller of the CDS then takes on that credit risk as their own upon the acceptance of a premium from the buyer. The CDS thus can transfer the credit risk from one entity to another. This will allow company HIJ to keep the bond from Issuer A within their balance sheet without taking on the credit risk.

## Part b (1 point)

Explain the relationship between the bond spread of this bond and the credit spread of the CDS (referred to as the CDS-bond basis), assuming both the bond and the CDS have the same term to maturity.

### Explanation

No solutions deemed sufficient were available.

## Part c (2 points)

Suppose the market does not offer a CDS for this bond. Your associate attempted to gather data on similar bonds within the same category, but the available data points are limited. You plan to use either the intersection approach or the cross-section approach to estimate a proxy credit spread for the CDS on this bond. Your manager recommends using the cross-section approach.

Explain why it is better to use the cross-section approach, instead of the intersection approach, in this case.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The cross-section approach is better to use when data is limited. The intersection method classifies a bond into 1 bucket, but when the bucket size is small, the resulting curve may not be reliable. The cross-section approach makes it possible to use a bond in multiple buckets because 1 bond has multiple factors.

For example, an issuer can be a senior AAA European Industrial company. Under the intersection method, this issuer will likely go under one bucket, e.g. AAA Industrial. However, in the cross section method, this issuer will be split into 4 factors: rating, industry, region, and seniority, which provides us with more data.

## Part d (2 points)

Your associate has calculated the following coefficients for the cross-section approach:

| Global coefficient | |
|---|---|
| Global | 0.275% |

| Rating coefficients | |
|---|---|
| AAA | 1.000 |
| AA | 1.891 |
| A | 3.134 |
| BBB | 4.171 |
| BB | 10.527 |
| B | 22.646 |
| CCC | 70.105 |

| Industry coefficients | |
|---|---|
| Consumer goods | 1.024 |
| Energy | 1.031 |
| Financials | 1.011 |
| Health care | 1.011 |
| Industrials | 1.010 |
| Materials | 1.024 |
| Technology | 1.027 |
| Utilities | 1.008 |

| Region coefficients | |
|---|---|
| Asia | 1.259 |
| Europe | 1.174 |
| North America | 1.000 |

| Seniority coefficients | |
|---|---|
| Senior | 1.649 |
| Non-senior | 2.123 |

Consider that the current bond spread of Issuer A is 4.75%.

Calculate the proxy credit spread of this CDS. Explain your result. Please use the "F1FIE Q2d" tab in the Excel sheet to provide your answer.

### Explanation

No solutions deemed sufficient were available.
