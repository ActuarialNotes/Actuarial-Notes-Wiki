---
id: "f1ila-an-008"
exam: "Exam F1ILA"
topic: "Data Validation"
learning_objective: "Data"
difficulty: hard
type: multi-part
bloom: create
wiki_link:
  - Concepts/Data+Validation
  - Concepts/Data+Quality
  - Concepts/Latent+Liability
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:24c758e740111706c2ca5207069fb813b568e139870e560be0ff8fbbbaa0316d
  sources:
    - "CIA, Standards of Practice (April 1, 2026), subsection 1440, paragraphs .07 to .14, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, Appendix A, liability for incurred claims — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-008.md
---

An insurer is preparing the valuation of 62,000 paid-up whole life policies. The in-force file shows 1,300 insureds aged over 100, of whom 240 are over 110. The insurer has had no contact with most of these policyholders for ten years or more.

## Part a (2 points)

Explain what the file suggests and how it affects the valuation.

### Explanation

**Sample answer**

So many insureds over 100, and any number over 110, isn't believable. Many of them have probably died without a claim being made, because no premiums are due and the family may not know of the policy. The file is therefore not reliable for this purpose, since it is incomplete on deaths.

The valuation treats a dead insured as alive. The policy carries the present value of a future benefit when the full benefit is already owed, so the liability is too low. The obligation is also in the wrong place: it belongs in the liability for incurred claims and not in the liability for remaining coverage. Mortality studies on the block will understate the death rates at high ages.

## Part b (2 points)

The insurer traces a random sample of 120 of the 1,300 insureds and finds that 84 have died. The average death benefit on the policies of the 1,300 is \$15,000 and the average liability held is \$12,900. Estimate the increase in the liability for the whole group, in \$000. Give your answer to the nearest whole number.

### Answer
1911

### Explanation

- The share who have died is ${}84/120 = 70\%$, so the estimate is ${}0.70 \times 1{,}300 = 910$ unreported deaths.
- Each needs ${}15{,}000 - 12{,}900 = \$2{,}100$ more.

$$
910 \times 2{,}100 = \$1{,}911{,}000
$$

The increase is about **\$1,911 thousand**. It ignores interest that may be owed from the date of death and the cost of tracing the beneficiaries. The sample proportion also has sampling error.

## Part c (4 points)

Design a yearly validation process that would find this problem and others like it before the next valuation. Give at least four checks. For each, say what it would find.

### Explanation

A full answer gives four or more distinct checks, ties each to an error it would find, and says who follows up the exceptions.

**Sample answer**

| Check | What it would find |
| :--- | :--- |
| Range test on attained age, with a list of every insured over 100 | Unreported deaths and wrong dates of birth |
| Match of the file to an outside record of deaths | Deaths that the family hasn't claimed |
| Movement check: last year's policies plus new issues less deaths, surrenders and maturities equals this year's count | Policies lost, duplicated or never removed |
| Reconciliation of premiums, claims and policy counts to the ledger and the administration system | Extracts that leave out a product or a system |
| Consistency between fields, such as paid-up status with a premium still due | Coding errors within a record |
| Yearly letter to a random sample of paid-up policyholders | Lost contact and other errors that the file can't show |

The administration department clears each exception and records the correction. The actuary reviews the exceptions still open, decides whether they are material, and records the assumption made for them. The results are kept, so that next year's exceptions can be compared with this year's.

Source: CIA, [*Standards of Practice*](https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005) (April 1, 2026), subsection 1440, paragraphs .07 to .14. IFRS 17, Appendix A, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The figures and the process are the solution's own.
