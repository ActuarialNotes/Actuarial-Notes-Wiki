---
id: "capstone-an-349"
exam: "Exam ACIA-CAPSTONE"
topic: "Funding"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Funding
  - Concepts/Put+Option
  - Concepts/Payoff
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:1632313fb7bf00cfb11bb7b16d0ab88bd7c599e562605ddcb86bd55fdbe99d04
  sources:
    - "Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-349.md
---

At retirement, a plan pays each member the larger of the member's account balance, $A$, and a guaranteed amount, $G$. The sponsor pays any shortfall in the account. Which position does the sponsor hold, and how could it hedge the position?

- A) Long a call on the account with strike $G$; it could sell calls
- B) Short a call on the account with strike $G$; it could buy calls
- C) Long a put on the account with strike $G$; it could sell puts
- D) Short a put on the account with strike $G$; it could buy puts
- E) Short a forward on the account at price $G$; it could buy a forward

## Explanation

**D is correct.** The member receives $\max(A, G) = A + \max(G - A, 0)$. The account pays $A$ and the sponsor pays $\max(G - A, 0)$. That is the payoff of a put with strike $G$, which the member holds and the sponsor has written. Buying puts on assets like those in the account gives the same payment when it is needed.

**Why not the others:**

- **A**: The sponsor never receives anything, so it isn't long an option.
- **B**: A written call would cost the sponsor money when the account does well. The sponsor pays when it does badly.
- **C**: The member is long the put. A sponsor that sold more puts would double the exposure.
- **E**: The short party of a forward gains when the account falls. The sponsor gains nothing in either direction.

The benefit can also be written as $G + \max(A - G, 0)$, a fixed amount and a call. By put-call parity the two descriptions have the same value.

Source: Actuarial Notes, *Payoff* and *Put Option* and *Funding*.
