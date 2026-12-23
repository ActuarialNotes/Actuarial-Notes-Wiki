---
id: "cp311-cfesdm-2021f-q2"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Linear Optimization"
learning_objective: "Decision Modeling and Optimization"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Linear+Optimization
  - Concepts/Business+Strategy
  - Concepts/External+Environment
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f7dc885e96f9974fd5b59d71e42696bfd30eed09a5ccd67a34e767f284e233f6
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 57, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 93-97 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2021f-q2.md
---

Case Study Fall 2021:

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cp-311/2026-fall-cp-311-case-study.pdf) covers the same companies, but its figures may differ.

BJA management determines that in the event of a pandemic intercontinental flights would be stopped and they would focus only on domestic and continental routes. There would be only 50 flights possible per day. Instead of minimizing the standard deviation of viral outbreaks on these flights, BJA management would like to maximize the expected profit margin per flight. BJA management determines they can tolerate a possibility of viral outbreaks on these flights to have a standard deviation of at most 0.9.

> [!note] Editor's note
> The SOA's print leaves out figures its answer uses. The chance of an outbreak on a flight is 1% for domestic flights and 3% for continental flights. The profit margin is 10% without an outbreak and -40% with one for domestic flights, and 15% and -60% for continental flights. The "part (c)" named in part b is part a here.

## Part a (4 points)

State the objective function and constraint functions.

### Explanation

Let D and C be the number of domestic and international (continental) flights respectively.

Objection function:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2021f-q2-1.png)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2021f-q2-2.png)

Constraints:

D+C = 50

D, C >= 0

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2021f-q2-3.png)

### Examiner Report

Commentary listed underneath question component.

Many candidates failed to consider the denominator in the objection function and only received partial marks for this question.

## Part b (4 points)

For the optimization problem defined in part (c):

(i) Calculate the optimal solution. Show your work.

(ii) Critique BJA management's assumptions under the current model.

(iii) Explain the implications of Reputational Risk and how it relates to the current model.

### Explanation

(i) Plotting the constraints and the objective function from part (c), we see that the optimal solution lies where the variance constraint and the sum constraint intercepts, where D= 34 and C=16.

The objective function at the maximum is equal to 10.54%.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2021f-q2-4.png)

(ii) There are a few issues with BJA management's assumptions. Assuming all flights are independent may not be appropriate. If the virus begins to spread in one region, adjacent regions, or other regions that are linked are more likely to become affected than completely unrelated regions. Management should consider that, especially considering that a lot of the routes might share destination stops. Further, personnel such as flight attendants, mechanics, and pilots might be used on more than one flight/route, which creates further dependence between them.

(iii) BJA management is not considering reputational risk at all in their current model. If an outbreak occurs on one of their flights, it is highly likely that profitability could be impacted across the organization, as the organization is viewed as a collective. So management should consider the company-wide implications of reputational damage occurring from even a single instance of a viral outbreak occurring on one of their flights.

### Examiner Report

Many candidates struggled with part (i) as they could not arrive at a reasonable solution. Parts (ii) and (iii) were well done.

## Part c (2 points)

Recommend two ways to improve the model. Justify your answer.

### Explanation

Consider correlation between prior flight's possibility of outbreak to subsequent flight's outbreaks. As mentioned in previous statements, BJA's model assumes independence of outbreaks between each flight. BJA should adapt a negative binomial instead of current binomial model which ignores interdependence. BJA should add an additional constraint around reputational risk to the model in the form of estimated financial impacts due to bad reputation causing reduction in number of customers. This helps reflect and adjust profit margins based on the risks BJA bears for these situations.

### Examiner Report

Connecting the solution with answers from c(ii) and c(iii) were required for full marks.

## Part d (3 points)

It is expected that passenger traffic across the industry will be reduced by 99% during a pandemic. BJA is considering using Code Sharing as a response.

(i) Identify the type of strategic alliance that best describes code sharing. Justify your answer.

(ii) Recommend a specific action to help manage competitive risks in the type of alliance identified in (i). Justify your answer.

(iii) Explain whether using code sharing is a valid strategic response to a 99% drop in passenger traffic.

### Explanation

(i) This is a Horizontal Complimentary Strategic Alliance. Firms are sharing planes (resources) at the same stage of the value chain.

(ii) BJA and its partner(s) should clearly identify and document the logistics of the alliance, for example, which routes will each partner take, which fleets will be used, etc. In the code sharing agreement, BJA should clearly outline responsibilities of all of the airlines.

(iii) No. Code sharing would minimize cost while allowing BJA to offer service to passengers. Complimentary Strategic Alliances are often used in response to rivals/competition. A drop in traffic due to the pandemic is likely a temporary change in the external environment that will not be sustained, thus it is not the right reason to use this strategy.

### Examiner Report

For (ii), Candidate responses must be based on the reading, citing risks applicable to the material and a valid approach to managing the risk. For (iii), candidates must conclude "No" to receive the full credits.
