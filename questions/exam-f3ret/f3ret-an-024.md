---
id: "f3ret-an-024"
exam: "Exam F3RET"
topic: "Margin for Adverse Deviations"
learning_objective: "Pension plan de-risking"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Margin+for+Adverse+Deviations
  - Concepts/Retirement+Plan
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:71485f00f98444ed402734a0b5e78f46efe75519aaa03db1f4e949f4f7077af8
  sources:
    - "CIA, Standards of Practice (April 2026), paragraph 3230.01, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-024.md
---

A pension plan has best estimate going concern liabilities of \$400 million with a duration of 13. The administrator wants a margin of 6.5% of liabilities. The actuary can include it in one of two ways:

- **Implicit:** lower the discount rate below the best estimate.
- **Explicit:** keep the best estimate rate and add a separate amount.

## Part a (1.5 points)

Calculate the reduction in the discount rate that gives the same margin, in percentage points. Use duration alone.

### Answer

0.5

### Explanation

A margin of 6.5% is ${}0.065 \times 400 = \$26$ million. The liabilities change by the duration times the change in the rate, so the reduction is ${}6.5\%/13 = \mathbf{0.5}$ percentage points.

## Part b (2.5 points)

Compare the two methods for a reader of the actuarial report and for the plan as its members get older.

### Explanation

- **The reader** sees an explicit margin as one line. An implicit margin is hidden in the liabilities unless the report says how much the rate was lowered. Two plans with different margins then look as if they had different benefits.
- **As the members get older**, the duration falls, so a reduction of 0.5 points gives a smaller margin. At a duration of 8 it would be about 4%. An explicit 6.5% stays at 6.5% until someone changes it.
- **Over time**, a margin that isn't needed is released as a gain under both methods. With an implicit margin, it appears as investment returns above the discount rate, and it can be mistaken for good management.

## Part c (2 points)

The sponsor says, "With a margin in place, the plan has been de-risked." Assess the statement.

### Explanation

Points to make:

- A margin changes how much money is collected and when. It doesn't change the assets, the benefits or the members' lifespans.
- It makes a deficit less likely and leaves the size of the swings the same.
- Actual changes to risk are in the investments, the plan design or a transfer to an insurer.

**Sample answer.** The statement is only partly right. With the margin, the plan should build up more assets than it expects to need, so bad experience is less likely to end in a deficit. The members' benefits are safer. The funded ratio will still move by as much when share prices or interest rates change, because the plan holds the same assets and owes the same pensions. If the sponsor wants smaller swings, it has to change the asset mix, buy annuities or change future benefits.

Source: Actuarial Notes, *Margin for Adverse Deviations*; Canadian Institute of Actuaries, *Standards of Practice*, paragraph 3230.01, https://www.cia-ica.ca/publications/226011e/
