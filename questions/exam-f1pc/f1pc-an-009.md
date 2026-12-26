---
id: "f1pc-an-009"
exam: "Exam F1PC"
topic: "Cross-Selling"
learning_objective: "Portfolio analytics"
difficulty: medium
type: multi-part
bloom: understand
wiki_link:
  - Concepts/Cross-Selling
  - Concepts/Lifetime+Value
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a3f3091361cc21ae8a4ce8e5051ed1da533edc4ddb9fa2fc9096f1c364c4926a
  sources:
    - "Kaishev, Nielsen and Thuring, Optimal customer selection for cross-selling of financial services products (2013), accepted version, sections 2 and 5, pp. 5, 12, 14, https://openaccess.city.ac.uk/id/eprint/15206/1/Kaishev%20et%20al.%20%282012%29%20ESWA.pdf, sha256:5b36eb89201aa9871e61a90eb3db7c890f186d14d2a8d636cc72a128a554afd8"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 256-258, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-009.md
---

An insurer has a large automobile portfolio and a small home portfolio. It wants to estimate which automobile customers it should approach with a home policy.

## Part a (3 points)

Identify the three inputs needed for the expected profit from approaching a customer, and describe a source of data for each.

### Explanation

1. **Probability that the customer buys.** This can come from a regression model fitted to the responses to an earlier campaign, using customer characteristics and the price offered.
2. **Margin if the customer buys.** This is the home premium less expected claims and expenses. The home rating model gives the average cost for the customer's risk characteristics. The customer's automobile claims can adjust it by credibility methods, if experience on the two products is correlated.
3. **Cost of approaching the customer.** Expense records give the cost of calls, mail and staff time. The insurer pays it whether or not the customer buys.

Source: Kaishev, Nielsen and Thuring (2013), sections 2 and 5.

## Part b (1 point)

Explain why a customer with a negative expected profit in the first year might still be worth approaching.

### Explanation

The cost of the approach is paid once, and the customer may renew for several years. The expected profit in later years, multiplied by the probability of renewal, can be larger than the first year's loss. A lifetime value calculation measures this.

Source: Werner and Modlin, *Basic Ratemaking*, Chapter 13.
