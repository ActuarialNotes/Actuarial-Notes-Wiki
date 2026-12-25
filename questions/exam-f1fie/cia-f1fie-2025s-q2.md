---
id: "cia-f1fie-2025s-q2"
exam: "Exam F1FIE"
topic: "Credit Derivative"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Credit+Derivative
  - Concepts/Credit+Spread
  - Concepts/Credit+Risk
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:bd18d03031cf67594d8c0236b248622b4ca30311b369727405c60859a9191e49
  sources:
    - "CIA, Exam F1FIE, Spring 2025: exam paper p.4-5; sample solutions p.6, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022"
    - "Boyarchenko et al., Trends in Credit Market Arbitrage, New York Fed Staff Report 784 (2016), title page and abstract, sha256:80b2f32560adaa49225b0814f9299f9a8527216dca23a924a562459b3704614b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf"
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

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - A credit default swap can be written on a company as well as a sovereign. The bond here is a corporate one, so the swap would name Issuer A.
> - HIJ Life would not be free of credit risk. It would depend on the seller of the swap being able to pay, which is counterparty risk, and it would still bear any loss the swap doesn't cover.

## Part b (1 point)

Explain the relationship between the bond spread of this bond and the credit spread of the CDS (referred to as the CDS-bond basis), assuming both the bond and the CDS have the same term to maturity.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

The CDS-bond basis is the CDS spread minus the bond's spread over the risk-free rate, for the same issuer and maturity.

**In theory it is zero.** Both spreads pay for the same risk, a default by Issuer A. An investor who buys the bond and buys protection on it holds a position free of default risk, which should earn the risk-free rate. If the two spreads differed, there would be a profit to make:

- **Negative basis** (CDS spread below the bond spread): buy the bond and buy protection. The bond's spread is more than the cost of the protection.
- **Positive basis** (CDS spread above the bond spread): sell the bond short and sell protection.

These trades push the two spreads together.

**In practice the basis is rarely exactly zero.** The bond has to be paid for or financed, while a CDS needs little cash apart from margin. The protection seller may fail. The bond may be hard to sell, or hard to borrow for a short sale. The buyer of protection may also have a choice of which bond to deliver after a default, which raises the CDS spread. When funding is expensive or capital is scarce, arbitrageurs do less and the basis can stay away from zero for a long time.

For HIJ Life, a negative basis means that protection costs less than the spread the bond earns, so the hedged bond still earns more than the risk-free rate before funding costs.

Sources: [Boyarchenko, Gupta, Steele and Yen, Trends in Credit Market Arbitrage, Federal Reserve Bank of New York Staff Report 784](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf), section 2.1.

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

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

The cross-section approach multiplies the global factor by one factor for each feature of the bond. Issuer A is now rated BB, is a materials company in North America (Canada), and the bond is senior:

$$0.275\% \times 10.527 \times 1.024 \times 1.000 \times 1.649 = 4.888\%$$

**The proxy CDS spread is 4.89%**.

- It is 14 basis points above the bond spread of 4.75%, so the implied CDS-bond basis is slightly positive. Protection would cost a little more than the spread the bond earns.
- The two are close, which suggests that the bond market has already priced in the downgrade. With the BBB factor the proxy would have been 1.94%, so the downgrade multiplies it by 2.52.
- The proxy is an average for issuers of this kind. It doesn't reflect what is particular to Issuer A, such as its exposure to tariffs or its strong balance sheet, so a dealer's quote could be higher or lower.

Sources: [ISDA and AFME, response to the EBA consultation on proxy spreads for credit valuation adjustment](https://www.isda.org/a/HEiDE/industry-response-eba-cva-rts.pdf), appendix 2, the cross-section method.
