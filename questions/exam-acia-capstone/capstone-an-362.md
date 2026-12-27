---
id: "capstone-an-362"
exam: "Exam ACIA-CAPSTONE"
topic: "Volatility"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Volatility
  - Concepts/Total+Return
answer: "3.0|22.6"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:11fe36285d412e819d131cc0a4cfa12d20dce0b9835e2d38eb8a3315afdcba7f
  sources:
    - "McDonald, Volatility chapter, sha256:59a2cbfd025e265b82ff784fe278ee88f78d81b0baf7b824c94af29c60f49971 — https://www.kellogg.northwestern.edu/faculty/mcdonald/ftp/d67/vol_chapter.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-362.md
---

A share's prices at the end of five weeks in a row were \$50.00, \$51.50, \$50.20, \$52.00 and \$51.10. It paid a dividend of \$0.40 on the last day, after which the price of \$51.10 was recorded.

The total return over the four weeks was {{1}}%. Leaving the dividend out, the historical volatility from the four weekly log returns, with 52 weeks in a year, is {{2}}% a year. Give each to one decimal place.

## Explanation

**Blank 1: 3.0.** $(51.10 - 50.00 + 0.40)/50.00 = 3.0\%$. The change in price alone is 2.2%.

**Blank 2: 22.6.** The weekly log returns are 2.956%, -2.557%, 3.523% and -1.746%, such as $\ln(51.50/50.00) = 2.956\%$. Their average is 0.544%. With $n - 1 = 3$ in the denominator, their standard deviation is 3.138%. Over a year it is

$$3.138\% \times \sqrt{52} = 22.6\%$$

Multiplying by 52 instead of $\sqrt{52}$ is a mistake, because it is the variance that grows in proportion to time. Four returns are far too few for a reliable estimate in practice.

Source: McDonald, *Volatility* chapter (https://www.kellogg.northwestern.edu/faculty/mcdonald/ftp/d67/vol_chapter.pdf); Actuarial Notes, *Volatility* and *Total Return*.
