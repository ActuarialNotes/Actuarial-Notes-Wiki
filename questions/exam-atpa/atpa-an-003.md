---
id: "atpa-an-003"
exam: "Exam ATPA"
topic: "Data Ethics"
learning_objective: "Ethical Foundations"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Data+Ethics
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:31e4976f11ce7f62ad02010437700b2513750158fa916c6dadf331f8f155444d
  sources:
    - "Office of the Privacy Commissioner of Canada, PIPEDA fair information principles, Principles 2, 3, 4 and 5, sha256:ff5b8e128ac150661050eacc824f51e51dc8627eb2f6cfcf36dfd09874be163f — https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/"
    - "DrivenData, Deon data science ethics checklist, items A.1 Informed consent and A.3 Limit PII exposure, sha256:d1d2681923bba6f52c2900bae79d61e4ebe1a5ae8c1d19274b69a915277e4631 — https://raw.githubusercontent.com/drivendataorg/deon/main/deon/assets/checklist.yml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-atpa/atpa-an-003.md
---

An insurer's claims app records the phone's location and photos of the damage when a policyholder reports a claim. Policyholders agreed to this collection in order to have their claims handled. The pricing team now proposes to use the full location history from the app as a rating variable at renewal, and legal counsel confirms that the use is permitted by law.

Which course of action is most consistent with data ethics principles?

- A) Proceed, because counsel has confirmed the use is lawful and the law sets the standard.
- B) Proceed after removing every protected characteristic from the data set.
- C) Abandon the proposal, because claims data may never be used for any purpose but claims.
- D) Tell policyholders about the new use, seek their agreement, and keep only the location fields the variable needs.
- E) Proceed, because policyholders consented to the data collection when they filed their claims.

## Explanation

Consent is tied to a purpose. Agreement to collection for claims handling does not automatically cover pricing, so the insurer should tell policyholders what will be used and for what, and seek their agreement. The privacy principle also limits the data to what the stated purpose needs, so a full location history is cut down to the fields the rating variable actually uses. The answer is **D**.

**Why not the others**

- **A** treats the law as the whole test. Law sets the minimum, and a use can be legal and still violate consent or transparency.
- **B** addresses fairness but not consent or data minimisation, and removing protected characteristics does not stop a variable such as location from acting as a proxy for them.
- **C** overstates the principle. Reuse is possible when people know about it and agree to it.
- **E** assumes consent given for one purpose carries over to another. Consent for claims handling does not automatically cover pricing.
