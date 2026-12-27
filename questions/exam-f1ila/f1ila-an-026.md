---
id: "f1ila-an-026"
exam: "Exam F1ILA"
topic: "Data Validation"
learning_objective: "Data"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Data+Validation
  - Concepts/Data+Quality
  - Concepts/Reserve
  - Concepts/Professional+Responsibilities+of+the+Actuary
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:426d9fe5982c62a1de203189ca21e8cf5fb924de5caa8b025e3aa4a6bfa3eb3a
  sources:
    - "CIA, Standards of Practice (April 1, 2026), subsection 1240 and subsection 1440, paragraphs .08 and .10 to .14, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-026.md
---

An insurer moved its universal life policies to a new administration system in the autumn. The actuary checks the year-end valuation file against the movements of the year:

| | Policies |
| :--- | ---: |
| In force at the last valuation | 84,200 |
| New policies issued | 6,150 |
| Reinstatements | 95 |
| Deaths | 240 |
| Lapses and surrenders | 4,310 |
| Records in this year's valuation file | 85,420 |

## Part a (1 point)

Calculate the number of policies by which the file falls short of the expected count.

### Answer
475

### Explanation

The expected count is

$$
84{,}200 + 6{,}150 + 95 - 240 - 4{,}310 = 85{,}895
$$

The file holds 85,420 records, which is **475** fewer.

## Part b (3 points)

The data team finds 495 policies issued in December that never reached the file. Evaluate whether this explains the difference. State what further tests you would run, with a reason for each.

### Explanation

A full answer sees that the count now differs the other way, and proposes tests aimed at that and at the change of system.

**Sample answer**

It doesn't. Adding 495 records gives 85,915, which is 20 more than expected. The first difference was a net figure that hid a second error of the opposite sign.

I would test for:

- **Duplicate policy numbers**, because the move may have created a second record for some policies.
- **Policies that ended in the year but are still in the file**, by matching the lists of deaths, lapses and surrenders to it.
- **Totals of account value and sum insured against the ledger**, because a count can agree when the amounts are wrong.
- **A random sample of policies traced to the old system and the contract**, to find fields that were converted wrongly, such as cost of insurance rates or a minimum interest guarantee.

## Part c (3 points)

The accounts are due in two days. The December policies can be added, but the other error can't be traced in time. Recommend what the actuary should do.

### Explanation

A full answer uses materiality, a documented estimate, and the reporting that the Standards require if a material doubt is left.

**Sample answer**

I would add the 495 policies, then size what is left. The 20 extra records are about 0.02% of the block. I would test the effect if all of them were the largest policies. If that isn't material to the users of the accounts, I would make an adjustment on a stated assumption, document it, and set a date for finding the cause.

If it could be material, or if the sample from the new system shows wrong amounts, the data may not be reliable. After trying to correct the data, I would consider a report with reservation, or decline to complete the work on that block. I would tell the chief financial officer and the auditor now, and would not wait for the deadline.

I would also ask for the movement check to be run every month, so that errors from the new system show up early.

Source: CIA, [*Standards of Practice*](https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005) (April 1, 2026), subsection 1240 and subsection 1440, paragraphs .08 and .10 to .14. The figures and tests are the solution's own.
