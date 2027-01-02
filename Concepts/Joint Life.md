---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1028505485a8659ba5aeb901a6d22b9ab192191196cf846bdb2e22f5ca3fa632
  sources:
    - "SOA Exam MLC Spring 2014 solutions, PDF p.47, \"since independent\", sha256:791e13b42b926bfe8abe54f489fa6767aa508c9c0419bfa2340a24e9a2ea37f7 — https://www.soa.org/globalassets/assets/files/edu/edu-2014-spring-mlc-sol.pdf"
    - "Frees, Joint Life Classics: Lifetime Moments, last-survivor relations, sha256:9e6529ee30e580938858769871654ffb5c8492ce24ed4b9e12e1b46be5eda0c9 — https://media.wsb.wisc.edu/data/act_sci/Frees/ActMathII/JointLifeClassics/JointLifeClassic05May2013/lifetime_moments.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Joint Life.md
---

![[Media/Figures/Joint_Life.svg|340]]

A **Joint Life** status is a status formed from two lives $(x)$ and $(y)$ that survives while both lives survive and fails at the first death. If $T_x$ and $T_y$ are the future lifetimes of the two lives, the future lifetime of the joint life status is

> $$T_{xy} = \min(T_x, T_y)$$

For independent lives, the probability that the joint life status survives $t$ years is

> $$
> \begin{aligned}
> & {}_tp_{xy} = {}_tp_x \; {}_tp_y \\
> & \text{for independent lives}
> \end{aligned}
> $$

The probability that the status fails within $t$ years, so that at least one of the two lives dies, is ${}_tq_{xy} = 1 - {}_tp_{xy}$.

A [[System Reliability|series system]] of independent components fails when its first component fails, so its lifetime is a joint life status of the components. When each lifetime has a constant [[Hazard Rate|hazard rate]], the joint life status has a constant hazard rate equal to their sum, $\mu_x + \mu_y$.

> [!example]- Two independent lives have constant forces of mortality $\mu_x = 0.04$ and $\mu_y = 0.03$. What is the probability that at least one of them dies within 5 years? {Example}
> - The probability that both survive 5 years is ${}_5p_{xy} = e^{-0.04 \times 5}\,e^{-0.03 \times 5} = e^{-0.35} = 0.7047$.
> - The probability that at least one dies within 5 years is ${}_5q_{xy} = 1 - 0.7047 = 0.2953$.

## Last survivor status

The last survivor status of $(x)$ and $(y)$ survives while at least one of the two lives survives and fails at the second death. Its future lifetime is

> $$T_{\overline{xy}} = \max(T_x, T_y)$$

The probability that the last survivor status survives $t$ years is

> $${}_tp_{\overline{xy}} = {}_tp_x + {}_tp_y - {}_tp_{xy}$$

This holds whether or not the lives are independent. A [[System Reliability|parallel system]] works until all of its components have failed, so its lifetime is a last survivor status of the components.

> [!example]- What is the probability that both survive 10 years, and what is the probability that at least one of them does? {Example}
> Two independent lives, aged 40 and 50, have ${}_{10}p_{40} = 0.95$ and ${}_{10}p_{50} = 0.88$.
>
> > [!answer]-
> > - The probability that both survive is ${}_{10}p_{40:50} = 0.95 \times 0.88 = 0.836$.
> > - The probability that at least one survives is ${}_{10}p_{\overline{40:50}} = 0.95 + 0.88 - 0.836 = 0.994$.

## Expected future lifetimes

For any two lifetimes, $\min(T_x, T_y) + \max(T_x, T_y) = T_x + T_y$. Taking expectations, the expected future lifetimes satisfy

> $$\mathring{e}_{xy} + \mathring{e}_{\overline{xy}} = \mathring{e}_x + \mathring{e}_y$$

- $\mathring{e}_{xy} = \int_0^\infty {}_tp_{xy}\,dt$ is the expected future lifetime of the joint life status.

> [!example]- Two independent lives have constant forces of mortality $\mu_x = 0.04$ and $\mu_y = 0.03$. What is the expected time until the second death? {Example}
> - Each lifetime is exponential, so $\mathring{e}_x = 1/0.04 = 25$ and $\mathring{e}_y = 1/0.03 = 33.33$.
> - The joint life status has constant hazard rate $0.04 + 0.03 = 0.07$, so $\mathring{e}_{xy} = 1/0.07 = 14.29$.
> - The expected time until the second death is $\mathring{e}_{\overline{xy}} = 25 + 33.33 - 14.29 = 44.05$ years.

## Annuities on two lives

A joint life annuity-due $\ddot{a}_{xy}$ pays 1 at the start of each year while both lives survive. A last survivor annuity-due $\ddot{a}_{\overline{xy}}$ pays 1 at the start of each year while at least one survives. Paying 1 to each life while it is alive is the same as paying 1 while either is alive and 1 more while both are, so

> $$\ddot{a}_x + \ddot{a}_y = \ddot{a}_{xy} + \ddot{a}_{\overline{xy}}$$

- $\ddot{a}_x$ and $\ddot{a}_y$ are the [[Life Annuity|life annuities]]-due on the single lives.

> [!example]- What is the actuarial present value of the joint life annuity-due? {Example}
> Life annuities-due on $(40)$ and $(50)$ have actuarial present values 15 and 13, and the last survivor annuity-due on the two lives has actuarial present value 20.
>
> > [!answer]-
> > - The joint life annuity-due is $\ddot{a}_{40:50} = \ddot{a}_{40} + \ddot{a}_{50} - \ddot{a}_{\overline{40:50}}$.
> > - $\ddot{a}_{40:50} = 15 + 13 - 20 = 8$.

> [!trap] Treating the last survivor status as the complement of the joint life status
> The complement of "both survive" is "at least one dies", not "at least one survives". With ${}_{10}p_{40:50} = 0.836$, the probability that at least one life survives is 0.994, not $1 - 0.836 = 0.164$.
