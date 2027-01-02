---
id: "fm-cq-051"
exam: "Financial Mathematics"
topic: "Force of Interest"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Force+of+Interest
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0c9fb2617d1e98abb0f8cc562a3e97fa5f86790db8940162a0833b3424fd9672
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), §1.8, p.34; Example 8, p.36, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), §2.2.3, PDF p.8, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-051.md
---

A fund earns a constant force of interest of 5% a year. By what factor does a deposit grow in one year?

- A) $\ln 1.05$
- B) $e^{-0.05}$
- C) 1.05
- D) $e^{0.05}$

## Explanation

Under a constant force of interest $\delta$, the accumulation factor over $t$ years is $e^{\delta t}$. One year at $\delta = 0.05$ multiplies a deposit by $e^{0.05} = 1.05127$.

**Why not the others**

- **A** is the force of interest equivalent to an effective rate of 5%. It converts in the other direction and is a rate, where the question asks for a growth factor.
- **B** is the discount factor for one year, which gives a present value.
- **C** uses $\delta$ as though it were an annual effective rate. The effective rate is $i = e^{\delta} - 1 = 5.127\%$.
