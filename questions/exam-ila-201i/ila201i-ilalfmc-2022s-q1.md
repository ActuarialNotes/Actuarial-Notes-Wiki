---
id: "ila201i-ilalfmc-2022s-q1"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Economic Capital"
learning_objective: "Capital Management"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Economic+Capital
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c4b9947454f5bd135fc37425536a0e491c92537a1e62586a4066acc9761917b5
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 61–63, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 112–115, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2022s-q1.md
---

ABC Life Insurance is building an Economic Capital (EC) framework. Management is having a discussion regarding whether to use the finite risk horizon approach or the liability run off approach.

## Part a (6 points)

Compare and contrast the two approaches based on each of the following management considerations:

(i) We use buy-and-hold strategy for fixed interest investment and intend to closely match assets and liabilities.

(ii) We want to know how many assets are required to cover liabilities with some degree of security.

(iii) We closely monitor changes in market conditions and respond accordingly. We want to reflect these actions in the Economic Capital framework.

(iv) We believe that yield curves eventually go back to normal after extreme market events.

(v) We want to be consistent with the reality of capital management and regulatory reporting that requires capital to be calculated on an annual basis.

(vi) We hope to easily calibrate EC to a target security level.

### Explanation

(i)

- Even a buy-and-hold strategy is regularly monitored and rebalanced.
- A runoff EC model is more appropriately aligned with its long term focus, which would emphasize risks such as defaults over the investment horizon.
- Finite risk horizon approach suggests a strong focus on the tradeable value of the insurance portfolio, suggesting market-based values cannot be ignored, even for buy-and-hold strategies.

(ii)

- Both approaches can achieve that goal
- Run off approach investigates a runoff of the business,
- While the finite risk horizon approach looks at transfers to a third party.

(iii)

- A one-year model using market consistent valuations is inherently more aligned with financial markets and therefore with market-based risk mitigation strategies that can be or are being undertaken, including financial derivatives, reinsurance or securitization transactions
- A runoff approach with no intermediate valuation metrics may become disconnected from financial market conditions. However, it is appropriate where the management action model used is realistic and explicitly tied to a formal business strategy.

(iv)

- Both the adjusted market-based and runoff cash flow methodologies embed strong assumptions about the mean reversion of asset returns after extreme market events.
- A runoff model will typically make an assumption about the expected level of yield curves based on historic experience that is different from the future level implied by the long end of the initial market yield curve. Whereas the Solvency II adjusted market-based model incorporates these effects by ignoring parts of the initial yield curve and extrapolating quickly to real world expectations.
- The effects of both are to introduce a type of mean reversion into the measurement of capital that diverge strict short term market pricing or market implied risk levels.
- The nature of this mean reversion assumption is highly subjective and difficult to reliably estimate. The evidence for these effects is also mixed and dependent on the particular time periods, asset types and economies included.

(v)

- When applied over a one-year time period, the finite risk horizon approach acknowledges this reality and better aligns itself with the actual management of the company.
- In contrast, the liability runoff approach attempts to find the amount of capital today that will provide sufficient protection for the lifetime of the portfolio, thus ignoring the reality that capital levels will be annually reevaluated.

(vi)

- It is generally viewed as easier to calibrate EC to a target security level under a finite risk horizon approach, and there is a significant body of statistics available regarding corporate bond defaults against which a reasonable calibration can be made.
- Calibration of a liability runoff approach to an external data source is more difficult as:
  - The block of business (and therefore the risk exposure) will typically be reducing over time.
  - The projection would typically not include all risks for all time periods; in particular, new business may be included for only a limited time period, if at all.

### Examiner Report

This question tested candidates' understanding of the Economic Capital framework, and the impact of the mortality assumption on liability cash flow projections. For the EC framework portion of this question, while most candidates were able to describe the main difference of the two approaches and make the correct choice under each scenario, few candidates could demonstrate the in-depth understanding needed for some parts of this question. For the mortality assumption portion, most candidates showed the basic understanding, but failed to demonstrate full knowledge.

Most candidates were able to demonstrate an understanding of the two approaches when it comes to the basic concepts and generally did well on parts (i), (ii), (v), and (vi).

## Part b (4 points)

ABC has a liability cash flow projection model for reserve calculation. The model uses a population mortality table plus a PAD as base mortality table; it uses average historical mortality improvement derived from data from the past century. The discount rate is prescribed by regulation.

ABC observes mortality volatilities from various sources and decides to modify this model to do a stochastic projection for economic capital.

Recommend changes to the current liability projection model in order to accomplish ABC's intended objective.

### Explanation

- Volatility can rise from a mismatch between the population used to generate the mortality table and the population of lives in ABC's customers.
- Recommend to review historical deviation of mortality from current table and incorporate volatility in based table projection.
  - May use combination of SS table and company data based on credibility.
- For mortality improvement:
  - Reflected historical levels of correlation by age and genders over time periods.
  - Then project volatility in future mortality improvement in manners consistent with how the factors were derived from the historical data.
- Reflect the possibilities of extreme mortality occurrences, such as a pandemic or earthquakes
- May use different discount rates depending on the asset portfolios, i.e. different asset portfolios may have different asset risk that would need to be reflected in Economic Capital
- Consider using formula based mortality rate depending on market condition for certain products, if historical data shows correlation between them.

### Examiner Report

Most candidates pointed out the assumptions based on historical experience may have deviated over time due to various reasons, and provided responses regarding how to fix/improve these assumptions. Some candidates recognized the need to use different discount rates, as well as taking into account of extreme scenarios such as a pandemic. But few candidates touched on other aspects discussed in the source material.
