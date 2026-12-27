---
id: "cas6u-an-073"
exam: "Exam 6U"
topic: "Litigation Costs"
learning_objective: "United States Laws and Regulations"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Litigation+Costs
  - Concepts/Schedule+P
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-2012fb
  content_hash: sha256:b90e5126aec6cf1a9c009d18184f33ed501220f46e167d127cd1dc65cb792ce6
  sources:
    - "NAIC SSAP No. 55 paras 3 to 6, reproduced in American Academy of Actuaries, COPLFR Practice Note 2025, Appendix IV, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6u/cas6u-an-073.md
---

An insurer defended its policyholder in a bodily injury suit, and later disputed whether the policy applied. Its payments on the file, in thousands of dollars, were:

| Payment | Amount |
| --- | ---: |
| Settlement paid to the injured claimant | 640 |
| Salary cost of staff counsel who defended the policyholder | 85 |
| Engineering expert hired for the defense | 35 |
| Independent adjuster's fee | 12 |
| Outside counsel in a suit against the policyholder over coverage | 60 |
| Counsel defending the policyholder's bad-faith suit against the insurer | 45 |
| Judgment in the bad-faith suit (no punitive damages) | 150 |

## Part a (2 points)

Calculate the insurer's paid loss, paid defense and cost containment (DCC) expense, and paid adjusting and other (AO) expense under SSAP No. 55.

### Explanation

**Sample answer**

| Class | Payments | Total |
| --- | --- | ---: |
| Loss | Settlement 640, bad-faith judgment 150 | **790** |
| DCC | Staff counsel 85, expert 35 | **120** |
| AO | Adjuster 12, coverage counsel 60, bad-faith defense 45 | **117** |

- DCC covers defense costs whether the lawyers are internal or external, so staff counsel counts.
- Fees to determine coverage are AO, including those of a suit against the policyholder.
- Losses from bad-faith claims are included in losses. The cost of defending the bad-faith suit is AO.

The three classes add to 1,027, the total of the payments.

## Part b (1 point)

The claims department coded all legal fees as DCC. Calculate the resulting error in paid DCC, and describe its effect on the Schedule P paid loss and DCC triangle.

### Explanation

**Sample answer**

The coverage and bad-faith counsel fees were coded as DCC, so paid DCC is overstated by ${}60 + 45 = 105$ thousand and AO is understated by the same amount.

The triangle includes DCC and leaves out AO. Payments that don't belong in it are added at the ages when coverage disputes are paid. This inflates the later development factors, and with them the ultimate loss and DCC projected for newer accident years.

Source: SSAP No. 55, reproduced in the American Academy of Actuaries' [practice note on Statements of Actuarial Opinion](https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf) (2025), Appendix IV, paragraphs 4 and 6. The claim is invented.
