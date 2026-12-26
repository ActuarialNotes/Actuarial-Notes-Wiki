---
id: "f2ila-an-005"
exam: "Exam F2ILA"
topic: "Claims Handling"
learning_objective: "Data"
difficulty: medium
type: multiple-select
bloom: apply
wiki_link:
  - Concepts/Claims+Handling
  - Concepts/Data+Validation
answer: "B, C"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:417486ba2e5429eabf6276cc7c337fd7a279bd5fe0ed154e70f6a6fe3bba2457
  sources:
    - "CIA Standards of Practice, April 2026, subsection 1440, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-005.md
---

You are validating the death claims file for a mortality study of individual life policies. Policies are issued to lives aged 18 to 75. Which records need to be sent back to the claims department? Select every option that applies.

- A) A claim with a date of death three weeks before the date the insurer was notified
- B) A claim whose date of death is before the policy's issue date
- C) Two paid claims with the same policy number, insured and date of death, each for the full sum insured
- D) A claim for a life aged 83 at death on a policy issued at age 61
- E) A claim approved for less than the sum insured, with a policy loan recorded for the difference

## Explanation

The answer is **B and C**.

**B** is impossible for a valid claim, so at least one date is wrong or the claim belongs to another policy.

**C** looks like one death entered twice. Counting both would double the claim in the study.

**A** is an ordinary delay in reporting. The study uses the date of death to place the claim in the right year.

**D** is consistent. The limits of 18 and 75 apply to the age at issue, and the insured died about 22 years later.

**E** is explained by the loan, which is deducted from the amount paid. For the study, the death benefit before the deduction is the figure to use.

Source: Actuarial Notes, *Data Validation*, *Claims Handling* and *Experience Study*.
