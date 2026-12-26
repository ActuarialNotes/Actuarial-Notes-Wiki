---
id: "f1fie-an-208"
exam: "Exam F1FIE"
topic: "Municipal Bond"
learning_objective: "Fixed-income securities"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Municipal+Bond
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:5075ec442bab36373a426d7b68808c19e1edce189af90e30b5d0e72813fe5ae7
  sources:
    - "Municipal Act, 2001 (Ontario), s. 408(2.1), (3), (4), (7), (8) and s. 409, sha256:bc57899f75b772b2c20be4bd4369b93cc85b3dec17219f875bdc40bff155d3a9 — https://www.ontario.ca/laws/docs/01m25_e.doc"
    - "Union of BC Municipalities, Fact Sheet 13, sections on borrowing and the Debt Reserve Fund, sha256:730ead85dedf13cd3ea1de1ac0f404b4541c36e825730b9152cd446e92a15899 — https://www.ubcm.ca/sites/default/files/2026-03/13%20MFA%20-%202024%20update.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-208.md
---

An analyst is comparing two 20-year bonds for an insurer's long-term portfolio. One is a debenture of an Ontario city. The other is a bond of the Municipal Finance Authority of British Columbia (MFA).

## Part a (3 points)

Compare how the law protects the holder of each bond.

### Explanation

**Ontario city**

- The city may borrow for the long term only to pay for capital works.
- The debt may not last longer than the life of the work, or 40 years.
- The principal and interest due each year must be raised in the city's levy.
- All its debentures rank equally, whenever they were issued.
- The holder relies on that one city.

**MFA**

- The MFA borrows for the local governments of the province and lends to them through their regional districts.
- It keeps 1% of each borrowing in a debt reserve fund and must draw on it if it is short of money for a payment.
- If the fund falls below half of its required level, its trustees must tax property across the province to refill it. No other government has to approve the tax.
- The holder relies on many local governments at once.

The MFA bond's risk is spread more widely, and it has a source of money ready before any payment is missed.

## Part b (2 points)

The Ontario debenture is a sinking fund issue of $\$40$ million. The city pays a level amount into the fund at the end of each of the 20 years, set on the assumption that the fund earns 3.5% a year.

Calculate the yearly payment, and the shortfall at maturity if the fund earns 2.5% a year instead and the payments aren't changed.

### Answer

Payment of about 1.414 million dollars and a shortfall of about 3.87 million dollars

### Explanation

The payment is

$$\frac{40{,}000{,}000}{\left(1.035^{20} - 1\right)/0.035} = \$1{,}414{,}443$$

At 2.5% the fund grows to

$$1{,}414{,}443 \times \frac{1.025^{20} - 1}{0.025} = \$36{,}131{,}464$$

The shortfall is about $\$3{,}869{,}000$. The bond is still the city's obligation for its full amount, so the city has to find the rest from its other revenue.

## Part c (2 points)

The Ontario debenture yields 25 basis points more than the MFA bond. The analyst concludes that the market expects the city to default more often. Explain why this conclusion may be wrong, and what else to check.

### Explanation

The spread pays for more than expected default losses. A city's issue is small and trades rarely, so part of the 25 basis points is for liquidity. Part is a premium for the uncertainty of holding one borrower.

The analyst should check the size of each issue and how often it trades, the ratings and the reasons given for them, the city's debt compared with its revenue, and whether the two bonds have the same coupon structure and sinking fund terms. An insurer that will hold the bond to maturity can be paid for illiquidity without suffering from it.

Source: [Municipal Act, 2001](https://www.ontario.ca/laws/statute/01m25) (Ontario), section 408. Union of BC Municipalities, [Fact Sheet 13: The Municipal Finance Authority](https://www.ubcm.ca/sites/default/files/2026-03/13%20MFA%20-%202024%20update.pdf). The figures in parts b and c are illustrative.
