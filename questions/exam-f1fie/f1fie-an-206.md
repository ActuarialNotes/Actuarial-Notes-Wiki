---
id: "f1fie-an-206"
exam: "Exam F1FIE"
topic: "Agency Security"
learning_objective: "Fixed-income securities"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Agency+Security
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0b56701c828d07508b55d526f1d24f7a6328870ff0852648b58d48641e8181ad
  sources:
    - "CMHC, Guarantee of Canada Mortgage Bonds, text of the guarantee, sha256:cf8e257779a3371b308618acc220f9dd717866a21cb0e202a26de710a280e6c3 — https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/securitization/canada-mortgage-bonds/canada-mortgage-and-housing-corporations-guarantee-of-canada-mortgage-bonds"
    - "CMHC, Canada Mortgage Bonds Program User Guide (2018), programme overview and swap terms, sha256:4ab922b839cc6721b3f65cb4ce3a2125d859611c0c2a1813a0579bf37a15fd26 — https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/programguide/cmb-user-guide-2018-en.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-206.md
---

A life insurer is considering moving part of its Government of Canada bonds into Canada Mortgage Bonds (CMBs). For a 10-year term with semi-annual coupons, both bonds trade at par:

| | Yield |
| :--- | ---: |
| Government of Canada bond | 3.43% |
| CMB | 3.85% |

## Part a (2 points)

Explain who owes the payments on a CMB, and what a holder can rely on if the issuer has no money on a payment date.

### Explanation

Canada Housing Trust, a special purpose trust, issues the CMB and owes the payments. It uses the money raised to buy insured mortgages packaged as National Housing Act mortgage-backed securities.

If the trust can't pay on the due date, Canada Mortgage and Housing Corporation (CMHC) must. Its guarantee is of the timely payment of principal and interest. CMHC gives it as agent of the Crown, so it carries the full faith and credit of Canada. The holder doesn't have to wait for the mortgages to be sold.

## Part b (2 points)

The CMB's modified duration at the end of the year will be 7.6. Calculate how far its spread can widen over the year before it returns less than the Government of Canada bond. State one reason the answer is approximate.

### Answer

About 5.5 basis points

### Explanation

The CMB earns ${}3.85\% - 3.43\% = 0.42\%$ more over the year. A widening of $\Delta s$ costs about ${}7.6\,\Delta s$ of its price, so the two are equal at

$$\Delta s = \frac{0.42\%}{7.6} = 0.055\%$$

This is about 5.5 basis points. It is approximate because it treats the price change as a straight line and applies one duration to both bonds, when the Government of Canada bond has a slightly longer duration at its lower yield.

## Part c (3 points)

In a crisis, the Government of Canada yield falls at once by 40 basis points and the CMB spread widens from 42 to 75 basis points.

(i) Calculate the new price of each bond.

(ii) The insurer holds these bonds to raise cash in a crisis. Assess whether the extra yield on the CMB makes it a good replacement.

### Explanation

**(i)** The new yields are ${}3.03\%$ and ${}3.03\% + 0.75\% = 3.78\%$. With 20 half-yearly payments:

- The Government of Canada bond is worth **103.43**.
- The CMB is worth **100.58**.

**(ii)** The two bonds have the same credit behind them, so the 42 basis points are mainly a payment for lower liquidity.

- In the crisis the Government of Canada bond gains 3.4% and the CMB gains only 0.6%. The difference, 2.9% of face value, is almost seven years of the extra yield.
- The spread is widest at the moment the insurer plans to sell.
- A CMB suits money that backs long liabilities, which can be held through a wide spread. For the part kept for emergencies, the Government of Canada bond is the better holding.

An answer that recommends a limited holding of CMBs, sized to the cash need the insurer has already covered, is also sound.

Source: CMHC, [Guarantee of Canada Mortgage Bonds](https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/securitization/canada-mortgage-bonds/canada-mortgage-and-housing-corporations-guarantee-of-canada-mortgage-bonds) for the guarantee, and CMHC, [*Canada Mortgage Bonds Program User Guide*](https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/programguide/cmb-user-guide-2018-en.pdf) (2018) for the structure. The yields and prices are illustrative.
