---
id: "ila101-ilalpm-2020f-q2"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Term Conversion"
learning_objective: "Assumption Development and Experience Studies"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Term+Conversion
  - Concepts/Lapse
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6064a4b986070548b2d0fa9b7892626e7e582cd9131ede75f1a9dab7f2c805f1
  sources:
    - "ILA101 Questions, Fall 2020 LPM Question 2, p.6-8, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2020 LPM Question 2, p.9-15, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2020f-q2.md
---

ABC Life Insurance Company has been selling term products in the U.S. since 1970.

Its products have kept pace with the evolution of term products in the market over the years, other than the lack of a conversion option.

*Part (c)(ii) is no longer on this exam and left out.*

## Part a (2 points)

Evaluate ABC's plan to set term lapse assumptions for 2020 new business based on ABC's historical lapse experience for the level term and post-level term periods.

### Explanation

ABC should not just use historical lapse experience for new business pricing assumptions as term products have changed significantly in the last decades and may not be relevant appropriate for new business.

- Level term period:
  - Fierce competition and introduction of preferred classes drove premium rates down, which led to high replacement activity and lapse rates in earlier decades.
  - New generation level term lapse rates (post early to mid-2000's) tend to be lower than in prior decades.
- End of level term period shock lapse:
  - Rate competitions led more companies to lower premiums in level period and try to recoup with steeper post-level term rates, which resulted in higher shock lapses for new generation products.
- Post-level term period:
  - Higher shock lapses and increased post level term premiums would result in a different residual cohort exhibiting different lapse behaviors.

### Examiner Report

Commentary listed underneath question component.

Most candidates were able to identify ABC should not just use company's historical lapse experience. At the end of level term period there are shock lapses due to steep post level term premium increases. However, most candidates missed the fact that competition and preferred underwriting classes drove premium rates down which led to higher lapse rates historically.

Partial credit was awarded if a candidate mentioned lapse assumptions should reflect conversion rates or lapse rate may decrease once conversion is offered.

## Part b (4 points)

ABC will introduce a conversion option on its term products, allowing policyholders to convert to one of ABC's permanent products before the end of the initial level term period.

(i) (1 point) Explain how a conversion option benefits the policyholder.

(ii) (1 point) State two reasons why companies would offer conversion options on their term products.

(iii) (2 points) Explain the advantages and disadvantages of building conversion costs into ABC's term products as opposed to their permanent products.

### Explanation

(i) Policyholders gain access to permanent coverage that does not reflect high concentration of less healthy individuals who typically persists post-level term and contribute to rapidly increasing premiums after the initial term.

Moreover, conversion privilege is an option to policyholders. If policyholders are healthy enough to get re-underwritten, they benefit from qualifying for a new plan and if they are unhealthy, they can exercise the conversion privilege.

(ii) 1. Help sales of term products:

Conversion option makes the product more attractive with future benefit to the policy holder and makes the product more competitive if all your competitors are offering a conversion privilege.

2. Help increase permanent business:

It helps retain healthy lives that might otherwise lapse if they purchase permanent insurance with another company and also rolls them into a potentially more profitable product.

(iii) Advantages:

- Covering conversion costs in the term product is fairer, since it is spread across those who have the right, though not the obligation, to convert to a permanent product.
- Conversion costs then depend on the volume of business with the conversion option. Pricing for conversion costs in permanent products is more difficult because the actuary must accurately estimate not just the term conversion rate, but the volume of permanent business across which the conversion costs are to be spread.

Disadvantages:

- Term is a very price sensitive product. Allocating conversion costs may put the carrier at a disadvantage compared to those who embed conversions costs in permanent products or do not assume any conversion costs.
- Depending on the carrier's administrative capabilities, there is misalignment between the line of business where conversion costs are paid for (term block) and where the costs will occur (permanent block). This may overstate term's profitability and understate permanent product's profitability when reporting earnings. It may also result in a misalignment of excess mortality when performing experience studies since converted policy claims will increase mortality for the for the permanent product.

### Examiner Report

For part (i), most candidates discussed one of the benefits is unhealthy individuals can covert to permanent policy without being re-underwritten. Only a few candidates mentioned the other benefit of conversion for healthy lives.

Candidates did well on part (ii). Credit was awarded if a candidate mentioned permanent product is (generally) more profitable than term.

Most candidates did well on part (iii), but only few candidates discussed the disadvantage from the profitability tracking / experience study perspective.

## Part c (3 points)

ABC's Pricing Actuary has proposed the following assumptions to price the conversion option of its 10-year term product. ABC uses the same mortality rates for term and permanent life business.

| | |
|---|---|
| Conversion Rate: | 6% at the end of each year in years 1 to 10 |
| Post - Conversion Mortality: | 120% of ABC's current point-in-scale mortality rates for all conversions in durations 1-10 |
| Lapse rate: | 0% in all years |
| Interest rate: | 0% in all years |

Additionally, you are given the following for a policy issued at age 50:

Converted face amount = initial face amount = 500,000

| $q_{[50]}$ | 0.0011 |
|---|---|
| $q_{[50]+1}$ | 0.0014 |

$$\sum_{t=0}^{\infty} {}_tp'_{[50]+1} \cdot q_{[50]+1+t} = 0.81$$

$$\sum_{t=0}^{\infty} {}_tp'_{[50]+2} \cdot q_{[50]+2+t} = 0.79$$

${}_tp_{[x]+s}$, $q_{[x]+s}$ denote survivorship and mortality for ABC's base mortality assumptions (prior to the conversion offering)

${}_tp'_{[x]+s}$ denotes survivorship of a converted policy

(i) (LO 2b) (3 points) Calculate the expected conversion cost of this policy for conversions in the first 2 durations using ABC's proposed conversion assumptions. Show all work, including writing out relevant formulas used in any calculations.

### Explanation

(i) where:

$K_{(50,r)}$ = PV of extra mortality cost for age $(50 + r)$

$q'_{[50]+t}$ = mortality of converted policy $= 1.2 \cdot q_{[50]+t}$

AR = Amount at risk = 500,000

$$K_{(50,r)} = \sum_{t=0}^{\infty} \{ {}_tp'_{[50]+r} \cdot (q'_{[50]+r+t} - q_{[50]+r+t}) \cdot AR \cdot v \}$$

$$K_{(50,1)} = \sum_{t=0}^{\infty} \{ {}_tp'_{[50]+1} \cdot (1.2 \cdot q_{[50]+1+t} - q_{[50]+1+t}) \cdot AR \cdot v \}$$

$$K_{(50,1)} = \sum_{t=0}^{\infty} \{ {}_tp'_{[50]+1} \cdot (0.2 \cdot q_{[50]+1+t}) \cdot AR \cdot v \}$$

$$K_{(50,1)} = \sum_{t=0}^{\infty} \{ 0.2 \cdot {}_tp'_{[50]+1} \cdot q_{[50]+1+t} \cdot AR \cdot v \}$$

$$K_{(50,1)} = (0.2 \cdot 0.81 \cdot 500{,}000 \cdot 1) = 81{,}000$$

$$K_{(50,2)} = (0.2 \cdot 0.79 \cdot 500{,}000 \cdot 1) = 79{,}000$$

$A_{(50,r)}$ = PV at age 50 of the extra mortality cost due to conversion effected at the end of policy year $r$

$$A_{(50,1)} = {}_1p_{[50]} \cdot e \cdot K_{(50,1)} \cdot v$$

${}_1p_{[50]} = 1 - q_{[50]} = 0.9989$ and $e = 6\%$

$$A_{(50,1)} = 0.9989 \cdot 6\% \cdot 81{,}000 \cdot 1 = 4{,}855$$

$$A_{(50,2)} = {}_2p_{[50]} \cdot e \cdot K_{(50,2)} \cdot 1$$

$${}_2p_{[50]} = {}_1p_{[50]} \cdot (1 - e) \cdot (1 - q_{[50]+1}) = 0.9377$$

$$A_{(50,2)} = 0.9377 \cdot 6\% \cdot 79{,}000 \cdot 1 = 4{,}444$$

Conversion cost in the first 2 durations = 4,855 + 4,444 = 9,299

### Examiner Report

Candidates generally struggled with part (i) as many did not appropriately set up the formula for the extra mortality cost $K_{(50,r)}$ nor did many capture conversion as a decrement in calculation $A_{(50,2)}$

For part (ii), most candidates stated that conversion mortality should be revised and the conversion rate should be higher in late durations, but most candidates were not able to identify the 6% conversion rate is too high according to SOA study
