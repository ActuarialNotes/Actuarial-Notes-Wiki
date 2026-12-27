---
id: "f1gb-an-017"
exam: "Exam F1GB"
topic: "Preferred Provider Network"
learning_objective: "Product design"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Preferred+Provider+Network
  - Concepts/Pharmacy+Benefit
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:b43f03b6a9b5ff770191a09ca23c07bb1bf366a06a063404828fcf8680397178
  sources:
    - "C.D. Howe Institute, Commentary 690, Friend or Foe? Preferred Pharmacy Networks and the Future of Drug Benefits in Canada (2025), sha256:03196a0d3843ee5d17ce30b418d88ce9554099490dd65af29cd90484be3b84d1 — https://cdhowe.org/wp-content/uploads/2025/08/Commentary_690-3.pdf"
    - "Ontario, Insurance Act, R.S.O. 1990, c. I.8, Part V (ss. 171-223) and Part VII (ss. 290-329), consolidation from 30 November 2026, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d — https://www.ontario.ca/laws/docs/90i08_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1gb/f1gb-an-017.md
---

A group drug plan reimburses 80% of \$3,000,000 of prescriptions a year. A pharmacy network offers 10% off the cost of drugs. The plan would reimburse 85% for prescriptions filled in the network and still 80% elsewhere. The sponsor expects 40% of prescriptions, by cost, to move to the network.

## Part a (3 points)

Calculate the plan's cost with the network, and its saving.

### Explanation

| | Cost of drugs | Reimbursed | Plan pays |
| :--- | ---: | ---: | ---: |
| In the network | ${}1{,}200{,}000 \times 0.90 = 1{,}080{,}000$ | 85% | 918,000 |
| Elsewhere | 1,800,000 | 80% | 1,440,000 |
| Total | | | **2,358,000** |

The plan pays ${}0.80 \times 3{,}000{,}000 = \$2{,}400{,}000$ now, so it saves **\$42,000**, or 1.75%.

## Part b (2 points)

Calculate the reimbursement in the network at which the plan saves nothing. Explain what it shows about paying members to use the network.

### Explanation

The plan breaks even when the network costs it the same for each dollar of drugs at the usual price:

$$0.90\,r = 0.80 \quad\Rightarrow\quad r = 88.9\%$$

The result doesn't depend on how many prescriptions move. Above 88.9%, each prescription that moves costs the plan more. At 85%, more than half of the discount already goes to members.

## Part c (3 points)

The network's owner offers 14% off if the plan becomes closed for specialty drugs, so that these drugs are reimbursed only at its own pharmacies. Recommend whether the sponsor should accept. Include one consideration for members and one legal or regulatory point.

### Explanation

A clear recommendation with reasons earns credit. A complete answer covers:

- **Cost.** Specialty drugs are a large part of private drug spending and few members use them, so a deeper discount there can save a lot while affecting few people.
- **Members.** Those affected are often very ill. They may have to change pharmacies, travel or rely on delivery. The sponsor should ask for nurse support, delivery, and exceptions for people who can't use the network's pharmacies.
- **Regulation.** Ontario amended its *Insurance Act* in 2025 to require insurers to offer the same terms to any pharmacy willing to accept them. The amendment has to be brought into force, so the sponsor should check its status and keep a right to end the arrangement.

For example: accept for a limited term, with service standards, an exceptions process and a right to leave if the law changes.

Source: figures calculated from the facts given; C.D. Howe Institute, Commentary 690, *Friend or Foe? Preferred Pharmacy Networks and the Future of Drug Benefits in Canada* (2025) ([C.D. Howe Institute](https://cdhowe.org/wp-content/uploads/2025/08/Commentary_690-3.pdf)), on specialty drugs, access and closed networks. The recommendation is reasoning.
