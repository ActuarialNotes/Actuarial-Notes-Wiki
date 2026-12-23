---
id: "inv101-qfipm-2022f-q8"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Corporate Bond"
learning_objective: "Asset Classes"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Corporate+Bond
points: 3.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:24485d16e455672b3ed557c43dfcf3f067a19dfd22cc9239e6f3f1c6fe0e2361
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 12, pp. 27-31, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 12, pp. 44-49, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q8.md
---

Company XYZ is considering issuing a bond, expected to be rated BBB. The company has an option of issuing the bond with either a make-whole call provision or a fixed-price call.

## Part a

Contrast a make-whole call provision and a fixed-price call.

### Explanation

- Fixed price call allows a company to call a bond at a fixed price. Make whole call provision call price varies inversely with interest rates
- Fixed calls are usually used on non-investment grade bonds, Make whole call provisions are primarily used on investment grade.
- Fixed price call are generally require more upfront compensation as risk of call is when interest rates fall and issuer will be incented to call to refinance debt when interest rates fall thus harming the investor.
- Make whole call provision requires less compensation up front as call price increases when interest rates fall, thus investor has some level of protection against falling rates.

### Examiner Report

The candidates performed above average for this part of the question. Most candidates did well listing the "fixed" vs "interest rate dependent" pieces, but almost no candidate brought up the fact that make whole call provisions are used on investment grade.

## Part b

XYZ issued a 10-year bond with a make whole call provision until year 7.5 as follows:

(i) Par value = \$100,000.

(ii) Annual Coupon = \$6,000, payable at the end of the year.

Selected constant-maturity Treasury (CMT) published by the Treasury at the end of 7.5 years are as follows:

| Duration | 6 Mo CMT | 1 Yr CMT | 3 Yr CMT | 7 Yr CMT | 10 Yr CMT |
|---|---|---|---|---|---|
| Current Rate | 0.48 | 1.00 | 1.20 | 2.40 | 3.00 |

PV factors which discount future cashflows to yr 7.5 are provided below:

| Year | | End of year 8 | End of year 9 | End of year 10 |
|---|---|---|---|---|
| Cashflow | | 1 | 1 | 1 |
| Discount rate | | PV of cashflows to yr 7.5 | | |
| | 1.00 | 2.956 | | |
| | 1.05 | 2.953 | | |
| | 1.10 | 2.951 | | |
| | 1.15 | 2.949 | | |
| | 1.20 | 2.947 | | |
| | 1.25 | 2.945 | | |
| | 1.30 | 2.943 | | |
| | 2.40 | 2.896 | | |
| | 2.50 | 2.892 | | |
| | 2.60 | 2.887 | | |
| | 2.70 | 2.883 | | |
| | 2.80 | 2.879 | | |
| | 2.90 | 2.875 | | |
| | 3.00 | 2.871 | | |

7.5 years after the issue of the bond with a make-whole call provision, XYZ is considering exercising their option to redeem their bond.

Calculate the call price.

### Explanation

- Discount rate is determined by the remaining time to maturity. Thus it is interpolated rate between 1 year and 3 year CMTs.

(0.25\*1.00)+(0.75\*1.20)= 1.15% plus make whole call premium of 10bp = 1.25%

- Cash flow is 6,000 at the end of years 8,9 and 10, and 100,000 at the end of year 10. Therefore, annuity factor for coupon cashflows = 2.945
- Compare discounted cashflows to principal plus accrued interest = 1/2 year coupon.
- Make whole provision call price = max[(100,000+3,000), 2.945 \* 6,000+100,000 \* (1/(1+1.25/100)^2.5]=max(103,000,114,611)= \$114.611

> [!note] Editor's note
> The price is \$114,611.

### Examiner Report

The candidates performed as expected for this part of the question. Almost all candidates identified the cashflows correctly. However, very few candidates performed the interpolation on the appropriate discount rates correctly.

## Part c (1.5 points)

XYZ allowed the option to expire and immediately declares a tender offer lasting 6 months using a fixed spread of 12bps. At the end of the 6-month period, selected CMTs published by the treasury are as follows:

| Duration | 6 Mo CMT | 1 Yr CMT | 3 Yr CMT | 7 Yr CMT | 10 Yr CMT |
|---|---|---|---|---|---|
| Current Rate | 0.48 | 0.80 | 0.96 | 1.86 | 1.92 |

(i) Calculate the tender offer price, at the end of year 8, after the coupon payment has been made.

(ii) Describe the advantages of using a tender offer.

### Explanation

(i) Cashflows after year 8 are only counted as PV calculation is as of the end of the tender offer period. Discount rate is interpolated treasury rate for remaining maturity, need to include fixed spread.

Discount rate = (0.80\*.5+ 0.96\*.5) + 12 bps = 1.00/100+0.0012=1.00%[1 pts]

Tender offer price = PV of yr 9 coupon, PV of yr 10 coupon, and PV par amount. 6,000\*(1/1.01) + 106,000 / (1/1.01)^2) = \$109,852

(ii) Advantages of fixed spread tender offers:

- Fixed spread tender offers eliminate the exposure to interest rate risk for both bondholders and the issuer during the tender offer window.
- Firms employ tender offers to eliminate restrictive covenants or to refund debt
- The offer can be or "any or all" of the targeted issue, but it can also be for a fixed dollar amount that is less than the outstanding face value.
- If the firm perceives that the participation is too low, the firm can increase the tender offer price and extend the window.

> [!note] Editor's note
> The last payment is multiplied by $(1/1.01)^2$, not divided by it. The answer of \$109,852 is right.

### Examiner Report

The candidates performed as expected for this part of the question. Many candidates did get the correct tender offer price, but very few candidates were able to provide more than one benefit of tender offers

## Part d (1 point)

The rating agencies downgrade the bond to "B" and XYZ would like to issue additional bonds.

Describe three different kinds of bonds with deferred coupon structures that XYZ can issue to reduce their debt burden.

### Explanation

- Deferred Interest bonds: The most common kind; they sell at a deep discount and do not pay interest for an initial period, typically from 3-7 years. (sometimes referred to as zero coupon bonds)
- Step up bonds: These do pay coupon interest, but the rate is low for an initial period and then increases to a higher coupon rate.
- Payment in kind bonds give the issuers an option to pay cash at a coupon payment date or give the bondholder a similar bond. The period during which the issuer can make this choice varies from 5 to 10 years.

### Examiner Report

The candidates performed brilliantly on this part of the question, with many candidates getting full marks. Some candidates did not provide the names, but provided descriptions, and were given partial credit.

## Part e (1 point)

Revise the following incorrect statements:

(i) An extendible reset bond allows the issuer to reset the bond at a fixed spread over the reference rate, with the index spread being specified in the indenture.

(ii) In modern practice, if a term bond maybe be paid off by a sinking fund, that means that the issuer accumulates a fund in cash or in assets readily sold for cash, that is used to pay bonds at maturity.

(iii) High yield bonds are debt instruments coupled with a derivative position, such as options, forwards, swaps, caps and floors.

(iv) Credit spread is due exclusively to the corporate bond's exposure to credit risk.

### Explanation

(i)

Correct statement is:

An extendible reset bond allows the issuer to reset the coupon rate so that the bond will trade at a predetermined price.

OR

The structure defined in the statement is a typical floating rate issue.

(Either of the above two is acceptable for full credit)

(ii)

In modern practice, "sinking" means that the money is applied periodically to redemption of bonds before maturity.

OR

The above statement above was the meaning of sinking fund many years ago, not in modern practice. (Either of the above two is acceptable for full credit)

(iii) High yield bonds are debt instruments coupled with a derivative position, such as options, forwards, swaps, caps and floors. Correct statement is:

High yield bonds are debt securities issued by corporations with lower than investment grade ratings. Issuing companies are usually looking for money for growth, working capital or other cash flow purposes.

OR

The statement above describes structured notes. (Either of the above two is acceptable for full credit)

(iv)

Correct statement is: The above statement is misleading because the risk profile of corporate bonds differs from treasuries on other dimensions; namely, corporate bonds are less liquid and often have embedded options.

OR

Credit spread is the difference between a corporate bond's yield and the yield on a comparable maturity benchmark treasury security or swap rate.

(Either of the above two is acceptable for full credit)

### Examiner Report

The candidates performed above average for this part of the question. Most candidates were able to correct the description of the sinking fund, while fewer candidates were able to correct the statement about credit spread.
