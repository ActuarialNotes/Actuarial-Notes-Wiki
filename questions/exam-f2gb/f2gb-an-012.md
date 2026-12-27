---
id: "f2gb-an-012"
exam: "Exam F2GB"
topic: "Group Long-Term Disability Termination Study"
learning_objective: "Experience studies and predictive modelling"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Group+Long-Term+Disability+Termination+Study
  - Concepts/Actual+vs+Expected+Analysis
answer: "88.4"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:b45c48de5a7ff16e8d86c2f04311a213d5f2685dc766e03664fa1cdf4d00578e
  sources:
    - "CIA, group long-term disability termination study, 2009-2015 (219012e), sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-012.md
---

An insurer follows 200 long-term disability claims that were all open at the start of month 8. The industry table's monthly termination rates are 5% in month 8, 4% in month 9 and 4% in month 10. At the end of month 10, 178 claims were still open.

Calculate the ratio of actual to expected terminations over the three months, as a percentage to one decimal place (for example, 104.2). Take the expected number from the table alone, starting with 200 claims.

## Explanation

The table expects ${}200 \times 0.95 \times 0.96 \times 0.96 = 175.10$ claims to be open, so it expects 24.90 terminations. There were ${}200 - 178 = 22$.

$$\frac{22}{24.896} = 88.4\%$$

Claims are ending more slowly than the table assumes, which is unfavourable for the insurer.

Likely mistakes:

- **84.6** divides by 26, from adding the three rates. The later rates apply to fewer claims.
- **101.7** compares the claims still open, 178 against 175.1. It hides a shortfall of 12% in terminations.

Source: Canadian Institute of Actuaries, group long-term disability termination study, 2009–2015 ([CIA](https://www.cia-ica.ca/publications/219012e/)), for the method. The figures are invented for the question.
