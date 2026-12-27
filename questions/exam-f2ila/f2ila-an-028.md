---
id: "f2ila-an-028"
exam: "Exam F2ILA"
topic: "Securitization"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Securitization
points: 4
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:c4763da5f59fe5be94182614db252b376379a6cb3824914d7cfebbee782c8789
  sources:
    - "SOA ILA 201-I curated past exam solutions, Fall 2020 LFMC, question 1(c), PDF pp. 3-7, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-028.md
---

A life insurer moves the future profits on a closed block of whole life policies to a special purpose vehicle. The vehicle issues three classes of notes and pays each in order of rank. Fees are \$1.0 million and are paid first. All amounts are present values in \$ millions.

| Class | Amount owed |
| --- | ---: |
| Senior | 18.0 |
| Mezzanine | 6.0 |
| Residual, kept by the insurer | Whatever is left |

The block is expected to produce 30.0. If lapses are high, it would produce 21.0.

## Part a (1 point)

Calculate the amount paid to the mezzanine class if lapses are high, in \$ millions to one decimal place.

### Answer

2.0

### Explanation

After fees, ${}21.0 - 1.0 = 20.0$ is available. The senior class takes 18.0, which leaves **2.0** for the mezzanine class. It loses 4.0, or two thirds of what it is owed. The residual receives nothing.

## Part b (3 points)

Explain what the insurer gains from this transaction, which risks it still has, and why it is asked to keep the residual class.

### Explanation

Points to make:

- It receives cash now for profits that would have emerged over many years, which it can use to write new business or repay debt.
- Lapse and mortality risk beyond the residual passes to the noteholders.
- It keeps the first loss. On the expected result the residual is ${}30.0 - 1.0 - 24.0 = 5.0$.
- The insurer runs the policies, so keeping the first loss gives it a reason to run them well.

**Sample answer.** The insurer turns future profits into cash today, and passes part of the lapse and mortality risk to investors. It still expects to receive 5.0 on the residual class, and that is the first amount to be lost if experience is poor. It also keeps its obligations to the policyholders and the work of serving them. Investors know less about the block than the insurer does, and they depend on it to keep policies in force. If the insurer had sold every class, it would have had little reason to do so, and buyers might suspect that the block was chosen for its weakness. Holding the residual answers both concerns.

Source: Actuarial Notes, *Securitization*.
