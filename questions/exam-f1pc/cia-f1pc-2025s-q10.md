---
id: "cia-f1pc-2025s-q10"
exam: "Exam F1PC"
topic: "Generalized Linear Model"
learning_objective: "Pricing – segmentation"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Generalized+Linear+Model
  - Concepts/Tweedie+Distribution
  - Concepts/Expense+Provisions
  - Concepts/Fixed+Expenses
  - Concepts/Adverse+Selection
  - Concepts/Neural+Network
points: 8
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-13
  last_checked_by: agent:validate
  content_hash: sha256:9509230b63c2baad6b423ff148ea8eb003006162a2b36e456e9eade0ba233f72
  sources:
    - "CIA Exam F1PC Spring 2025 paper, Q10, pp. 17-18, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf"
    - "CIA Exam F1PC Spring 2025 sample solutions, Q10, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf"
    - "CIA Exam F1PC Spring 2025 answer workbook, Q10 tabs, sha256:b5bfc1ce86733541ec51246f95ba6f77985e90741b25371b1eacc5167028e953 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=MemberID-F1PC-Answer%20Sheet.xlsx"
    - "CIA Exam F1PC Spring 2025 sample solutions workbook, Q10 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/cia-f1pc-2025s-q10.md
---

You are the pricing actuary for Fluffco, a pet insurer that provides accident and sickness coverage for owners of cats and dogs. This type of coverage is also provided by many of Fluffco's competitors. Based on a GLM analysis, you have previously fit the following model:

Model: Three-factor Tweedie distribution with a log link function

| Variables | Parameter | Value |
|---|---|---|
| Intercept | 𝛽0 | 5.99 |
| Type (Cat = 1, Dog = 0) | 𝛽1 | -0.313 |
| Age (Young = 0, Adult = 1) | 𝛽2 | 0.454 |

For 2025, you also have the following information:

- Fixed expenses: \$30 per dog, \$20 per cat

- Unallocated loss adjustment expenses (ULAE), as a percentage of losses: 10%

- Variable expenses, as a percentage of premium: 20%

- Profit and contingencies factor: 4%

- Expected earned exposures:

|  | Cats | Dogs |
|---|---|---|
| Young | 2,500 | 3,500 |
| Adult | 2,000 | 1,000 |

## Part a (3 points)

Calculate the 2025 expected total earned premiums for the portfolio. Show all work, and briefly document all key assumptions. Please use the "F1PC Q10a" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Using log link calculate average rate for all groups

|  | Cat | Dog |
|---|---|---|
| Young | 292.0718986 | 399.4146099 |
| Adult | 459.8958266 | 628.917445 |

| Then calculate rates with following values |  |
|---|---|
| Q | 4% |
| V | 20% |
| ULAE | 10% |
| FE Cats | 20 |
| FE Dogs | 30 |

|  | Cat | Dog |
|---|---|---|
| Young | 449.0514322 | 617.5737775 |
| Adult | 691.9544859 | 949.7489335 |

| Weight by expected exposurtes |  |
|---|---|
| Expected Total Earned Premiums | \$5,617,794.71 |

## Part b (2 points)

Simpleco, a new insurer in the market, decides to simplify the application process by charging the same rate for pets regardless of type or age. Simpleco has the same expense structure as Fluffco.

Explain the effect of Simpleco's entrance into the market on Fluffco's and Simpleco's portfolios and how this will affect Fluffco's profitability and sales volume over a short-term horizon. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Since the new insurer will be causing adverse selection, no pet owner with a good pet will go to the new insurer and will come to us and vice-versa. On a short term horizon, maybe our average premium will be lower because all the "bad risk" with higher premium will go to the new insurer, but our profitability will be good because we will have the good risks with us. Our sales volume over the years will go up as the new insurer will increase rate to keep up with the adverse selection.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The question asks about the short term. Simpleco's single rate is lower than Fluffco's rates for its higher-risk pets, so in the short term those customers leave and Fluffco's sales volume falls. The rise the answer describes comes later, once Simpleco raises its rate to cover its worse risks.
> - Fluffco's rates already match each group's expected costs, so losing the higher-risk pets lowers its premium volume rather than raising its margin. It is Simpleco whose results get worse.

## Part c (1 point)

A few years later, all competitors, including Simpleco, match Fluffco's risk segmentation. To gain market share, Fluffco is looking at ways to differentiate from the market. Smartpet AI approaches Fluffco with a brand new machine-learning technology. Based on a photograph of the pet, the machine-learning algorithm will supply an additional rating factor to supplement Fluffco's existing rating algorithm. This new factor (as shown in the table below) is set at a level that matches expected costs and would apply to new business and renewals.

|  | Factor | % of book (by premium) |
|---|---|---|
| Good genetic pet | 0.85 | 75% |
| Poor genetic pet | 1.45 | 25% |
| Average cost per earned exposure | \$40 |  |

Describe the expected impact of adopting this new machine-learning technology on Fluffco's profitability and overall sales. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Since Fluffco is able to better segment their risk, the same phenomenon will happen and fluffco will become mopre profitable. However this new model as a cost and by brigning the premiums at the same cost level, fluffco with lose. They soulh consider the added cost of the model for the overall rate level

## Part d (0.5 points)

Describe two customer-oriented considerations that Fluffco should take into account before deciding to adopt this new machine learning technology. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Many customers might not want to share a picture of their pet. Many customers might think that it is discriminatory.

## Part e (0.5 points)

After many discussions, Fluffco decides to implement the machine-learning technology.
Because Fluffco is the first company in the market to use this machine learning technology, you would like to closely monitor the effect of this new rating factor on Fluffco's portfolio.

Outline two metrics that should be monitored after the implementation of the machine-learning technology to assess the impact of the rate change on consumer demand. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

I would follow the quote to conversion rate, if it is high it's because many people who do a quote winds up buying the coverage. I would also follow the number of quotes if they drop it might be because many people find it discriminatory.

## Part f (1 point)

A few months after implementation, Fluffco observes a dramatic decrease in the number of poor genetic pet policies in its portfolio. This plunge is affecting Fluffco's growth, which is a major concern for the company.

Propose two solutions to address this concern, other than removing the machine-learning technology from Fluffco's risk segmentation. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Fluffco could give new business discounts to poor genetic pets, knowing that they perform well in early years. They could then up the insurance rates if needed over time for the renewal.

Fluffco could increase marketing to hopefully get more growth, they could potentially find a way to target the policyholders with poor genetics animals.
