// The problems printed without their answers in an exam's workbook
// (docs/study-guide-book.md), by concept. The vault's own: none is taken from
// a published question. Every answer is worked out here from the question's
// figures, never typed, and is printed only in the key at the back.
//
// In a question, `\( … \)` is maths and a `$` before a digit is a dollar sign.

/** How an answer is printed: money, a percentage to two decimals, a number to that many decimals, or words. */
type Shown = '$' | '%' | number

const T = String.raw
/** `[question, value, how it's printed]`, or a list of labelled answers. */
type Row = [question: string, value: number | string, as?: Shown] | [question: string, many: [label: string, value: number | string, as?: Shown][]]

const { exp, log: ln, ceil, floor } = Math
const v = (i: number, t = 1) => (1 + i) ** -t
/** Annuity-immediate, present and accumulated. */
const a = (n: number, i: number) => (1 - v(i, n)) / i
const s = (n: number, i: number) => ((1 + i) ** n - 1) / i
const ad = (n: number, i: number) => a(n, i) * (1 + i)
const sd = (n: number, i: number) => s(n, i) * (1 + i)
const Ia = (n: number, i: number) => (ad(n, i) - n * v(i, n)) / i
const Da = (n: number, i: number) => (n - a(n, i)) / i
/** A geometric annuity-immediate, first payment 1. */
const geo = (n: number, i: number, g: number) => (1 - ((1 + g) / (1 + i)) ** n) / (i - g)
/** The effective rate over `years` at an annual effective `i`. */
const eff = (i: number, years: number) => (1 + i) ** years - 1
const pv = (flows: [t: number, amount: number][], i: number) => flows.reduce((sum, [t, c]) => sum + c * v(i, t), 0)
const mac = (flows: [number, number][], i: number) => pv(flows.map(([t, c]) => [t, c * t]), i) / pv(flows, i)
const macC = (flows: [number, number][], i: number) => pv(flows.map(([t, c]) => [t, c * t * t]), i) / pv(flows, i)
const bond = (F: number, coupon: number, n: number, j: number, C = F) => coupon * a(n, j) + C * v(j, n)
const bondFlows = (F: number, coupon: number, n: number): [number, number][] => Array.from({ length: n }, (_, k) => [k + 1, coupon + (k + 1 === n ? F : 0)])
/** The root of a function that changes sign once between lo and hi. */
function solve(f: (x: number) => number, lo: number, hi: number): number {
  const up = f(hi) > 0
  for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (f(m) > 0 === up) hi = m; else lo = m }
  return (lo + hi) / 2
}
/** What is owed after t payments of K. */
const owed = (L: number, K: number, i: number, t: number) => L * (1 + i) ** t - K * s(t, i)
/** Full payments made on a loan repaid by K at the end of each period. */
const full = (L: number, K: number, i: number) => floor(-ln(1 - (L * i) / K) / ln(1 + i))

const FM: Record<string, Row[]> = {
  'Present Value': [
    [T`At an effective annual rate of 6%, what is the present value of $8,000 due in 9 years?`, 8000 * v(.06, 9), '$'],
    [T`At 4% a year, what is the present value of $2,000 due in 1 year, $1,500 due in 3 years and $4,000 due in 6 years?`, pv([[1, 2000], [3, 1500], [6, 4000]], .04), '$'],
  ],
  'Current Value': [
    [T`At 6% a year, what is the current value at time 3 of $500 paid at time 1 and $900 paid at time 5?`, 500 * 1.06 ** 2 + 900 * v(.06, 2), '$'],
    [T`You paid $2,000 for a share 3 years ago and will sell it for $2,600 in 2 years. At 4%, what is their net current value today, counting the purchase as negative?`, -2000 * 1.04 ** 3 + 2600 * v(.04, 2), '$'],
  ],
  'Accumulated Value': [
    [T`At 7% a year, what is the accumulated value at time 6 of $1,200 paid at time 1 and $700 paid at time 4?`, 1200 * 1.07 ** 5 + 700 * 1.07 ** 2, '$'],
    [T`$5,000 is deposited at time 0 at 4% a year, and $1,000 is withdrawn at time 3. What is the fund worth at time 7?`, 5000 * 1.04 ** 7 - 1000 * 1.04 ** 4, '$'],
  ],
  'Interest Rate': [
    [T`$3,000 grows to $4,200 in 7 years under compound interest. What is the annual effective rate?`, 1.4 ** (1 / 7) - 1, '%'],
    [T`A zero-coupon bond paying $1 in 6 years costs $0.72. What is the 6-year spot rate?`, .72 ** (-1 / 6) - 1, '%'],
  ],
  'Simple Interest': [
    [T`$4,500 is invested at 6% simple interest. What is it worth after 20 months?`, 4500 * (1 + .06 * 20 / 12), '$'],
    [T`A fund earns 4% simple interest. What is its effective rate of interest in year 7?`, .04 / 1.24, '%'],
  ],
  'Compound Interest': [
    [T`$2,500 is invested for 6 years at 5% a year. How much more is it worth under compound interest than under simple interest?`, 2500 * (1.05 ** 6 - 1.3), '$'],
    [T`$6,000 is deposited at 4% compound interest. How much interest is credited in year 5?`, 6000 * 1.04 ** 4 * .04, '$'],
  ],
  'Accumulation Function': [
    [T`An account has \(a(t) = 1 + 0.02t + 0.005t^2\). What does $400 invested at time 0 grow to by time 6?`, 400 * (1 + .12 + .18), '$'],
    [T`With \(a(t) = 1 + 0.02t + 0.005t^2\), what does $400 invested at time 2 accumulate to by time 6?`, 400 * 1.3 / 1.06, '$'],
  ],
  'Future Value': [
    [T`At 5.5% a year, what is the future value of $3,200 after 8 years?`, 3200 * 1.055 ** 8, '$'],
    [T`$2,000 earns 6% a year for 4 years and then 4% a year for 3 years. What is its future value after 7 years?`, 2000 * 1.06 ** 4 * 1.04 ** 3, '$'],
  ],
  'Net Present Value': [
    [T`A project costs $20,000 today and returns $5,500 at the end of each of the next 5 years. What is its net present value at 9%?`, 5500 * a(5, .09) - 20000, '$'],
    [T`An investment costs $5,000 today and pays $2,000 in one year and $3,800 in three years. Is its yield rate above or below 7%?`, pv([[0, -5000], [1, 2000], [3, 3800]], .07) < 0 ? 'Below' : 'Above'],
  ],
  'Discount Factor': [
    [T`At 7% a year, what is the discount factor for 4 years?`, v(.07, 4), 6],
    [T`The discount factor for 8 years is 0.7. What is the annual effective rate?`, .7 ** (-1 / 8) - 1, '%'],
  ],
  'Discount Rate': [
    [T`A fund's accumulation function is \(a(t) = 1 + 0.03t^2\). What is the rate of discount in year 2?`, (1.12 - 1.03) / 1.12, '%'],
    [T`The discount factor for one quarter is 0.985. What is the annual effective discount rate?`, 1 - .985 ** 4, '%'],
  ],
  'Convertible m-thly': [
    [T`At 9% convertible monthly, what is the present value of $5,000 due in 3 years?`, 5000 * v(.0075, 36), '$'],
    [T`Payments are quarterly, and the rate is 6% convertible monthly. What is the effective rate per quarter?`, eff(.005, 3), '%'],
  ],
  'Nominal Interest Rate': [
    [T`What is $4,000 worth after 5 years at 8% convertible quarterly?`, 4000 * 1.02 ** 20, '$'],
    [T`What annual effective rate is equivalent to 9% convertible semiannually?`, eff(.045, 2), '%'],
  ],
  'Effective Rate': [
    [T`A fund's amount function is \(A(t) = 200 + 8t\). What is the effective rate of interest in year 4?`, 8 / 224, '%'],
    [T`The annual effective rate is 6.5%. What is the equivalent effective rate per quarter?`, eff(.065, .25), '%'],
  ],
  'Real Rate of Interest': [
    [T`A deposit earns 6% a year, and inflation is 2.5% a year. What is the real rate of interest?`, 1.06 / 1.025 - 1, '%'],
    [T`The real rate of interest is 3% a year and inflation is 4% a year. What rate of interest does the deposit earn?`, 1.03 * 1.04 - 1, '%'],
  ],
  'Force of Interest': [
    [T`The annual effective rate is 8%. What is the equivalent constant force of interest?`, ln(1.08), '%'],
    [T`Under a constant force of interest of 6%, what does $1,500 accumulate to in 5 years?`, 1500 * exp(.3), '$'],
  ],
  'Equation of Value': [
    [T`At 5%, what single payment at the end of year 4 replaces debts of $3,000 due in 1 year and $2,500 due in 6 years?`, 3000 * 1.05 ** 3 + 2500 * v(.05, 2), '$'],
    [T`At 7%, a $6,000 loan is repaid by \(X\) in 2 years and \(2X\) in 4 years. What is \(X\)?`, 6000 / (v(.07, 2) + 2 * v(.07, 4)), '$'],
  ],
  'Fund Accumulation': [
    [T`A fund earns 5% a year. $3,000 is deposited at time 0 and $2,000 at time 2, and $1,500 is withdrawn at time 4. What is the balance at time 6?`, 3000 * 1.05 ** 6 + 2000 * 1.05 ** 4 - 1500 * 1.05 ** 2, '$'],
    [T`$10,000 earns 6% a year, paid out at the end of each year into a second fund that earns 4%. What is the total in the two funds at the end of year 5?`, 10000 + 600 * s(5, .04), '$'],
  ],
  'Number of Periods': [
    [T`At 7% a year, how many years, to 2 decimals, does $5,000 take to grow to $12,000?`, ln(2.4) / ln(1.07), 2],
    [T`At 9% convertible monthly, after how many whole months has an amount at least tripled?`, ceil(ln(3) / ln(1.0075)), 0],
  ],
  'Time Value of Money Equations': [
    [T`$2,400 grows to $3,900 in 9 years. What effective annual rate does it earn?`, (3900 / 2400) ** (1 / 9) - 1, '%'],
    [T`At what simple interest rate does $2,400 grow to $3,900 in 9 years?`, 1500 / 2400 / 9, '%'],
  ],
  'Variable Force of Interest': [
    [T`The force of interest is \(\delta_t = 0.03 + 0.004t\). What does $1,000 invested at time 0 accumulate to by time 5?`, 1000 * exp(.15 + .05), '$'],
    [T`With \(\delta_t = 0.06 - 0.006t\), what is the value at time 1 of $500 due at time 4?`, 500 * exp(-(.18 - .003 * 15)), '$'],
  ],
  'Nominal Interest Rate Convertible m-thly': [
    [T`The annual effective rate is 6%. What is the nominal rate convertible monthly?`, 12 * eff(.06, 1 / 12), '%'],
    [T`What nominal rate convertible semiannually is equivalent to 10% convertible quarterly?`, 2 * eff(.025, 2), '%'],
  ],
  'Effective Discount Rate': [
    [T`The effective rate of interest is 5%. What is the effective discount rate?`, .05 / 1.05, '%'],
    [T`At an effective discount rate of 7% a year, what is the present value of $2,000 due in 4 years?`, 2000 * .93 ** 4, '$'],
  ],
  'Nominal Discount Rate Convertible m-thly': [
    [T`The annual effective rate of interest is 9%. What is \(d^{(4)}\)?`, 4 * (1 - v(.09, .25)), '%'],
    [T`At a nominal discount rate of 8% convertible quarterly, what is the present value of $3,000 due in 2 years?`, 3000 * .98 ** 8, '$'],
  ],
  'Cash Flow': [
    [T`At the end of year 2 an insurer collects $1,800 of premium, pays $950 of claims and pays $210 of expenses. What is its net cash flow at time 2?`, 1800 - 950 - 210, '$'],
    [T`A project pays $800 at time 1, −$600 at time 2 and $1,200 at time 4. What is its present value at 5%?`, pv([[1, 800], [2, -600], [4, 1200]], .05), '$'],
  ],
  Annuities: [
    [T`At \(i = 6\%\), how much more are 12 yearly payments of $1,500 worth today if they are paid at the start of each year rather than the end?`, 1500 * (ad(12, .06) - a(12, .06)), '$'],
    [T`At \(i = 5\%\), what is the current value at time 4 of all the payments of a 9-year annuity-immediate of $800 a year?`, 800 * (s(4, .05) + a(5, .05)), '$'],
  ],
  'Annuity Immediate': [
    [T`At \(i = 5\%\), what is the present value of $900 at the end of each year for 12 years?`, 900 * a(12, .05), '$'],
    [T`At \(i = 4\%\), seven yearly payments of $2,000 start at the end of year 3. What is their present value?`, 2000 * a(7, .04) * v(.04, 2), '$'],
  ],
  'Annuity Due': [
    [T`At \(i = 7\%\), what is the present value of $1,100 at the start of each year for 6 years?`, 1100 * ad(6, .07), '$'],
    [T`$1,800 is deposited at the start of each year for 10 years at \(i = 6\%\). What is the fund worth at time 10?`, 1800 * sd(10, .06), '$'],
  ],
  Perpetuity: [
    [T`At \(i = 5\%\), what is $750 a year forever worth, with the first payment today?`, 750 * 1.05 / .05, '$'],
    [T`At \(i = 7\%\), a stock pays a dividend of $4 in one year, growing by 2% a year forever. What is it worth?`, 4 / .05, '$'],
  ],
  'Payable m-thly': [
    [T`At \(i = 5\%\), what is $300 at the end of each month for 8 years worth today?`, 300 * a(96, eff(.05, 1 / 12)), '$'],
    [T`At \(i = 7\%\), what is $600 at the start of each quarter for 6 years worth today?`, 600 * ad(24, eff(.07, .25)), '$'],
  ],
  'Payable Continuously': [
    [T`At \(i = 6\%\), what is $2,400 a year paid continuously for 5 years worth today?`, 2400 * (1 - v(.06, 5)) / ln(1.06), '$'],
    [T`At \(i = 6\%\), what is \(\bar{s}_{\overline{5}|}\)?`, (1.06 ** 5 - 1) / ln(1.06), 6],
  ],
  'Level Payment Annuity': [
    [T`A loan of $12,000 at \(i = 7\%\) is repaid by 6 level payments at the end of each year. What is each payment?`, 12000 / a(6, .07), '$'],
    [T`At 0.4% a month, what deposit at the end of each month for 5 years reaches $25,000 at the last deposit?`, 25000 / s(60, .004), '$'],
  ],
  'Arithmetic Increasing Annuity': [
    [T`At 5%, what is the present value of $200, $400, $600 and so on up to $1,600, paid at the ends of years 1 to 8?`, 200 * Ia(8, .05), '$'],
    [T`At 4%, what is the present value of 12 annual payments that start at $500 at the end of year 1 and increase by $40 a year?`, 460 * a(12, .04) + 40 * Ia(12, .04), '$'],
  ],
  'Geometric Increasing Annuity': [
    [T`An annuity pays $8,000 at the end of year 1, rising 2% a year. At 6%, what are 15 payments worth today?`, 8000 * geo(15, .06, .02), '$'],
    [T`At 5%, what are 12 annual payments worth today if they start at $3,000 at the end of year 1 and grow 5% a year?`, 12 * 3000 / 1.05, '$'],
  ],
  'Term of Annuity': [
    [T`At 5%, how many deposits of $1,000 at the end of each year are needed to reach at least $15,000?`, ceil(ln(1 + 15000 * .05 / 1000) / ln(1.05)), 0],
    [T`An $18,000 loan at 7% is repaid by $2,500 at the end of each year for as long as needed. How many full payments are made?`, full(18000, 2500, .07), 0],
  ],
  'Decreasing Annuity': [
    [T`At 4%, what is the present value of $1,200, $1,000, $800, $600, $400 and $200 paid at the ends of years 1 to 6?`, 200 * Da(6, .04), '$'],
    [T`At 6%, what is the present value of 8 annual payments that start at $900 at the end of year 1 and decrease by $50 a year?`, 500 * a(8, .06) + 50 * Da(8, .06), '$'],
  ],
  'Continuous Annuity': [
    [T`Payments flow at $1,500 a year for 12 years. At \(\delta = 0.05\), what is their present value?`, 1500 * (1 - exp(-.6)) / .05, '$'],
    [T`Payments flow at the rate \(200e^{0.03t}\) a year for 8 years. At \(\delta = 0.07\), what is their present value?`, 200 * (1 - exp(-.32)) / .04, '$'],
  ],
  'Payment Amount': [
    [T`An $18,000 loan is repaid by monthly payments over 4 years at 9% convertible monthly. What is the payment?`, 18000 / a(48, .0075), '$'],
    [T`At 5%, what level amount at the start of each year for 15 years does $200,000 buy?`, 200000 / ad(15, .05), '$'],
  ],
  'Level Annuity': [
    [T`A fund of $80,000 earns \(i = 5\%\) and pays $7,000 at the end of each year. How many full payments can it make?`, full(80000, 7000, .05), 0],
    [T`Eight yearly payments of $1,000, the first in one year, cost $6,600. What is the annual effective rate?`, solve(i => a(8, i) - 6.6, .001, .2), '%'],
  ],
  'Level Perpetuity': [
    [T`At \(i = 6\%\), what fund pays a prize of $9,000 at the end of each year forever?`, 9000 / .06, '$'],
    [T`At \(i = 4\%\), $700 is paid at the end of each year forever, starting at the end of year 9. What is the present value?`, 700 / .04 * v(.04, 8), '$'],
  ],
  'Non-level Annuities': [
    [T`At 5%, what is the present value of $300 at the end of each of years 1 to 4 and $450 at the end of each of years 5 to 10?`, 450 * a(10, .05) - 150 * a(4, .05), '$'],
    [T`At 3%, what is the accumulated value at time 4 of $700, $300, $900 and $500 paid at the ends of years 1 to 4?`, 700 * 1.03 ** 3 + 300 * 1.03 ** 2 + 900 * 1.03 + 500, '$'],
  ],
  'Arithmetic Progression': [
    [T`Payments of $250, $280, $310 and so on rise to $640. What is their total?`, 14 * (250 + 640) / 2, '$'],
    [T`At 6%, what is the present value of a lease paying $2,000 at the end of year 1 and $75 more each year, for 8 payments?`, 1925 * a(8, .06) + 75 * Ia(8, .06), '$'],
  ],
  'Geometric Progression': [
    [T`A payment of $800 grows by 4% a year. What is the total of the first 6 payments?`, 800 * s(6, .04), '$'],
    [T`At 7%, what is the present value of 25 yearly payments that start at $1,200 in one year and grow by 3% a year?`, 1200 * geo(25, .07, .03), '$'],
  ],
  Loans: [
    [T`A $320,000 mortgage is repaid by level monthly payments for 25 years at 4.8% convertible monthly. What is the monthly payment?`, 320000 / a(300, .004), '$'],
    [T`Level payments of $450 at the end of each month for 3 years repay a loan at 6% convertible monthly. How much was borrowed?`, 450 * a(36, .005), '$'],
  ],
  Principal: [
    [T`A $24,000 loan is repaid by 8 level annual payments at \(i = 5\%\). How much principal is in the first payment?`, 24000 / a(8, .05) - 1200, '$'],
    [T`A $24,000 loan is repaid by 8 level annual payments at \(i = 5\%\). How much principal is in the last payment?`, 24000 / a(8, .05) / 1.05, '$'],
  ],
  Interest: [
    [T`A fund's amount function is \(A(t) = 500(1.04)^t\). How much interest is earned in year 6?`, 500 * (1.04 ** 6 - 1.04 ** 5), '$'],
    [T`An $8,000 loan at 6% a year is repaid by 5 level payments at the end of each year. How much interest is paid in total?`, 5 * 8000 / a(5, .06) - 8000, '$'],
  ],
  'Term of Loan': [
    [T`A $15,000 loan at 9% convertible monthly is repaid by $350 a month for as long as necessary, then a drop payment. How many payments are made, counting the drop payment?`, full(15000, 350, .0075) + 1, 0],
    [T`A loan is repaid by level quarterly payments for 7 years. What is \(n\) in the loan formulas?`, 28, 0],
  ],
  'Outstanding Balance': [
    [T`A $50,000 loan is repaid by 10 level annual payments at \(i = 6\%\). What is the outstanding balance just after the 4th payment?`, 50000 / a(10, .06) * a(6, .06), '$'],
    [T`A $9,000 loan at \(i = 7\%\) is repaid by $1,400 at the end of each year. What is owed just after the 5th payment?`, owed(9000, 1400, .07, 5), '$'],
  ],
  'Final Payment': [
    [T`A $6,000 loan at \(i = 5\%\) is repaid by annual payments of $1,000 for as long as necessary. What is the final payment, if it is a drop payment?`, owed(6000, 1000, .05, full(6000, 1000, .05)) * 1.05, '$'],
    [T`A $5,000 loan at \(i = 8\%\) is repaid by 5 annual payments, the first 4 rounded to $1,250. What is the 5th payment?`, owed(5000, 1250, .08, 4) * 1.08, '$'],
  ],
  'Drop Payment': [
    [T`An $8,000 loan at \(i = 6\%\) is repaid by payments of $1,300 a year for as long as necessary, then a drop payment. What is the drop payment?`, owed(8000, 1300, .06, full(8000, 1300, .06)) * 1.06, '$'],
    [T`When is the drop payment on the loan above made?`, T`Time ${full(8000, 1300, .06) + 1}`],
  ],
  'Balloon Payment': [
    [T`A $12,000 loan at \(i = 7\%\) is repaid by payments of $2,000 a year for as long as necessary, the last one increased to clear the loan. What is that whole balloon payment?`, 2000 + owed(12000, 2000, .07, full(12000, 2000, .07)), '$'],
    [T`A $30,000 loan at 6% convertible monthly has payments of $400 a month for 5 years, the last increased to clear the loan. What is the last payment?`, 400 + owed(30000, 400, .005, 60), '$'],
  ],
  Amortization: [
    [T`A $16,000 loan is repaid by 6 level annual payments at \(i = 7\%\). How much interest is in the 4th payment?`, 16000 / a(6, .07) * (1 - v(.07, 3)), '$'],
    [T`How much principal does the 4th payment on the loan above repay?`, 16000 / a(6, .07) * v(.07, 3), '$'],
  ],
  'Loan Repayment Comparison': [
    [T`A $10,000 loan at 6% can be repaid by 5 level annual payments, or by interest each year and the principal at the end. How much more interest does the second way cost?`, 3000 - (5 * 10000 / a(5, .06) - 10000), '$'],
    [T`A $10,000 loan at 6% is repaid over 5 years by the sinking fund method, and the fund earns 4%. What is the total paid each year?`, 600 + 10000 / s(5, .04), '$'],
  ],
  'Payment Period': [
    [T`At 7%, what is the present value of $3,000 at the end of every 3 years for 18 years?`, 3000 * a(6, eff(.07, 3)), '$'],
    [T`A $180,000 mortgage is repaid monthly over 20 years at 6% convertible semiannually. What is the monthly payment?`, 180000 / a(240, eff(.03, 1 / 6)), '$'],
  ],
  'Amortization Schedule': [
    [T`A $4,000 loan is repaid by 4 level annual payments at \(i = 8\%\). What balance does its schedule show just after the 2nd payment?`, 4000 / a(4, .08) * a(2, .08), '$'],
    [T`A loan is repaid by level annual payments at \(i = 6\%\). The 2nd payment repays $300 of principal. How much principal does the 7th payment repay?`, 300 * 1.06 ** 5, '$'],
  ],
  Refinancing: [
    [T`A $100,000 loan is repaid by 15 level annual payments at 7%. It is refinanced at 5% just after the 5th payment, over the 10 years left. What is the new payment?`, 100000 / a(15, .07) * a(10, .07) / a(10, .05), '$'],
    [T`How much interest is in the first payment of the new loan above?`, 100000 / a(15, .07) * a(10, .07) * .05, '$'],
  ],
  Bonds: [
    [T`What is the price of a $1,000 8-year bond with 5% annual coupons, redeemed at par, at a yield rate of 4%?`, bond(1000, 50, 8, .04), '$'],
    [T`Is the bond above bought at a premium or a discount, and of how much?`, [['Premium,', bond(1000, 50, 8, .04) - 1000, '$']]],
  ],
  'Bond Price': [
    [T`What is the price of a $1,000 15-year par bond paying 6% coupons semiannually, at a yield of 7% convertible semiannually?`, bond(1000, 30, 30, .035), '$'],
    [T`A $5,000 6-year bond pays annual coupons at 3% and is redeemed at $5,200. What is its price at a yield rate of 5%?`, bond(5000, 150, 6, .05, 5200), '$'],
  ],
  'Book Value': [
    [T`A $1,000 10-year par bond with 7% annual coupons is bought to yield 5%. What is its book value just after the 6th coupon?`, bond(1000, 70, 4, .05), '$'],
    [T`For the bond above, what is the interest earned in the 7th coupon?`, bond(1000, 70, 4, .05) * .05, '$'],
  ],
  'Market Value': [
    [T`A 20-year zero-coupon bond pays $10,000 at maturity. What does it sell for after 12 years, when buyers require 4.5% a year?`, 10000 * v(.045, 8), '$'],
    [T`A $1,000 10-year par bond with 6% annual coupons was bought to yield 6%. Just after the 4th coupon the market yield is 8%. What is its market value?`, bond(1000, 60, 6, .08), '$'],
  ],
  'Amortization of Premium': [
    [T`A $1,000 6-year par bond with 8% annual coupons is bought to yield 6%. How much premium is written off in the 2nd coupon?`, 20 * v(.06, 5), '$'],
    [T`What do the amounts written off over all 6 coupons of the bond above add up to?`, bond(1000, 80, 6, .06) - 1000, '$'],
  ],
  'Accumulation of Discount': [
    [T`A $1,000 7-year par bond with 4% annual coupons is bought to yield 6%. How much discount is accumulated in the 5th coupon?`, 20 * v(.06, 3), '$'],
    [T`For the bond above, what is the book value just after the 5th coupon?`, bond(1000, 40, 2, .06), '$'],
  ],
  'Redemption Value': [
    [T`A 9-year bond with face value $1,000 pays 5% annual coupons and is redeemed at $1,080. What is its price at a yield rate of 6%?`, bond(1000, 50, 9, .06, 1080), '$'],
    [T`How much of the price above is the present value of the redemption value?`, 1080 * v(.06, 9), '$'],
  ],
  'Face Value': [
    [T`A bond pays semiannual coupons of $87.50 at an annual coupon rate of 3.5%. What is its face value?`, 87.5 / .0175, '$'],
    [T`An 8-year par bond with 4% annual coupons sells for $9,300 at a yield rate of 5%. What is its face value?`, 9300 / (.04 * a(8, .05) + v(.05, 8)), '$'],
  ],
  'Yield Rate': [
    [T`A zero-coupon bond pays $1,000 at the end of 7 years and sells for $690. What is its annual yield rate?`, (1000 / 690) ** (1 / 7) - 1, '%'],
    [T`A $1,000 5-year bond with 6% annual coupons, redeemed at par, sells for $1,040. What is its yield rate?`, solve(j => bond(1000, 60, 5, j) - 1040, .001, .2), '%'],
  ],
  Coupon: [
    [T`A $2,000 bond pays coupons quarterly at an annual coupon rate of 5%. What is each coupon?`, 25, '$'],
    [T`A $1,000 10-year par bond with level annual coupons sells for $925 at a yield rate of 6%. What is each coupon?`, (925 - 1000 * v(.06, 10)) / a(10, .06), '$'],
  ],
  'Coupon Rate': [
    [T`A $2,000 bond pays semiannual coupons of $55. What is its annual coupon rate?`, .055, '%'],
    [T`A $1,000 bond pays annual coupons of $50 and is redeemed at $1,100. At a yield rate of 4.8%, is its price above or below its redemption value?`, 'Below'],
  ],
  'Term of Bond': [
    [T`A 12-year bond pays coupons quarterly. How many coupons are left just after the 17th?`, 48 - 17, 0],
    [T`A $1,000 par bond with 7% annual coupons sells for $1,083.84 at a yield rate of 6%. How many years is it from maturity?`, Math.round(-ln(1 - 83.84 * .06 / 10) / ln(1.06)), 0],
  ],
  'Callable Bond': [
    [T`A $1,000 12-year par bond with 7% annual coupons can be called at par on any coupon date from the end of year 5. What is the most you can pay and be sure of a 5% yield?`, Math.min(...[5, 6, 7, 8, 9, 10, 11, 12].map(n => bond(1000, 70, n, .05))), '$'],
    [T`The same bond, but with 4% annual coupons: what is the most you can pay and be sure of a 5% yield?`, Math.min(...[5, 6, 7, 8, 9, 10, 11, 12].map(n => bond(1000, 40, n, .05))), '$'],
  ],
  'Non-Callable Bond': [
    [T`A $1,000 9-year non-callable bond pays 8% annual coupons and is redeemed at par. What is its price at a yield of 6%?`, bond(1000, 80, 9, .06), '$'],
    [T`If the bond above could be called at par at the end of year 3 or later, how much less would you pay to be sure of 6%?`, bond(1000, 80, 9, .06) - bond(1000, 80, 3, .06), '$'],
  ],
  'Call Price': [
    [T`A $1,000 bond with 6% annual coupons can be called at $1,040 on any coupon date. What is its price to a call in 4 years, at a yield of 5%?`, bond(1000, 60, 4, .05, 1040), '$'],
    [T`You buy the bond above for that price, and it is called at $1,040 after 2 years. What yield do you earn?`, solve(j => bond(1000, 60, 2, j, 1040) - bond(1000, 60, 4, .05, 1040), .001, .3), '%'],
  ],
  'Call Premium': [
    [T`A $5,000 bond can be called at 102.5% of its face value. What is the call premium?`, 125, '$'],
    [T`A $1,000 bond with 7% annual coupons can be called in 3 years at a call premium of $35. What is its price to that call at a yield of 6%?`, bond(1000, 70, 3, .06, 1035), '$'],
  ],
  'Reinvestment of Coupons': [
    [T`A $1,000 8-year par bond with 6% annual coupons is bought at par, and its coupons are reinvested at 4%. What does the investor have at redemption?`, 1000 + 60 * s(8, .04), '$'],
    [T`What is the investor's annual yield over the 8 years above?`, (1 + .06 * s(8, .04)) ** (1 / 8) - 1, '%'],
  ],
  'Yield Curve': [
    [T`With spot rates \(s_1 = 2\%\), \(s_2 = 3\%\) and \(s_3 = 3.5\%\), what is the present value of $5,000 a year for 3 years, first paid in one year?`, 5000 * (v(.02) + v(.03, 2) + v(.035, 3)), '$'],
    [T`Zero-coupon bonds paying 1 at times 1, 2 and 3 cost 0.94, 0.90 and 0.87. Is the yield curve rising or falling?`, 'Falling'],
  ],
  'Rate of Return': [
    [T`You pay $4,000 today and receive $2,300 in one year and $2,100 in two years. What is your rate of return?`, solve(i => 2300 * v(i) + 2100 * v(i, 2) - 4000, .001, .5), '%'],
    [T`A fund starts at $1,000, is worth $1,100 at mid-year, then takes in $500 and ends the year at $1,680. What is its time-weighted return?`, 1.1 * 1680 / 1600 - 1, '%'],
  ],
  Duration: [
    [T`A bond has a modified duration of 6.4 at an effective annual yield of 5%. What is its Macaulay duration?`, 6.4 * 1.05, 2],
    [T`At \(i = 6\%\), what is the modified duration of payments of $1,000 at time 2 and $3,000 at time 5?`, mac([[2, 1000], [5, 3000]], .06) / 1.06, 4],
  ],
  Convexity: [
    [T`What is the convexity of a 7-year zero-coupon bond at an effective annual yield of 5%?`, 56 / 1.05 ** 2, 4],
    [T`At \(i = 4\%\), what is the Macaulay convexity of payments of $1,000 at time 1 and $1,000 at time 6?`, macC([[1, 1000], [6, 1000]], .04), 4],
  ],
  'Cash Flow Matching': [
    [T`A company owes $6,000 in 1 year and $9,000 in 2 years. Zero-coupon bonds yield 4% for 1 year and 5% for 2. What does it cost to match the debts?`, 6000 * v(.04) + 9000 * v(.05, 2), '$'],
    [T`The same debts are matched with a 1-year zero-coupon bond and a 2-year par bond with 5% annual coupons. What face amount of each is needed?`, [['2-year:', 9000 / 1.05, '$'], ['1-year:', 6000 - .05 * 9000 / 1.05, '$']]],
  ],
  Immunization: [
    [T`At 5%, a liability of $10,000 is due at time 6. Assets pay $4,500 at time 4 and \(Y\) at time 9. What \(Y\) makes the present values equal?`, (10000 * v(.05, 6) - 4500 * v(.05, 4)) * 1.05 ** 9, '$'],
    [T`With that \(Y\), are the durations equal too?`, Math.abs(mac([[4, 4500], [9, (10000 * v(.05, 6) - 4500 * v(.05, 4)) * 1.05 ** 9]], .05) - 6) < .005 ? 'Yes' : 'No', undefined],
  ],
  'Macaulay Duration': [
    [T`At \(i = 6\%\), what is the Macaulay duration of payments of $4,000 at time 2 and $6,000 at time 7?`, mac([[2, 4000], [7, 6000]], .06), 4],
    [T`What is the Macaulay duration of a $1,000 4-year par bond with 5% annual coupons, at a yield of 6%?`, mac(bondFlows(1000, 50, 4), .06), 4],
  ],
  'Modified Duration': [
    [T`A bond has a Macaulay duration of 9.1 years at an effective annual yield of 4%. What is its modified duration?`, 9.1 / 1.04, 2],
    [T`What is the modified duration of a level perpetuity-immediate at \(i = 5\%\)?`, 1 / .05, 0],
  ],
  Portfolio: [
    [T`At one yield rate, $3,000 is invested in a bond with duration 2, $5,000 in one with duration 5 and $2,000 in one with duration 9. What is the portfolio's duration?`, (6 + 25 + 18) / 10, 2],
    [T`You hold $6,000 at a duration of 3. How much must you invest at a duration of 10 to bring the portfolio's duration to 5?`, 6000 * 2 / 5, '$'],
  ],
  'Spot Rate': [
    [T`With spot rates \(s_1 = 2\%\), \(s_2 = 3\%\) and \(s_3 = 4\%\), what is the price of a $1,000 3-year par bond with 5% annual coupons?`, 50 * v(.02) + 50 * v(.03, 2) + 1050 * v(.04, 3), '$'],
    [T`The one-year forward rates are \(f_0 = 3\%\), \(f_1 = 4\%\) and \(f_2 = 6\%\). What is the 3-year spot rate?`, (1.03 * 1.04 * 1.06) ** (1 / 3) - 1, '%'],
  ],
  'Forward Rate': [
    [T`With spot rates \(s_3 = 3\%\) and \(s_5 = 4\%\), what is the 2-year forward rate deferred 3 years, as an annual rate?`, (1.04 ** 5 / 1.03 ** 3) ** .5 - 1, '%'],
    [T`Zero-coupon bonds paying 1 at times 4 and 5 cost 0.84 and 0.79. What is the one-year forward rate for the fifth year?`, .84 / .79 - 1, '%'],
  ],
  'Duration Matching': [
    [T`A liability has a present value of $20,000 and a duration of 6. How much should be invested in a bond with duration 4 and a bond with duration 9 to match it?`, [['Duration 4:', 20000 * 3 / 5, '$'], ['duration 9:', 20000 * 2 / 5, '$']]],
    [T`The bond with duration 9 above is a zero-coupon bond, and the yield is 5% a year. What is its face amount?`, 8000 * 1.05 ** 9, '$'],
  ],
  'Full Immunization': [
    [T`At 4%, a liability of $30,000 is due at time 7. What amounts at times 5 and 10 fully immunize it?`, [['Time 5:', 30000 * 3 / 5 * v(.04, 2), '$'], ['time 10:', 30000 * 2 / 5 * 1.04 ** 3, '$']]],
    [T`The interest rate falls at once to 2%. What is the surplus on the position above?`, pv([[5, 18000 * v(.04, 2)], [10, 12000 * 1.04 ** 3], [7, -30000]], .02), '$'],
  ],
  'Redington Immunization': [
    [T`At 6%, a liability of $15,000 is due at time 4. What face amounts of 2-year and 8-year zero-coupon bonds match its present value and duration?`, [['2-year:', 15000 * 2 / 3 * v(.06, 2), '$'], ['8-year:', 15000 / 3 * 1.06 ** 4, '$']]],
    [T`What are the Macaulay convexities of the assets and the liability above, and is the position Redington immunized?`, [['Assets:', (2 * 4 + 64) / 3, 0], ['liability:', 16, 0], ['', 'yes']]],
  ],
  '1st-Order Linear Approximation': [
    [T`At 5%, a set of cash flows has present value $12,000 and modified duration 7.5. What is its estimated present value at 5.4%?`, 12000 * (1 - .004 * 7.5), '$'],
    [T`A bond has a Macaulay duration of 8 at a yield of 4%. By what percentage does its price change, to first order, if the yield falls to 3.5%?`, 8 / 1.04 * .005, '%'],
  ],
  '1st-Order Macaulay Approximation': [
    [T`At 5%, a bond is worth $1,100 and has a Macaulay duration of 6. What is its estimated price at a yield of 5.5%?`, 1100 * (1.05 / 1.055) ** 6, '$'],
    [T`What does the first-order linear approximation give for the bond above?`, 1100 * (1 - .005 * 6 / 1.05), '$'],
  ],
  'Asset-Liability Portfolio': [
    [T`Assets pay $5,000 at time 1 and $7,000 at time 4. A liability of $11,000 is due at time 3. What is the surplus at 6%?`, pv([[1, 5000], [4, 7000], [3, -11000]], .06), '$'],
    [T`What is the surplus above if the interest rate falls at once to 4%?`, pv([[1, 5000], [4, 7000], [3, -11000]], .04), '$'],
  ],
}

function shown(value: number | string, as?: Shown): string {
  if (typeof value === 'string') return value
  if (as === '%') return `${(value * 100).toFixed(2)}%`
  if (typeof as === 'number') return value.toFixed(as)
  return `${value < 0 ? '−' : ''}$${Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/** Each exam's problems, by its code ("FM"). An exam with none has no entry. */
const PROBLEMS: Record<string, Record<string, Row[]>> = { FM }

export interface PrintedProblem {
  /** Markdown, with the vault's maths and escaped dollars. */
  question: string
  answer: string
}

export function workbookProblems(exam: string, concept: string): PrintedProblem[] {
  return (PROBLEMS[exam]?.[concept] ?? []).map(row => ({
    question: row[0].replace(/\$(?=\d)/g, '\\$').replace(/\\\(|\\\)/g, '$$'),
    answer: Array.isArray(row[1])
      ? row[1].map(([label, value, as]) => `${label} ${shown(value, as)}`.trim()).join(', ').replace(',,', ',')
      : shown(row[1], row[2] as Shown | undefined),
  }))
}
