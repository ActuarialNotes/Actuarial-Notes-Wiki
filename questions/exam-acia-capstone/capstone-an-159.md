---
id: "capstone-an-159"
exam: "Exam ACIA-CAPSTONE"
topic: "Equity-Linked Insurance"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Equity-Linked+Insurance
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:81e2f0201f72a4f03d6f6cd227872c44e891f41ad4bb0520a139e9fb3f55413f
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), question 56, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-159.md
---

An insurer sells 1,000 equity-linked policies, each with a single premium of \$50,000. All of the premiums go into the same stock fund. After ten years, each policyholder receives the greater of the fund and the premium. The logarithm of the fund's growth over the ten years, after charges, is normal with mean 0.45 and standard deviation 0.506. Ignore deaths and surrenders.

For a standard normal variable, ${}\Phi(-0.889) = 0.187$ and ${}\Phi(-1.645) = 0.05$.

## Part a (2 points)

Calculate the probability that the guarantee costs the insurer anything, to three decimal places.

### Answer

0.187

### Explanation

The guarantee costs something if the fund is below the premium, so the logarithm of the growth is below 0. The probability is ${}\Phi\left(\frac{0 - 0.45}{0.506}\right) = \Phi(-0.889) = 0.187$.

## Part b (3 points)

Calculate the total payment under the guarantee if the fund's growth is at its 5th percentile, in millions of dollars to one decimal place.

### Answer

15.9

### Explanation

The growth factor is ${}e^{0.45 - 1.645(0.506)} = 0.682$. The fund falls ${}50(1 - 0.682) = 15.9$ million dollars short of the \$50 million of premiums.

## Part c (4 points)

The sales manager suggests selling 10,000 policies, "so that the losses average out as they do for term insurance." Assess the suggestion, and name two actions that would reduce the risk.

### Explanation

**Sample answer**

- Deaths under term insurance are close to independent, so the claims per policy become more predictable as the number of policies grows.
- Here all the policies are in one fund. Either every guarantee pays or none does. With 10,000 policies, the probability in part a is still 0.187 and the payment in part b is ten times as large.
- The insurer could hedge the guarantee with put options or a replicating portfolio, and charge the policyholders for the cost.
- It could also lower the guarantee, for example to 75% of the premium, limit the funds a policyholder may choose, or pass part of the risk to a reinsurer.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), question 56, pp. 111 and 112, on a ten-year maturity guarantee. The figures and the assessment are the solution's own.
