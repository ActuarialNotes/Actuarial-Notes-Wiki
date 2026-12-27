---
id: "f1pc-an-010"
exam: "Exam F1PC"
topic: "Cross-Selling"
learning_objective: "Portfolio analytics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Cross-Selling
  - Concepts/Adverse+Selection
points: 3.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3286f48c16f22dcd1170ed6fbf7643c7bff678e043d164d55de41591ce8bd584
  sources:
    - "Kaishev, Nielsen and Thuring, Optimal customer selection for cross-selling of financial services products (2013), accepted version, sections 2 and 5, pp. 5, 12, 14, https://openaccess.city.ac.uk/id/eprint/15206/1/Kaishev%20et%20al.%20%282012%29%20ESWA.pdf, sha256:5b36eb89201aa9871e61a90eb3db7c890f186d14d2a8d636cc72a128a554afd8"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), p. 151, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-010.md
---

An insurer offered automobile insurance to 10,000 of its home insurance customers, choosing those with the highest estimated probability of buying. The results were:

| | Expected | Actual |
|---|---|---|
| Policies sold | 500 | 520 |
| Average premium | \$1,400 | \$1,400 |
| Average claims and expenses for each policy sold | \$1,300 | \$1,390 |
| Cost of approaching each customer | \$3 | \$3 |

## Part a (1.5 points)

Calculate the expected and the actual profit of the campaign.

### Explanation

$$\text{Expected} = 500(1{,}400 - 1{,}300) - 10{,}000(3) = \$20{,}000$$

$$\text{Actual} = 520(1{,}400 - 1{,}390) - 10{,}000(3) = -\$24{,}800$$

## Part b (2 points)

More customers bought than expected, but the campaign lost money. Give two possible explanations, and recommend one change to the next campaign.

### Explanation

Two possible explanations are:

- **Adverse selection.** The offer was most attractive to customers whose premium was low for their risk. They bought in larger numbers and had higher claims.
- **Random variation.** Claims on 520 policies in one year are volatile. A few large claims can raise the average by \$90.

Another acceptable explanation is that the insurer estimated claims without using what it knew from the customers' home policies.

The insurer should choose customers by expected profit, which uses both the probability of buying and the expected cost of each customer. It should also compare the premium with the expected cost for the groups that bought most, because a rate that is too low would affect all sales in those groups.

Source for the method: Kaishev, Nielsen and Thuring (2013), sections 2 and 5.
