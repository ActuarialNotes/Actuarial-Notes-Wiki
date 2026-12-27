---
id: "f2pc-an-108"
exam: "Exam F2PC"
topic: "Canadian Annual Return"
learning_objective: "IFRS17 financial reporting"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Canadian+Annual+Return
  - Concepts/Liability+for+Incurred+Claims
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:2c07722a73efd794497cadfc1562a8cfb0f651dfb4dee5f6961977e8c81aedc9
  sources:
    - "PC1 Core Financial Statement Quarterly Return (2023 form), pages 20.11-20.22, sha256:1de8ae31f568e91557650a1e78720e2ea7e310953e91ba5210444bea212afae0 — https://www.casact.org/sites/default/files/2022-05/6c_irfs17_core.xlsx"
    - "PC3 Supervisory Annual Return (2023 form), contents and pages 60.35, 60.45 and 60.90, sha256:96f48370b9b23d5ab8a92beb1d4c40d9601362672640c84905ff671b2bd0522d — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_an.xlsx"
    - "OSFI, Property and casualty insurance return (2026), Section IV detailed instructions, pages 20.10-20.60, 60.25, 60.35, 60.45, 60.80, 60.90 and 80.25, sha256:b1d34dc1b5a97674e1837aedd8716633b5446c24a07d7ecec5a976642a4b6e7a — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-iv-detailed-instructions"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-108.md
---

You are reviewing a Canadian P&C insurer's regulatory return for December 31, 2025. All amounts are in millions of dollars, and all of its contracts are measured under the premium allocation approach.

**PC3, page 60.45: net ultimate claims and adjustment expenses, claims development**

| Line | Amount |
| --- | ---: |
| Net ultimate claims, all accident years shown | 1,120.0 |
| Cumulative net claims paid | 880.0 |
| Effect of discounting | (14.0) |
| Effect of the risk adjustment for non-financial risk | 18.0 |

**PC1, ending balances**

| Page | Item | Amount |
| --- | --- | ---: |
| 20.14 | Liabilities for incurred claims, present value of future cash flows | 281.0 |
| 20.14 | Liabilities for incurred claims, risk adjustment | 22.0 |
| 20.14 | Liabilities for remaining coverage | 95.0 |
| 20.18 | Reinsurance held, assets for incurred claims, present value of future cash flows | 50.0 |
| 20.18 | Reinsurance held, assets for incurred claims, risk adjustment | 4.0 |

## Part a (1.5 points)

Calculate the net liability for incurred claims from page 60.45.

### Explanation

- Undiscounted net claim liabilities: ${}1{,}120.0 - 880.0 = 240.0$.
- Net liability for incurred claims: ${}240.0 - 14.0 + 18.0 =$ **\$244.0 million**.

## Part b (1.5 points)

Calculate the same amount from PC1, and the difference between the two.

### Explanation

- Gross liability for incurred claims: ${}281.0 + 22.0 = 303.0$.
- Reinsurance asset for incurred claims: ${}50.0 + 4.0 = 54.0$.
- Net: ${}303.0 - 54.0 =$ **\$249.0 million**.

The PC1 amount is **\$5.0 million higher**.

The liability for remaining coverage isn't used. Page 60.45 covers claims that have already happened.

OSFI's instructions for page 60.45 say that the two amounts should be equal, so the difference is an error to find and correct.

## Part c (2 points)

Suggest two causes for the difference that you would investigate, and state how you would check each.

### Explanation

Any two sensible causes with a check, such as:

- **Reinsurance recoverable recorded in one place only.** A recovery on a large claim may be in the net figures on 60.45 but not in the asset on 20.18. Compare recoveries on large claims with the reinsurance ledger.
- **Different valuation dates or late adjustments.** The financial statements may include an entry made after the claims development exhibit was prepared. Check the closing journal entries against the actuary's final estimates.
- **Discounting or the risk adjustment taken gross in one place and net in the other.** Compare the discount and the risk adjustment, gross and ceded, with the net effects of -14.0 and 18.0. On PC1 the net risk adjustment is ${}22.0 - 4.0 = 18.0$, which agrees. The difference must then be in the present value of future cash flows: ${}281.0 - 50.0 = 231.0$ on PC1, against ${}240.0 - 14.0 = 226.0$ on PC3.
- **Reinsurers' risk of non-performance or a pool's claims treated differently.** Check whether each is included on both pages.

The best answers use the 18.0 match to narrow the search before listing causes. The page layouts are from the 2023 PC1 and PC3 forms. The check is in OSFI's 2026 instructions for the return, section IV, page 60.45.
