---
id: "capstone-an-356"
exam: "Exam ACIA-CAPSTONE"
topic: "Decision Analysis"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Decision+Analysis
  - Concepts/Capital+Budgeting
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:437e171f06181322a7b4493a8e6b2446f78b33eda8881664e5af26244d0b7f20
  sources:
    - "Damodaran, The Options to Expand and Abandon, chapter 29, sha256:ea865563046bfdec05707d80df81274963ee11fa1f38cd39f24f691d7d9555f1 — https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch29.pdf"
    - "Trick, Decision Trees, Carnegie Mellon University, sha256:ddfa54d01e811ab015420585fb068917bce1281834fa3b4b386eb6061e195a04 — https://mat.tepper.cmu.edu/classes/QUANT/NOTES/chap9/node4.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-356.md
---

A company can spend \$10 million today on a mine. In one year it will learn the size of the deposit. The deposit is large with probability 0.4, and the mine is then worth \$30 million. Otherwise the mine is worth \$3 million if the company runs it, or the company can sell the equipment for \$5 million. All values are present values. What is the expected net present value of the project, and how much of it comes from the right to sell the equipment?

- A) \$3.8 million, of which \$1.2 million comes from the right to sell
- B) \$5.0 million, of which \$1.2 million comes from the right to sell
- C) \$5.0 million, of which \$3.0 million comes from the right to sell
- D) \$5.8 million, of which \$2.0 million comes from the right to sell
- E) \$6.8 million, of which \$3.0 million comes from the right to sell

## Explanation

**B is correct.** In a decision tree, work back from the end. If the deposit is small, the company sells for 5, because 5 is more than 3. The project is worth ${}0.4(30) + 0.6(5) - 10 = 5.0$. Without the right to sell it is worth ${}0.4(30) + 0.6(3) - 10 = 3.8$, so the right adds 1.2.

**Why not the others:**

- **A**: This is the value of the project without the right to sell.
- **C**: The probability-weighted sale price, ${}0.6(5) = 3.0$, isn't the value of the right. The company gives up a mine worth \$3 million when it sells.
- **D**: The extra \$2 million is received only if the deposit is small, so it has to be weighted by 0.6.
- **E**: This adds the sale price to a mine that the company also keeps running. It has to choose one or the other.

Source: Damodaran, *The Options to Expand and Abandon*, chapter 29 (https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch29.pdf); Trick, *Decision Trees*, Carnegie Mellon University (https://mat.tepper.cmu.edu/classes/QUANT/NOTES/chap9/node4.html); Actuarial Notes, *Decision Analysis* and *Capital Budgeting*.
