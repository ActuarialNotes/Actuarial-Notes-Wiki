---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:29130b1cb94dfb2c20efd8f3c6767bbb3a1b5e50b677fb100e693e3e7ca16db8
  sources:
    - "Sutton and Barto, Reinforcement Learning: An Introduction, second edition, sections 1.1, 3.3 and 6.5, sha256:2dd0d71d9ee883fbeb99f9b888c65ac3255fae2512203d11b18e838befffe9a6 — http://incompleteideas.net/book/RLbook2020.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Reinforcement Learning.md
---

**Reinforcement Learning** is a kind of [[Machine Learning|machine learning]] in which a program learns what to do by trying actions and receiving rewards. It isn't told the right action. It has to find out which actions bring the most reward in the long run, including rewards that arrive much later.

The parts of a problem are:

- The **agent**, the program that decides.
- The **environment**, everything the agent acts on.
- The **state**, what the agent knows when it decides.
- The **action**, what it chooses.
- The **reward**, a number the environment returns after each action.
- The **policy**, the rule that turns a state into an action, which is what is learned.

The agent seeks to maximize the expected **return** from each time $t$, which is the discounted sum of later rewards:

> $$G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \cdots$$

- $R_{t+1}$ is the reward received after the action at time $t$.
- $\gamma$, between 0 and 1, is the discount rate. A low value makes the agent short-sighted.

> [!example]- Which renewal action has the higher return? {Example}
> An insurer can raise a customer's price, which earns 10 now and nothing after the customer leaves. Or it can hold the price, which earns 5 now, 5 next year and 5 the year after. The discount rate $\gamma$ is 0.9.
>
> > [!answer]-
> > - Raising the price returns 10.
> > - Holding it returns $5 + 0.9(5) + 0.81(5) = 13.55$.
> > - Holding is better. An agent with $\gamma = 0.3$ would get $5 + 1.5 + 0.45 = 6.95$ and raise the price.

## Learning from experience

One common method, **Q-learning**, keeps an estimate $Q(s,a)$ of the return from action $a$ in state $s$. After each step it moves the estimate part of the way towards what it has just seen:

> $$Q(s,a) \leftarrow Q(s,a) + \alpha\left[R + \gamma\max_{a'}Q(s',a') - Q(s,a)\right]$$

- $\alpha$ is the learning rate, between 0 and 1.
- $R$ is the reward received and $s'$ the next state.
- $\max_{a'}Q(s',a')$ is the value of the best action from there.

> [!example]- How does one result change the estimate? {Example}
> - The estimate for an action is 8.0. It brings a reward of 5, and the best estimate from the next state is 6.
> - With $\gamma = 0.9$ and $\alpha = 0.1$, the target is $5 + 0.9(6) = 10.4$.
> - The new estimate is $8.0 + 0.1(10.4 - 8.0) = 8.24$.

## Exploration and exploitation

The agent has to use the actions it knows to be good, and also try others that may be better. Doing only the first can settle on a poor choice, and doing only the second never uses what was learned. A simple rule takes the best-known action most of the time and a random one with a small probability.

## Compared with other kinds of learning

| | [[Supervised Learning\|Supervised]] | [[Unsupervised Learning\|Unsupervised]] | Reinforcement |
| :--- | :--- | :--- | :--- |
| Learns from | Examples with the right answer | Data with no answer | Rewards from its own actions |
| Aim | Predict a target | Find structure | Choose the actions with the most reward |
| Effect on the data | None | None | Its actions decide what it sees next |
| Insurance example | Claim frequency from rating variables | Groups of similar policyholders | Hedging, or handling claims in sequence |

A [[Neural Network|neural network]] is a form of model, and reinforcement learning is a kind of problem. **Deep reinforcement learning** joins them, by using a deep network to estimate $Q$ or the policy when there are too many states to list.

## Use in insurance

Possible uses are dynamic hedging of guarantees, asset allocation over time, renewal pricing and the order in which claims are investigated. The difficulties are serious:

- Trying random actions on real customers can be unfair or against the law, so agents are trained on a simulation, and learn its errors too.
- Rewards such as the profit on a policy arrive years later.
- A badly chosen reward gets what it asks for. An agent paid for low claim costs may learn to delay valid claims.
- The policy learned is hard to explain to a regulator.

> [!trap] Calling every model that updates itself reinforcement learning
> A pricing model refitted each year on new claims is still supervised. Reinforcement learning needs actions that change what happens next.
