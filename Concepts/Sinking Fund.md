---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:d4320b5b426a9dc411d8d3217b82ff9f54d346a934268fcae12cf48438778331
  sources:
    - "Olivier, Business Math (LibreTexts), 14.3 Sinking Fund Schedules, sha256:d67c76fc93c28538bf108b945b0f4e4611e9c87302cd8f00f101c257505d6cea — https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/14%3A_Bonds_and_Sinking_Funds/14.03%3A_Sinking_Fund_Schedules"
    - "Olivier, Business Math (LibreTexts), 14.4 Debt Retirement and Amortization, sha256:c557c2552d31b26baea9fbbf20e20d9d90c0e5020f25f4de469a91658f370045 — https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/14%3A_Bonds_and_Sinking_Funds/14.04%3A__Debt_Retirement_and_Amortization"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Sinking Fund.md
---

A **Sinking Fund** is an account into which a borrower makes regular deposits so that it holds enough to repay a [[Loans|loan]] in one payment at the end. The lender receives only [[Interest|interest]] until then. The level deposit is

> $$D = \frac{L}{s_{\overline{n}|j}}$$

- $L$ is the loan and $n$ is the number of deposits.
- $j$ is the rate the fund earns each period, which can differ from the loan rate $i$.
- $s_{\overline{n}|j} = \frac{(1+j)^n - 1}{j}$.

> [!example]- What is the borrower's total payment each year? {Example}
> A $\$50{,}000$ loan at $7\%$ is repaid after 10 years from a sinking fund that earns $5\%$. Interest and deposits are paid at the end of each year.
>
> > [!answer]-
> > - Interest to the lender is $0.07 \times 50{,}000 = 3{,}500.00$.
> > - The deposit is $50{,}000 / s_{\overline{10}|0.05} = 50{,}000/12.577893 = 3{,}975.23$.
> > - The total is $\$7{,}475.23$ a year.
> > - Level payments by the [[Amortization|amortization method]] at $7\%$ would be $\$7{,}118.88$. The sinking fund costs more because the fund earns less than the loan charges.

[[Loan Repayment Comparison#The sinking fund method|Loan Repayment Comparison]] sets the two methods side by side.

## Net balance of the loan

The lender is owed $L$ until the end, but the borrower already holds part of it in the fund. The **net balance** just after deposit $t$ is

> $$L - D\,s_{\overline{t}|j}$$

> [!example]- What is the net balance after four deposits? {Example}
> The loan is the one above, with a deposit of $\$3{,}975.23$ and a fund rate of $5\%$.
>
> > [!answer]-
> > - The fund holds $3{,}975.23 \times s_{\overline{4}|0.05} = 3{,}975.23 \times 4.310125 = 17{,}133.73$.
> > - The net balance is $50{,}000 - 17{,}133.73 = \$32{,}866.27$.

## Net interest and principal in a payment

The fund's interest offsets part of the interest on the loan. The **net interest** in period $t$ is

> $$i\,L - j\,D\,s_{\overline{t-1}|j}$$

The rest of the total payment is the fall in the net balance, which is the principal repaid in the period:

> $$D\,(1+j)^{t-1}$$

> [!example]- How does the fifth payment split between interest and principal? {Example}
> The loan is the one above, and the fund held $\$17{,}133.73$ after four deposits.
>
> > [!answer]-
> > - The fund earns $0.05 \times 17{,}133.73 = 856.69$ in year 5.
> > - Net interest is $3{,}500 - 856.69 = \$2{,}643.31$.
> > - Principal repaid is $3{,}975.23 \times 1.05^4 = \$4{,}831.92$.
> > - The two add to the total payment of $\$7{,}475.23$.

## Finding a missing quantity

With total payment $T$ each period, the four quantities are tied by

> $$(T - iL)\,s_{\overline{n}|j} = L$$

Given all but one, the equation is solved for the one left. The loan amount, for example, is $L = \dfrac{T\,s_{\overline{n}|j}}{1 + i\,s_{\overline{n}|j}}$. The rates $i$ and $j$ play different parts: $i$ is found directly, while $j$ or $n$ comes from $s_{\overline{n}|j} = \dfrac{L}{T - iL}$.

When the borrower refinances or repays early, the fund is used first. The new loan is the net balance at that date.

> [!trap] Using one rate for both parts
> The loan rate $i$ applies to the whole loan $L$ every period, since none of it has been repaid. The fund rate $j$ applies only to the deposits.
