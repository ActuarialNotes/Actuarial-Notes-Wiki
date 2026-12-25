---
id: "capstone-an-101"
exam: "Exam ACIA-CAPSTONE"
topic: "Sinking Fund"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Sinking+Fund
  - Concepts/Amortization+Schedule
points: 10
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:959bfcbd0966f50d68de92eef4b2063efe5071da7561221e9fce8246f4bd91fa
  sources: []
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-101.md
---

A company borrows \$80,000 for 8 years at an annual effective rate of 6%. It pays the lender interest at the end of each year and makes level deposits, also at the end of each year, into a sinking fund that earns 4%. The fund repays the loan after 8 years.

## Part a (2 points)

Calculate the company's total payment each year, in dollars to two decimal places.

### Answer

13482.23

### Explanation

- Interest is ${}0.06 \times 80{,}000 = 4{,}800.00$.
- The deposit is ${}80{,}000 / s_{\overline{8}|0.04} = 80{,}000/9.214226 = 8{,}682.23$.
- The total is ${}4{,}800.00 + 8{,}682.23 = 13{,}482.23$.

## Part b (2 points)

Calculate the net balance of the loan just after the third deposit, in dollars to two decimal places.

### Answer

52897.56

### Explanation

- The fund holds ${}8{,}682.23 \times s_{\overline{3}|0.04} = 8{,}682.23 \times 3.1216 = 27{,}102.44$.
- The net balance is ${}80{,}000 - 27{,}102.44 = 52{,}897.56$.

## Part c (3 points)

Under the amortization method at 6%, the level payment on the same loan would be \$12,882.88. Compare the net interest in the fourth payment under the sinking fund with the interest in the fourth payment under the amortization schedule.

### Explanation

**Sample answer**

- *Sinking fund.* The fund earns ${}0.04 \times 27{,}102.44 = 1{,}084.10$ in year 4, so net interest is ${}4{,}800.00 - 1{,}084.10 = 3{,}715.90$.
- *Amortization.* The balance after three payments is ${}12{,}882.88 \times a_{\overline{5}|0.06} = 54{,}267.36$, so the interest is ${}0.06 \times 54{,}267.36 = 3{,}256.04$.
- Net interest is \$459.86 higher under the sinking fund, even though its net balance is lower. The amount already set aside earns 4%, while the same part of the loan still costs 6%.

## Part d (3 points)

The company's treasurer says, "The sinking fund is better, because after three years we owe less than under amortization." Assess this claim.

### Explanation

**Sample answer**

- The net balance is lower, at \$52,897.56 against \$54,267.36.
- The company has paid \$599.35 more each year to get there. Those extra payments, accumulated at 6%, are worth ${}599.35 \times s_{\overline{3}|0.06} = 1{,}908.09$, which is more than the gap of \$1,369.80.
- So the claim compares balances and leaves out the larger payments. With a fund rate below the loan rate, the sinking fund costs more overall. It could still be chosen for another reason, for example if the lender requires repayment in one amount.

Source: Finan, [*A Basic Course in the Theory of Interest and Derivatives Markets*](https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf), section 39, pp. 353 to 355, for the method. The figures are the solution's own.
