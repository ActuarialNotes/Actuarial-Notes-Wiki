---
id: "f2pc-an-102"
exam: "Exam F2PC"
topic: "Machine Learning"
learning_objective: "Estimation of unpaid claims – advanced topics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Machine+Learning
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:507a69e725487677506dbda939ce970e7b9aa41f694f37a1c2d9b8d9c5bd925b
  sources:
    - "Taylor, Loss Reserving Models: Granular and Machine Learning Forms (Risks 7(3) 82, 2019), pp. 10 and 13-15, sha256:8d7e799286ab940cff7acf8645f110ea77e0da148b4b4c3636418751077c89f6 — https://www.mdpi.com/2227-9091/7/3/82/pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-102.md
---

You are the appointed actuary of a mid-sized Canadian P&C insurer. The claims vice-president wants to replace the chain ladder method with a neural network trained on individual claim records. The records hold accident, report, payment and closing dates, every payment, and every change in the case estimate.

The proposal covers two lines:

- **Collision.** Settlement is fast, development has been stable for ten years, and the chain ladder residuals show no pattern.
- **Bodily injury.** A legislative change took effect two years ago. Claims are now settling faster, and severity has been rising by more than general inflation, at a rate that varies with the time to settlement.

## Part a (2 points)

Describe two advantages that a machine-learning model of individual claims could offer over the chain ladder method for bodily injury.

### Explanation

Any two of these, tied to the line:

- **It can find effects that a triangle hides.** Accident-year totals blend claims from before and after the legislative change, and claims settled early and late. A model with accident date, closing date and claim features can pick up a change in level, and inflation that differs by time to settlement. Taylor (2019, p. 10) describes a neural network fitted to about 60,000 auto bodily injury claims that did both.
- **It uses the history of each claim.** A claim that has just had a large payment is less likely to have another, and a case estimate that has already risen tenfold rarely does so again. Aggregate methods lose this.
- **It gives an estimate for each claim.** That can support case reserves, early identification of claims likely to become large, and allocation of cost to business units.
- **It needs less manual model building.** The algorithm searches for the form of the relationship, so the actuary doesn't have to specify every interaction.

## Part b (1.5 points)

Describe two challenges the insurer would face in relying on the model for bodily injury.

### Explanation

Any two of these:

- **Explaining the result.** A neural network doesn't show plainly which feature moved an estimate. The appointed actuary has to explain the estimate to management, the auditor and the regulator.
- **Correcting it.** If the model fits badly for one group of claims, there is no single parameter to adjust.
- **Projecting the future.** The network can fit past inflation well and still extrapolate it badly, and the past rate is hard to read out of the model.
- **Overfitting and data.** It has many parameters. Two years of claims since the legislative change may be too few, and the model must be tested on claims it wasn't trained on.

Taylor covers these points at pp. 10–15.

## Part c (1.5 points)

Recommend an approach for each line.

### Explanation

**Sample answer.**

- **Collision: keep the chain ladder method.** Its assumptions hold, and when they do, more detailed data add little to the accuracy of the total. It is cheap, easy to explain and easy to check.
- **Bodily injury: run the individual model beside the current methods for now.** This is the line where chain ladder assumptions have failed, so the model has something to add. Compare its predictions with actual payments for several quarters. Use its findings, such as the size of the legislative effect, to adjust the aggregate methods. Rely on it for the booked estimate only after it has been validated and the results can be explained.

Another recommendation can earn full credit if it treats the two lines separately and rests on whether the chain ladder assumptions hold.
