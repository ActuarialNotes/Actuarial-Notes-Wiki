---
id: "capstone-an-361"
exam: "Exam ACIA-CAPSTONE"
topic: "Daily Settlement"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Daily+Settlement
answer: "3100|8400"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:5317bf7b5ef0def01c72e74023d68b6a6a4eada8e463ed2f480a3cbf927c7564
  sources:
    - "CFTC, Glossary: initial margin, maintenance margin, margin call, sha256:87ab61dc60a228d0c1f0b8bd12fce6804c3ab2d5cd35d65c109e2a8839799fe4 — https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-361.md
---

A trader buys one index futures contract at 4,200. The contract pays \$50 for each index point. The initial margin is \$9,000 and the maintenance margin is \$7,500. The trader meets every margin call and withdraws nothing.

| Day | Settlement price |
| ---: | ---: |
| 1 | 4,171 |
| 2 | 4,138 |
| 3 | 4,150 |
| 4 | 4,126 |

The trader gets one margin call, for \${{1}}. The balance at the end of day 4 is \${{2}}.

## Explanation

| Day | Gain | Balance before a call | Deposit | Balance |
| ---: | ---: | ---: | ---: | ---: |
| 1 | -1,450 | 7,550 | 0 | 7,550 |
| 2 | -1,650 | 5,900 | 3,100 | 9,000 |
| 3 | 600 | 9,600 | 0 | 9,600 |
| 4 | -1,200 | 8,400 | 0 | 8,400 |

**Blank 1: 3100.** On day 2 the balance falls below \$7,500. The trader must bring it back to the initial margin of \$9,000. A deposit of \$1,600, which only restores the maintenance margin, is the usual mistake.

**Blank 2: 8400.** As a check, the total loss is ${}50(4{,}200 - 4{,}126) = \$3{,}700$, and ${}9{,}000 + 3{,}100 - 3{,}700 = 8{,}400$. On day 4 the balance is below the initial margin but above the maintenance margin, so there is no call.

Source: CFTC, *Glossary*, margin and margin call (https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm); Actuarial Notes, *Daily Settlement*.
