---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9b7c154c3113587bf7415755dd3eca8749d3cdc8a29232f762cffee4d2da6646
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Discount Function.md
---

The **Discount Function** $v(t)$ is the [[Present Value|present value]] at time 0 of 1 due at time $t$. As the reciprocal of the [[Accumulation Function|accumulation function]] $a(t)$, it is

> $$v(t) = \frac{1}{a(t)}$$

Multiplying a payment due at time $t$ by $v(t)$ gives its present value. Annuities and [[Bond Price|bonds]] are valued by adding the present values of their payments in this way.

> [!example]- An account's accumulation function is $a(t) = 1 + 0.01t^2$. What is the present value of $\$100$ due at time 5? {Example}
> - $a(5) = 1 + 0.01 \times 25 = 1.25$.
> - The discount function at time 5 is $v(5) = 1/1.25 = 0.8$.
> - The present value is $100 \times 0.8 = 80$.

## Discount function at a constant effective rate

At a constant [[Effective Rate|effective rate of interest]] $i$, the discount function is

> $$v(t) = (1+i)^{-t}$$

- $v = (1+i)^{-1}$ is the one-period [[Discount Factor|discount factor]], so $v(t) = v^t$.

> [!example]- At an annual effective rate of 5%, what is the present value of $\$1{,}000$ due in 8 years? {Example}
> - The discount function at time 8 is $v(8) = (1.05)^{-8} = 0.676839$.
> - The present value is $1{,}000 \times 0.676839 = 676.84$.

## Discount function at a constant force of interest

At a constant [[Force of Interest|force of interest]] $\delta$, the discount function is

> $$v(t) = e^{-\delta t}$$

> [!example]- At a constant force of interest of 5%, what is the present value of $\$1{,}000$ due in 8 years? {Example}
> - The discount function at time 8 is $v(8) = e^{-0.05 \times 8} = e^{-0.4} = 0.670320$.
> - The present value is $1{,}000 \times 0.670320 = 670.32$.
