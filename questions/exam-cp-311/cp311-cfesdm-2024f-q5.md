---
id: "cp311-cfesdm-2024f-q5"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Linear Optimization"
learning_objective: "Decision Modeling and Optimization"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Linear+Optimization
  - Concepts/Porter's+Five+Forces
  - Concepts/Value+Chain+Analysis
  - Concepts/Business-Level+Strategy
points: 19
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3cdd51738a4d3ed12718c3a87c1694c5fc3b31f2bfa4266bf1c40e33468fec6c
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 7, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 11-18 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2024f-q5.md
---

Information about Blue Jay Air (BJA) can be found in Section 2 of the Case Study. Information about Blue Jay Tire Co (BJT) can be found in Section 3 of the Case Study.

Case Study 2024: [The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2024/fall/case-study/cfesdm.pdf)

As part of its expansion plan, the BJT Production Expansion Committee is assessing how it should manage tire production in its newly planned plant.

BJT produces three types of tires: car tires, truck tires, and airplane tires. The sales revenue and expenses of each type are given by the following table.

| Tire Type | Raw Material Costs per Tire | Labor Costs per Tire | Sales Revenue per Tire |
|---|---|---|---|
| Car Tire | \$25 | \$30 | \$100 |
| Truck Tire | \$100 | \$100 | \$300 |
| Airplane Tire | \$500 | \$300 | \$2000 |

At full capacity, the new plant can produce in one year:

- five million car tires, or
- two million truck tires, or
- one million airplane tires.

The plant can also allocate production capacity among the three tire types. As part of the initial plant start-up, BJT will only produce car tires and truck tires.

BJT wants to ensure that its truck tire production remains no higher than 30% of its total car tire production. However, BJT also requires that truck tire production does not fall any lower than 5% of its total car tire production.

BJT wants to optimize profit.

Profit = Sales Revenue – Raw Material Costs – Labor Costs

## Part a (3 points)

(i) State the objective function.

(ii) State the constraint functions.

### Explanation

(i) Objective function based on profit (i.e. revenue – raw material expense – labor cost): max(45\*x + 100\*y), where x = number of car tires, and y = number of truck tires

(ii) Constraint functions: x + 2.5\*y &lt;= 5 (in millions, represents production capacity) (1)

-0.3\*x + y &lt;= 0 (truck tire limit) (2)

0.05\*x – y &lt;= 0 (truck tire minimum) (3)

x >= 0, y >= 0 (positive solutions only)

x, y are elements of P (where P is the set of positive integers)

### Examiner Report

Commentary listed underneath question component.

Candidates performed well on this portion of the questions. Most were able to state the objective function in section i. However, only a few correctly identified the production capacity constraint function. Many did not recognize the production trade-off between cars and trucks, which made it difficult to map the feasible region and find the optimal solution. To earn full marks, candidates needed to: 1) correctly state the final objective function, and 2) accurately state all constraint functions, including integer and non-negative constraints.

## Part b (3 points)

For the optimization problem defined in part (a):

(i) Sketch the feasible region with binding constraints clearly labeled.

(ii) Calculate the optimal solution. Show your work.

### Explanation

(i)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2024f-q5-1.png)

(ii) Optimal solution occurs where constraint (1) intersects with constraint (3) (see intersection point on above chart), but then need to check integer solutions near that point.

Optimal integer solution is: C = 222,222,225 where x = 4,444,445 and y = 222,222.

### Examiner Report

Candidates struggled with this section. Those who couldn't correctly identify the production constraint function also had difficulty mapping the feasible region and finding optimal solutions. Common errors included incorrect labeling of constraint functions, not calculating profits for all intersection points, and not checking for integer solutions. To earn full marks, candidates needed to: i) accurately graph the feasible region using the constraint functions from part a, and ii) calculate the optimal solution by comparing the final output at the intersection points.

## Part c (2 points)

BJT will begin producing airplane tires at the new plant, thus the optimization model needs to be reassessed.

(i) State the new objective function.

(ii) State the new constraint functions.

### Explanation

(i) Updated objective function from (a) based on profit: maximize the function

**= (100 – 30 – 25)\*x + (300 – 100 – 100)\*y + (2000 – 300 – 500)\*z**

**= 45x + 100y + 1200z**

Where, x = number of car tires, y = number of truck tires, and z = number of airplane tires

(ii) Updated constraint functions:

- x + 2.5\*y + 5\*z &lt;= 5 (in millions, represents capacity)
- -0.3\*x + y &lt;= 0 (truck tire limit)
- 0.05\*x – y &lt;= 0 (truck tire minimum)
- x >= 0, y >= 0, z >= 0 (positive solutions only)

Where, x, y, z are elements of P (where P is the set of positive integers, i.e. positive integer solutions only)

### Examiner Report

Candidates performed well in this section, with most scoring between 75% and 100% of the total exam points for the question. Most were able to update their answers in part (a) to include the production of airplane tires and consistently calculate the constraint formula.

However, candidates had difficulty formulating the production capacity constraint, both in part (a) and here in part (c). Many assumed the capacity constraint applied to each individual tire, but it should have been considered for all three tires together, viewing rubber as a finite raw material to be allocated among the production of all three types of tires.

## Part d (4 points)

BJA determines that BJT will produce airplane tires exclusively for BJA. 10% of BJTs new plant production capacity will be allocated to produce airplane tires. BJA will pay \$900 per airplane tire produced.

(i) Calculate the optimal solution to your model in part (c) given this new information. Show your work.

(ii) Compare and contrast how BJA and BJT may interpret the optimal solution in part (i).

(iii) Explain the limitations of this type of linear optimization model analysis.

### Explanation

(i) Since the number of airplane tires, z, is now fixed to account for 10% of the total production capacity, we have z = 10% \* (1 million capacity for airplane tires) = 100,000.

Because z is fixed, it is no longer a variable in the updated objective and constraint functions:

Updated objective function based on profit: maximize (45x + 100y + 100 \* 100,000), where x is the number of car tires and y is the number of truck tires.

Updated constraint functions:

(x + 2.5y &lt;= 4.5) (in millions, noting that capacity has been reduced by 10%) (1)

(-0.3x + y &lt;= 0) (truck tire limit) (2)

(0.05x - y &lt;= 0) (truck tire minimum) (3)

(x >= 0, y >= 0) (positive solutions only)

Here, x, y, and z are elements of P, where P is the set of positive integers, indicating that only positive integer solutions are considered.

The updated optimal solution still occurs at the intersection of constraint (1) and constraint (3). Although the slope of constraint (1) has been slightly modified, it is necessary to check for integer solutions near the optimal point. The updated optimal integer solution is: C = 210,000,000, with x = 4,000,000, y = 200,000, and z = 100,000 (provided as a constant in the optimization model).

(ii) On a standalone basis, BJT aims to maximize its own profit. However, since BJT is owned by BJA, two dimensions must be considered: the profit of BJT (which is fully owned by BJA) and the overall operational savings/efficiencies achieved by acquiring airplane tires at a price below market value.

From BJT's perspective, selling airplane tires to BJA at \$900 per tire is suboptimal, as BJT could earn \$2,000 per tire on the open market. This means BJT is sacrificing profit for the benefit of BJA, which is undesirable from BJT's standalone perspective.

From BJA's perspective, receiving airplane tires at such a discounted rate is advantageous compared to the open market price. BJA benefits directly from the cost savings, as BJT forfeits profit by selling at a lower price. From a consolidated BJA viewpoint, it might be sensible for BJT to sacrifice profit to benefit BJA.

(iii) There are certainly limitations to using this type of linear optimization model for decision-making. The model relies on several simplifying assumptions that may not hold true in real-world scenarios. The model assumes that costs and sales prices will remain constant, which is unlikely in practice due to fluctuations in supply and demand. For instance, what happens if the cost of raw materials for tire production changes? Who will bear the financial loss in such a situation? Would BJT still be required to sell tires to BJA at a discounted price? These considerations are not addressed in the linear optimization model.

Additionally, the model requires integer solutions since it's not possible to produce a fraction of a tire. The solution must adhere to whole-number constraints. There may also be other real-world constraints that are not immediately apparent. For example, does it make sense to produce an odd number of tires when vehicles typically use an even number? This could introduce another constraint similar to the need for integer solutions, but focused on groups of tires.

Furthermore, the case study suggests there is a delay before the plant reaches full capacity, a timing element not considered by the linear optimization model.

### Examiner Report

Overall performance on question (i) ranged from poor to moderate, with very few candidates earning more than 70% of the total exam points. Many candidates failed to isolate the constraint of dedicating 10% of production to airplane tires.

Candidates who couldn't determine the capacity constraint correctly in earlier parts carried those errors forward. Most points were lost due to arithmetic errors or misinterpretation of the capacity constraints provided.

Several candidates who were unsure how to proceed gave a generic explanation of optimizing a set of linear equations without performing any calculations.

Candidates received credit for (ii) if they could describe: (a) how entities were cross-subsidizing each other, (b) how transfer pricing benefits the group as a whole, and (c) how individual entity objectives could conflict, or provide other acceptable rationale.

For question (iii), candidates did not need to explain every reason in the solution. Mentioning 2-3 reasons (or other acceptable justifications) and providing adequate justification or examples of why those limitations hinder true optimization earned them credit.

## Part e (5 points)

Evaluate the North American coffee shop industry under each of Porter's Five Forces.

### Explanation

Candidates may answer along the spectrum from low to high depending on which points they focus on. Examples below highlight items that increase and decrease competitive landscape for each force.

**Threat of New Entrants:**

Moderate to High: The coffee shop industry has low barriers to entry - initial capital investment and operational costs are not too high.

However, establishing a higher-end brand and achieving customer loyalty can be challenging.

New entrants would need to invest in high-quality products, premium locations, and strong branding to compete effectively, which can be a deterrent.

**Bargaining Power of Suppliers:**

Moderate: For a higher-end coffee shop, sourcing high-quality coffee beans and other premium ingredients is key. If the shop deals with a limited number of specialty suppliers, those suppliers could have very high bargaining power. However, the coffee shop may mitigate this by establishing strong relationships with multiple suppliers or sourcing directly from coffee growers to reduce dependency on any single supplier. (important to note that we are looking at the general market, not Frenz' position in specific geographies).

**Bargaining Power of Buyers:**

Moderate to High: Customers of higher-end coffee shops tend to be very picky and have specific preferences for quality and experience. If these customers can easily switch to other premium coffee shops or high-quality coffee-substitutions, their bargaining power increases.

However, brand loyalty and a unique customer experience can help mitigate this power.

**Threat of Substitute Products or Services:**

High: There are numerous substitutes for coffee, e.g. tea, energy drinks, and other specialty drinks. Additionally, with the prevalence of high-end home coffee/espresso machines customers might opt for homemade drinks (or drinks from convenience stores and fast-food chains).

The coffee shop can differentiate itself through superior product quality, unique offerings, and a premium customer experience to mitigate this threat.

**Rivalry Among Existing Competitors:**

High: The market for higher-end coffee shops can be quite competitive, especially in urban areas with a large number of similar businesses. Competitors may engage in price wars, promotional activities, and efforts to innovate and enhance customer experience. The intensity of rivalry can pressure profit margins and necessitate continuous improvement and differentiation.

### Examiner Report

Candidates generally performed well on this question. To receive full marks, candidates needed to: (a) identify Porter's 5 Forces, earning 1 point for each force; (b) assess the impact from high to low, earning 1 point for the impact; and

(c) provide rationale for the chosen impact using examples or other justifications, earning 1-2 points for each rationale.

## Part f (2 points)

Explain how BJT's value chain allows it to differentiate itself within the North American tire industry.

### Explanation

Since BJT is owned by BJA, from the BJA shareholder perspective this could be beneficial on a holistic level. Yes, BJT is subsidizing BJA and foregoing some profit that it could get in the open market, but BJA is saving for the same reason. Alternatively, if BJA were to buy in the open market, BJT could be free to produce whatever, but from the BJA shareholder perspective that might be suboptimal. BJT could even opt to sell airplane tires in the open market, but that might result in a situation that has a comparable payoff from the BJA holding company perspective (vs. BJT selling to BJA at a discount).

In this way BJA is benefitting from economies of scope, by increasing efficiencies and controlling another part of the production process that would otherwise need to be outsourced.

### Examiner Report

Candidates generally performed well on this question. To receive full marks, candidates needed to state three support statements.
