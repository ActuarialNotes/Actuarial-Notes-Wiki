---
id: "f2ret-an-024"
exam: "Exam F2RET"
topic: "Proxy Circular"
learning_objective: "Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Proxy+Circular
  - Concepts/Executive+Compensation
  - Concepts/Defined+Benefit+Obligation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c19f412ca9503636c74ec53d49ecca065f602ae80bed4c28cdaa1e740a1ebba2
  sources:
    - "Form 51-102F6, Statement of Executive Compensation, consolidation to June 30, 2015, section 5.1(6) and (7), sha256:5e58346dcd3b55f3cbc6da56ab7f9ef3afe1b93b5168fd2ccff7de8e8909c1a8 — https://www.osc.ca/sites/default/files/2020-09/rule_20150630_51-102f6_unofficial-consolidation.pdf"
    - "Alberta Securities Commission, instrument page for National Instrument 51-102, which lists the June 30, 2015 consolidation of Form 51-102F6 as current, form sha256:51193327ece73643650de1f2e87a042c1214b8dc76b376145bcfda6b0057d0fe — https://asc.ca/securities-law-and-policy/regulatory-instruments/51-102"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-024.md
---

You prepare the pension figures for a chief executive in a company's proxy circular. Amounts are in \$ thousands.

| Item | Amount |
| :--- | ---: |
| Obligation at the start of the year | 5,180 |
| Service cost, including his own contributions of 24 | 196 |
| Interest on the obligation | 254 |
| Pay increase larger than assumed | 145 |
| Plan change: a higher pension for past service | 310 |
| Fall in the discount rate | 420 |
| New mortality table | -65 |

No benefits were paid.

## Part a (3 points)

Calculate the compensatory change.

### Answer

627

### Explanation

It includes the service cost less his own contributions, the effect of pay that differed from the estimate, and the plan change:

$$(196 - 24) + 145 + 310 = 627$$

## Part b (3 points)

Calculate the non-compensatory change and the obligation at the end of the year.

### Answer

- Non-compensatory change: 633
- Obligation at year-end: 6,440

### Explanation

- Non-compensatory: ${}254 + 24 + 420 - 65 = 633$. This is interest, his contributions and the changes in assumptions.
- Obligation: ${}5{,}180 + 627 + 633 = 6{,}440$.

## Part c (2 points)

The company contributed 700 to the plan for him during the year. A director asks why the summary compensation table doesn't show 700. Answer in two or three sentences.

### Explanation

**Sample answer**

*"The table shows what he earned, not what we paid into the fund. He earned \$627,000 of pension value from service, pay and the plan change. The \$700,000 is a funding decision, and part of it could make up for a shortfall from earlier years."*

Source: Canadian securities regulators, [Form 51-102F6](https://www.osc.ca/sites/default/files/2020-09/rule_20150630_51-102f6_unofficial-consolidation.pdf), consolidation to June 30, 2015, section 5.1; Actuarial Notes, *Proxy Circular*.
