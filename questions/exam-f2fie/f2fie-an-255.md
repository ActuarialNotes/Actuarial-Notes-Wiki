---
id: "f2fie-an-255"
exam: "Exam F2FIE"
topic: "Reinforcement Learning"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Reinforcement+Learning
answer: "23.2"
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c4bee875ccf0131040266d788ce0ee7277148aee49705a81b6db59ae683b0640
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-255.md
---

An agent uses Q-learning with a learning rate of 0.2 and a discount rate of 0.8. Its present estimate for the action it takes is 20. The action brings a reward of 12 and leads to a state in which the three possible actions have estimates of 25, 30 and 18.

What is the new estimate for the action it took? Give your answer to one decimal place.

## Explanation

The target uses the best action in the next state:

$${}12 + 0.8 \times 30 = 36$$

The estimate moves a fifth of the way from 20 to 36:

$${}20 + 0.2(36 - 20) = 23.2$$

A common mistake is to use the average of the three estimates, 24.33, which gives 22.3. Q-learning takes the highest one, because the estimate is meant to be the return when the best action is chosen from then on.

Source: Sutton and Barto, [*Reinforcement Learning: An Introduction*](http://incompleteideas.net/book/RLbook2020.pdf), second edition, on Q-learning. The figures are the solution's own.
