---
aliases:
  - Mortgage-backed Security
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:3506851ea2d9faada1105832e83d6b18aa61d725a8d3db0f1d0b62855135f63d
  sources:
    - "Fuster, Lucca and Vickery, Mortgage-Backed Securities (New York Fed Staff Report 1001), sections 2.1, 3 and 4.1, sha256:cb9df2877449ce8218695ffa8f278caa5172f5d905f23bda873fd2fe029a972c — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr1001.pdf"
    - "SIFMA, Uniform Practices, chapter SF, Standard Formulas, sections B.2 and C.2, sha256:9ca07655579c51cd2d9bb783d4d3486e99150f19d99ddf7b0782573c1b738784 — https://www.sifma.org/wp-content/uploads/2017/08/chsf.pdf"
    - "Federal Reserve, Trading and Capital-Markets Activities Manual, section 4000, product profile of CMOs (PAC and support tranches), sha256:ff965e3aedf744b095e9327a3bc031eee87cb4e73823d2687be8898cf4174585 — https://www.federalreserve.gov/boarddocs/supmanual/trading/4000p1.pdf"
    - "Investor.gov, Mortgage-Backed Securities and Collateralized Mortgage Obligations, sha256:863b4eeb07c094136c3fd218235e2b576d4de3a3ad198c8c9ead3ba17dc6c11d — https://www.investor.gov/introduction-investing/investing-basics/glossary/mortgage-backed-securities-and-collateralized"
    - "Bhutta, Dokko and Shan, The Depth of Negative Equity and Mortgage Default Decisions (Federal Reserve Board, 2010), abstract, sha256:9f9017abc9f0fca9012bc7214e19ebb96e4cb77f8c95a8920b63eba1c0540b71 — https://federalreserve.gov/PUBS/FEDS/2010/201035/201035pap.pdf"
    - "Foote and Willen, Mortgage-Default Research and the Recent Foreclosure Crisis (Boston Fed Working Paper 17-13), sections 1 to 3, sha256:4872a311b4a0bf2d535dc55dfa920414427a0c3d6020464804fec1c2970bbbc2 — https://www.bostonfed.org/-/media/Documents/Workingpapers/PDF/2017/wp1713.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Mortgage-Backed Security.md
---
A **Mortgage-Backed Security** (MBS) is a bond whose cash flows come from a pool of [[Mortgage Loan|mortgage loans]]: the borrowers' interest, scheduled principal and prepayments are collected by a servicer and passed to the investors. An **agency passthrough** gives each investor a pro rata share of a pool guaranteed by Ginnie Mae, Fannie Mae or Freddie Mac, so the investor bears little default risk but all of the [[Prepayment Risk|prepayment risk]]. A **collateralized mortgage obligation** (CMO) carves the same cash flows into tranches that share out that prepayment risk.

The servicer keeps a fee for collecting payments and handling delinquencies, and the agency keeps a guarantee fee for promising timely payment. The rate investors receive, the net coupon, is

> $$\text{Net coupon} = \text{WAC} - \text{servicing fee} - \text{guarantee fee}$$

- $\text{WAC}$ is the pool's weighted average coupon, the mortgage rate the borrowers pay.

The passthrough rate is therefore below the WAC. Each month, the cash flow to investors is

> $$\text{CF}_t = \text{Net interest}_t + \text{Scheduled principal}_t + \text{Prepayment}_t$$

- $t$ is the month.
- $\text{Net interest}_t$ is the net coupon on the month's starting balance.
- $\text{Scheduled principal}_t$ is the principal in the borrowers' level payment at the WAC.
- $\text{Prepayment}_t$ is the principal paid ahead of schedule.

## Prepayment conventions

The single monthly mortality (SMM) is the fraction of the balance left after the month's scheduled principal that is prepaid in the month. The conditional prepayment rate (CPR) is its annualised equivalent, so

> $$\text{SMM} = 1 - (1 - \text{CPR})^{1/12}$$

The SMM applies to the balance after the month's scheduled principal.

100% PSA assumes a CPR of 0.2% in the first month, rising by 0.2% a month to 6% at month 30 and level after that. A pool is quoted as a multiple of it, such as 150 PSA, rather than as a model of borrower behavior. At a speed of $\text{PSA}$, the CPR in month $t$ is

> $$\text{CPR}_t = \frac{\text{PSA}}{100} \times 6\% \times \min\!\left(\frac{t}{30},\ 1\right)$$

- $t$ is the loan age in months.

The CPR depends on the age of the loans, not the age of the security. A seasoned pool past month 30 prepays at the full $6\% \times \text{PSA}/100$ from its first month as a security.

> [!example]- What is this passthrough's first-month cash flow to investors? {Example}
> A newly issued agency passthrough is backed by a $\$100$ million pool of 30-year fixed-rate mortgages with a WAC of 6.5%. The servicing and guarantee fees total 0.5%, so the net coupon is 6.0%. Prepayments run at 150 PSA.
>
> > [!answer]-
> > - The borrowers' monthly payment at $i = 0.065/12$ over 360 months is $100{,}000{,}000 \times i/\left(1 - (1+i)^{-360}\right) = \$632{,}068.02$.
> > - Their interest is $100{,}000{,}000 \times i = \$541{,}666.67$, so the scheduled principal is $632{,}068.02 - 541{,}666.67 = \$90{,}401.36$.
> > - The investors' net interest is $100{,}000{,}000 \times 0.06/12 = \$500{,}000.00$.
> > - In month 1 the CPR is $1.5 \times 0.2\% = 0.3\%$, so $\text{SMM} = 1 - (1 - 0.003)^{1/12} = 0.0002503444$.
> > - The prepayment is $0.0002503444 \times 99{,}909{,}598.64 = \$25{,}011.81$, on the balance after scheduled principal.
> > - The cash flow to investors is $500{,}000.00 + 90{,}401.36 + 25{,}011.81 = \$615{,}413.17$.
> > - The servicer and the agency keep the other $\$41{,}666.67$ of interest, and the pool balance falls to $\$99{,}884{,}586.83$.

## Agency credit

Ginnie Mae securities carry the full faith and credit of the U.S. government, and Fannie Mae and Freddie Mac securities carry the guarantee of those government-sponsored enterprises. Agency MBS are therefore priced as rate products, and their spread over Treasuries pays mainly for the prepayment option.

## Collateralized mortgage obligations

In a **sequential-pay CMO**, the tranches receive interest on their own balances, but all principal goes to the first tranche until it is retired, then to the second, and so on. The early tranches get short, fairly stable cash flows and the last tranche a long one, so investors can match the MBS to liabilities of different lengths.

A **planned amortization class** (PAC) tranche receives principal on a fixed schedule as long as prepayments stay within a band of speeds, such as 100 to 300 PSA. The **support** (companion) tranches absorb the excess or shortfall, so they carry the prepayment risk the PAC investors avoid. The pool's total prepayment risk is unchanged. CMOs only redistribute it, as tranching redistributes default risk in [[Structured Finance]].

> [!example]- How are this month's interest and principal allocated in this sequential-pay CMO? {Example}
> A sequential-pay CMO has tranches A, B and C with original balances of $\$40$ million, $\$35$ million and $\$25$ million, each paying a 6.0% coupon. At the start of a month, tranche A has $\$2$ million left, and B and C are untouched. The pool pays $\$3.5$ million of principal, scheduled and prepaid, that month.
>
> > [!answer]-
> > - Each tranche earns interest on its own balance at $0.06/12 = 0.5\%$ a month: $\$10{,}000$ to A, $\$175{,}000$ to B and $\$125{,}000$ to C.
> > - Principal goes to A until it is retired, so A receives $\min(3{,}500{,}000,\ 2{,}000{,}000) = \$2{,}000{,}000$.
> > - The rest, $3{,}500{,}000 - 2{,}000{,}000 = \$1{,}500{,}000$, goes to B, which now has $\$33.5$ million.
> > - C receives interest only. Its principal does not start until B is gone, which is why the last tranche is the longest and the most exposed to extension when rates rise.

## Mortgage default models

A **private-label** MBS has no agency guarantee, so its investors bear the borrowers' defaults and need a model of how many there will be. There are three main kinds:

- An **option model** treats default as a choice. The borrower holds a [[Put Option|put option]] to give the house to the lender in place of the loan balance, and uses it when the house is worth less than the mortgage, counting the value of keeping the option open. House prices and interest rates drive the result.
- A **double-trigger model** needs two events, a house worth less than the loan and a shock such as a lost job. A borrower with positive equity who has a shock can sell the house and repay.
- A **hazard model** is fitted to the histories of many loans. It gives a monthly rate of default for each age and set of borrower and loan features, alongside a competing rate of prepayment, since a loan can end only once.

The first is built on theory but predicts too many defaults. Many borrowers go on paying when the house is worth less than the loan. In a [Federal Reserve study](https://federalreserve.gov/PUBS/FEDS/2010/201035/201035pap.pdf) of non-prime loans made in 2006 with no down payment, about 80% of defaults came from an income shock together with negative equity. A hazard model is only as good as the house prices put into it. [Foote and Willen](https://www.bostonfed.org/-/media/Documents/Workingpapers/PDF/2017/wp1713.pdf), who review all three kinds, find that once house prices had fallen, defaults in the 2008 crisis ran much as such models predicted. The forecast of house prices was what failed.

Any of them gives a default rate for each month. The market quotes it as a conditional default rate (CDR), an annual rate, and the monthly default rate (MDR) follows as the SMM does from the CPR. The pool's loss in month $t$ is then

> $$\text{Loss}_t = \left[1 - (1 - \text{CDR}_t)^{1/12}\right] \times B_{t-1} \times \text{Severity}_t$$

- $B_{t-1}$ is the balance of performing loans at the start of the month.
- $\text{Severity}_t$ is the share of the defaulted balance lost after the house is sold.

> [!example]- What does this private-label pool lose in a month, and who bears it? {Example}
> A $\$100$ million pool has a CDR of 4.8% and a severity of 40%. The tranche that takes the first losses is $\$6$ million. Ignore scheduled principal and prepayments.
>
> > [!answer]-
> > - The MDR is $1 - (1 - 0.048)^{1/12} = 0.0040908$.
> > - Loans of $0.0040908 \times 100{,}000{,}000 = \$409{,}080$ default in the first month.
> > - The loss is $0.40 \times 409{,}080 = \$163{,}632$, and it comes off the first-loss tranche. The other $\$245{,}448$ is recovered and paid out as principal.
> > - The first year's losses are $0.40 \times 0.048 \times 100 = \$1.92$ million. At this pace the first-loss tranche is gone in about 3.3 years, and the next tranche starts to lose.

To value the security, future interest rates and house prices are simulated together. On each path the model gives defaults and prepayments, the loss formula and the tranche rules give the cash flows, and the price is the average discounted value. One pair of rates for every path hides the main risk, because a fall in house prices raises defaults and severity at the same time.

## Negative convexity

When rates fall, borrowers refinance and principal returns at par just when it is worth more, so the price rises less than a bond's would. When rates rise, prepayments slow and the security lengthens as it loses value. The [[Convexity|convexity]] is negative, and the security's duration is measured as effective duration under a prepayment model.

Insurers hold agency MBS for their liquidity, credit quality and spread. Their shortening when rates fall can open a mismatch against fixed liabilities, which [[Asset-Liability Management|asset-liability management]] must monitor.

> [!trap] Paying investors the WAC
> The borrowers' payment and the scheduled principal come from the WAC, but the investors' interest uses the net coupon. In the passthrough example, paying investors the 6.5% WAC gives $\$541{,}666.67$ of interest in month 1, overstating it by the $\$41{,}666.67$ of fees.
