---
id: "f2gb-an-036"
exam: "Exam F2GB"
topic: "Stop-Loss Insurance"
learning_objective: "Experience studies and predictive modelling"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Stop-Loss+Insurance
  - Concepts/Medical+Cost+Trend
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:d688f61d6eed5808bd09c1588f7d25e101231900dbd124f7019032cf1567bdca
  sources:
    - "Milliman, Know the specifics of your stop-loss policy (January 2019), sha256:27bba22480529ff6d21378d09f04bf6867b3a7c89568222573a2c6c9dd5e8586 — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/Periodicals/mer/know-specfics-stop-loss-policy.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-036.md
---

An insurer prices specific stop-loss insurance for self-insured drug plans, with a deductible of \$25,000 a certificate. For every 1,000 certificates, its data show these large claims in a year:

| Yearly claims of the certificate | Number |
| ---: | ---: |
| \$30,000 | 5 |
| \$60,000 | 2 |
| \$150,000 | 1 |

## Part a (3 points)

Calculate the expected stop-loss claims per certificate, and the premium per certificate if 78% of premium is left for claims.

### Explanation

For 1,000 certificates, the amount above the deductible is

$$5(5{,}000) + 2(35{,}000) + 1(125{,}000) = \$220{,}000$$

That is \$220 a certificate, and the premium is ${}220/0.78 = \$282.05$.

## Part b (3 points)

Every claim grows 8% next year, and no smaller claim reaches \$25,000. Calculate the growth in the expected stop-loss claims if the deductible stays at \$25,000, as a percentage to one decimal place.

### Answer

15.3

### Explanation

The claims become \$32,400, \$64,800 and \$162,000, so the excess is

$$5(7{,}400) + 2(39{,}800) + 1(137{,}000) = \$253{,}600$$

The growth is ${}253{,}600/220{,}000 - 1 = 15.3\%$. A fixed deductible leaves the whole increase with the insurer.

## Part c (1.5 points)

Find the deductible that would keep the growth at 8%, and explain why an employer might not want it.

### Explanation

- If the deductible also grows 8%, to \$27,000, each excess grows 8%.
- The employer then keeps up to \$2,000 more of each large claim. That is hard to accept for a small plan, or one whose budget was built on the old limit.

## Part d (1.5 points)

A plan with 300 certificates asks for a lower premium because it has had no claim above \$25,000 in three years. Respond.

### Explanation

- The table gives 8 large claims per 1,000 certificates a year, so 300 certificates over three years would expect ${}0.9 \times 8 = 7.2$. None at all is unusual, and deserves a look at the plan's design and members.
- One claim of \$150,000 would cost the insurer \$125,000, about one and a half times the plan's yearly premium of ${}300 \times 282.05 = \$84{,}615$. A small plan's record says little about the chance of one. Its experience earns only a small credit, if any.

Source: Actuarial Notes, *Stop-Loss Insurance*. The figures are invented for the question.
