---
id: "cas6u-an-012"
exam: "Exam 6U"
topic: "Predictive Analytics"
learning_objective: "United States Laws and Regulations"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Predictive+Analytics
  - Concepts/Emerging+Regulatory+Issues
  - Concepts/Rate+Regulation
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-an1
  content_hash: sha256:08c06de0fc89692e9a1291e6e5a0efbebe0b127b006129ed63330c67e09bee0d
  sources:
    - "CAS Exam 6U Content Outline, Spring 2027, task A5, sha256:6995f76cfa66b096a1c183328f4411669ae2db43d2a8375a22ba28d46f8e00b0 — https://www.casact.org/sites/default/files/2026-03/Exam_6U_CO_2026_Fall.pdf"
    - "NAIC CASTF, Regulatory Review of Predictive Models (2020), pp.4-6, sha256:6ab0626a07f0adcdd9cb38d9ac31601bfeb3d2e289cb07e95695bafb481ca359 — https://content.naic.org/sites/default/files/inline-files/9-15%20CASTF%20-%20Predictive%20Model%20White%20Paper%209-09-2020_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6u/cas6u-an-012.md
---

An insurer files a new personal auto rating plan based on a generalized linear model (GLM). The filing includes these results for two territories:

| Territory | Claims in the data | Modeled relativity | 95% confidence interval | Filed relativity |
| --- | ---: | ---: | --- | ---: |
| North | 9,400 | 1.10 | 1.07 to 1.13 | 1.10 |
| Harbor | 38 | 1.60 | 0.95 to 2.69 | 1.60 |

The insurer states that no credibility adjustment is needed, because the GLM already allows for the amount of data.

## Part a (1 point)

Evaluate the insurer's statement.

### Explanation

**Sample answer.** The statement is wrong. A GLM treats its data as fully credible, whatever the amount. The point estimate for Harbor doesn't show that it rests on only 38 claims. The uncertainty appears in the confidence interval, which is wide and includes 1.00. The data therefore doesn't show clearly that Harbor is worse than average.

## Part b (1 point)

Recommend what the regulator should ask the insurer to change or provide for each territory's relativity.

### Explanation

**Sample answer**

- North: the filed relativity matches the model, and the interval is narrow. No change is needed.
- Harbor: the insurer should justify the 1.60, or weight it with a complement of credibility such as the current relativity or that of a similar neighboring territory. It should also provide validation evidence for the rating plan, such as results on data that was not used to fit the model.

Validation evidence for the whole rating plan, and not just for the model, belongs in a complete filing.

## Part c (1 point)

The regulator's own staff has no one with experience of GLMs. The insurer says that its model is a trade secret and asks the regulator not to share it with anyone. Explain whether the state can use help from the NAIC in its review, and what the insurer should expect about confidentiality.

### Explanation

**Sample answer.** The state can use the NAIC's help. The confidential, proprietary and trade secret protections of the state's law continue to apply when the NAIC or another third party joins the review. The regulator must follow that law, and the state keeps its authority over the rates. The insurer can't assume that the whole filing will stay private, because a rate filing might become part of the public record. It should check what the state's law protects before it files.

Source: [Regulatory Review of Predictive Models](https://content.naic.org/sites/default/files/inline-files/9-15%20CASTF%20-%20Predictive%20Model%20White%20Paper%209-09-2020_1.pdf) (NAIC Casualty Actuarial and Statistical Task Force, 2020), the section on the credibility of GLM output (page 4) and Sections IV and VI to VIII. The insurer and its figures are invented.
