---
id: "gh301-ghdpa-2021s-q6"
exam: "Exam GH-301"
originally_exam: "Exam GHDPA"
topic: "Provider Contracting"
learning_objective: "Provider Contracting and Reimbursement"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Provider+Contracting
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9caad0f93f4d8bd8caaec4a8927791e6eebeb052966a4c183a7f1bf771fb29d8
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 16-18, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 21-26, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO1 Q7 and A7, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghdpa-2021s-q6.md
---

## Part a (1 point)

Describe advantages and disadvantages of episode-based physician profiling.

### Explanation

Advantages: Data is easy to collect making the calculations administratively feasible. Provides a standard of quality to compare across physicians.

Disadvantages: Including hospital costs may cause issues since physicians have little control over these costs. Providers may start to selectively see easy or low cost patients to increase their scores

### Examiner Report

This question tested candidates' ability to construct a tiered network health plan based on cost profiles of physicians, and provide detailed information on the assumptions, process, and data used.

Most candidates listed advantages and disadvantages; descriptions were required to earn full credit.

## Part b (1 point)

Compare the purposes of physician cost profiling and episode-based profiling.

### Explanation

Both are aimed at providing objective criteria to compare providers, in order to inform payer and patient decisions on which providers to see and how to contain costs

Cost profiling centers around provider cost efficiency, while episode based profiling focuses on quality measurement

Episode-based cost profiling goes beyond traditional methods of determining cost and quality by looking at how care was managed over an entire "episode", often consisting of a hospital stay and follow-up care. Episode-based profiling is more patient-centered and outcome-focused. Data quality and accessibility can impact how scores are calculated and create issues or errors

**Additional Answer:**

- Episode-based profiling and cost profiling are each a step in the process of the 2nd generation of physician profiles
- 1st generation quality profiles were often based on population health and preventive service measures, such as HEDIS
- The 2nd generation profiling is episode-based, and it is predominantly used to promote quality of care and/or cost efficiency improvement. The episode profile is the basis for the 2nd generation profiles. Episode grouper software aggregates member's claim records into defined "episodes of care" using data-mining algorithms
- The cost profiles are then directly calculated from the claims that are grouped in the episode.

### Examiner Report

This part required candidates to compare concepts from two separate source materials. Candidates struggled to generate those connections.

## Part c (2 points)

You are evaluating provider performance for HIJ Insurance. You are given allowed charges for 23 members over the course of one year. Each claim is for a distinct member.

| | Physician A | Physician B | Physician C | All Other Physicians |
|---|---|---|---|---|
| Allowed Charge per Visit | \$350 | \$340 | \$355 | \$286 |
| | \$300 | \$338 | \$400 | \$335 |
| | \$305 | \$280 | \$385 | \$372 |
| | \$373 | \$298 | \$374 | \$334 |
| | \$261 | \$322 | \$348 | \$382 |
| | | \$316 | | \$334 |
| | | | | \$366 |

Calculate the physician cost profile for physicians A, B, and C. Show your work.

### Explanation

| Item | Symbol | Physician A | Physician B | Physician C |
|---|---|---|---|---|
| Physician cost averages | J | 318 | 316 | 372 |
| Total cost average for all claims | K | 337 | 337 | 337 |
| Cost profile | J / K | 0.9427 | 0.9363 | 1.1046 |

### Examiner Report

This calculation was straightforward for most candidates.

## Part d (2 points)

HIJ is implementing a tiered network for primary care physicians. You are given:

- Members currently pay 10% coinsurance for annual physical exams
- Physician cost profiles from your response to part (c)

Propose a 2-tiered cost sharing structure and assign each physician to a tier. State your assumptions. Justify your response.

### Explanation

Tier 1 (preferred): Members pay 10% coinsurance

Tier 2 (non-preferred): Members pay 20% coinsurance

Providers A and B are assigned to Tier 1 (preferred), while Provider C and All Other Physicians are assigned to Tier 2 (non-preferred)

Providers A and B have cost profiles lower than average, meaning that they tend to be less costly than the industry. We should reward this behavior by encouraging members to see them with lower cost sharing.

Providers C and All Other have cost profiles above the average. We should steer members away from these providers to create savings.

### Examiner Report

Candidates were expected to create robust responses in accordance with the point value assigned to this part. Credit was given for defining the cost sharing amounts, separating higher-performing physicians into preferred tiers, and for explaining choices behind the tiering as well as the cost sharing amounts.

## Part e (1 point)

Explain how to develop a shift assumption:

(i) Before implementation of a Tiered Network Health Plan (TNHP).

(ii) After implementation of a TNHP.

### Explanation

(i) Before implementation when it is unknown how members will react to the creation of the tiers, a shift assumption can be developed using reasonable judgment based on the magnitude of the cost sharing differential between tiers. The higher the differential, the higher the shift is likely to be. Additionally, the shift assumption may depend on how well the network change is communicated. If plan members are aware of and understand the new structure, they will be more likely to shift to preferred providers.

(ii) After implementation, it may be possible to look at empirical data to see how many members who had been using non-preferred providers are now incurring claims with preferred providers. This data can be used to adjust the shift assumption if it differs from what was expected.

### Examiner Report

Candidates did not seem familiar with the source material, but most were able to give reasonable answers.

## Part f (1 point)

Recommend a shift assumption. Justify your response.

### Explanation

I recommend assuming 50% of the population using Physician C and other physicians shift to Physician A and B (i.e. 6 members).

With 20% coinsurance structure, insured members will have to pay around double the cost for a visit to Physician C and other physicians, and this reduces their likelihood to continue with the less preferred tier.

However, due to geographic reasons, insured members may find it difficult to access Physician A and B and may still stick with the physician in the less preferred tier.

Physician C charges are a lot greater than physicians A & B and he/she may have higher quality of services. Insured members may still stick with the service in less preferred tier to maintain this quality of service.

### Examiner Report

A specific recommendation and a justification were required for full credit. Any reasonable shift assumption was accepted as long as the justification explained the choice.

## Part g (2 points)

Calculate the impact of the TNHP on HIJ's costs using your proposed cost sharing structure, tier assignment, and shift assumptions. Show your work.

### Explanation

| Item | Value | Calculation |
|---|---|---|
| Claims under the Control of non-preferred Providers (N%) | 55.1% | = total cost from non-preferred providers / total cost from all providers = \$4,271 / \$7,754 |
| Shift | 50.0% | from part F |
| Member Liability Differential (M%) | 11.1% | = 1 - AV non-pref / AV pref = 1- (1-20%) / (1-10%) ; design from part d. M represents savings to plan from utilization staying at non-preferred providers due to higher member cost share. |
| Cost Differential Between Tier Providers (P%) | 11.0% | = 1 – [net paid from preferred provider cost / net paid from non-preferred provider] = 1 – (\$316.64\*90%) / (\$355.92\*90%); P represents savings to plan from utilization moving to preferred providers with lower costs |
| Savings | 6.1% | Savings = N% x [M% + Shift ( P% - M%)] |

### Examiner Report

Most candidates were able to utilize the formula from the source material to calculate savings. Credit was also given to candidates who chose to solve the problem using first principles.

## Part h (2 points)

Physician C agrees to a 10% reduction in allowed charges following implementation of the TNHP.

(i) Recalculate the cost profiles and TNHP impact. Show your work.

(ii) Explain how this impacts your proposed tiering and shift assumptions.

### Explanation

(i)

| New Cost Profiles | Symbol | Physician A | Physician B | Physician C |
|---|---|---|---|---|
| Physician Cost Averages | J | 318 | 316 | \$372 \* 0.9 = 335 |
| Total cost average for all claims (including new Phys C claims) | K | 329 | 329 | 329 |
| New cost profile | J / K | 0.966 | 0.959 | 1.019 |

| New Tiered Network Health Plan Savings | Value | Calculation |
|---|---|---|
| Claims under the Control of non-preferred Providers (N%) | 54.0% | = total cost from non-preferred providers / total cost from all providers = \$4,085 / \$7,568 |
| Shift | 50% | from Part F |
| Member Liability Differential (M%) | 11.1% | = 1 - AV non-pref / AV pref = 1- (1-20%) / (1-10%) ; design from part d |
| Cost Differential between Tier Providers (P%) | 7.0% | = 1 – [net paid from preferred provider cost / net paid from non-preferred provider] = 1 – [\$316.60\*90% / \$340.40\*90%] |
| Savings | 4.9% | Savings = N% x [M% + Shift (P% - M%)] |

(ii) The tiering can remain the same as Physician C's costs are still higher than average, but the cost sharing differential could be reconsidered since the cost difference is not as drastic.

The shift assumption would need to change, as members using Physician C would realize less of a cost savings from switching to a preferred provider after this reduction.

### Examiner Report

This part required repeating calculations from prior sections. Most candidates were able to adjust Physician C claims and recalculate the amounts. Some candidates failed to reproduce both the cost profiles and the Tiered Network savings.
