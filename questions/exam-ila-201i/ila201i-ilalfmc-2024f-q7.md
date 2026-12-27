---
id: "ila201i-ilalfmc-2024f-q7"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/IFRS+17
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:89b4a6e1c737734177abe78c6db5de83ff9bc42ddb540776afc991a0068ec01f
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 145–148, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 258–259, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F24 Q7 Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2024f-q7.md
---

QRS Life has a portfolio of segregated fund contracts.

QRS employs a static hedging strategy to reduce its exposure to unfavourable movement in the market. The hedging effectiveness is 95%.

Under IFRS17, these segregated fund contracts meet the definition of an insurance contract with direct participation features.

You are given:

- BEL: 4
- RA: 1
- CSM: 20

## Part a (1 point)

You are given:

- OSFI has not approved QRS' hedging program for LICAT purposes.
- LICAT Total Gross Calculated Requirement (TGCR) = 26

Calculate the segregated fund Net Required Component at the supervisory level under the Base scenario. Show all work.

### Explanation

Net Requirement = TCGR – Net Actuarial Liability

= Max [0, 26-(4+1+20)] = 1 million

Apply 125% factor to the net requirement to get the net required component

= 1 million \* 125% = 1.25

CSM should be included in the calculation of the Net Actuarial Liability

### Examiner Report

This question tested the candidates' understanding of LICAT requirements for segregated funds.

A common error was excluding the 125% factor. Most candidates included CSM in the liability calculation.

## Part b (7 points)

Before a price shock, the value of the hedging derivatives is 0. The fulfilment cash flows (FCF) and derivative values after equity price shock are given by:

- FCF = -410p/35 + 5
- Derivatives value = -12p

Where p = price shock

Calculate the contractual service margin after a -35% price shock (p = - 0.35)

(i) without the use of the risk mitigation exception

(ii) with the use of the risk mitigation exception, with hedge ineffectiveness reflected in CSM

(iii) with the use of the risk mitigation exception, with hedge ineffectiveness reflected in Profit/Loss

### Explanation

Current CSM = 20

Current BEL + RA = 5

BEL+ RA after a -35% shock = -410/(-35%)/35 + 5 = 9.1

(i) CSM after a -35% shock = 20-(9.1-5) = 15.9

(ii) Derivates value after a -35% shock = -12(-35%) = 4.2

CSM after a -35% shock = 20 – (9.1-5-4.2) = 20.1

(iii) Derivates value after a -35% shock = -12(-35%) = 4.2

Hedge effectiveness = 95%

CSM after a -35% shock = 20-(9.1-5-95%\*4.2) = 19.89

### Examiner Report

Candidates generally did well on part (i). Many candidates mistakenly applied the 95% hedge effectiveness in part (ii).
