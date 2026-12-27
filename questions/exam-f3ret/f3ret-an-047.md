---
id: "f3ret-an-047"
exam: "Exam F3RET"
topic: "Rating Agency"
learning_objective: "Risk categories and risk identification"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Rating+Agency
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk3
  content_hash: sha256:bad7b757a653bc0ce440341882e991adc3ee0371f6e99fd2e180de5f46480322
  sources:
    - "CIA, Second Revision to Educational Note: Setting the Accounting Discount Rate Assumption for Pension and Post-employment Benefit Plans (December 2020), sections 2, 3 and 5, sha256:12b0446427564068f323022ae99bf37f14c86b40e35b3826b13e68ece8577cca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35779&fid=15959"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-047.md
---

A Canadian company values its pension plan for its financial statements with a discount rate based on Aa-rated corporate bonds. In this simplified example, the rate is the average yield of all the Aa-rated bonds with long terms.

| Bond | Yield |
| --- | ---: |
| 1 | 4.30% |
| 2 | 4.35% |
| 3 | 4.40% |
| 4 | 4.45% |
| 5 | 5.00% |

The plan's liability is \$600 million, with a duration of 14. Just before the year-end, a rating agency lowers bond 5 from Aa to A. No yield changes.

## Part a (2 points)

Calculate the discount rate before and after the downgrade, as percentages to three decimal places.

### Explanation

- **Before:** $(4.30 + 4.35 + 4.40 + 4.45 + 5.00)/5 = 4.500\%$
- **After:** $(4.30 + 4.35 + 4.40 + 4.45)/4 = 4.375\%$

Bond 5 has the highest yield, so the average falls when it leaves the list.

## Part b (1.5 points)

Use the duration to estimate the increase in the plan's liability, in \$ millions to one decimal place.

### Answer

10.5

### Explanation

The rate falls by 0.125 percentage points, so the increase is about ${}600 \times 14 \times 0.00125 = \mathbf{10.5}$.

The pensions haven't changed, and the plan doesn't need to own bond 5 for this to happen.

## Part c (2.5 points)

A second agency still rates bond 5 at Aa. The finance director wants to use that agency's rating this year, "because it gives the better number". Evaluate the proposal.

### Explanation

Points to make:

- Agencies can disagree. A rating is an opinion, so using the second agency isn't wrong in itself.
- The reason given is the result, and the choice changes the liability by \$10.5 million.
- The yield of 5.00% suggests that the market already sees more risk in bond 5 than in the others.

**Sample answer.** I wouldn't support the change for the reason given. Two agencies may rate the same bond differently, and a company can rely on either. It should have a rule for that, such as using the lower of the two ratings, and apply it every year. A change of agency in the year it helps would look like choosing the answer first. Bond 5 also yields 0.55 percentage points more than any other bond on the list, which suggests that investors don't see it as an Aa bond. I would tell the company which agencies the current rate relies on and show the liability both ways, \$600 million and about \$610.5 million. The company chooses the assumption, and its auditor will ask why the source changed.

Source: Actuarial Notes, *Rating Agency*; Canadian Institute of Actuaries, *Second Revision to Educational Note: Setting the Accounting Discount Rate Assumption for Pension and Post-employment Benefit Plans*, December 2020, sections 2 and 5, https://www.cia-ica.ca/publications/220174e/
