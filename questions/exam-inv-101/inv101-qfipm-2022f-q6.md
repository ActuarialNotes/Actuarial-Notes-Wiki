---
id: "inv101-qfipm-2022f-q6"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Fixed Income Portfolio"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Fixed+Income+Portfolio
  - Concepts/Government+Bond
  - Concepts/Immunization
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:632d4945ffe2c104be88892e197550caf1b3ac2561115cac5da34bd165c60800
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 20, pp. 104-105, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 20, pp. 170-172, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q6.md
---

The Chief Investment Officer of your company has asked you to evaluate a new core-plus fixed-income fund. As you read through the fund's prospectus, you notice that the manager is able to allocate a portion of the fund to emerging markets sovereign debt and that the fund utilizes leverage by use of the repurchase agreements. In the "Risk Factors" section of the document, it lists the repo rate as a potential risk to its return.

## Part a

Identify two advantages and four disadvantages of investing in emerging market debt.

### Explanation

Advantages:

- Potential for consistent, attractive returns.
- Emerging market sovereigns have advantage over private corporations which can reverse an adverse situation (e.g. can cut spending or raise taxes).

Disadvantages:

- Volatility can be high.
- Returns can be negatively skewed.
- Lower transparency, court-tested law or regulations.
- Non-standard convenants.

### Examiner Report

The candidates performed as expected on this section. Most candidates identified two advantages of emerging market debt. Many candidates also identified some disadvantages. Points were not awarded for generic answers that are not specific to emerging market debt (e.g. legal risk).

## Part b

Explain three factors that can drive the repo rate to be a drag on the fund's return.

### Explanation

The repo rate will be a drag on the funds return if the repo rate increases. The repo rate can be affected negatively (increase) by the following factors:

- Decrease in the quality of securities of the fund.
- Using repos with longer maturity.
- Interest rates rise generally.

### Examiner Report

The candidates performed as expected on this section. Most candidates identified some of the points that influence the repo rate, and subsequently the impact on the fund's return.

## Part c

You examine the performance metrics of the fund, and notice:

- The fund returned 8% over the previous year.
- Estimated return from the underlying bond holdings is 3.5%.
- The fund is leveraged at a borrowing rate of 2%.

You assume the leverage ratio remains constant over the previous year.

Calculate the return on the bond holdings that would have resulted in the complete exhaustion of the fund over the past year.

### Explanation

First we find the leverage of the fund (B/E):

$$R_p = r_f + B/E(r_f - k)$$

We need to solve for B/E:

$$\frac{B}{E} = \frac{(R_p - r_f)}{(r_f - k)} = \frac{8\% - 3.5\%}{3.5\% - 2\%} = 3$$

i.e. the fund borrowed \$3 for every \$1 of equity.

The fund would become 0 when $R_p = -100\%$. We solve for $r_f$:

$$-1 = 4r_f - 3k$$

$$r_f = (3k - 1)/4$$

$$r_f = -23.5\%$$

### Examiner Report

The candidates performed below average on this section. While many candidates correctly calculated the leverage ratio of the fund, a common mistake was to interpret "complete exhaustion of the fund" as the fund generating a return of 0% instead of fully depleting its market value (i.e. returning -100%).

## Part d

Recently, your company sold a Guaranteed Investment Contract (GIC) to a large institutional client. The terms of the transaction are:

- The client pays \$100 million premium at the beginning of year 1 (the contract inception date), and \$60 million premium at the beginning of year 2.
- The contract matures at the end of year 2 with guaranteed maturity value of \$166 million.

The yield curve is flat at 2.40% at the contract inception.

Design an immunization strategy to manage the investment portfolio for this GIC contract.

### Explanation

The proposed strategy is:

Find the implied guaranteed interest rate offered in the GIC contract:

100\*(1+i)^2 + 60\*(1+i) = 166

i = 2.29%

Since the initial yield curve is 2.40%, it's feasible to create an immunized portfolio.

We can split the initial \$100 million into two components:

- (I) Invest \$40 million of the initial premium to create an asset with duration of 2 years to match a portion of the GIC maturity requirement. This eliminates interest rate risk for a portion of the liability.
- (II) Invest \$60 million of the initial premium to create an asset with duration of 3 years. At the end of the first year, any decline (rise) in the interest rates at which the "year 2 premium" is to be invested will be offset by a corresponding increase (decrease) in the value of the initial holdings. This part of the portfolio is rebalanced at that time by selling the actual holdings and investing the proceeds, together with the "year 2 premium", in a portfolio with a duration of 1 year to match the GIC maturity date.

The combined effect of (I) and (II) immunizes the total investment portfolio against the interest rate risk.

### Examiner Report

The candidates performed poorly on this section. Most candidates failed to provide a strategy that immunizes the portfolio against changes in the yield curve. Partial credits were awarded to candidates whose solution involved using derivative strategies to hedge the liability interest rate exposure.
