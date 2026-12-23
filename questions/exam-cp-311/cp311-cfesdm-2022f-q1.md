---
id: "cp311-cfesdm-2022f-q1"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Change Management"
learning_objective: "Decision Modeling and Optimization"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Change+Management
  - Concepts/Management+Science
  - Concepts/Linear+Optimization
points: 15
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:89a9d5b55bd7c37347c80d3bea97b1df5ba2d8ea247d1cf038f051c773596159
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 36, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 62-67 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2022f-q1.md
---

Case Study, Fall 2022 [The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2022/spring/exams/fall-2022-exam-cfesdm-case-study.pdf)

Recall from "The Hard Side of Change Management":

DICE Score = D + (2 \* I) + ( 2 \* C1 ) + C2 + E

## Part a (2 points)

(i) Define each component of the DICE score formula.

(ii) Describe how a DICE framework is used.

### Explanation

Part (i)

D = Duration - time until the change program is completed if it has a short life span; if not short, the amount of time between reviews of milestones.

I = Integrity – the project team's performance integrity; that is, its ability to complete the initiative on time. That depends on members' skills and traits relative to the project's requirements.

C = Commitment – the commitment to change that top management (C1 – most influential executives) and employees affected by the change display (C2 - the people who must deal with the new system, processes, or ways of working).

E = Effort – the effort over and above the usual work that change initiative demands of employees.

Part (ii)

A DICE framework is used to monitor, assess, predict, and provide guidance to change management activities in an organization. Each project is given a DICE score based on the equation above:

- Scores from 1-14 are likely to be successful
- Scores of 15,16 are uncertain
- Scores 17 and above are likely to fail

### Examiner Report

Commentary listed underneath question component.

Most candidates did well on this question. Full marks were awarded for accurate description on each component of the DICE Framework for Part (i). In Part (ii), some candidates did not describe how DICE is used, instead just gave a range of score for the likelihood of success. This was only awarded partial points.

## Part b (3 points)

Information on Blue Jay Tire can be found in section 3 of the case study.

BJT wants to improve production at its worst-performing US plant. The plant employs 100 full-time employees and operates with 1 shift per day, and the plant has a local management team. BJT senior management sends a single individual from the head office to assess the situation and implement changes at the plant. The individual met with each manager to learn about operations at the plant and has decided that the team must implement four changes:

- Add a second shift to the plant.
- Split the current 100-person full-time workforce evenly between the two shifts.
- Hire 100 part-time workers, split evenly between the two shifts.
- Operate two shifts for the next six months so that production is doubled until a more permanent solution is found.

Describe what is being measured by each DICE score variable in the context of the above change.

### Explanation

Duration would measure how often reviews occur to evaluate the progress being made. Here, they would be measuring whether production has improved based on the changes they have made. If it will only be reviewed after 6 months, then a score of 3 points will be assigned.

Integrity is the quality of the senior leadership and the competency of the associates. Adding another 100 part-time workers may not signal a high level of competence and it is not clear whether the local management team is well respected. Therefore, assign 3 points for this.

C1 would measure how BJT management are showing their commitment to the change, through their words and actions. C2 would measure how eager the plant employees - managers and workers - are to the change – whether they are excited to improve production at their plant or simply willing to do as told.

Effort would measure how much additional effort is required to achieve the change. These changes require significant effort – hiring, training, and managing new part-time workers will require significant time, and operating two shifts is effectively doubling the effort compared to current levels. Assign 2 points

### Examiner Report

Most candidates did well on this section. They were able to describe and the variables to specific examples in the case study to support their points. Simply assigning scores to variables was not enough for a full mark.

## Part c (1 point)

Explain how the DICE score formula would differ if the above shift changes were enacted entirely by the US plant's local management.

### Explanation

The commitment would change from C1 being BJT management to local plant management, and C2 would be the workers only and increase the overall commitment level (or lower score), as local plant management would likely do a better job at explaining how these changes will address the production issues leading to higher employee buy-in. Other variables would stay the same.

### Examiner Report

Most candidates did not do well on this part and failed to identify the changes on the formula or justify their argument. Partial marks were awarded for reasonable suggestions if the answer is consistent with the previous section.

## Part d (3 points)

You determine that the "E" in the DICE score does not have a linear relationship with its underlying factors. You recommend a non-linear equation for "E":

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2022f-q1-1.png)

Where:

- N is the number of employees.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2022f-q1-2.png)

Interpret the relationship between the DICE variable E and each of the components of the proposed formula.

### Explanation

- N – keeping all other variables constant, a higher value N would increase both the nominator and the denominator so the impact would be uncertain.
- S – keeping all other variables constant, a higher value of $S_{i}$ would increase the numerator and decrease the value of E. Higher salary suggests less effort needed and leads to a better score.
- Q – keeping all other variables constant, a higher value of $Q_{i}$ would increase the numerator and decrease the value of E. Better job proficiency suggests less effort needed and leads to a better score.
- T – keeping all other variables constant, a higher value of $T_{\mathrm{ij}}$ would increase the numerator and decrease the value of E. Better collaboration and teamwork between colleagues suggests less effort needed and leads to a better score.

### Examiner Report

Most candidates were able to interpret the three variables (N, S and Q) correctly, however many of them failed to interpret the N variable.

## Part e (3 points)

Employee 1 has resigned. BJT will be able to retain Employee 1 with a higher salary, but this will reduce the teamwork score between Employee 1 and other employees. BJT senior management has stated that it is not acceptable for the E score to be negatively impacted by more than 10%. You have been asked to assist with negotiating Employee 1's retention.

(i) Describe the objective of negotiating Employee 1's retention in terms of a linear program. Justify your answer.

(ii) Describe three relevant constraints that would apply when negotiating Employee 1's retention.

### Explanation

Part (i)

The objective is to maximize $S_{1}$ within the constraints. In other words, increase Employee 1's salary enough to retain him, but not to the point where the E score is negatively impacted by more than 10%.

Part (ii)

1- The E\_new &lt;= 1.1 x E\_old: BJT cannot increase the salary to the point where the teamwork score is decreased and the overall net impact on the score is greater than 10%.

2- Minimum $S_{1}$ to retain the employee: there will be a minimum salary amount that the employee would be willing to accept to stay with the company.

3- Salary budget: BJT would typically have a company-wide budget for salaries or salary bands based on seniority levels and this would be a natural constraint.

### Examiner Report

Most candidates struggled to clearly articulate the objective of the negotiations in part i and provide all three constraints in part ii.

## Part f (3 points)

Describe how C1 and C2 may exhibit non-linearity. Justify your answer.

### Explanation

Senior leadership and employees may have different goals and motivators as well as different levels of influence on a given change project.

C1 represents the commitment from the senior management which revolves around the dynamic between the senior executives. Senior managers could have different priorities or biases towards different projects. Their self-agenda within the company may determine their commitment level - they could be more committed to a project if they feel it would serve their self-interest and that could have an amplified impact on the result of the project and vice versa. This would exhibit a non-linearity shortcoming in the DICE formula.

Whereas, C2 measures the commitment of the employees being impacted by the change and this could be a function of how enthusiastic and empowered employees feel in the change agenda. Employees could be impacted disproportionately by the change in their job scopes and this could result in varying commitment levels. They could have an amplified impact on the project which may exhibit a non-linearity shortcoming in the DICE formulae.

### Examiner Report

Most candidates failed to address non-linearity from each C1 and C2 perspectives, and they only got full marks if they justified their responses with relevant examples.
