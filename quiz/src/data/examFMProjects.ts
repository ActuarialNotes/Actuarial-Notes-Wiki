/**
 * The Exam FM projects' briefs (`docs/pcpa-project.md`, "Exam FM projects").
 *
 * Exam FM is sat as a paper, not a project, so nothing here is transcribed from
 * the SOA: these are practice projects written for Actuarial Notes, the way the
 * Exam P ones are (`data/examPProjects.ts`). The companies, people and data are
 * invented, and the briefs say so. Each is a request answered with three
 * figures and a short note, worked from data drawn for the attempt
 * (`lib/examFMData.ts`), and between them they cover the syllabus:
 *
 * - **The refinance**: loans and the time value of money (outstanding balance,
 *   a refinanced payment, an APR, an effective rate).
 * - **Fund the settlement**: annuities and asset-liability management (a
 *   growing annuity's value and duration, Redington immunization).
 * - **The serial bond issue**: bonds and the yield curve (bootstrapped spot
 *   rates, a forward rate, a callable bond's price).
 *
 * Every figure's `id` is a key of the case's `GeneratedCase.figures`, which is
 * what it is graded against, and its tolerance is `FM_TOLERANCE`'s for its
 * unit; `examFMData.test.ts` holds them together.
 */

import type { ProjectCase } from './pcpaProjects'

const NOTE_PROMPT = (to: string) => `In a few sentences, tell ${to} what the figures mean for the decision, and what you did about the problems you found in the files.`

export const EXAM_FM_CASES: ProjectCase[] = [
  {
    id: 'fm-refinance',
    kind: 'figures',
    title: 'The Refinance',
    line: 'Residential Mortgage',
    question: 'What does the Ortegas\' mortgage still owe, what would the new loan cost each month, and what is its true yearly rate?',
    target: 'Refinancing',
    lineShort: 'Mortgage',
    company: 'Ortega household',
    memo: {
      from: 'Dana Ortega, homeowner',
      to: 'Actuarial Analyst',
      subject: 'Is this refinance worth it?',
      body: [
        'A broker says refinancing our mortgage at today\'s rates will save us money every month. Before we sign I\'d like someone who knows the arithmetic to check it.',
        'I need three figures from you:',
        [
          '1. What we still owe after our latest payment.',
          '2. What the new monthly payment would be.',
          '3. The true yearly rate on the new loan, once the points and closing costs are counted.',
        ].join('\n'),
        'Our original loan terms, every payment we have made, and the broker\'s offer are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Dana Ortega', role: 'Homeowner', note: 'We put a bonus toward the mortgage one year. Please make sure it has been counted.' },
      { from: 'Luis Ortega', role: 'Homeowner', note: 'The broker kept pointing at the APR on the offer. Isn\'t that the rate we\'d pay?' },
      { from: 'Kim Avery', role: 'Mortgage broker', note: 'Closing costs go on the new loan, so there\'s nothing to pay up front except the points.' },
    ],
    scope: [
      'Work the balance from the original terms and the payments actually made, right after the latest one.',
      'The new loan closes right after that payment and pays off the balance exactly, with its first payment a month later. Its amount is the balance plus the closing costs.',
      'The points are a percentage of the new loan amount, paid in cash at closing.',
      'The effective annual cost is the annual effective rate at which the new loan\'s payments are worth what the Ortegas actually receive: the balance paid off, less the points they pay.',
      'Give the balance and the payment in dollars to the cent, and the cost as a rate to three decimals of a percent (5.812% or 0.05812).',
      'Carry full precision as you work, and round only the final figures.',
    ],
    dictionary: [
      {
        file: 'loan_terms.csv',
        description: 'The original mortgage, one term per row.',
        rows: '5',
        entries: [
          { column: 'field', type: 'text', description: 'original_amount, term_months, note_rate, first_payment_date or monthly_payment.' },
          { column: 'value', type: 'text', description: 'The term\'s value, as the loan agreement states it.' },
        ],
      },
      {
        file: 'payment_history.csv',
        description: 'One row per payment made on the original mortgage.',
        rows: 'about 40',
        entries: [
          { column: 'payment_no', type: 'integer', description: 'Payment number, from 1.' },
          { column: 'paid_on', type: 'date', description: 'Date the payment was made.' },
          { column: 'amount', type: 'number', description: 'Amount paid, in dollars.' },
          { column: 'note', type: 'text', description: 'Anything the bank recorded about the payment. Usually blank.' },
        ],
      },
      {
        file: 'refinance_offer.csv',
        description: 'The broker\'s offer, one term per row.',
        rows: '7',
        entries: [
          { column: 'field', type: 'text', description: 'term_months, note_rate, apr, closing_costs, closing_costs_paid, points or points_paid.' },
          { column: 'value', type: 'text', description: 'The term\'s value, as the offer states it. apr is the yearly rate a lender must quote with the points and closing costs counted: 12 times a monthly rate.' },
        ],
      },
    ],
    questions: [
      { id: 'balance', kind: 'number', prompt: 'Balance owed right after the latest payment', figure: { unit: 'dollars', tolerance: 0.002 }, concepts: ['Outstanding Balance', 'Amortization Schedule'] },
      { id: 'new-payment', kind: 'number', prompt: 'Monthly payment on the new loan', figure: { unit: 'dollars', tolerance: 0.002 }, concepts: ['Refinancing', 'Nominal Interest Rate Convertible m-thly'] },
      { id: 'effective-cost', kind: 'number', prompt: 'Effective annual cost of the new loan, with the points and closing costs', figure: { unit: 'rate', tolerance: 0.001 }, concepts: ['Effective Rate', 'Refinancing'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('the Ortegas') },
    ],
    strongReport: [
      'Takes the extra payment off the balance, accumulated at the loan rate to today, or works the balance from the payments actually made.',
      'Runs the new payment on the note rate, not the APR, and explains that the APR is a nominal rate that already counts the points and fees.',
      'Finds the effective cost from what the Ortegas receive (the balance, less the points) against the payments, and converts the monthly rate to an annual effective one.',
      'Answers the question: the payment falls, but the new loan starts thirty years again, so it compares what is left to pay on each loan in all, and says how many months of savings it takes to earn back the points.',
    ],
    concepts: ['Outstanding Balance', 'Amortization Schedule', 'Refinancing', 'Nominal Interest Rate Convertible m-thly', 'Effective Rate'],
  },
  {
    id: 'fm-settlement',
    kind: 'figures',
    title: 'Fund the Settlement',
    line: 'Structured Settlements',
    question: 'What is the settlement worth, what is its duration, and which zero-coupon bonds immunize it?',
    target: 'Immunization',
    lineShort: 'Settlement',
    company: 'Halden Life Assurance',
    memo: {
      from: 'Priya Nair, Investment Officer',
      to: 'Actuarial Analyst',
      subject: 'Assets for the Harlow settlement',
      body: [
        'We\'ve taken on the Harlow structured settlement: a payment each July for ten more years, rising each year. I want to buy assets now so that a small rate move either way leaves us able to pay.',
        'I need three figures from you:',
        [
          '1. What the payments we still owe are worth today, at our valuation rate.',
          '2. Their Macaulay duration.',
          '3. The face amount of the shorter zero-coupon bond to buy, if we immunize with the two zeros on the menu.',
        ].join('\n'),
        'The payment schedule, our valuation basis and the bond menu are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Owen Reyes', role: 'Settlements Administration', note: 'The schedule is the court\'s, year 0 to year 10. We made the first payment at signing.' },
      { from: 'Mei Tanaka', role: 'Valuation Actuary', note: 'Our valuation system holds its rate as a rate for each half-year.' },
      { from: 'Sam Kowalski', role: 'Bond Desk', note: 'C15 pays the best coupon on the menu. Why not just buy that?' },
    ],
    scope: [
      'Value only the payments still owed, at the valuation date, at the valuation rate turned into an annual effective rate.',
      'Use Redington immunization with the two zero-coupon bonds on the menu: assets worth what the payments are worth, with the same Macaulay duration.',
      'In your note, give the face amount of the longer zero too, and check that the assets\' convexity is greater than the payments\' (comparing the present-value-weighted average of the squared times to payment is enough).',
      'Give the value and the face amount in dollars to the cent, and the duration in years to three decimals.',
      'Carry full precision as you work, and round only the final figures.',
    ],
    dictionary: [
      {
        file: 'settlement_schedule.csv',
        description: 'The court\'s payment schedule.',
        rows: '11',
        entries: [
          { column: 'year', type: 'integer', description: 'Years after signing, 0 to 10.' },
          { column: 'due_date', type: 'date', description: 'Date the payment is due.' },
          { column: 'amount', type: 'number', description: 'The payment, in dollars.' },
          { column: 'status', type: 'text', description: 'paid or due.' },
        ],
      },
      {
        file: 'valuation_basis.csv',
        description: 'The insurer\'s valuation basis, one item per row.',
        rows: '3',
        entries: [
          { column: 'field', type: 'text', description: 'valuation_date, rate or rate_basis.' },
          { column: 'value', type: 'text', description: 'The item\'s value.' },
        ],
      },
      {
        file: 'bond_menu.csv',
        description: 'Bonds the desk can buy today, priced at the valuation rate. A callable bond is priced to its first call.',
        rows: '4',
        entries: [
          { column: 'bond_id', type: 'text', description: 'Bond identifier.' },
          { column: 'maturity_years', type: 'integer', description: 'Years to maturity.' },
          { column: 'coupon_rate', type: 'number', description: 'Annual coupon as a share of face. 0 for a zero-coupon bond.' },
          { column: 'callable', type: 'text', description: 'no, or when the issuer can call it.' },
          { column: 'price_per_100', type: 'number', description: 'Price per 100 of face.' },
        ],
      },
    ],
    questions: [
      { id: 'liability-pv', kind: 'number', prompt: 'Present value of the payments still owed', figure: { unit: 'dollars', tolerance: 0.002 }, concepts: ['Geometric Increasing Annuity'] },
      { id: 'liability-duration', kind: 'number', prompt: 'Macaulay duration of the payments still owed, in years', figure: { unit: 'years', tolerance: 0.005 }, concepts: ['Macaulay Duration'] },
      { id: 'short-face', kind: 'number', prompt: 'Face amount of the shorter zero-coupon bond to buy', figure: { unit: 'dollars', tolerance: 0.002 }, concepts: ['Redington Immunization', 'Convexity', 'Callable Bond'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Priya') },
    ],
    strongReport: [
      'Leaves out the payment made at signing and values the ten payments still due.',
      'Turns the rate per half-year into an annual effective rate before discounting yearly payments.',
      'Solves for the two zeros\' amounts by matching the payments\' value and duration, and shows the assets\' convexity is larger than the payments\'.',
      'Explains why the callable bond can\'t immunize: it will be called when rates fall, which is when the payments are worth most.',
    ],
    concepts: ['Geometric Increasing Annuity', 'Macaulay Duration', 'Convexity', 'Redington Immunization', 'Callable Bond'],
  },
  {
    id: 'fm-serial-bonds',
    kind: 'figures',
    title: 'The Serial Bond Issue',
    line: 'Municipal Finance',
    question: 'What are the five-year spot rate and the year 4 to 5 forward rate, and what will a buyer pay for the city\'s callable bonds?',
    target: 'Bond pricing',
    lineShort: 'City bonds',
    company: 'City of Riverton',
    memo: {
      from: 'Marcus Bell, Finance Director',
      to: 'Actuarial Analyst',
      subject: 'Pricing the road bonds',
      body: [
        'Council has approved a serial bond issue for the road programme: the same face amount maturing in each of the next five years, all with the same annual coupon. The five-year bonds can be called.',
        'Before we go to market, I need three figures from you:',
        [
          '1. The five-year spot rate from today\'s curve.',
          '2. The one-year forward rate from year 4 to year 5.',
          '3. The most a buyer would pay for one of the five-year bonds, given the minimum yield they\'ve asked for.',
        ].join('\n'),
        'Our advisor\'s curve, the term sheet and what the buyers asked for are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Joanne Price', role: 'Financial Advisor', note: 'The curve is par yields on annual-coupon bonds, as our pricing service publishes it.' },
      { from: 'Marcus Bell', role: 'Finance Director', note: 'The buyers we\'ve talked to for the five-year bonds have told us the least yield they will take. It\'s in the buyer terms.' },
      { from: 'Ray Lin', role: 'Council Treasurer', note: 'Can\'t we just use the five-year yield on the curve as our five-year rate?' },
    ],
    scope: [
      'Treat each par yield as the annual coupon rate at which a bond of that term prices at par.',
      'Bootstrap the spot rates from the par yields, one term at a time, and read the forward rate off the spot rates.',
      'Price the callable bond at the buyer\'s minimum yield, not off the curve: the buyer wants at least that yield whether or not the city calls it.',
      'Give the rates as annual effective rates to three decimals of a percent (4.312% or 0.04312), and the price per 100 of face to the cent.',
      'Carry full precision as you work, and round only the final figures.',
    ],
    dictionary: [
      {
        file: 'par_yield_curve.csv',
        description: 'Today\'s curve, from the city\'s pricing service.',
        rows: '5',
        entries: [
          { column: 'term_years', type: 'integer', description: 'Term in years, 1 to 5.' },
          { column: 'par_yield', type: 'number', description: 'Par yield, in percent, annual effective.' },
        ],
      },
      {
        file: 'term_sheet.csv',
        description: 'One row per maturity of the issue.',
        rows: '5',
        entries: [
          { column: 'maturity_year', type: 'integer', description: 'Years to maturity.' },
          { column: 'face', type: 'number', description: 'Face amount maturing that year, in dollars.' },
          { column: 'coupon_rate', type: 'number', description: 'Annual coupon as a share of face, paid at the end of each year.' },
          { column: 'call_year', type: 'integer', description: 'The city can call these bonds at the end of this year, right after the coupon is paid. Blank if they can\'t be called.' },
          { column: 'call_price_per_100', type: 'number', description: 'What the city pays per 100 of face on a call.' },
        ],
      },
      {
        file: 'buyer_terms.csv',
        description: 'What the buyers of the five-year bonds have asked for.',
        rows: '2',
        entries: [
          { column: 'field', type: 'text', description: 'bonds or minimum_yield.' },
          { column: 'value', type: 'text', description: 'The item\'s value.' },
        ],
      },
    ],
    questions: [
      { id: 'spot-5', kind: 'number', prompt: 'Five-year spot rate', figure: { unit: 'rate', tolerance: 0.001 }, concepts: ['Spot Rate', 'Yield Curve'] },
      { id: 'forward-4-5', kind: 'number', prompt: 'One-year forward rate from year 4 to year 5', figure: { unit: 'rate', tolerance: 0.001 }, concepts: ['Forward Rate', 'Spot Rate'] },
      { id: 'callable-price', kind: 'number', prompt: 'Most a buyer wanting the minimum yield pays for a five-year bond, per 100 of face', figure: { unit: 'dollars', tolerance: 0.0005 }, concepts: ['Callable Bond', 'Bond Price'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Marcus') },
    ],
    strongReport: [
      'Bootstraps the spot rates from the par bonds rather than reading the par yields as spot rates, and answers the treasurer\'s question.',
      'Gets the forward rate from two spot rates, and notes it is above the five-year rate when the curve slopes up.',
      'Prices the callable bond to the call and to maturity at the minimum yield and takes the lower, since the bond sells above par.',
      'Says what the call costs the city in price, and what it gains.',
    ],
    concepts: ['Spot Rate', 'Forward Rate', 'Yield Curve', 'Bond Price', 'Callable Bond'],
  },
]
