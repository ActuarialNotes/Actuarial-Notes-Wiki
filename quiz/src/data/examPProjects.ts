/**
 * The Exam P projects' briefs (`docs/pcpa-project.md`, "Exam P projects").
 *
 * Exam P is sat as a paper, not a project, so nothing here is transcribed from
 * the SOA: these are practice projects written for Actuarial Notes, the way the
 * PCPA cases are. The companies, people and data are invented, and the briefs
 * say so. Each one is a business question answered with a few figures and a
 * short note, worked from data drawn for the attempt (`lib/examPData.ts`), and
 * each takes one section of the syllabus from a formula to a decision:
 *
 * - **The fraud flag**: general probability (conditional probability, Bayes,
 *   the law of total probability, independence).
 * - **The deductible menu**: univariate distributions (the exponential, a
 *   deductible, coinsurance, a limit, inflation, the payment per loss and per
 *   payment).
 * - **The dental fund**: multivariate distributions (sums, covariance, the
 *   central limit theorem, the maximum of a sample).
 *
 * Every figure's `id` is a key of the case's `GeneratedCase.figures`, which is
 * what it is graded against; `examPProjects.test.ts` holds the two together.
 */

import type { ProjectCase } from './pcpaProjects'

const NOTE_PROMPT = (to: string) => `In a few sentences, tell ${to} what the figures mean for the decision, and what you did about the problems you found in the data.`

export const EXAM_P_CASES: ProjectCase[] = [
  {
    id: 'p-fraud-flag',
    kind: 'figures',
    title: 'The Fraud Flag',
    line: 'Personal Auto Claims',
    question: 'Of the claims a new fraud model flags, how many are really fraud, and would a second screen help?',
    target: 'Bayes',
    lineShort: 'Auto claims',
    company: 'Northgate Auto Insurance',
    memo: {
      from: 'Priya Natarajan, Manager, Special Investigations',
      to: 'Actuarial Analyst',
      subject: 'Should every flagged claim go to an investigator?',
      body: [
        'Our vendor\'s fraud model went live in January 2025 and flags about one claim in ten. The vendor says it catches 85% of fraud. The board would like every flagged claim sent to my team.',
        'Before I staff for that, I need three figures from you:',
        [
          '1. The share of flagged claims that are really fraud.',
          '2. The share of claims the model clears that are fraud anyway.',
          '3. The share that are fraud among claims flagged by both the model and our adjusters\' red-flag checklist, if we run the checklist as a second screen.',
        ].join('\n'),
        'Each 2025 claim is reviewed after it closes, which tells us whether it was fraud. The claims file is attached, with the 2024 audit of the checklist.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Tom Okafor', role: 'Claims Systems', note: 'Since the September upgrade, when an investigator closes a case as fraud, our system writes the claim back to the claims file. It came through in the extract as well.' },
      { from: 'Priya Natarajan', role: 'Manager, Special Investigations', note: 'Flagged claims get the long review, and plenty of those are still open. Those claims have no outcome yet.' },
      { from: 'Dana Ruiz', role: 'Claims Quality', note: 'The checklist audit drew 300 claims we knew were fraud and 300 we knew were honest, to see how the checklist did on each.' },
      { from: 'Ben Hale', role: 'Board member', note: 'If the vendor catches 85% of fraud, then 85% of what it flags is fraud. Send them all.' },
    ],
    scope: [
      'Use only claims whose review is finished (review_status Closed). Assume the open reviews will turn out like the finished ones with the same flag.',
      'Count each claim once.',
      'Take the model\'s results from the claims file, not from the vendor\'s 85%. Take only the checklist\'s catch rate and false-alarm rate from the audit.',
      'For the second screen, assume the model and the checklist flag a claim independently of each other once you know whether it is fraud.',
      'Give each figure as a probability to three significant figures: 0.247 or 24.7%, 0.00247 or 0.247%.',
      'Carry full precision as you work, and round only the final figures.',
    ],
    dictionary: [
      {
        file: 'claims_2025.csv',
        description: 'Claims closed in 2025, as extracted from the claims system.',
        rows: 'about 6,000',
        entries: [
          { column: 'claim_id', type: 'text', description: 'Claim identifier.' },
          { column: 'region', type: 'text', description: 'North, Central, South or Lakeshore.' },
          { column: 'close_month', type: 'text', description: 'Month the claim closed, as YYYY-MM.' },
          { column: 'model_flag', type: '0/1', description: '1 if the vendor\'s model flagged the claim.' },
          { column: 'review_status', type: 'text', description: 'Closed, or Open while the post-close review is under way.' },
          { column: 'outcome', type: 'text', description: 'fraud or not fraud, from the review. Blank while the review is open.' },
        ],
      },
      {
        file: 'checklist_audit_2024.csv',
        description: 'The 2024 audit of the adjusters\' red-flag checklist.',
        rows: '600',
        entries: [
          { column: 'audit_id', type: 'text', description: 'Audit row identifier.' },
          { column: 'checklist_flag', type: '0/1', description: '1 if the checklist flagged the claim.' },
          { column: 'outcome', type: 'text', description: 'fraud or not fraud.' },
        ],
      },
    ],
    questions: [
      { id: 'ppv-model', kind: 'number', prompt: 'P(fraud | flagged by the model)', figure: { unit: 'probability', tolerance: 0.01 }, concepts: ['Conditional Probability', 'Bayes Theorem'] },
      { id: 'fraud-cleared', kind: 'number', prompt: 'P(fraud | not flagged by the model)', figure: { unit: 'probability', tolerance: 0.01 }, concepts: ['Conditional Probability', 'The Law of Total Probability'] },
      { id: 'ppv-both', kind: 'number', prompt: 'P(fraud | flagged by both the model and the checklist)', figure: { unit: 'probability', tolerance: 0.01 }, concepts: ['Bayes Theorem', 'Independent Events'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Priya') },
    ],
    strongReport: [
      'Says plainly that only about one flagged claim in four is fraud, because honest claims outnumber fraud by more than thirty to one, and answers the board member\'s reading of "catches 85%".',
      'Drops the second copy of the fraud cases written back since September, leaves the open reviews out rather than counting them as honest, and says so.',
      'Takes how common fraud is from the claims file, not the audit, which is half fraud by design.',
      'Recommends the checklist as a filter between the model and an investigator, and names the cost: the fraud the checklist misses.',
    ],
    concepts: ['Conditional Probability', 'Bayes Theorem', 'The Law of Total Probability', 'Independent Events'],
  },
  {
    id: 'p-deductible-menu',
    kind: 'figures',
    title: 'The Deductible Menu',
    line: 'Pet Insurance',
    question: 'What does the plan expect to pay on a vet bill next year with each deductible?',
    target: 'Deductibles',
    lineShort: 'Pet insurance',
    company: 'Pawsure Pet Insurance',
    memo: {
      from: 'Marcus Lee, Product Manager',
      to: 'Actuarial Analyst',
      subject: 'Deductible choices for the 2027 accident and illness plan',
      body: [
        'Today every plan has a $250 deductible on each vet bill, and pays 80% of the part of the bill between the deductible and $5,000. Customers keep asking for a cheaper plan with a higher deductible.',
        'Before I price a menu, I need three figures for next year:',
        [
          '1. What we expect to pay on a vet bill, large or small, with the $250 deductible.',
          '2. The same with a $1,000 deductible.',
          '3. What we pay on average when we do pay, with the $250 deductible.',
        ].join('\n'),
        'Vet prices are rising about 6% a year.',
        'Our 2026 bills are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Alisha Grant', role: 'Claims Operations', note: 'Owners only send us a bill once it is over their deductible. Everyone had the $250 deductible in 2026.' },
      { from: 'Alisha Grant', role: 'Claims Operations', note: 'When we decline a claim the system keeps the row but sets the amount to $0.' },
      { from: 'Wei Chen', role: 'Pricing Actuary', note: 'Our vet bills have always looked exponential to me. It\'s what we used last time.' },
      { from: 'Marcus Lee', role: 'Product Manager', note: 'Keep the 80% and the $5,000 limit on the bill. Only the deductible is on the table.' },
    ],
    scope: [
      'Model a vet bill as exponential. Fit its mean to the 2026 bills first, then raise that mean 6% for 2027.',
      '"Per vet bill" counts every bill a pet has, whether or not it reaches the deductible.',
      'The figures are for bills the plan accepts: take nothing off for bills it might decline.',
      'The plan pays 80% of the part of the bill between the deductible and $5,000.',
      'The deductible and the $5,000 limit are the same dollar amounts in 2027 as in 2026.',
      'Give each figure in dollars, to the cent or the nearest dollar.',
      'Carry full precision as you work, and round only the final figures.',
    ],
    dictionary: [
      {
        file: 'vet_bills_2026.csv',
        description: 'One row per vet bill sent in during 2026.',
        rows: '2,000',
        entries: [
          { column: 'bill_id', type: 'text', description: 'Bill identifier.' },
          { column: 'pet_type', type: 'text', description: 'Dog or Cat.' },
          { column: 'visit_date', type: 'date', description: 'Date of the vet visit.' },
          { column: 'bill_amount', type: 'number', description: 'The vet bill as the claim system holds it, in dollars, before the deductible.' },
          { column: 'claim_status', type: 'text', description: 'Paid or Declined.' },
        ],
      },
    ],
    questions: [
      { id: 'pay-250', kind: 'number', prompt: 'Expected payment per vet bill in 2027, with a $250 deductible', figure: { unit: 'dollars', tolerance: 0.01 }, concepts: ['Exponential Distribution', 'Deductible', 'Coinsurance Percentage', 'Benefit Limit', 'Inflation'] },
      { id: 'pay-1000', kind: 'number', prompt: 'Expected payment per vet bill in 2027, with a $1,000 deductible', figure: { unit: 'dollars', tolerance: 0.01 }, concepts: ['Exponential Distribution', 'Deductible', 'Coinsurance Percentage', 'Benefit Limit', 'Inflation'] },
      { id: 'per-payment-250', kind: 'number', prompt: 'Expected payment per bill the plan pays on, in 2027, with a $250 deductible', figure: { unit: 'dollars', tolerance: 0.01 }, concepts: ['Payment Random Variable', 'Deductible'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Marcus') },
    ],
    strongReport: [
      'Fits the mean from the excess of each paid bill over $250, using the exponential\'s memoryless property, rather than from the bills as they stand.',
      'Takes the $0 rows out as declined claims before fitting.',
      'Raises the exponential\'s mean by 6% and keeps the deductible and limit fixed, and notes that the payment per bill then rises by more than 6%.',
      'Explains the gap between the payment per bill and the payment per bill paid: about one bill in five never reaches the deductible.',
    ],
    concepts: ['Exponential Distribution', 'Deductible', 'Coinsurance Percentage', 'Benefit Limit', 'Inflation', 'Payment Random Variable'],
  },
  {
    id: 'p-dental-fund',
    kind: 'figures',
    title: 'The Dental Fund',
    line: 'Self-Insured Dental',
    question: 'How big a fund covers next year\'s dental bills 19 years out of 20, and how much do couples on the plan change it?',
    target: 'Fund size',
    lineShort: 'Dental plan',
    company: 'Riverbend School District',
    memo: {
      from: 'Elena Ruiz, Chief Financial Officer',
      to: 'Actuarial Analyst',
      subject: 'Sizing the self-insured dental fund',
      body: [
        'We pay the dental bills of our staff and their spouses ourselves, out of a fund the board sets each year. The board wants a fund that is enough in 19 years out of 20.',
        'Most people on the plan are on it with a spouse, and a couple\'s bills tend to be high or low together. I need three figures from you:',
        [
          '1. The size of the fund if you ignore that and treat everyone as independent.',
          '2. How much more the fund must hold once you allow for the couples.',
          '3. The chance that at least one person\'s bills for the year come to more than $3,000.',
        ].join('\n'),
        'We\'re thinking of buying stop-loss cover, which would pay the part of a person\'s bills above that $3,000.',
        'The enrolment list and this year\'s dental costs are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Karen Holt', role: 'Human Resources', note: 'People who left the plan and came back are on the enrolment list once for each date they joined.' },
      { from: 'Karen Holt', role: 'Human Resources', note: 'When both halves of a couple are on the plan, each one\'s row names the other.' },
      { from: 'Elena Ruiz', role: 'Chief Financial Officer', note: 'Plan on the same people next year, with costs that vary the way this year\'s did.' },
    ],
    scope: [
      'Each person on the plan has one dental cost for the year. Use the mean and the sample standard deviation of this year\'s costs.',
      'People are independent of each other, except a couple, whose costs have the correlation this year\'s data shows. Take the sample correlation over the couples, each listed once with the lower member_id first.',
      'A couple\'s covariance is that correlation times the variance of one person\'s cost.',
      'Size the fund with the normal approximation, at the 95th percentile of the year\'s total.',
      'To keep the stop-loss figure simple, treat everyone as independent for it, couples too, and one person\'s cost as lognormal with this year\'s mean m and standard deviation s: ln(cost) is normal with variance σ² = ln(1 + (s/m)²) and mean ln(m) − σ²/2.',
      'Give the funds in dollars and the chance as a probability, to three significant figures or better.',
      'Carry full precision as you work, and round only the final figures.',
    ],
    dictionary: [
      {
        file: 'enrolment.csv',
        description: 'One row each time a person joined the dental plan.',
        rows: '412',
        entries: [
          { column: 'member_id', type: 'text', description: 'Identifier of a person on the plan.' },
          { column: 'joined_on', type: 'date', description: 'Date they joined the plan.' },
          { column: 'spouse_id', type: 'text', description: 'The spouse\'s member_id, when the spouse is on the plan too. Blank otherwise.' },
        ],
      },
      {
        file: 'dental_2026.csv',
        description: 'Each person\'s dental cost for 2026.',
        rows: '400',
        entries: [
          { column: 'member_id', type: 'text', description: 'Identifier of a person on the plan.' },
          { column: 'dental_cost', type: 'number', description: 'Total dental bills for the year, in dollars.' },
        ],
      },
    ],
    questions: [
      { id: 'fund-independent', kind: 'number', prompt: 'The fund for 95%, treating everyone as independent', figure: { unit: 'dollars', tolerance: 0.003 }, concepts: ['Central Limit Theorem', 'Moments for Linear Combinations'] },
      { id: 'couples-added', kind: 'number', prompt: 'How much more the fund must hold once the couples are allowed for', figure: { unit: 'dollars', tolerance: 0.01 }, concepts: ['Covariance', 'Correlation Coefficient', 'Moments for Linear Combinations'] },
      { id: 'max-over-stop-loss', kind: 'number', prompt: 'P(the largest single cost next year is over $3,000)', figure: { unit: 'probability', tolerance: 0.01 }, concepts: ['Order Statistics'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Elena') },
    ],
    strongReport: [
      'Counts 400 people, not the 412 rows of the enrolment list.',
      'Counts each couple once: Var(total) = n·σ² + 2·(couples)·Cov, with Cov = ρσ².',
      'Uses 1.645 for a fund that is enough 19 years out of 20, not the two-sided 1.96.',
      'Says what the couples add to the fund in dollars, and that the stop-loss chance is for the largest of 400 costs, so it is far higher than any one person\'s.',
    ],
    concepts: ['Central Limit Theorem', 'Covariance', 'Correlation Coefficient', 'Moments for Linear Combinations', 'Order Statistics'],
  },
]
