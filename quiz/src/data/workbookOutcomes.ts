// What a reader can do by the end of each topic, as the printed workbooks say
// it (docs/study-guide-book.md). These are our own words, in our own order: the
// examining body's syllabus is its own text, and a book for sale doesn't copy
// it. The app's study guides keep the syllabus's wording.
//
// Keyed by exam code, then by the topic's name on the exam's page. Each is the
// sentence and the concepts whose pages teach it, so between them they name
// every concept of the topic (tested).

export type WorkbookOutcome = readonly [text: string, concepts: readonly string[]]

const P: Record<string, readonly WorkbookOutcome[]> = {
  'General Probability': [
    ['Turn a word problem into sets, and use a diagram to see which outcomes belong to which event.',
      ['Set', 'Sample Space', 'Event', 'Venn Diagram', 'Set Theory']],
    ['Say what makes a rule for assigning numbers to events a probability, and use the three axioms to find a missing one.',
      ['Probability', 'Set Function', 'Axioms of Probability']],
    ['Count arrangements and selections without listing them, and tell when order matters.',
      ['Discrete Mathematics', 'Combinatorics', 'Permutation', 'Combination']],
    ['Find the chance that at least one of several events happens, allowing for any overlap.',
      ['Probability Addition Rule', 'Mutually Exclusive Events', 'Inclusion-Exclusion Principle']],
    ['Find the chance that events happen together, and test whether one affects another.',
      ['Probability Multiplication Rule', 'Independent Events']],
    ['Update a probability when you learn something new, including working back from a result to its cause.',
      ['Conditional Probability', 'The Law of Total Probability', 'Bayes Theorem']],
  ],
  'Univariate Random Variables': [
    ['Describe a random quantity by its probability function, density or CDF, and move from one to another.',
      ['Random Variable', 'Discrete Random Variable', 'Continuous Random Variable', 'Probability Density Function (PDF)', 'Cumulative Distribution Function (CDF)']],
    ['Find a probability when part of the result is already known.', ['Conditional Probability']],
    ['Recognize which counting distribution a story describes, and use it.',
      ['Discrete Univariate Distributions', 'Binomial Distribution', 'Geometric Distribution', 'Hypergeometric Distribution', 'Negative Binomial Distribution', 'Poisson Distribution', 'Uniform Discrete']],
    ['Work with the common distributions for times, amounts and proportions.',
      ['Continuous Univariate Distributions', 'Uniform Continuous Distribution', 'Exponential Distribution', 'Gamma', 'Beta', 'Normal Distribution']],
    ['Find the centre of a distribution, and the value that a given share of results falls below.',
      ['Expected Value', 'Moment', 'Median', 'Mode', 'Percentile']],
    ['Measure how far results spread, in their own units and relative to the mean.',
      ['Variance', 'Standard Deviation', 'Coefficient of Variation']],
    ["Read a policy's terms and work out how a loss is split between the insurer and the policyholder, before and after prices rise.",
      ['Policy Information', 'Insurer', 'Policyholder', 'Claim', 'Deductible', 'Coinsurance Percentage', 'Benefit Limit', 'Inflation']],
    ['Compare the mean and spread of a loss with those of the payment made on it.',
      ['Loss Random Variable', 'Payment Random Variable']],
  ],
  'Multivariate Random Variables': [
    ['Read a joint probability table: add up cells for a cumulative probability, or a whole row or column for one variable alone.',
      ['Multivariate Distribution', 'Joint Probability Function', 'Joint Cumulative Distribution Function', 'Marginal Probability Function']],
    ['Fix the value of one variable and find the distribution, mean and variance of the other.',
      ['Conditional Probability Function', 'Moments for Joint Distributions', 'Variance for Conditional and Marginal Distributions']],
    ['Measure how two variables move together, and check whether they are independent.',
      ['Covariance', 'Correlation Coefficient', 'Independent Random Variables']],
    ['Find the distribution of the smallest, the largest or any ranked value in a sample.',
      ['Order Statistics', 'Independent and Identically Distributed']],
    ['Find the mean, variance and probabilities of a weighted sum of variables.',
      ['Linear Combinations of Random Variables', 'Moments for Linear Combinations', 'Probabilities for Linear Combinations']],
    ['Use the normal curve to estimate probabilities for a large total or average.',
      ['Central Limit Theorem', 'Normal Approximation']],
  ],
}

const FM: Record<string, readonly WorkbookOutcome[]> = {
  'Time Value of Money': [
    ['Move an amount of money to any date, earlier or later.',
      ['Present Value', 'Current Value', 'Accumulated Value', 'Future Value', 'Discount Factor']],
    ['Grow money under simple interest, compound interest or a growth function you are given, and follow a fund as it builds.',
      ['Interest Rate', 'Simple Interest', 'Compound Interest', 'Accumulation Function', 'Fund Accumulation']],
    ['Restate a rate in another form: effective or nominal, interest or discount, for any compounding period or continuously.',
      ['Effective Rate', 'Nominal Interest Rate', 'Convertible m-thly', 'Nominal Interest Rate Convertible m-thly', 'Discount Rate', 'Effective Discount Rate', 'Nominal Discount Rate Convertible m-thly', 'Force of Interest']],
    ['Solve for the rate, the time or the amount that is missing, even when the rate changes along the way.',
      ['Time Value of Money Equations', 'Number of Periods', 'Variable Force of Interest']],
    ['Set money in against money out on one date, and judge whether a project is worth it.',
      ['Cash Flow', 'Equation of Value', 'Net Present Value']],
    ['Take inflation out of a rate of return.', ['Real Rate of Interest']],
  ],
  'Annuities/Cash Flows with Non-Contingent Payments': [
    ['Value a run of equal payments, whether they fall at the start or the end of each period.',
      ['Annuities', 'Annuity Immediate', 'Annuity Due', 'Level Payment Annuity', 'Level Annuity']],
    ['Value payments that never stop.', ['Perpetuity', 'Level Perpetuity']],
    ['Handle payments made several times a year, or in a constant stream.',
      ['Payable m-thly', 'Payable Continuously', 'Continuous Annuity']],
    ['Value payments that rise or fall by a fixed amount each time.',
      ['Arithmetic Progression', 'Arithmetic Increasing Annuity', 'Decreasing Annuity']],
    ['Value payments that change by a fixed percentage each time.',
      ['Geometric Progression', 'Geometric Increasing Annuity']],
    ['Break an irregular set of payments into pieces you can value.', ['Non-level Annuities']],
    ['Work back from a value to the size of the payments or how many there are.',
      ['Payment Amount', 'Term of Annuity']],
  ],
  Loans: [
    ["Find a loan's payment, rate, length or amount borrowed from the other terms.",
      ['Loans', 'Principal', 'Term of Loan', 'Payment Period']],
    ['Split any payment into interest and principal.',
      ['Interest', 'Amortization', 'Amortization Schedule']],
    ['Find what is still owed on any date, looking back at past payments or ahead to future ones.', ['Outstanding Balance']],
    ['Work out a last payment that is larger or smaller than the rest.',
      ['Final Payment', 'Balloon Payment', 'Drop Payment']],
    ['Rework a loan when its terms change, and compare one way of repaying with another.',
      ['Refinancing', 'Loan Repayment Comparison']],
  ],
  Bonds: [
    ["Read a bond's terms and list the payments it makes.",
      ['Bonds', 'Face Value', 'Redemption Value', 'Coupon', 'Coupon Rate', 'Term of Bond']],
    ['Price a bond on a coupon date, or find the yield, coupon or length that gives a known price.',
      ['Bond Price', 'Yield Rate', 'Market Value']],
    ["Follow a bond's value on the books from purchase to redemption, when it was bought above or below what it repays.",
      ['Book Value', 'Amortization of Premium', 'Accumulation of Discount']],
    ['Find what an investor ends up with when each coupon is invested again.', ['Reinvestment of Coupons']],
    ['Find the most to pay for a bond that the issuer can repay early and still be sure of a target yield.',
      ['Callable Bond', 'Non-Callable Bond', 'Call Price', 'Call Premium']],
  ],
  'General Cash Flows, Portfolios, and Asset Liability Management': [
    ["Find the return that an investment's cash flows earn.", ['Rate of Return']],
    ['Value cash flows when each date has its own rate, and find the rates the market implies for later years.',
      ['Yield Curve', 'Spot Rate', 'Forward Rate']],
    ['Measure how sensitive a value is to interest rates, for one set of payments or several held together.',
      ['Duration', 'Macaulay Duration', 'Modified Duration', 'Convexity', 'Portfolio']],
    ['Estimate the new value after a small change in rates, without pricing everything again.',
      ['1st-Order Linear Approximation', '1st-Order Macaulay Approximation']],
    ['Choose assets that pay out exactly when each debt falls due.', ['Cash Flow Matching']],
    ['Choose assets that still cover the debts when rates move, and say how large a move each method allows for.',
      ['Asset-Liability Portfolio', 'Duration Matching', 'Immunization', 'Redington Immunization', 'Full Immunization']],
  ],
}

const OUTCOMES: Record<string, Record<string, readonly WorkbookOutcome[]>> = { P, FM }

/** An exam's outcomes in our words, by topic; none for an exam not yet written. */
export const workbookOutcomes = (code: string): Record<string, readonly WorkbookOutcome[]> => OUTCOMES[code] ?? {}
