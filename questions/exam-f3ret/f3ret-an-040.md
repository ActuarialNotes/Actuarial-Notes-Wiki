---
id: "f3ret-an-040"
exam: "Exam F3RET"
topic: "Data Issues"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Data+Issues
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:f8cabb42daff76a8d24d42a58664df672ad9da9f694c4f6b231ac4dc459d4bf1
  sources:
    - "Gyourko, Real Estate Returns in Public and Private Markets (Wharton Zell/Lurie Real Estate Center), PDF pp. 4-7, sha256:a16b253807b239bd6485eee1aaad2cb23f2b071153c23706c6982851eb03bf2d — https://realestate.wharton.upenn.edu/wp-content/uploads/2017/03/470.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-040.md
---

A pension fund's risk model needs the volatility of private real estate. The fund's own buildings are appraised once a year, and their recorded values have a volatility of 4% a year over ten years. Listed companies that own similar buildings have had a volatility of 17%.

Which choice is best for the model?

- A) A figure between them, correcting one for smoothing and the other for debt
- B) The 4%, because it comes from the buildings that the fund actually owns
- C) The 17%, because prices set in a market contain no errors
- D) The average of 4% and 17%, because it uses both sources and favours neither

## Explanation

The answer is **A**. Each source has a known bias. An appraisal leans on the last appraisal and on past sales, so it moves less than the price a buyer would pay. Listed companies borrow, which makes their shares swing more than the buildings do. Correcting each one should bring the two estimates closer together.

**Why not the others**

- **B** would make real estate look almost as safe as short-term bonds, and the model would recommend too much of it.
- **C** replaces one bias with another. The market prices are accurate, but they are prices of something else: buildings financed partly with debt.
- **D** gives a figure in the same region by chance. Averaging two biased figures doesn't correct either bias.

Source: Actuarial Notes, *Data Issues*.
