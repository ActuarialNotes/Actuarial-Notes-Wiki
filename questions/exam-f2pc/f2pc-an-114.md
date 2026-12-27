---
id: "f2pc-an-114"
exam: "Exam F2PC"
topic: "Underwriting Year"
learning_objective: "Data"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Underwriting+Year
  - Concepts/Accident+Year
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:9fd5c96cbb39c2a7f0975e6ed8e4aa5699cbe10cc1b27c32d4ada62fb0357fc8
  sources:
    - "Friedland, Reserving for Reinsurance (CAS Study Note, Exam 7), pp. 35-37, sha256:6da495a26206ececf40a3c3fc8fb3db04556c940242f5bcffe2b21b7e4445ceb — https://www.casact.org/sites/default/files/2022-11/Exam7_Study_Note_Friedland.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), pp. 4-5, 29-31 and 39-42, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-114.md
---

A Canadian reinsurer writes 12-month quota share treaties on a risks-attaching basis. Treaties in underwriting year 2025 incept evenly through 2025. The insurers' annual policies are written evenly through each treaty's term, and claims occur evenly through each policy's term.

- Ultimate premium for underwriting year 2025 is \$60 million.
- The expected claims ratio is 70%.
- Under these assumptions, 1/6 of the underwriting year's premium is earned in 2025, 4/6 in 2026 and 1/6 in 2027.

## Part a (1.5 points)

Allocate the expected ultimate claims of underwriting year 2025 to accident years, and explain why three accident years are involved.

### Explanation

Expected ultimate claims are ${}60 \times 0.70 = \$42$ million.

| Accident year | Share | Expected claims |
| --- | ---: | ---: |
| 2025 | 1/6 | **\$7 million** |
| 2026 | 4/6 | **\$28 million** |
| 2027 | 1/6 | **\$7 million** |

A treaty incepting on December 31, 2025 covers policies written until December 2026, and those policies are in force until December 2027. The exposure of the underwriting year therefore runs over 36 months.

## Part b (2 points)

At December 31, 2025, reported claims for underwriting year 2025 are \$1.2 million. On average, 4% of an underwriting year's ultimate claims are reported by this date.

An underwriter divides \$1.2 million by \$60 million and announces a 2% claims ratio. Explain the error, and estimate the ultimate claims by the development method and by the Bornhuetter-Ferguson method.

### Explanation

**The error.** The premium is for the whole underwriting year, but only 1/6 of it, \$10 million, has been earned. Most of the claims haven't happened yet, and many that have happened haven't been reported.

- Development method: ${}1.2 / 0.04 =$ **\$30.0 million**, a claims ratio of 50%.
- Bornhuetter-Ferguson: ${}1.2 + 42 \times (1 - 0.04) =$ **\$41.5 million**, a claims ratio of 69%.

The development factor is 25, so a single reported claim of \$100,000 would move the development estimate by \$2.5 million. The Bornhuetter-Ferguson estimate is much more stable at this age.

## Part c (2.5 points)

Give one advantage and one disadvantage of underwriting-year data for the reinsurer. Then name a purpose for which accident-year data are needed, and one for which calendar-year data are enough.

### Explanation

**Advantage.** Claims and premium come from the same treaties, so the results show how each year's terms and pricing performed. This matters most when prices, attachment points or the ceding companies have changed.

**Disadvantage.** One of these:

- The year takes 36 months to be fully exposed, so estimates are late and the factors at early ages are very large.
- One event, such as a hailstorm, is spread over several underwriting years and is hard to isolate.

**Accident-year data are needed** to report claims that have already happened at a year-end, such as the claims development exhibit of the Canadian annual return. Underwriting-year estimates must be split between past and future exposure, as in part a.

**Calendar-year data are enough** to track cash paid, or premium written and earned, in a year. They need no later adjustment, but they mix payments on claims from many accident years.

These points follow Friedland, *Reserving for Reinsurance*, pp. 35–37, and *Estimating Unpaid Claims Using Basic Techniques*, pp. 40–42.
