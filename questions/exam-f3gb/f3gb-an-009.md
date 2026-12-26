---
id: "f3gb-an-009"
exam: "Exam F3GB"
topic: "Seriatim Valuation"
learning_objective: "Reserving and claim liabilities"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Seriatim+Valuation
  - Concepts/Group+Long-Term+Disability+Termination+Study
  - Concepts/Disabled+Life+Reserve
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:82382ecd74f02e5c8c933adea32e30d2e8f18fd729a8aa484fe7a21823cdc470
  sources:
    - "CIA, Group Long-term Disability Termination Study (Document 219012, January 2019), pp. 11-12 and 45-48, sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359"
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 7.1.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-009.md
---

An insurer has three open long-term disability claims. The factors are present values of \$1 a month, taken from termination tables that vary by age, gender and duration.

| Claim | Monthly benefit | Factor |
| :--- | ---: | ---: |
| 1 (age 34, disabled 7 months) | \$3,000 | 25 |
| 2 (age 47, disabled 26 months) | \$2,000 | 60 |
| 3 (age 55, disabled 70 months) | \$1,200 | 95 |

A colleague multiplies the total monthly benefit by the simple average of the three factors. How does this reserve compare with a seriatim valuation?

- A) It is the same, because the factors come from the same tables.
- B) It is \$63,000 too high, because the largest benefit is on the shortest claim.
- C) It is \$63,000 too low, because it ignores the longest claim.
- D) It is \$309,000 too high, because it counts each of the benefits three times.
- E) It can't be compared, because a seriatim valuation uses no industry tables.

## Explanation

The seriatim reserve values each claim with its own factor:

$$
3{,}000(25) + 2{,}000(60) + 1{,}200(95) = 75{,}000 + 120{,}000 + 114{,}000 = \$309{,}000
$$

The colleague's reserve is ${}6{,}200 \times (25 + 60 + 95)/3 = 6{,}200 \times 60 = \$372{,}000$, which is $\$63{,}000$ higher. The answer is **B**.

The simple average gives claim 1's large benefit a factor of 60, when its own factor is 25. That adds more than is lost by using 60 in place of 95 on claim 3's small benefit.

- **(A)** The same tables give the same total only if benefits and factors are unrelated.
- **(C)** The size is right and the direction is wrong. The longest claim is included, at a factor that is too low for it.
- **(D)** \$309,000 is the seriatim reserve, not the difference.
- **(E)** A seriatim valuation says how the claims are taken, one by one. It can use any table.

Source: CIA, [*Group Long-term Disability Termination Study*](https://www.cia-ica.ca/publications/219012e/) (Document 219012, January 2019), for the factors by which the tables vary. CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), section 7.1.1. The figures are the solution's own.
