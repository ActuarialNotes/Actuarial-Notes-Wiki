---
id: "gh201u-ghfvc-2020f-q5"
exam: "Exam GH-201U"
originally_exam: "Exam GHFVC"
topic: "Affordable Care Act"
learning_objective: "Government Programs"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Affordable+Care+Act
  - Concepts/Rate+Filing
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:77bb1ef64a0b106a49e15620d30f7b3e3f79ed49ff3d62c758f34c61238ac5ff
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 126-128, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 181-183, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO4 Q7 and A7, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfvc-2020f-q5.md
---

You are an actuary at Company ABC which exclusively sells individual health plans on the Affordable Care Act (ACA) Exchange marketplace.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO4 Q7*.

## Part a (2 points)

For each of the following terms in the ACA:

- Actuarial Value
- Minimum Value
- Essential Health Benefits
- Non-Standard Plan Designs

(i) (1 point) Define the term

(ii) (1 point) Explain the term's application to Company ABC

### Explanation

(i) Actuarial Value is the percentage of total allowed costs that the plan is expected to pay in benefits.

Minimum Value is the minimum percentage of allowed costs that the plan is expected to pay to be an ACA approved employer plan.

Essential Health Benefits is the defined list of benefits that an ACA plan is required to provide in the individual and small group markets.

Non-Standard Plan Designs are plan designs that cannot be evaluated using the AV calculator or MV calculator.

(ii) ABC must determine actuarial value for each of their plans and fit each into Bronze, Silver, Gold or Platinum designations.

Minimum value does not apply for ABC since they are only offering individual products.

ABC must include all essential health benefits in their plan design.

If ABC's plans have any non-standard plan designs, then ABC must use a supplemental calculation and make the appropriate disclosures.

### Examiner Report

Candidates generally performed fairly well on part (a) of the question. On part (b), about half of the candidates did well while many were only partially successful. The most common mistake on (b) was confusing the actuarial value with the anticipated loss ratio. On part (c), most candidates provided at least a partial answer but relatively few provided a complete answer. Candidates struggled with part (d). Many candidates determined that there was a difference in pmpm premiums based on the actual enrollment but few candidates matched up the difference in expenses with the difference in premiums and failed to recognize that profitability varies significantly by silver tier.

## Part b (4 points)

The following information is provided for your Company ABC's individual health product portfolio, including its Cost Sharing Reduction (CSR) plans:

- All plans sold are on-Exchange
- Expected profit margin is 2.5% for all metal levels
- Assume 0% corporate income tax

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghfvc-2020f-q5-1.png)

| Metal Levels | Premium Rate PMPM |
|---|---|
| Bronze | \$ 200 |
| Silver | \$ 300 |
| Gold | \$ 360 |

A legal recommendation is issued by the Department of Justice, and it is determined that Cost Sharing Reduction subsidies have been discontinued.

Your state regulator notifies the company to allow for re-filing of the premium rates. Your supervisor suggests loading premium rates to account for lack of subsidy payments.

Calculate premium loadings necessary under each of the options below. Show your work.

(i) (2 points) Option 1: Load Silver plans only

(ii) (2 points) Option 2: Load all metal levels

### Explanation

(i) First step is to calculate required premiums for each benefit plan as shown:

- Bronze=200
- Silver (70)=300
- Silver (73)=300\*73/70=313
- Silver (87)=300\*87/70=373
- Silver (94)=300\*94/70=403
- Gold=360

Next step is to determine the average premium for the silver plans weighted by enrollment since all silver plans need to have the same rate.

- Average of silver plans=(300\*0.1+313\*0.2+373\*0.25+403\*0.25)/(0.1+0.2+0.25+0.25)=358

Final step is to determine the percentage load to the existing Silver premium.

- Load=358/300-1=19.3%

(ii) Using amounts calculated in the first step above, first step is to determine average required premium for all plans weighted by enrollment.

- Average required premium=200\*0.15+300\*0.1+313\*0.2+373\*0.25+403\*0.25+360\*0.05=335

Second step is to determine average premium based on existing premium and weighted by enrollment.

- Average premium=200\*0.15+300\*0.8+360\*0.05=288

Final step is to determine the percentage load to be applied to all premiums.

- Load=335/288-1=16.3%

## Part c (2 points)

(i) (1 point) Identify alternative options Company ABC can use aside from premium loading

(ii) (1 point) Describe the pros and cons of each of the options in i).

### Explanation

(i) Options include:

Sue the government

Withdraw from exchanges and, therefore, not offer CSR plans

Do nothing and have inadequate premium

(ii) Sue the government

Pros: potential collection of loss of premium

Cons: expensive and may not be successful

Withdraw from exchanges

Pros: avoid subsidy of CSR plans

Cons: loss of potential customers and associated profits

Do nothing

Pros: maintain premium competitiveness; no additional filing; less disruptive to customers

Cons: deterioration of profitability and potential insolvency

## Part d (3 points)

Company ABC chose Option 1 from part (b) above, and your proposed premium rates were filed and approved. A year later, actual membership enrollment data was reported as the following:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghfvc-2020f-q5-2.png)

Calculate the financial impact of the actual enrollment to Company ABC's profitability. Show your work.

### Explanation

First step is to determine planned profitability. Easiest method to calculate this is to take 2.5% of the average pmpm after loading.

- Planned profits=335\*0.025=8.38

Next step is to determine profitability based on revised enrollment. This requires subtracting premiums based on revised enrollment from required premiums by tier based on revised enrollment (after adjusting out planned profit margin). The premiums based on revised enrollment is the average of the premiums developed in (b)(i) weighted by revised enrollment. The required premiums by tier based on revised enrollment is the required premiums developed in the first step of (b)(i) weighted by revised enrollment and adjusted for the planned profit margin.

- Average premium based on revised enrollment

=200\*0.18+358\*(0.07+0.19+0.23+0.26)+360\*0.07=329.70

- Required premiums based on revised enrollment adjusted for planned profit

= (1-0.025)\*(200\*0.18+300\*0.07+313\*0.19+373\*0.23+403\*0.26+360\*0.07) =323.84

- Actual profits=329.70-323.84=5.86

Revised enrollment caused profitability to reduce by 2.52 pmpm based on a combination of lower pmpm and richer average benefit plans.
