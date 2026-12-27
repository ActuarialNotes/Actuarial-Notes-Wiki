---
id: "f2pc-an-109"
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
  content_hash: sha256:741ee76f8bebb74e0f130f464ba95778c111ae4a4d329c3ba29dddd211ded4e8
  sources:
    - "PC1 Core Financial Statement Quarterly Return (2023 form), pages 20.11-20.22, sha256:1de8ae31f568e91557650a1e78720e2ea7e310953e91ba5210444bea212afae0 — https://www.casact.org/sites/default/files/2022-05/6c_irfs17_core.xlsx"
    - "PC3 Supervisory Annual Return (2023 form), contents and pages 60.35, 60.45 and 60.90, sha256:96f48370b9b23d5ab8a92beb1d4c40d9601362672640c84905ff671b2bd0522d — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_an.xlsx"
    - "OSFI, Property and casualty insurance return (2026), Section IV detailed instructions, pages 20.10-20.60, 60.25, 60.35, 60.45, 60.80, 60.90 and 80.25, sha256:b1d34dc1b5a97674e1837aedd8716633b5446c24a07d7ecec5a976642a4b6e7a — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-iv-detailed-instructions"
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued), paragraphs 2, 24, 33-35, 103 and B61-B66, sha256:25eef30a7e3b2fe68d57a1e3058da659e71f506d0818bb1d623941d02c25c1e2 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-109.md
---

A Canadian P&C insurer's PC3 annual return for December 31, 2025 contains these amounts, all net of reinsurance and undiscounted, in millions of dollars.

**Page 60.35, all classes, claims of accident years 2024 and prior**

| Item | Amount |
| --- | ---: |
| Liabilities for incurred claims at December 31, 2024 | 180.0 |
| Net amount paid during 2025 | 70.0 |
| Liabilities for incurred claims at December 31, 2025 | 121.0 |

**Page 60.45, estimated ultimate claims**

| Accident year | At December 31, 2024 | At December 31, 2025 |
| --- | ---: | ---: |
| 2021 and prior | 290.0 | 289.0 |
| 2022 | 60.0 | 62.0 |
| 2023 | 66.0 | 73.0 |
| 2024 | 75.0 | 78.0 |

## Part a (1.5 points)

Calculate the prior-year development from page 60.35 and state whether it is an excess or a deficiency.

### Explanation

$$180.0 - 70.0 - 121.0 = -11.0$$

There is a **deficiency of \$11.0 million**. The liability held at the end of 2024 was \$11.0 million less than the payments made since and the amount still needed.

## Part b (1.5 points)

Show that page 60.45 agrees, and identify the accident year that explains most of the development.

### Explanation

| Accident year | Estimate at 2024 less estimate at 2025 |
| --- | ---: |
| 2021 and prior | 1.0 |
| 2022 | (2.0) |
| 2023 | (7.0) |
| 2024 | (3.0) |
| **Total** | **(11.0)** |

The two pages agree. Accident year **2023** accounts for \$7.0 million of the \$11.0 million. Page 60.35 splits the same amount by class of insurance, so the two together show where to look: the class from one and the accident year from the other.

## Part c (2 points)

The chief financial officer notices that "Adjustments to liabilities for incurred claims" on PC1 page 20.14 is \$13.5 million, not \$11.0 million, and asks which is wrong. Explain why neither has to be.

### Explanation

**Sample answer.** The two lines measure related but different things.

- **Reinsurance.** Page 20.14 covers insurance contracts issued, before reinsurance. Page 60.35 calculates its development net of reinsurance. If reinsurers share part of the adverse development, the PC1 amount is larger. The reinsurers' part is in the roll-forward of reinsurance contracts held on page 20.18.
- **Measurement.** The PC1 liability includes discounting and the risk adjustment for non-financial risk. The development on pages 60.35 and 60.45 is undiscounted, and leaves out the risk adjustment. As prior-year claims are paid, some of the risk adjustment held for them is released, which moves the PC1 amount but not the PC3 one.

I would prepare a reconciliation from one to the other, starting with the ceded development. The forms don't set out this reconciliation, so any answer that explains the two differences earns full credit. The layouts are from the 2023 PC1 and PC3 forms, and the calculation on page 60.35 is in section IV of OSFI's 2026 instructions.
