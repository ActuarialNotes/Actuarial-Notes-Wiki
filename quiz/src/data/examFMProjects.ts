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

const NOTE_PROMPT = (to: string) => `Your note to ${to}: what the figures mean for the decision, and what you did about the problems you found in the files. A few sentences.`

export const EXAM_FM_CASES: ProjectCase[] = [
  {
    id: 'fm-refinance',
    kind: 'figures',
    title: 'The Refinance',
    line: 'Residential Mortgage',
    question: 'What does the Ortegas\' mortgage still owe, what would the new loan cost each month, and what does it really cost a year?',
    target: 'Refinancing',
    lineShort: 'Mortgage',
    company: 'Ortega household',
    memo: {
      from: 'Dana Ortega, homeowner',
      to: 'Actuarial Analyst',
      subject: 'Is this refinance worth it?',
      body: [
        'A broker says refinancing our mortgage at today\'s rates will save us money every month. Before we sign I\'d like someone who knows the arithmetic to check it.',
        'I need three things: what we still owe after our latest payment, what the new monthly payment would be, and what the new loan really costs us a year once the points and closing costs are counted.',
        'Our original loan terms, every payment we have made, and the broker\'s offer are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Dana Ortega', role: 'Homeowner', note: 'We put a bonus toward the mortgage one year. The bank\'s yearly statement didn\'t seem to show it.' },
      { from: 'Luis Ortega', role: 'Homeowner', note: 'The broker kept pointing at the APR on the offer. Isn\'t that the rate we\'d pay?' },
      { from: 'Kim Avery', role: 'Mortgage broker', note: 'Closing costs go on the new loan, so there\'s nothing to pay up front except the points.' },
    ],
    scope: [
      'Work the balance from the original terms and the payments actually made, right after the latest one.',
      'The new loan pays off that balance exactly. Its amount is the balance plus the closing costs.',
      'The points are a percentage of the new loan amount, paid in cash at closing.',
      'The effective annual cost is the annual effective rate at which the new loan\'s payments are worth what the Ortegas actually receive: the balance paid off, less the points they pay.',
      'Give the balance and the payment in dollars to the cent, and the cost as a rate to three decimals of a percent (5.812% or 0.05812).',
      'The figures are checked against what these files give, within rounding.',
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
        rows: '72 to 96',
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
          { column: 'value', type: 'text', description: 'The term\'s value, as the offer states it.' },
        ],
      },
    ],
    questions: [
      { id: 'balance', kind: 'number', prompt: 'Balance owed right after the latest payment', figure: { unit: 'dollars', tolerance: 0.002 } },
      { id: 'new-payment', kind: 'number', prompt: 'Monthly payment on the new loan', figure: { unit: 'dollars', tolerance: 0.002 } },
      { id: 'effective-cost', kind: 'number', prompt: 'Effective annual cost of the new loan, with the points and closing costs', figure: { unit: 'rate', tolerance: 0.001 } },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('the Ortegas') },
    ],
    strongReport: [
      'Takes the extra payment off the balance, accumulated at the loan rate to today, or works the balance from the payments actually made.',
      'Runs the new payment on the note rate, not the APR, and explains that the APR is a nominal rate that already counts the points and fees.',
      'Finds the effective cost from what the Ortegas receive (the balance, less the points) against the payments, and converts the monthly rate to an annual effective one.',
      'Says how many months of savings it takes to earn back the points, and what that means if they might move or refinance again.',
    ],
    concepts: ['Outstanding Balance', 'Amortization Schedule', 'Refinancing', 'Nominal Interest Rate Convertible m-thly', 'Effective Rate'],
  },
  {
    id: 'fm-settlement',
    kind: 'figures',
    title: 'Fund the Settlement',
    line: 'Structured Settlements',
    question: 'What is the settlement worth, how long is it, and which zero-coupon bonds immunize it?',
    target: 'Immunization',
    lineShort: 'Settlement',
    company: 'Halden Life Assurance',
    memo: {
      from: 'Priya Nair, Investment Officer',
      to: 'Actuarial Analyst',
      subject: 'Assets for the Harlow settlement',
      body: [
        'We\'ve taken on the Harlow structured settlement: a payment each July for ten more years, rising each year. I want to buy assets now so that a rate move either way leaves us able to pay.',
        'Please give me what the payments still owed are worth at our valuation rate, their Macaulay duration, and the face amount of the shorter zero-coupon bond to buy if we immunize with the two zeros on the menu.',
        'The payment schedule, our valuation basis and the bond menu are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Owen Reyes', role: 'Settlements Administration', note: 'The schedule is the court\'s, year 0 to year 10. We made the first payment at signing.' },
      { from: 'Mei Tanaka', role: 'Valuation Actuary', note: 'The valuation rate is set the way our bond desk quotes it: a rate for each half-year.' },
      { from: 'Sam Kowalski', role: 'Bond Desk', note: 'C15 has the best yield on the menu. Why not just buy that?' },
    ],
    scope: [
      'Value only the payments still owed, at the valuation date, at the valuation rate turned into an annual effective rate.',
      'Use Redington immunization with the two zero-coupon bonds on the menu: assets worth what the payments are worth, with the same Macaulay duration.',
      'Check that the assets\' convexity is greater than the payments\', and say so in your note.',
      'Give the value and the face amount in dollars to the cent, and the duration in years to three decimals.',
      'The figures are checked against what these files give, within rounding.',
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
        description: 'Bonds the desk can buy today, priced at the valuation rate.',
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
      { id: 'liability-pv', kind: 'number', prompt: 'Present value of the payments still owed', figure: { unit: 'dollars', tolerance: 0.002 } },
      { id: 'liability-duration', kind: 'number', prompt: 'Macaulay duration of the payments still owed, in years', figure: { unit: 'years', tolerance: 0.005 } },
      { id: 'short-face', kind: 'number', prompt: 'Face amount of the shorter zero-coupon bond to buy', figure: { unit: 'dollars', tolerance: 0.002 } },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Priya') },
    ],
    strongReport: [
      'Leaves out the payment made at signing and values the ten payments still due.',
      'Turns the rate per half-year into an annual effective rate before discounting yearly payments.',
      'Solves for the two zeros\' amounts from equal value and equal duration, and shows the assets\' convexity is the larger.',
      'Explains why the callable bond can\'t immunize: it will be called when rates fall, which is when the payments are worth most.',
    ],
    concepts: ['Geometric Increasing Annuity', 'Macaulay Duration', 'Convexity', 'Redington Immunization', 'Callable Bond'],
  },
  {
    id: 'fm-serial-bonds',
    kind: 'figures',
    title: 'The Serial Bond Issue',
    line: 'Municipal Finance',
    question: 'What does today\'s curve say about the city\'s five-year rate, and what will a buyer pay for its callable bonds?',
    target: 'Bond pricing',
    lineShort: 'City bonds',
    company: 'City of Riverton',
    memo: {
      from: 'Marcus Bell, Finance Director',
      to: 'Actuarial Analyst',
      subject: 'Pricing the road bonds',
      body: [
        'Council has approved a serial bond issue for the road program: the same face amount maturing in each of the next five years, all with the same annual coupon. The five-year bonds can be called.',
        'Before we go to market I need the five-year spot rate and the one-year forward rate from year 4 to year 5 implied by today\'s curve, and the most a buyer who wants a set minimum yield would pay for one of the five-year bonds.',
        'Our advisor\'s curve the term sheet and what the buyers asked for are attached.',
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
      'For the callable bond, the buyer wants a yield of at least the minimum yield whether or not the city calls it.',
      'Give the rates as annual effective rates to three decimals of a percent (4.312% or 0.04312), and the price per 100 of face to the cent.',
      'The figures are checked against what these files give, within rounding.',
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
          { column: 'call_year', type: 'integer', description: 'The year the city can call these bonds. Blank if they can\'t be called.' },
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
      { id: 'spot-5', kind: 'number', prompt: 'Five-year spot rate', figure: { unit: 'rate', tolerance: 0.001 } },
      { id: 'forward-4-5', kind: 'number', prompt: 'One-year forward rate from year 4 to year 5', figure: { unit: 'rate', tolerance: 0.001 } },
      { id: 'callable-price', kind: 'number', prompt: 'Most a buyer wanting the minimum yield pays for a five-year bond, per 100 of face', figure: { unit: 'dollars', tolerance: 0.0005 } },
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
