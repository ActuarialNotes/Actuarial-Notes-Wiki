---
id: "capstone-an-355"
exam: "Exam ACIA-CAPSTONE"
topic: "Decision Analysis"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Decision+Analysis
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:38f06ff2ce5af752f2da1c9c68d5f1c0188c2f4effb58ac2205a478a956f0c43
  sources:
    - "Trick, Decision Trees, Carnegie Mellon University, sha256:ddfa54d01e811ab015420585fb068917bce1281834fa3b4b386eb6061e195a04 — https://mat.tepper.cmu.edu/classes/QUANT/NOTES/chap9/node4.html"
    - "Gross, ECE 307 Lecture 15: Value of Information, University of Illinois, sha256:c381258989d23373cfb11389c3c7d620bf8ac0a0999dd136ef5e4a520063d57a — https://courses.engr.illinois.edu/ece307/sp2019/handouts/Lecture15.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-355.md
---

An insurer is deciding whether to build an online claims system. If customers accept it, it is worth \$18 million. If they don't, the insurer loses \$6 million. The probability of acceptance is 0.35. Not building is worth nothing. The insurer is neutral to risk.

## Part a (2 points)

Calculate the expected value of building now, and the most the insurer should pay for perfect information about acceptance.

### Answer
\$2.4 million; \$3.9 million

### Explanation

- Building now is worth ${}0.35(18) + 0.65(-6) = 2.4$, which is better than nothing.
- With perfect information the insurer builds only if customers will accept, for ${}0.35(18) = 6.3$.
- The information is worth ${}6.3 - 2.4 = 3.9$.

## Part b (4 points)

For \$1.5 million the insurer can first run a pilot. A pilot succeeds with probability 0.90 if customers would accept the system, and with probability 0.20 if they wouldn't. Use a decision tree to find the best strategy and its expected value.

### Answer
Run the pilot and build only if it succeeds; \$3.39 million

### Explanation

- The pilot succeeds with probability ${}0.35(0.90) + 0.65(0.20) = 0.315 + 0.130 = 0.445$.
- After a success, the probability of acceptance is ${}0.315/0.445 = 0.708$. Building is worth ${}0.708(18) - 0.292(6) = 10.99$, so build.
- After a failure, it is ${}0.035/0.555 = 0.063$. Building is worth ${}0.063(18) - 0.937(6) = -4.49$, so don't build.
- Folding back, the tree is worth ${}0.445(10.99) = 4.89$ before the cost of the pilot and ${}4.89 - 1.5 = 3.39$ after it.
- This is better than building now, at 2.4.

## Part c (1 point)

State the highest price the insurer should pay for the pilot, and why it is lower than the answer for perfect information.

### Explanation

It should pay up to ${}4.89 - 2.4 = \$2.49$ million. The pilot is sometimes wrong. It can succeed when customers won't accept the system, and fail when they would.

Source: Trick, *Decision Trees*, Carnegie Mellon University (https://mat.tepper.cmu.edu/classes/QUANT/NOTES/chap9/node4.html); University of Illinois, *ECE 307, Lecture 15* (https://courses.engr.illinois.edu/ece307/sp2019/handouts/Lecture15.pdf); Actuarial Notes, *Decision Analysis*.
