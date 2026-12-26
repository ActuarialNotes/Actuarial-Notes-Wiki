---
id: "f3ila-an-041"
exam: "Exam F3ILA"
topic: "Underwriting"
learning_objective: "Risk categories and risk identification"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Underwriting
  - Concepts/Insurance+Risk
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:02d506a25b47aaa392deb249b2b2aa7ea4cdcc86e84cd3b09f5b58f127de0ffb
  sources:
    - "SOA, Actuarial Glossary (2022), Underwriting; Adverse Selection, sha256:9e6976838bc6d827be402fba326a3f977bc566bc5700470e9208ec59a93bf953 — https://www.soa.org/4a537f/globalassets/assets/files/edu/actuarial-glossary.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-041.md
---

A life insurer now sends every applicant for a term policy to a medical examination. It plans to accept most of them on the basis of an online questionnaire, which would save \$250 for each policy.

- Without the examination, an extra 6% of the policies sold at standard rates would go to people whose yearly probability of death is 0.0045. The rate assumed in the standard price is 0.0015.
- The present value of 1 a year over the term is 7.0. Ignore lapses and changes in mortality with age.

## Part a (3 points)

Calculate the present value of the extra claims for each \$1 of cover, and the amount of cover at which the saving is used up.

### Explanation

- Extra mortality, averaged over all policies: ${}0.06(0.0045 - 0.0015) = 0.00018$.
- Present value for each \$1 of cover: ${}0.00018(7.0) =$ **0.00126**.
- Break-even cover: ${}250/0.00126 =$ **\$198,413**.

## Part b (2 points)

Calculate the net gain or loss on a policy of \$150,000 and on one of \$400,000, and recommend a rule.

### Explanation

- \$150,000: ${}250 - 150{,}000(0.00126) = 250 - 189 =$ a gain of **\$61**.
- \$400,000: ${}250 - 400{,}000(0.00126) = 250 - 504 =$ a loss of **\$254**.

**Rule:** use the online questionnaire for amounts up to a limit safely below \$198,000, such as \$150,000, and keep the examination above it.

## Part c (3 points)

Explain why the 6% may not stay at 6% after the programme is launched, and what that does to the limit.

### Explanation

- People in poor health, and the agents who advise them, learn that this insurer asks for no examination. More of them apply. This is **adverse selection**.
- Some applicants may leave facts out of the questionnaire, because they expect that nobody will check.
- If the share rises, the break-even amount falls. At 10%, it would be ${}250/[0.10(0.003)(7.0)] = \$119{,}048$, and a limit of \$150,000 would lose money.

## Part d (2 points)

Describe two ways to monitor or control the programme.

### Explanation

Any two:

- Send a random sample of accepted applicants for an examination, and compare the results with their answers.
- Track early claims and the share of declined applicants by agent.
- Limit the total cover that one person can buy online across several policies.
- Start with a pilot, and set in advance the result at which it stops.

Source: figures calculated from the facts given. SOA, *Actuarial Glossary*, entries "Underwriting" and "Adverse Selection".
