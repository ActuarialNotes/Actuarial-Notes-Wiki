---
id: "masi-an-176"
exam: "Exam MAS-I"
topic: "Power of a Test"
learning_objective: "Statistics"
difficulty: medium
type: multiple-select
bloom: analyze
wiki_link:
  - Concepts/Power+of+a+Test
  - Concepts/Hypothesis+Testing
answer: "A, C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:8df2687efa0de2501ee10a962a8398a5f0f16e060ff674108ab1cb45fea23b96
  sources:
    - "Siegrist, Random, Tests in the Normal Model, power functions of the two-sided and right-tailed tests; a larger n or a smaller σ gives a uniformly more powerful test, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html"
    - "CAS Exam MAS-I Tables, normal distribution table, PDF p.3, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-176.md
---
An actuary tests $H_0\!: \mu = 500$ against $H_1\!: \mu > 500$ for mean claim severity, with a one-sided $z$-test at the 5% level on a sample of 100 claims from a normal distribution with known standard deviation 200. The true mean is 540. Each change below is made on its own, with everything else as stated. Which of them **increase** the power of the test?

Select every option that applies.

- A) Using a sample of 150 claims
- B) Testing at the 1% level instead of the 5% level
- C) A true mean of 560 instead of 540
- D) A known standard deviation of 250 instead of 200
- E) A two-sided test of $H_0$ against $\mu \neq 500$ at the 5% level

## Explanation

The test rejects when $\bar{X} > 500 + z_{\alpha}\,\sigma/\sqrt{n}$, so its power at the true mean $\mu$ is

$$
\text{Power} = P\!\left(Z > z_{\alpha} - \frac{\mu - 500}{\sigma/\sqrt{n}}\right)
$$

Power rises when $\dfrac{\mu - 500}{\sigma/\sqrt{n}}$ rises or $z_{\alpha}$ falls. As stated, $\dfrac{40}{20} = 2$ and the power is $P(Z > 1.645 - 2) = 0.639$. The answer is **A and C**.

- **A** applies: $\sigma/\sqrt{n}$ falls to $\tfrac{200}{\sqrt{150}} = 16.33$, so the shift is $\tfrac{40}{16.33} = 2.45$ and the power is $P(Z > -0.804) = 0.789$.
- **B** does not: a smaller $\alpha$ raises the critical value to $z_{0.01} = 2.326$ and lowers the power to $P(Z > 0.326) = 0.372$. Fewer false rejections cost power.
- **C** applies: the shift is $\tfrac{60}{20} = 3$ and the power is $P(Z > -1.355) = 0.912$.
- **D** does not: a larger standard deviation shrinks the shift to $\tfrac{40}{25} = 1.6$, giving $P(Z > 0.045) = 0.482$.
- **E** does not: a two-sided test puts 2.5% in the upper tail, so its upper critical value is 1.96 and the power against $\mu = 540$ is about $P(Z > -0.04) = 0.516$, below the one-sided 0.639.
