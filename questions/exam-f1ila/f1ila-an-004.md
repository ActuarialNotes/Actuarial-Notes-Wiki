---
id: "f1ila-an-004"
exam: "Exam F1ILA"
topic: "Allocated Loss Adjustment Expense"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Allocated+Loss+Adjustment+Expense
  - Concepts/Unpaid+Claims
  - Concepts/Best-Estimate+Reserve
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:7721b3e40476fc111dea81d52e81cb6e9053b829236df203a93fa9ea852dcd9d
  sources:
    - "CIA, Standards of Practice (April 1, 2026), subsection 1120, definition of best estimate, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 33, 37, 42(b) and B65 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-004.md
---

At year end a life insurer has 40 open death claims in dispute. The average sum insured is \$250,000. Its records of past disputes give these outcomes for each claim:

| Outcome | Probability | Share of the sum insured paid | Outside legal cost |
| :--- | ---: | ---: | ---: |
| Paid in full | 70% | 100% | \$18,000 |
| Settled | 20% | 40% | \$9,000 |
| Denied after a hearing | 10% | 0% | \$25,000 |

Ignore discounting.

## Part a (2 points)

Calculate the best estimate of the liability for these 40 claims, including outside legal costs. Give your answer in \$ millions to two decimal places.

### Answer
8.48

### Explanation

- The expected benefit is ${}250{,}000 \times (0.70 \times 1 + 0.20 \times 0.40 + 0.10 \times 0) = \$195{,}000$ a claim.
- The expected legal cost is ${}0.70(18{,}000) + 0.20(9{,}000) + 0.10(25{,}000) = \$16{,}900$ a claim.
- For 40 claims, ${}40 \times (195{,}000 + 16{,}900) = \$8{,}476{,}000$, or **\$8.48 million**.

## Part b (3 points)

The claims manager proposes to hold \$10.00 million, because payment in full is the most likely outcome. She would leave out legal costs, which she treats as a general office expense. Critique the proposal.

### Explanation

A full answer covers the mean against the most likely outcome, the legal costs, and why the total looks prudent although the basis is wrong.

**Sample answer**

- **The most likely outcome isn't a best estimate.** A best estimate has no bias. Under IFRS 17 it is the probability-weighted mean of all the outcomes. Three claims in ten are expected to be settled or denied, so the expected benefit is ${}40 \times 195{,}000 = \$7.80$ million and not \$10.00 million.
- **Legal costs on existing claims belong in the liability.** They relate directly to settling these claims. Leaving out \$0.68 million understates the cost.
- **Two errors don't make a sound estimate.** The first is too high by \$2.20 million and the second too low by \$0.68 million. The total is \$1.52 million above the best estimate, a margin that nobody chose or disclosed. Any allowance for uncertainty belongs in the risk adjustment.

## Part c (1 point)

Six months later a court ruling raises the probability of payment in full on the claims still open. State how the increase in the liability is recognized under IFRS 17.

### Explanation

**Sample answer**

The deaths have occurred, so the claims are in the liability for incurred claims. The increase relates to past service. It is an insurance service expense of the period, and the contractual service margin doesn't change.

Source: CIA, [*Standards of Practice*](https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005) (April 1, 2026), subsection 1120 for the definition of best estimate. IFRS 17, paragraphs 33, 37, 42(b), B65(f) and B97(b), as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036).
