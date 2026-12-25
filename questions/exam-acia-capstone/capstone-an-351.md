---
id: "capstone-an-351"
exam: "Exam ACIA-CAPSTONE"
topic: "Decision Analysis"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Decision+Analysis
  - Concepts/Capital+Budgeting
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:517c39b68829e7b1ecc49a8ea91bb54467961fcc437372d71f7ffaf5a19cc79c
  sources:
    - "Damodaran, The Options to Expand and Abandon, chapter 29, sha256:ea865563046bfdec05707d80df81274963ee11fa1f38cd39f24f691d7d9555f1 — https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch29.pdf"
    - "Damodaran, Capital Budgeting under Uncertainty, sha256:b000d5e8fb2a8c8c2887e3be0037810f6583bfb88a9f3156f743d3262f135375 — https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-351.md
---

An insurer can spend \$52 million now to enter a new province. After one year it will know whether the entry has succeeded:

- With probability 0.6 the business will be worth \$80 million.
- With probability 0.4 it will be worth \$25 million. In that case the insurer could sell the licence and book of business to a rival for \$38 million, under an agreement signed today.

The cost of capital is 10%. Use it for every cash flow.

## Part a (3 points)

Use a decision tree to calculate the net present value of entering, without and with the right to sell.

### Answer
\$0.7 million without the right, \$5.5 million with it

### Explanation

Work back from the end of the tree. The square after a failure is a decision: keep \$25 million or sell for \$38 million.

- Without the right, the expected value in one year is ${}0.6(80) + 0.4(25) = \$58.0$ million. The net present value is ${}58.0/1.10 - 52 = \$0.7$ million.
- With it, the insurer sells after a failure, and the expected value is ${}0.6(80) + 0.4(38) = \$63.2$ million. The net present value is ${}63.2/1.10 - 52 = \$5.5$ million.

## Part b (2 points)

Name the real option in this project, state its value, and say what kind of financial option it resembles.

### Answer
An option to abandon, worth \$4.7 million, which resembles a put

### Explanation

- It is worth ${}5.5 - 0.7$, or more exactly ${}0.4(38 - 25)/1.10 = \$4.7$ million.
- It gives the right to sell the project for a fixed price, like a put on the project with a strike of \$38 million.

## Part c (2 points)

A colleague says that the second calculation overstates the value of the option because discounting at 10% isn't right for it. Discuss.

### Explanation

- The colleague is right that 10% is doubtful. The right to sell removes much of the downside, so the project with the option is less risky than the project without it. The option by itself is like a put, and its risk is different again.
- The cost of capital for the basic project isn't the right rate for either. Risk-neutral valuation avoids the problem by adjusting the probabilities and discounting at the risk-free rate.
- The size of the error isn't obvious, and it may go either way. The decision to enter doesn't depend on it here, since the net present value is above zero even with no option.

Source: Damodaran, *The Options to Expand and Abandon*, chapter 29 (https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch29.pdf); Damodaran, *Capital Budgeting under Uncertainty* (https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html); Actuarial Notes, *Decision Analysis* and *Capital Budgeting*.
