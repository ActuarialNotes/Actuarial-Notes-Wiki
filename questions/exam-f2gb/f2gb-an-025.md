---
id: "f2gb-an-025"
exam: "Exam F2GB"
topic: "Predictive Analytics"
learning_objective: "Credibility"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Predictive+Analytics
  - Concepts/Credibility
answer: "D"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:0bb187c065e42dadb960a28a291a18f31c835a69e8a4801f63e4e40b554978b6
  sources:
    - "CIA, predictive analytic models for group disability terminations, May 2019 (219060e), sha256:f8463b029a5b910b200f196746fd57a1834303d015966c2e0750b5c3d075089d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35541&fid=15489"
    - "CIA, study note, Experience rating on group health insurance, credibility section, sha256:02758169109e63be01326d0337546440590674cea12ec953e2cadaa3f848ac12 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36313&fid=17207"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-025.md
---

An insurer fits a model to 6,000 disability claims. For one industry it gives a factor of 1.90 to the rate at which claims end, although that industry has only 14 claims. Similar industries have factors near 1.05.

What is the best treatment of this factor?

- A) Use 1.90, because the model has already allowed for all the other variables.
- B) Use the average of 1.90 and 1.05, so that each source has equal weight.
- C) Remove industry from the model, because one of its factors is unreliable.
- D) Move it most of the way toward the similar industries' 1.05.
- E) Leave out the 14 claims and refit the model, so that they don't distort it.

## Explanation

Fourteen claims carry little credibility, so the factor should rest mostly on what is known from similar industries. The answer is **D**.

**Why not the others**

- **A** confuses holding other variables constant with having enough data. The model still estimates this factor from 14 claims.
- **B** gives 14 claims half the weight, with no support for it.
- **C** throws away the factors of industries with many claims.
- **E** leaves the insurer with no factor for the industry, and drops real data because they are few.

Source: Actuarial Notes, *Credibility* and *Predictive Analytics*. The figures are invented for the question.
