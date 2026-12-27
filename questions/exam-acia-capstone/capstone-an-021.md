---
id: "capstone-an-021"
exam: "Exam ACIA-CAPSTONE"
topic: "Business Case"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Business+Case
  - Concepts/Actuarial+Communication
  - Concepts/Predictive+Accuracy
answer: "D"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:e02eb10d0086b26dae64cf20ff1484490712decafccc1fe5d942369340b3b345
  sources:
    - "CAS, Communication Skills for Actuaries (2023), sha256:61699dc7e0c593da6fc8e3dd4d6c03e647fc09bf186713ab36454dfe9c122e58 — https://www.casact.org/sites/default/files/2023-07/Communication_Skills_for_Actuaries.pdf"
    - "UK and Welsh Governments, Guidance on Developing Business Cases (2026), sha256:d32441753d216b4bcfdd513aa954dcfed96f138e030f53244cfe8eb89d1741b5 — https://assets.publishing.service.gov.uk/media/6a4390675b6406df58c14006/Guidance_on_Developing_Business_Cases.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-021.md
---

An actuary recommends replacing an insurer's lapse model with a new one. The chief operating officer will decide and asks for the case on one page. Which paragraph justifies the recommendation best?

- A) The new model is a boosted tree with 2,000 trees and a shrinkage of 0.01. It was tuned by ten-fold cross-validation on four years of data, and its AUROC on the holdout sample is 0.81.
- B) The new model is more accurate than the current one, uses the latest methods and has been well received by the analytics team. It should be adopted as soon as possible.
- C) The new model would save \$400,000 a year. No other option was considered, because the saving is well above the cost of \$250,000.
- D) Within the budget of 5,000 calls, the new model would reach about 300 more customers who are about to leave. It costs \$250,000 and pays for itself within a year if one in four of them stays.
- E) The new model ranks customers better than the current one in every test. The technical appendix gives the results of the tests, from which the financial effect on the business can be worked out.

## Explanation

A decision-maker needs to know what the change does for the business compared with the current position, what it costs, and what the result depends on. Paragraph **D** gives all of these in terms of calls, customers and dollars, and names the assumption that matters most. The answer is **D**.

**Why not the others**

- **A** describes how the model was built and how it scored. The reader can't tell from it what would change in the business.
- **B** gives opinions with no figure for the benefit or the cost.
- **C** gives a saving with no basis for it, and says that no alternative was compared. A saving above the cost doesn't show that this is the best option.
- **E** leaves the reader to work out the financial effect, which is the case the actuary was asked to make.
