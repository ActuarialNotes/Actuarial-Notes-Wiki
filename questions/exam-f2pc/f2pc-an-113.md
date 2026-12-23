---
id: "f2pc-an-113"
exam: "Exam F2PC"
topic: "Homogeneity"
learning_objective: "Data"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Homogeneity
  - Concepts/Underwriting+Year
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:8b5a3e1ac9600720e5ef761a1c6b8c52922b761f7459c5c2026d6cafa5f11403
  sources:
    - "CIA educational note, IFRS 17 - Actuarial Considerations Related to Liability for Remaining Coverage in P&C Insurance Contracts (June 2022), pp. 13-14 and 40, sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333 — https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf"
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued), paragraphs 2, 24, 33-35, 103 and B61-B66, sha256:25eef30a7e3b2fe68d57a1e3058da659e71f506d0818bb1d623941d02c25c1e2 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), pp. 4-5, 29-31 and 39-42, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-113.md
---

A Canadian insurer writes annual commercial property policies throughout the year. For IFRS 17, it has one portfolio and forms a new group of contracts for each calendar year of issue.

The actuary estimates unpaid claims by accident year for the whole portfolio. The estimate for accident year 2025 is \$24.0 million.

| Group (year of issue) | Premium earned in 2025 | Expected claims ratio |
| --- | ---: | ---: |
| 2024 | \$22.0 million | 70% |
| 2025 | \$26.0 million | 60% |

Rates were increased on January 1, 2025, for new and renewal policies.

## Part a (1 point)

Explain why the accident-year estimate can't be assigned directly to one IFRS 17 group.

### Explanation

Accident year 2025 holds the claims that happened in 2025, whichever year the policy was issued. Policies issued in 2024 were still in force for part of 2025, so the accident year includes claims from both groups. An IFRS 17 group here corresponds to an underwriting year, which follows the policies issued in one year through all of their claims.

## Part b (2 points)

Allocate the \$24.0 million to the two groups in proportion to expected claims. Compare the result with an allocation by earned premium.

### Explanation

| Group | Expected claims | Allocation by expected claims | Allocation by earned premium |
| --- | ---: | ---: | ---: |
| 2024 | ${}22.0 \times 0.70 = 15.4$ | ${}24.0 \times 15.4/31.0 =$ **\$11.9 million** | ${}24.0 \times 22/48 =$ \$11.0 million |
| 2025 | ${}26.0 \times 0.60 = 15.6$ | ${}24.0 \times 15.6/31.0 =$ **\$12.1 million** | ${}24.0 \times 26/48 =$ \$13.0 million |

Expected claims are the better basis here. A dollar of 2025 premium covers less risk than a dollar of 2024 premium, because of the rate increase. Earned premium would move \$0.9 million of claims from the 2024 group to the 2025 group and make the 2025 policies look less profitable than they are.

## Part c (2 points)

An auditor asks why the actuary doesn't estimate each group from its own triangle. Defend the use of the whole portfolio, and name one situation in which it would no longer be suitable.

### Explanation

**Defence.** The two groups hold the same product, sold and settled in the same way, so their claims should develop alike. Combining them gives more claims at each age and a more credible pattern than either group has alone. The data are already kept by accident year, and the newest group has almost no history.

IFRS 17, paragraph 24, allows cash flows to be estimated at a higher level than the group, as long as the actuary can then allocate the right amount to each group. Part b does this.

**When it would stop being suitable.** The groups would no longer be homogeneous if, for example, the 2025 policies had a much higher deductible, a new exclusion or a different class of risk. Their claims would then develop differently, and the portfolio pattern would fit neither group well.

The paragraph is quoted in the CIA's educational note on the liability for remaining coverage (June 2022, p. 13).
