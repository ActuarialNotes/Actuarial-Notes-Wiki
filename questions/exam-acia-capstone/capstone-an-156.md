---
id: "capstone-an-156"
exam: "Exam ACIA-CAPSTONE"
topic: "Modified Net Premium Policy Value"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Modified+Net+Premium+Policy+Value
  - Concepts/Insurance+Premium
  - Concepts/Expenses
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:53ad6c4f0a16355fe6b94710885e61497ac109d527bd7eb25b1a7b511a32b864
  sources:
    - "SOA, Exam FAM-L Sample Solutions (October 2024), sha256:68e8cc7c977cb44ab10909508a1c26d7e1cb02ccecee5761abaec1240f85d48f — https://www.soa.org/globalassets/assets/files/edu/2024/fall/solutions/2024-10-exam-fam-l-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-156.md
---

A fully discrete whole life insurance of \$250,000 is issued to a life aged 45. The interest rate is 4%, and the insurer's life table gives these values:

- ${}q_{45} = 0.0018$
- ${}A_{45} = 0.20329$ and ${}\ddot a_{45} = 20.7145$
- ${}A_{46} = 0.21000$ and ${}\ddot a_{46} = 20.5400$
- ${}\ddot a_{55} = 18.4600$

Expenses are 60% of the first premium plus \$300, and 6% of each later premium plus \$50.

## Part a (2 points)

Calculate the level annual net premium, to the nearest dollar.

### Answer

2453

### Explanation

${}250{,}000(0.20329)/20.7145 = 2{,}453.47$

## Part b (3 points)

Calculate the level annual gross premium by the equivalence principle, to the nearest dollar.

### Answer

2752

### Explanation

The expected present value of the premiums equals that of the benefits and expenses. The first-year expenses are 54% of the premium and \$250 above the renewal expenses, so

$$
G\,\ddot a_{45} = 250{,}000A_{45} + 0.06G\,\ddot a_{45} + 0.54G + 50\ddot a_{45} + 250
$$

$$
G = \frac{50{,}822.5 + 1{,}035.7 + 250}{0.94(20.7145) - 0.54} = 2{,}752.4
$$

## Part c (3 points)

Under full preliminary term valuation, calculate the renewal net premium, to the nearest dollar. The first-year net premium pays for one year of term insurance.

### Answer

2556

### Explanation

The renewal premium is the net premium for the same policy issued at 46: ${}250{,}000(0.21000)/20.5400 = 2{,}556.0$. The first-year premium is ${}250{,}000(0.0018)/1.04 = 432.7$.

## Part d (2 points)

Calculate the full preliminary term policy value at the end of year 10, to the nearest dollar.

### Answer

25316

### Explanation

It is the policy value at duration 9 of the policy issued at 46:

$$
250{,}000\left(1 - \frac{18.4600}{20.5400}\right) = 25{,}316.46
$$

The value with level net premiums is ${}250{,}000(1 - 18.4600/20.7145) = 27{,}209$.

## Part e (3 points)

Explain why an insurer might prefer full preliminary term to level net premiums in the first policy year. Use the figures above.

### Explanation

**Sample answer**

- The insurer collects \$2,752 at issue and pays ${}0.60(2{,}752) + 300 = \$1{,}951$ of expenses, so it keeps about \$801.
- A valuation with level net premiums assumes that \$2,453 of the premium is available for benefits. That overstates what is left by about \$1,650, and the shortfall shows as a loss in the first year.
- Full preliminary term needs only \$433 for the first year and holds no policy value at the end of it. The higher renewal premium, \$2,556 instead of \$2,453, makes up the difference over the rest of the policy.

Source: Society of Actuaries, [*FAM-L Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2024/fall/solutions/2024-10-exam-fam-l-sample-solutions.pdf) (2024), questions 7.13, 7.20 and 7.23, pp. 71 to 76, on modified net premiums. The policy and its values are the solution's own.
