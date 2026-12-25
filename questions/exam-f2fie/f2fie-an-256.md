---
id: "f2fie-an-256"
exam: "Exam F2FIE"
topic: "Reinforcement Learning"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Reinforcement+Learning
  - Concepts/Neural+Network
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:7f2408dbcf796e118ddbe14456d7efd42eae769deef38a62a77f32962b7f44aa
  sources:
    - "Sutton and Barto, Reinforcement Learning: An Introduction, second edition, chapters 1 and 9, sha256:2dd0d71d9ee883fbeb99f9b888c65ac3255fae2512203d11b18e838befffe9a6 — http://incompleteideas.net/book/RLbook2020.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-256.md
---

A life insurer wants an agent that learns to hedge its equity guarantees. Each day the agent sees the index, the volatility and the present hedge, and chooses how many futures to hold. The team plans a deep neural network that estimates the value of each action. The reward is the daily profit of the hedged position.

## Part a (3 points)

Critique the choice of reward.

### Explanation

**Sample answer**

A reward of daily profit pays the agent for making money, not for reducing risk. Over years in which shares rose, it could learn to hold too few futures and collect the return on shares, which leaves the guarantee unhedged when the market falls.

A better reward would penalize variation in the hedged position, for example profit less a multiple of its square, or a penalty on the worst losses. It should also subtract trading costs, or the agent will trade as if they were free.

**What earns credit:** the behaviour this reward encourages, and a reward tied to risk and trading costs.

## Part b (2 points)

Explain why the agent has to be trained on simulated markets, and the risk this brings.

### Explanation

**Sample answer**

The agent learns by trying actions, including bad ones, and it needs a very large number of trials. It can't do that with the insurer's money, and the few decades of past data give too few crashes to learn from.

The agent learns the simulator's world. If the simulator has no jumps in prices, the agent won't learn to protect against them, and it may find ways to profit from the simulator's faults. It has to be tested on past crises and on models other than the one it was trained on.

**What earns credit:** the need for many trials without real losses, and errors in the simulator carried into the agent.

## Part c (3 points)

Management asks if the agent can replace the present delta hedge next quarter. Recommend a course of action.

### Explanation

**Sample answer**

No, not next quarter. I recommend these steps:

1. Run the agent beside the delta hedge without trading, and compare the variation in results, the worst days and the trading costs.
2. Set hard limits on how far its position may be from the delta hedge, with a person able to stop it.
3. Have the model reviewed by people who didn't build it. Its decisions come from a network with many weights and are hard to explain, so the review should show how it acts in a range of set situations.

If it does better in the comparison, give it a small share of the program first. The delta hedge is well understood, so the new method has to show a clear gain to justify its model risk.

**What earns credit:** a clear recommendation, a comparison with the present hedge, and limits or independent review.

Source: Sutton and Barto, [*Reinforcement Learning: An Introduction*](http://incompleteideas.net/book/RLbook2020.pdf), second edition, on rewards, exploration and function approximation. The insurer is the solution's own.
