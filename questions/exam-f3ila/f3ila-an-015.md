---
id: "f3ila-an-015"
exam: "Exam F3ILA"
topic: "Risk Reporting"
learning_objective: "ERM concept, framework, and process"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Risk+Reporting
  - Concepts/Risk+Tolerance
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:dd549c4b1d5293d18ac3096680a20d8ad4a9b01604702046d6d1d82722ebd0dc
  sources:
    - "CIA, Risk Appetite (November 2021), sections 5.2, 6.3, sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-015.md
---

A life insurer's board has approved this tolerance: "The chance that a year's losses exceed 15% of capital is at most 1%." The board's risk committee wants one line in each quarterly report on whether the insurer is within it.

Which line serves the committee best?

- A) "The insurer made a profit in each of the last 12 quarters, and no quarter's loss has ever come near 15% of capital."
- B) "Losses exceeded with 1% probability: 13.2% of capital, against 11.0% last quarter. Expected after the planned annuity sales: 14.6%."
- C) "The model gives a 99% value at risk of \$412.6 million with 50,000 scenarios, a standard error of \$3.1 million and a new random seed."
- D) "All business units confirm that they manage their risks prudently and within the spirit of the board's tolerance."

## Explanation

The tolerance is stated as a share of capital at a 1% probability. Line B uses the same measure, shows the direction it is moving in, and looks ahead: planned sales would take the insurer close to the 15%. The committee can act on that. The answer is **B**.

Source: CIA, *Risk Appetite* practice resource document (November 2021), sections 5.2 and 6.3.

**Why not the others**

- **A** — Past results say little about a loss that is expected once in 100 years, and the line isn't measured against the tolerance.
- **C** — The figure isn't compared with capital, so the reader can't tell whether the tolerance is met. The detail on scenarios belongs in the model's documentation.
- **D** — There is no measure, so nothing can be checked.
