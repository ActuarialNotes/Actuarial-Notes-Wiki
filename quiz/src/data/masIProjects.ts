/**
 * The MAS-I projects' briefs (`docs/pcpa-project.md`, "MAS-I projects").
 *
 * MAS-I is sat as a paper, not a project, so nothing here is transcribed from
 * the CAS: these are practice projects written for Actuarial Notes, the way
 * the Exam P briefs are (`data/examPProjects.ts`). The companies, people and
 * data are invented, and the briefs say so. Each is a business question
 * answered with a few figures and a short note, worked from data drawn for the
 * attempt (`lib/masIData.ts`), one for each part of the syllabus:
 *
 * - **Auto rating plan**: extended linear models (C), a Poisson GLM with an
 *   offset, read as relativities.
 * - **Storm-season staffing**: probability models (A), a nonhomogeneous
 *   Poisson process, thinning and a Poisson percentile.
 * - **Excess layer**: statistics (B), maximum likelihood on truncated and
 *   censored losses, a Pareto tail and a layer's expected cost.
 *
 * Every figure's `id` is a key of the case's `GeneratedCase.figures`, which is
 * what it is graded against; `masIData.test.ts` holds the two together.
 */

import type { ProjectCase } from './pcpaProjects'

const NOTE_PROMPT = (to: string) => `In a few sentences, tell ${to} what the figures mean for the decision, and what you did about the problems you found in the data.`

export const MAS_I_CASES: ProjectCase[] = [
  {
    id: 'masi-rating-glm',
    kind: 'figures',
    title: 'Auto Rating Plan',
    line: 'Personal Auto',
    question: 'How much more often do young drivers, urban drivers and sports cars have a collision claim?',
    target: 'Poisson GLM',
    lineShort: 'Personal auto',
    company: 'Northfield Mutual',
    memo: {
      from: 'Priya Shah, Pricing Manager',
      to: 'Actuarial Analyst',
      subject: 'Collision relativities for the 2027 rate filing',
      body: [
        'Our collision rates still use relativities set in 2019. Before the 2027 filing I want them refitted on last year\'s experience.',
        'Please fit a collision frequency model and give me the relativity for drivers under 25, for urban territory and for sports cars, each against the base: a driver 25 or over, rural, in a standard car.',
        'The 2025 policy file and claims file are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Marta Ruiz', role: 'Underwriting', note: 'We started selling three- and six-month policies to new drivers in 2024. Most of our young drivers are on one.' },
      { from: 'Leo Grant', role: 'Claims Systems', note: 'The claims file has every auto physical damage claim, glass included. Glass is priced separately and isn\'t in this filing.' },
      { from: 'Priya Shah', role: 'Pricing Manager', note: 'Keep it to the three rating variables. Driver age only matters as under 25 or not.' },
      { from: 'Sam Patel', role: 'Product', note: 'Last time someone counted claims per policy and called it frequency. I hope that\'s fine again.' },
    ],
    scope: [
      'Fit a Poisson GLM with a log link to collision claim counts, with driver under 25, territory and vehicle class as predictors.',
      'Collision claims only. Join them to the policies by policy_id.',
      'Frequency is claims per policy year: a policy\'s exposure is the part of a year it was in force.',
      'Give each relativity as a number, like 1.42, to three decimal places.',
      'Your figures are checked against the answers this data gives. Small rounding differences still count as right.',
    ],
    dictionary: [
      {
        file: 'policies_2025.csv',
        description: 'One row per auto policy in force during 2025.',
        rows: '9,000',
        entries: [
          { column: 'policy_id', type: 'text', description: 'Policy identifier.' },
          { column: 'driver_age', type: 'number', description: 'Age of the principal driver.' },
          { column: 'territory', type: 'text', description: 'Urban or Rural.' },
          { column: 'vehicle_class', type: 'text', description: 'Standard or Sport.' },
          { column: 'exposure', type: 'number', description: 'Years the policy was in force during 2025: 0.25, 0.5 or 1.' },
        ],
      },
      {
        file: 'claims_2025.csv',
        description: 'One row per auto physical damage claim on those policies.',
        rows: 'about 1,000',
        entries: [
          { column: 'claim_id', type: 'text', description: 'Claim identifier.' },
          { column: 'policy_id', type: 'text', description: 'The policy the claim is on.' },
          { column: 'coverage', type: 'text', description: 'Collision or Glass.' },
          { column: 'loss_date', type: 'date', description: 'Date of loss, as YYYY-MM-DD.' },
        ],
      },
    ],
    questions: [
      { id: 'rel-young', kind: 'number', prompt: 'Relativity for a driver under 25', figure: { unit: 'number', tolerance: 0.01 }, concepts: ['Generalized Linear Model', 'Poisson Regression', 'Offset Variable', 'Link Function'] },
      { id: 'rel-urban', kind: 'number', prompt: 'Relativity for urban territory', figure: { unit: 'number', tolerance: 0.01 }, concepts: ['Poisson Regression', 'Categorical Predictor'] },
      { id: 'rel-sport', kind: 'number', prompt: 'Relativity for a sports car', figure: { unit: 'number', tolerance: 0.01 }, concepts: ['Poisson Regression', 'Categorical Predictor'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Priya') },
    ],
    strongReport: [
      'Uses log(exposure) as an offset and says why: young drivers are mostly on short policies, so per policy they look safer than they are per year.',
      'Leaves the glass claims out, which are mostly urban and would push the urban relativity up.',
      'Reads each relativity as exp(β) against the stated base, and gives its standard error or a confidence interval.',
      'Answers the product note: claims per policy is not frequency when policies are not all a year long.',
    ],
    concepts: ['Generalized Linear Model', 'Poisson Regression', 'Offset Variable', 'Link Function', 'Categorical Predictor'],
  },
  {
    id: 'masi-storm-staffing',
    kind: 'figures',
    title: 'Storm-Season Staffing',
    line: 'Homeowners Claims',
    question: 'How many property adjusters does the busiest month of storm season need?',
    target: 'Poisson process',
    lineShort: 'Property claims',
    company: 'Northfield Mutual',
    memo: {
      from: 'Dana Kowalski, Claims Operations Lead',
      to: 'Actuarial Analyst',
      subject: 'Property adjuster staffing for storm season',
      body: [
        'Every summer we run out of property adjusters. I need a number for next year\'s contractor budget.',
        'For a week in our busiest month: how many property claims should we expect, how many would we get in a bad week (the 95th percentile), and how many adjusters that takes at 25 claims each a week.',
        'Attached is every claim report from 2023 to 2025.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Ravi Menon', role: 'Claims Systems', note: 'The report feed carries every line. Property and auto both come in through it.' },
      { from: 'Ravi Menon', role: 'Claims Systems', note: 'The web portal had an outage in August 2024 and sent a week of its reports again when it came back. Same report_id.' },
      { from: 'Dana Kowalski', role: 'Claims Operations Lead', note: 'An adjuster closes about 25 property claims a week. Auto has its own team.' },
      { from: 'Joe Brandt', role: 'Finance', note: 'Can\'t we take the yearly average and add a bit?' },
    ],
    scope: [
      'Treat property claim reports as a Poisson process whose rate changes through the year, and read the rate for each calendar month over the three years.',
      'The busiest month is the one with the highest rate per day. A week is seven days at that rate.',
      'The 95th percentile is the smallest whole number of claims with at least a 95% chance of not being exceeded.',
      'Adjusters needed is the 95th percentile divided by 25, rounded up.',
      'Your figures are checked against the answers this data gives. Small rounding differences still count as right.',
    ],
    dictionary: [
      {
        file: 'claim_reports_2023_2025.csv',
        description: 'One row per claim report received, 2023 to 2025.',
        rows: 'about 21,000',
        entries: [
          { column: 'report_id', type: 'text', description: 'Report identifier.' },
          { column: 'reported_at', type: 'date and time', description: 'When the report came in, as YYYY-MM-DD HH:MM (UTC).' },
          { column: 'line', type: 'text', description: 'Property or Auto.' },
          { column: 'channel', type: 'text', description: 'Web or Phone.' },
        ],
      },
    ],
    questions: [
      { id: 'peak-mean', kind: 'number', prompt: 'Expected property claims in a week of the busiest month', figure: { unit: 'number', tolerance: 0.01 }, concepts: ['Nonhomogeneous Poisson Process', 'Intensity Function', 'Poisson Thinning'] },
      { id: 'peak-p95', kind: 'number', prompt: '95th percentile of property claims in such a week', figure: { unit: 'number', tolerance: 0.02 }, concepts: ['Poisson Process', 'Percentile'] },
      { id: 'adjusters', kind: 'number', prompt: 'Property adjusters needed for that week', figure: { unit: 'number', tolerance: 0 }, concepts: ['Percentile'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Dana') },
    ],
    strongReport: [
      'Shows the rate month by month and names the busiest month, rather than one rate for the year.',
      'Keeps only property reports, and says a Poisson stream thinned to one line is still Poisson.',
      'Counts each report_id once, dropping the August 2024 web reports sent twice.',
      'Answers finance: the yearly average sizes the team for an ordinary week, not the busiest.',
    ],
    concepts: ['Poisson Process', 'Nonhomogeneous Poisson Process', 'Intensity Function', 'Poisson Thinning', 'Percentile'],
  },
  {
    id: 'masi-excess-layer',
    kind: 'figures',
    title: 'The Excess Layer',
    line: 'Commercial Property',
    question: 'What should Northfield expect to cede to a $1M xs $1M layer for each large loss?',
    target: 'Pareto MLE',
    lineShort: 'Commercial property',
    company: 'Northfield Mutual',
    memo: {
      from: 'Sam Torres, Reinsurance Buyer',
      to: 'Actuarial Analyst',
      subject: 'Our own view of the $1M xs $1M layer',
      body: [
        'The reinsurer has quoted our commercial property layer, $1M excess of $1M per loss. Before I negotiate I want our own number.',
        'Please fit a single-parameter Pareto to our large losses and give me its α, the chance a loss over $50,000 reaches the layer, and the expected cost in the layer for each loss over $50,000.',
        'Ten years of large losses are attached.',
      ].join('\n\n'),
    },
    stakeholders: [
      { from: 'Anika Rao', role: 'Claims', note: 'A loss only reaches us if it is over the policy\'s deductible: $10,000, $25,000 or $50,000.' },
      { from: 'Anika Rao', role: 'Claims', note: 'We only know a loss up to the policy\'s limit. Where it hit the limit, at_limit is Y.' },
      { from: 'Chris Nolan', role: 'Senior Underwriter', note: 'Just take every loss as it is and fit from $10,000 up. The deductibles don\'t matter that much.' },
      { from: 'Sam Torres', role: 'Reinsurance Buyer', note: 'Losses are already at today\'s cost. No trend.' },
    ],
    scope: [
      'Fit a single-parameter Pareto by maximum likelihood.',
      'Account for how the losses were collected: each is seen only above its own deductible, and only up to its own limit.',
      'The layer pays the part of a loss between $1,000,000 and $2,000,000. Price it for a policy with a $2,000,000 limit.',
      'Give α and the chance to three decimal places, and the layer cost in dollars.',
      'Your figures are checked against the answers this data gives. Small rounding differences still count as right.',
    ],
    dictionary: [
      {
        file: 'large_losses_2016_2025.csv',
        description: 'One row per commercial property loss over its deductible, accident years 2016 to 2025.',
        rows: '1,200',
        entries: [
          { column: 'loss_id', type: 'text', description: 'Loss identifier.' },
          { column: 'accident_year', type: 'number', description: 'Year of the loss.' },
          { column: 'deductible', type: 'number', description: 'The policy\'s deductible, in dollars.' },
          { column: 'policy_limit', type: 'number', description: 'The policy\'s limit, in dollars: $75,000 to $2,000,000.' },
          { column: 'recorded_loss', type: 'number', description: 'The ground-up loss, in dollars, up to the limit.' },
          { column: 'at_limit', type: 'Y/N', description: 'Y if the loss reached the limit, so the full loss is unknown.' },
        ],
      },
    ],
    questions: [
      { id: 'alpha', kind: 'number', prompt: 'The fitted Pareto α', figure: { unit: 'number', tolerance: 0.01 }, concepts: ['Maximum Likelihood Estimation', 'Truncation', 'Censoring'] },
      { id: 'reach-chance', kind: 'number', prompt: 'P(a loss over $50,000 exceeds $1,000,000)', figure: { unit: 'probability', tolerance: 0.01 }, concepts: ['Single-Parameter Pareto Distribution', 'Tail Weight'] },
      { id: 'layer-cost', kind: 'number', prompt: 'Expected cost in the layer per loss over $50,000', figure: { unit: 'dollars', tolerance: 0.01 }, concepts: ['Single-Parameter Pareto Distribution', 'Deductible', 'Policy Limit'] },
      { id: 'note', kind: 'text', prompt: NOTE_PROMPT('Sam') },
    ],
    strongReport: [
      'Writes the likelihood with each loss starting at its own deductible: given X > d, X/d is Pareto with the same α.',
      'Treats a loss at its limit as at least the limit: it adds to Σ ln(x/d) but not to the count of known losses.',
      'Shows what fitting from $10,000 up with every loss complete would have done to the layer, which answers the underwriter.',
      'Checks the fit against at least one other family, or with a QQ plot, before relying on the tail.',
    ],
    concepts: ['Maximum Likelihood Estimation', 'Truncation', 'Censoring', 'Single-Parameter Pareto Distribution', 'Tail Weight', 'Deductible', 'Policy Limit'],
  },
]
