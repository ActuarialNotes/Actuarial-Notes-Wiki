---
verification:
  status: stale
  confidence: null
  last_checked: 2026-10-18
  last_checked_by: agent:validate-v1
  content_hash: sha256:6f61e8724f8ffc633053c1a9066821dd163b49951ec9c9e445c7e02df560778b
  sources:
    - "CAS Exam 9 Content Outline, Fall 2026, p.5 task C5 wording; pp.7-8 text references (only Coval, Jurek & Stafford C5-C6 and Panning C3, C5 map to C5), sha256:be1980d41470fed30dec1b9af9412f4e936d666e65d01237684acde11f3e7fc8 — https://www.casact.org/sites/default/files/2026-03/Exam_9_CO_2026_Fall.pdf"
    - "Panning, Managing Interest Rate Risk: ALM, Franchise Value, and Strategy (Willis Re, July 2006), pp.1-12 full-text searched (prepay, mortgage, refinanc, callable: none); Executive Summary p.2 (economic value exposed to interest rates; franchise value) duration of franchise value pp.8-9, asset and liability durations and total economic value pp.4, 10, sha256:9f569b0edf7a677b08716b2c06103c0c7826007d00c5a17c5f4d32f129e32278 — https://www.casact.org/sites/default/files/2021-03/9_Panning.pdf"
    - "Coval, Jurek & Stafford, The Economics of Structured Finance (HBS WP 09-060, 2008), full-text searched (prepay, pre-pay, refinanc: none); mortgages appear as collateral whose default and default correlation drive tranche losses (pp.5, 8-18), sha256:887b5c53aeb5367b127322c6972a1c41176e96dc613bc52eee296002b971c551 — https://www.hbs.edu/ris/Publication%20Files/09-060.pdf"
    - "Vanguard Mortgage-Backed Securities Index Fund Summary Prospectus, Dec 17 2021 (SEC EDGAR 497K), Principal Risks: prepayment risk and extension risk definitions, sha256:f382051f9bf3f9f05f66be55386fbb11b996ed87cae07f2ed81f1cf2fb989b8a — https://www.sec.gov/Archives/edgar/data/1021882/000168386321007296/f10518d1.htm"
    - "Federal Reserve Bank of New York, Liberty Street Economics, Convexity Event Risks in a Rising Interest Rate Environment (Mar 2014), sections Extension Risk; Duration and Convexity, sha256:ca74841f42335f144935a150bb0f54379fe00e5bb4f6866a9fd54ac5936179c0 — https://libertystreeteconomics.newyorkfed.org/2014/03/convexity-event-risks-in-a-rising-interest-rate-environment/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Prepayment Risk.md
---

**Prepayment Risk** is the risk that borrowers repay principal earlier than scheduled, usually because interest rates have fallen and [[Refinancing|refinancing]] has become attractive. The investor in the loans then loses any price appreciation above the principal, and has to reinvest the proceeds at lower yields.

Its opposite is **extension risk**, the risk that repayment slows when interest rates rise. The two compare as follows for an investor in a [[Mortgage-Backed Security|mortgage-backed security]]:

| | Prepayment risk | Extension risk |
| --- | --- | --- |
| Interest rates | Fall | Rise |
| Borrowers | Refinance, so principal is repaid early | Refinance less, so principal is repaid more slowly |
| The investor | Loses the higher coupon and reinvests at lower rates | Earns a below-market rate for longer and reinvests at the higher rates later |

> [!idea] The idea
> A mortgage borrower holds an option to repay early, and uses it when rates fall, which is when the loan is worth more than its principal to the investor.

> [!example]- An investor holds $\$1{,}000{,}000$ of mortgages paying 7%. Rates fall to 5% and the borrowers refinance. How much annual interest income does the investor lose? {Example}
> - Before the refinancing, the mortgages pay $0.07 \times 1{,}000{,}000 = \$70{,}000$ a year.
> - The borrowers repay the $\$1{,}000{,}000$ principal, and the investor can reinvest it only at 5%, which pays $0.05 \times 1{,}000{,}000 = \$50{,}000$ a year.
> - A bond that could not be prepaid would have risen in price when rates fell, but the prepaid mortgages return only their principal.
> - The investor loses $70{,}000 - 50{,}000 = \$20{,}000$ of annual interest income.

> [!example]- Rates rise from 5% to 7%. How does extension risk affect an investor holding a pool of 5% mortgages? {Example}
> - At 7%, refinancing a 5% mortgage saves the borrower nothing, so refinancing declines and prepayments fall.
> - The principal comes back more slowly, so the investor earns the below-market 5% for longer.
> - The duration and average life of the security lengthen.
> - The investor's ability to reinvest the principal at 7% is delayed.

## Prepayment risk on Exam 9

Task C5 of the Fall 2026 Exam 9 outline reads "Estimate and manage interest rate and credit risk (e.g., default, prepayment, reinsurance)". The outline names prepayment, with default and reinsurance, as an example of the [[Interest Rate Risk|interest rate]] and [[Credit Risk|credit risk]] of task C5. It says no more about it.

C5's two readings are Panning's *Managing Interest Rate Risk* and Coval, Jurek & Stafford's *The Economics of Structured Finance*. Neither treats prepayment. Panning's interest rate risk is the duration of an insurer's assets, liabilities and franchise value. Coval, Jurek & Stafford's mortgage pools are about default and its correlation. The [[Mortgage-Backed Security#Prepayment conventions|prepayment conventions]] of a mortgage pool, the SMM, the CPR and the PSA benchmark, are not Exam 9 reading material.
