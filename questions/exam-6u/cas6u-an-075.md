---
id: "cas6u-an-075"
exam: "Exam 6U"
topic: "Reinsurance Strategy"
learning_objective: "Reinsurance Accounting Principles"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Reinsurance+Strategy
  - Concepts/Reinsurance+Credit+Risk
points: 4.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-an
  content_hash: sha256:8e165319b69daa65caa70168e76bbb21ebabd48d7bffa6b108d33a3118ed4dfa
  sources:
    - "Cedar and Thompson, Reinsurance Accounting and Strategy for the Actuary (CAS, 2020), sections 1 to 4, and note on the RBC credit risk charge, sha256:97c981bafe132e26ee5647f37d6a2e3a10ee95251c4deaa17dbe26abbe63f88f — https://www.casact.org/sites/default/files/2021-03/6U_Cedar.pdf"
    - "Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2020), provision for reinsurance, PDF pp. 110 and 305, sha256:d35e87ed0e674d7e0d52b225dcc1683f6553073e1c89f106f05f5cb80cea8aa7 — https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6u/cas6u-an-075.md
---

Gulfside Insurance has \$300 million of statutory surplus and is choosing one catastrophe cover for next year. Amounts are in millions of dollars.

| | Program X | Program Y |
| --- | --- | --- |
| Cover, per occurrence | 100 excess of 50 | 150 excess of 100 |
| Premium | 14.0 | 12.0 |
| Expected recoveries | 6.0 | 3.5 |

Gulfside's catastrophe model gives an occurrence loss of 90 at the 1-in-20-year level and 220 at the 1-in-100-year level. The board's limit is that the net loss plus the reinsurance premium in a 1-in-100-year event may not exceed 40% of surplus. Ignore tax and reinstatement premium.

## Part a (2 points)

For each program, calculate the net loss plus reinsurance premium in each of the two events.

### Explanation

**Sample answer**

| | Program X | Program Y |
| --- | ---: | ---: |
| 1-in-20 recovery | $\min(90 - 50,\ 100) = 40$ | 0 |
| 1-in-20 net loss plus premium | ${}90 - 40 + 14 = \mathbf{64}$ | ${}90 + 12 = \mathbf{102}$ |
| 1-in-100 recovery | $\min(220 - 50,\ 100) = 100$ | $\min(220 - 100,\ 150) = 120$ |
| 1-in-100 net loss plus premium | ${}220 - 100 + 14 = \mathbf{134}$ | ${}220 - 120 + 12 = \mathbf{112}$ |

## Part b (1.5 points)

Recommend one program. Support the recommendation with the board's limit and with the expected net cost of each program.

### Explanation

**Sample answer**

- The limit is ${}0.40 \times 300 = 120$. Program Y costs Gulfside 112 in the 1-in-100 event and meets it. Program X costs 134 and doesn't.
- The expected net cost is ${}14.0 - 6.0 = 8.0$ for X and ${}12.0 - 3.5 = 8.5$ for Y.

**Program Y.** It costs 0.5 more a year on average and keeps the severe event within the board's limit. X runs out at a loss of 150, so Gulfside pays every dollar above that.

X would suit a different aim. It cuts the 1-in-20 cost from 102 to 64, so it does more to steady yearly results.

## Part c (1 point)

The reinsurer offering Program Y is unauthorized in Gulfside's state and will post no collateral. Describe two ways in which this makes the program less effective for Gulfside.

### Explanation

**Sample answer**

Any two of the following:

- Recoverables from an unauthorized reinsurer that are not secured go into the provision for reinsurance in Schedule F, a liability that reduces surplus. After an event, much of the benefit to statutory surplus could be lost.
- The recovery would be largest after a major event, when the reinsurer may have losses from other insurers too. If it fails to pay, Gulfside bears the loss in full.
- The risk-based capital formula charges for the credit risk on reinsurance recoverables.

Source: Cedar and Thompson, [Reinsurance Accounting and Strategy for the Actuary](https://www.casact.org/sites/default/files/2021-03/6U_Cedar.pdf) (2020), sections 1, 2 and 4. The insurer and its programs are invented.
