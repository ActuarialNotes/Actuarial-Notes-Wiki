# Answerability: Exam 5 (CAS)

Run `answerability-20270102-exam-5` · 37 questions checked of 37 attempted · cost $1.92

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 33 | 89% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 2 | 5% |
| **Gap** — something the solution uses is taught on no page | 2 | 5% |

Requirements: 220 — tagged 188 (85%), linked 20 (9%), syllabus 7 (3%), prerequisite 0 (0%), elsewhere 3 (1%), missing 2 (1%)

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Fall 2014 | 2 | 2 | 0 | 0 (0%) |
| Fall 2015 | 2 | 2 | 0 | 0 (0%) |
| Spring 2013 | 1 | 1 | 0 | 0 (0%) |
| Spring 2014 | 6 | 6 | 0 | 0 (0%) |
| Spring 2016 | 4 | 4 | 0 | 0 (0%) |
| Spring 2019 | 3 | 2 | 0 | 1 (33%) |
| Undated (samples and the vault's own) | 19 | 16 | 2 | 1 (5%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

### `Concepts/Exposure Base.md` — 1 question(s)

- `cas5-practice-1` (procedure): To test whether a candidate exposure base is proportional to losses, compute the ratio of losses to exposure for each risk and check that the ratio is roughly constant across risks.

### `Concepts/Tort Reform.md` — 1 question(s)

- `cas5-2019-q19` (procedure): To reflect a change in future claim payment levels, apply the adjustment factor to the estimated unpaid claims and add the unadjusted paid claims to obtain adjusted ultimate claims.

## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

| Question | Pages that teach what it needs |
|---|---|
| `cas5-an-010` | Bayesian Estimation |
| `cas5-an-015` | Information Criteria, Model Fit |

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

| Page | Questions | Items |
|---|---|---|
| Bayesian Credibility | 1 | The Bayesian credibility estimate of next period's outcome is the average of ea… |
| Chain Ladder Method | 1 | A drop in the paid-to-reported claims ratio with reported claims rising sharply… |
| Credibility | 1 | When credibility-weighting class relativities, the current relativity (represen… |

## Every question

<details><summary><code>cas5-2013s-q6</code> · answerable</summary>

Tagged pages: Claims Made Coverage, IBNR, Loss Trend, Occurrence Coverage

| Item | Kind | Status | Where |
|---|---|---|---|
| A claims-made policy covers claims reported during the policy period, subject to any retroactive date, even if the loss occurred earlier. | definition | tagged | Claims Made Coverage: “**Claims-Made Coverage** is a policy trigger under which the policy responds to claims *reported* d…” |
| An occurrence policy covers losses that occur during the policy period, no matter how long afterward they are reported. | definition | tagged | Occurrence Coverage: “**Occurrence Coverage** is a policy trigger under which the policy responds to losses that *occur* …” |
| IBNR consists of pure IBNR (claims that have occurred but are not yet reported) and IBNER (further development on claims already reported). | definition | tagged | IBNR: “$\text{IBNER}$, incurred but not enough reported, is the future development on known claims … $\tex…” |
| A claims-made policy has no pure IBNR because all of its covered claims are known by the end of the report year, so its remaining developme… | fact | tagged | Claims Made Coverage: “Because the trigger is the report date, a claims-made policy has no pure IBNR. Its IBNR is only IBN…” |
| When claim costs are increasing, a claims-made policy costs less than an occurrence policy because its shorter report lag means losses are … | fact | tagged | Claims Made Coverage: “All of a claims-made policy's losses are at one report year's cost level. An occurrence policy's la…” |
| A change in underlying trend affects occurrence premium more than claims-made premium because occurrence losses must be projected over a lo… | fact | tagged | Claims Made Coverage: “2. If there is a sudden, unpredictable change in the underlying trends, the claims-made policy pric…” |
| A retroactive date limits claims-made coverage to losses occurring on or after that date, which prevents overlap with prior occurrence poli… | definition | tagged | Claims Made Coverage: “Switching from an occurrence policy to a claims-made policy with no retroactive date creates an ove…” |
| Switching from claims-made to occurrence coverage leaves losses that occurred before the switch but are reported afterward uncovered, and a… | fact | tagged | Claims Made Coverage: “Switching from claims-made to occurrence creates a gap. … An **extended reporting endorsement** (or…” |

</details>

<details><summary><code>cas5-2014f-q12</code> · answerable</summary>

Tagged pages: Lifetime Value, Considerations for Implementing Rates, Insurance Premium, Present Value

| Item | Kind | Status | Where |
|---|---|---|---|
| Asset share pricing is a ratemaking method that evaluates a policy's profitability over its multi-year lifetime, reflecting persistency, ex… | definition | tagged | Lifetime Value: “A **Lifetime Value** is the profit expected from a customer over the whole of their expected life w…” |
| The pure premium method sets rates for a single policy period from expected losses and expense loadings, without explicitly modeling renewa… | definition | tagged | Lifetime Value: “Standard ratemaking sets the rate needed to achieve the target profit over one year, assuming all i…” |
| Cumulative persistency for a policy year is the product of the annual persistency (renewal) rates up to and including that year. | formula | tagged | Lifetime Value: “The cumulative persistency is the product of the renewal probabilities up to that year, $c_t = p_1 …” |
| In an asset share model, the present value of a year's premium (or profit) is the per-policy amount times cumulative persistency divided by… | formula | tagged | Lifetime Value: “$$\text{Lifetime Profit} = \sum_{t=1}^{T} \frac{(P_t - L_t - E_t) \times c_t}{(1 + i)^{t-1}}$$” |
| Asset share profitability is sensitive to persistency: lower renewal rates remove weight from the more profitable renewal years, so less of… | fact | tagged | Lifetime Value: “Lower persistency reduces the weight of the later, profitable renewal years against the unprofitabl…” |
| Rate increases tend to reduce persistency and growth, whereas actions such as renewal discounts or increased marketing and service can supp… | fact | tagged | Lifetime Value: “Where results are this sensitive to persistency and the company wants growth, management may look t…” |

</details>

<details><summary><code>cas5-2014f-q24</code> · answerable</summary>

Tagged pages: Bornhuetter-Ferguson Method, Large Loss, Loss Development, Catastrophe Loss

| Item | Kind | Status | Where |
|---|---|---|---|
| The reported (or paid) development technique estimates ultimate claims as reported (or paid) claims to date multiplied by the corresponding… | formula | linked | Chain Ladder Method: “Applied to reported claims it is the reported development technique, and applied to paid claims it …” |
| The expected claims technique sets ultimate claims equal to an a priori expected claims estimate, so it does not respond to actual reported… | formula | linked | Expected Loss Method: “The **Expected Loss Method**, or expected claims technique, is the reserving method that sets an ac…” |
| The Bornhuetter-Ferguson estimate of ultimate claims equals actual reported (or paid) claims plus expected claims multiplied by the expecte… | formula | tagged | Bornhuetter-Ferguson Method: “$$\text{Ultimate Claims} = \text{Reported Claims} + \text{Expected Claims} \times \left(1 - \frac{1…” |
| The Bornhuetter-Ferguson technique reflects unusual claims already in the actual data without leveraging them into future development, beca… | fact | tagged | Bornhuetter-Ferguson Method: “**Random fluctuations early in a year do not distort it.** A large or unusual claim is added to the…” |
| The development technique assumes historical development patterns apply to current claims, so applying factors from catastrophe-free histor… | fact | tagged | Catastrophe Loss: “Reported development would otherwise leverage the catastrophe into an overstated ultimate, because …” |
| Methods relying on paid claims do not recognize an event whose claims have been reported but not yet paid, and so can understate ultimate c… | fact | tagged | Loss Development: “**Reported (incurred) development** is normally faster than **paid development**, because claims ar…” |
| Catastrophe or large losses can be handled by removing them from the data, estimating non-catastrophe ultimate claims with a standard techn… | procedure | tagged | Catastrophe Loss: “The development method is then applied to the non-catastrophe claims, and the catastrophe claims ar…” |

</details>

<details><summary><code>cas5-2014s-q10</code> · answerable</summary>

Tagged pages: Considerations for Implementing Rates, Rate Change, Underwriting Profit, Lifetime Value, Non-Pricing Solutions, Rating Algorithm

| Item | Kind | Status | Where |
|---|---|---|---|
| Regulatory constraints, such as limits on the size of a rate increase, added notification or disclosure requirements for large changes, or … | fact | tagged | Rate Change: “**Regulation.** A limit on the size of a change, a regulator who disagrees with an assumption in th…” |
| Marketing considerations, such as large increases prompting policyholders to shop elsewhere and weakening competitiveness for new business,… | fact | tagged | Rate Change: “**Customer retention.** Large increases prompt renewing customers to shop, and the insurer may cap …” |
| Operational constraints, such as the cost and resources needed to change rating systems, can limit the rate change an insurer implements. | fact | tagged | Rate Change: “**Operations.** Large changes to rating systems cost time and resources.” |
| An insurer may accept inadequate rates in the short term when policyholder lifetime value or asset share analysis shows that retained polic… | fact | tagged | Lifetime Value: “A first-year loss can therefore be recouped through later renewals, and a premium can be set so tha…” |
| A shortfall from charging less than the indicated rate can be offset without pricing changes by reducing expenses, reducing expected losses… | fact | tagged | Non-Pricing Solutions: “A **Non-Pricing Solution** is an action that brings the fundamental insurance equation back into ba…” |
| An insurer can improve profitability without changing rates by using underwriting guidelines and targeted marketing to shift its mix toward… | fact | tagged | Considerations for Implementing Rates: “tightening **underwriting** criteria or non-renewing policies whose premium is grossly inadequate” |
| The proposed average premium equals the current average premium multiplied by one plus the selected overall rate change. | formula | tagged | Rate Change: “The target premium after the change is the current premium times one plus the change.” |
| The proposed base rate is found by subtracting the additive expense fee from the proposed average premium and dividing by the product of th… | procedure | tagged | Considerations for Implementing Rates: “Where the detailed data for extension of exposures are not available, the proposed base rate is the…” |

</details>

<details><summary><code>cas5-2014s-q17</code> · answerable</summary>

Tagged pages: Case Adequacy, Cape Cod Method, Actuary, Insurance Premium, Chain Ladder Method, Expected Loss Method, Bornhuetter-Ferguson Method, Changing Conditions

| Item | Kind | Status | Where |
|---|---|---|---|
| An increase in case outstanding adequacy raises reported claims and distorts historical reported development patterns, so development facto… | fact | tagged | Case Adequacy: “The reported development technique overstates because its historical factors include development th…” |
| The expected claim technique estimates ultimate claims as an a priori expected claim ratio times earned premium (or pure premium times expo… | formula | tagged | Expected Loss Method: “$$\text{Ultimate Claims} = \text{Expected Claim Ratio} \times \text{Earned Premium}$$ … The [[IBNR]…” |
| Because the expected claim technique's ultimate is independent of actual reported claims and development patterns, its ultimate claim estim… | fact | tagged | Case Adequacy: “The paid techniques and the [[Expected Loss Method\\|expected claims technique]] use no case outstan…” |
| The reported Bornhuetter-Ferguson technique estimates IBNR as expected claims times the percentage unreported, 1 - 1/CDF, and adds it to ac… | formula | tagged | Cape Cod Method: “$1 - 1/\text{CDF}$ is the year's percent unreported, and the last term is its [[IBNR]].” |
| When case adequacy increases, the reported Bornhuetter-Ferguson technique overstates IBNR because inflated CDFs raise the percentage unrepo… | fact | tagged | Case Adequacy: “\\| Reported Bornhuetter-Ferguson \\| Overstates, less than reported development \\|” |
| The Cape Cod technique derives the expected claim ratio as total reported claims divided by total used-up premium, where used-up premium is… | formula | tagged | Cape Cod Method: “$$\text{Expected Claim Ratio} = \frac{\sum \text{Reported Claims}}{\sum \text{Used-Up Premium}}$$ ……” |
| When case adequacy increases, the reported Cape Cod technique overstates IBNR because higher reported claims and lower used-up premium infl… | fact | tagged | Case Adequacy: “\\| Reported Cape Cod \\| Overstates, more than reported BF \\|” |

</details>

<details><summary><code>cas5-2014s-q18</code> · answerable</summary>

Tagged pages: Berquist-Sherman Method, Accident Year, Inflation, Data Diagnostic Analysis, Chain Ladder Method, Frequency-Severity Method

| Item | Kind | Status | Where |
|---|---|---|---|
| The development (chain ladder) technique computes age-to-age factors from a cumulative triangle, selects them using an average (such as sim… | procedure | tagged | Chain Ladder Method: “$$\text{Ultimate Claims} = \text{Reported Claims} \times \text{CDF}$$” |
| A frequency-severity technique develops claim counts and average claim values separately to ultimate and multiplies ultimate counts by ulti… | procedure | tagged | Frequency-Severity Method: “$$\text{Ultimate Claims} = \text{Ultimate Claim Counts} \times \text{Ultimate Severity}$$” |
| The average paid claim is cumulative paid claims divided by cumulative closed counts, and its change down each maturity column indicates th… | formula | tagged | Frequency-Severity Method: “A paid version divides paid claims by closed claim counts.” |
| A stable ratio of closed to reported claim counts at each maturity indicates that the claim settlement rate has not changed. | fact | tagged | Data Diagnostic Analysis: “3. **Closed claim counts to reported claim counts**, which tests for a change in the settlement rat…” |
| Average case outstanding (case outstanding divided by open counts) rising down a maturity column much faster than the average paid claim in… | fact | tagged | Data Diagnostic Analysis: “A rise faster than the severity trend, step by step along the latest diagonals, points to a strengt…” |
| A change in case reserve adequacy distorts reported claim development, whereas paid development remains appropriate if payment and settleme… | fact | tagged | Berquist-Sherman Method: “A change in case adequacy distorts the reported projections, and the paid development and [[Expecte…” |
| The Berquist-Sherman case adjustment restates average case outstanding by de-trending the latest diagonal at the paid severity trend, rebui… | procedure | tagged | Berquist-Sherman Method: “$$\text{Adjusted Reported Claims} = \text{Paid Claims} + \text{Adjusted Average Case} \times \text{…” |

</details>

<details><summary><code>cas5-2014s-q19</code> · answerable</summary>

Tagged pages: Expected Loss Method, Earned Premium, Accident Year, Insurance Premium, Loss Development, Loss Trend

| Item | Kind | Status | Where |
|---|---|---|---|
| The expected claims technique estimates ultimate claims for an accident year as the earned premium (or other exposure base) for that year m… | procedure | tagged | Expected Loss Method: “$$\text{Ultimate Claims} = \text{Expected Claim Ratio} \times \text{Earned Premium}$$” |
| The expected claim ratio is selected by averaging historical accident-year ratios of developed, trend-adjusted ultimate claims to on-level … | procedure | tagged | Expected Loss Method: “The expected claim ratio is selected from these ratios, often by an average. The most recent years,…” |
| An age-to-age development factor is the reported claims at a later maturity divided by the reported claims at the prior maturity for the sa… | formula | tagged | Loss Development: “- $f_{k \to k+1}$ is the selected [[Age to Age Factor\\|age-to-age factor]] from age $k$ to the next…” |
| The cumulative development factor to ultimate at a given age is the product of the selected age-to-age factors from that age onward, includ… | formula | tagged | Loss Development: “$$\text{CDF}_{n \to \text{ult}} = \prod_{k \ge n} f_{k \to k+1} \times \text{Tail}$$” |
| Projected ultimate claims under the development technique equal reported claims multiplied by the cumulative development factor for their m… | formula | tagged | Loss Development: “$$\text{Ultimate Losses} = \text{Losses at age } n \times \text{CDF}_{n \to \text{ult}}$$” |
| Historical claims are trended to the cost level of the target accident year by multiplying by (1 + annual trend rate) raised to the number … | procedure | tagged | Expected Loss Method: “Each prior year's ultimate claims are trended to the cost level of the year being projected and adj…” |

</details>

<details><summary><code>cas5-2014s-q21</code> · answerable</summary>

Tagged pages: Allocated Loss Adjustment Expense, Development Factor, Frequency, Severity, Claims Processing Changes, Frequency-Severity Method

| Item | Kind | Status | Where |
|---|---|---|---|
| The paid development technique estimates ultimate amounts by applying development factors derived from historical paid patterns to paid-to-… | procedure | linked | Chain Ladder Method: “For the paid development technique, paid claims and the paid CDF take their places.” |
| The development technique assumes past development patterns will continue, so an operational change that speeds up payments makes historica… | fact | tagged | Claims Processing Changes: “**Settlement speed**: a change in the [[Settlement Rate\\|settlement rate]] distorts paid developmen…” |
| The ratio method for ALAE develops the ratio of cumulative paid ALAE to cumulative paid claims only to ultimate and multiplies the ultimate… | procedure | tagged | Allocated Loss Adjustment Expense: “The ratio triangle holds the ratio at each age for each accident year, and it is developed to an ul…” |
| The ALAE ratio method is distorted when claim practices change the timing or level of ALAE relative to claims, because historical ratio dev… | fact | tagged | Claims Processing Changes: “A change in the timing of ALAE payments, such as paying legal expenses earlier in a claim's life, m…” |
| Because the ALAE ratio method applies an ultimate ALAE-to-claims ratio to ultimate claims, any error or change in the ultimate claims estim… | fact | tagged | Allocated Loss Adjustment Expense: “Any error in the estimate of ultimate claims passes into the estimate of ultimate ALAE.” |
| The frequency-severity technique estimates ultimate amounts as projected ultimate claim counts multiplied by projected ultimate severity, a… | procedure | tagged | Frequency-Severity Method: “The same steps project ALAE, as ultimate counts times ultimate ALAE per claim.” |
| The frequency-severity technique relies on consistent claim count definitions and claim processing, so operational changes that affect coun… | fact | tagged | Frequency-Severity Method: “**Claim counts are defined consistently and homogeneous.** A change in what counts as a claim, in t…” |

</details>

<details><summary><code>cas5-2014s-q22</code> · answerable</summary>

Tagged pages: Actual vs Expected Analysis, Accident Year, Actuary, Paid Losses

| Item | Kind | Status | Where |
|---|---|---|---|
| The cumulative percentage of ultimate claims reported (or paid) at a given age is the reciprocal of the cumulative development factor to ul… | formula | tagged | Paid Losses: “The share paid at age $n$ is $1/\text{CDF}_{n \to \text{ult}}$, so paid claims are also the ultimat…” |
| The age (maturity) of an accident year at an evaluation date is the number of months from the start of the accident year to that date. | definition | tagged | Accident Year: “its columns are ages measured from the start of the accident year: 12, 24, 36 months.” |
| A percentage reported or paid at an age between two tabulated ages can be estimated by linearly interpolating between the percentages at th… | procedure | tagged | Actual vs Expected Analysis: “A monthly or quarterly comparison needs the percentage reported at an age between two ages of the p…” |
| Expected reported (or paid) claims emerging between two ages equal the selected ultimate minus actual reported (or paid) at the earlier age… | formula | tagged | Actual vs Expected Analysis: “$$\text{Expected Emergence} = \frac{\text{Ultimate} - \text{Reported}}{1 - p_{\text{start}}} \times…” |
| The actuary should revise the estimate of ultimate claims when a deviation of actual from expected emergence reflects a real change in ulti… | fact | tagged | Actual vs Expected Analysis: “The actuary revises the estimate when the difference is significant or can be traced to an identifi…” |
| A deviation of actual from expected emergence caused only by a change in timing or operations, such as faster claim reporting, does not cha… | fact | tagged | Actual vs Expected Analysis: “A change in operations is not a reason to revise the ultimate, but it is a reason to revisit the pa…” |
| Strengthening case reserves raises reported claims without affecting paid claims or the ultimate settlement value. | fact | tagged | Paid Losses: “Paid development uses paid claims only, so it is not affected by a change in [[Case Adequacy\\|case …” |

</details>

<details><summary><code>cas5-2015f-q19</code> · answerable</summary>

Tagged pages: Reserve Adequacy, Age to Age Factor, Line of Business, Accident Year, Reasonableness Testing, Tail Factor, Bornhuetter-Ferguson Method

| Item | Kind | Status | Where |
|---|---|---|---|
| The development technique estimates ultimate claims as the latest reported or paid claims multiplied by the corresponding cumulative develo… | formula | linked | Chain Ladder Method: “$$\text{Ultimate Claims} = \text{Reported Claims} \times \text{CDF}$$” |
| The Bornhuetter-Ferguson ultimate equals actual reported (or paid) claims plus expected claims times the unreported (or unpaid) proportion,… | formula | tagged | Bornhuetter-Ferguson Method: “$$\text{Ultimate Claims} = \text{Reported Claims} + \text{Expected Claims} \times \left(1 - \frac{1…” |
| When reported development is complete but paid claims remain below reported claims at the oldest maturity, a paid tail factor can be estima… | procedure | tagged | Tail Factor: “For a paid triangle whose reported claims are already at ultimate, the ratio of reported to paid cl…” |
| The expected claim ratio in the Bornhuetter-Ferguson technique should be checked against historical ultimate claim ratios (ultimate claims … | procedure | tagged | Bornhuetter-Ferguson Method: “The expected claim ratio is the weak point. If the Bornhuetter-Ferguson ultimates drift steadily aw…” |
| A drop in the paid-to-reported claims ratio with reported claims rising sharply while paid claims stay stable indicates an increase in case… | fact | linked | Chain Ladder Method (collapsed): “Reported claims rose without paid claims, and average case outstanding outran trend, so case reserv…” |
| An increase in case reserve adequacy causes the reported development and reported Bornhuetter-Ferguson techniques to overstate ultimate cla… | fact | tagged | Bornhuetter-Ferguson Method: “Stronger case reserves raise the reported CDFs, so the reported method overstates the IBNR, but by …” |
| To correct for a change in case reserve adequacy, estimate the size of the change and restate the data or development factor so that the la… | procedure | linked | Chain Ladder Method: “When an assumption fails, the actuary adjusts the factors (or restates the triangle with the [[Berq…” |

</details>

<details><summary><code>cas5-2015f-q2</code> · answerable</summary>

Tagged pages: Exposure Base, Line of Business, Moral Hazard, Insurance Premium

| Item | Kind | Status | Where |
|---|---|---|---|
| An exposure base is the basic unit of risk by which the exposure of a policy is measured and to which the rate is applied to determine prem… | definition | tagged | Exposure Base: “An **Exposure Base** is the unit that measures a policy's exposure to loss, such as a car-year, a h…” |
| A good exposure base should be directly proportional to expected loss, so that it responds to changes in the underlying exposure to risk. | fact | tagged | Exposure Base: “**Proportional to expected loss.** All else equal, a policy with two exposures should have twice th…” |
| A good exposure base should be practical: objective, easy and inexpensive to obtain and verify, and difficult for the insured or agent to m… | fact | tagged | Exposure Base: “**Practical.** The base is objective, and relatively easy and inexpensive to obtain and verify. An …” |
| A good exposure base should consider historical precedent, because changing the established base can cause large premium swings, require co… | fact | tagged | Exposure Base: “**Consistent with historical precedence.** A change of base can cause large premium swings for indi…” |
| General liability exposure bases vary by type of business, with sales or revenue the usual choice for businesses such as restaurants whose … | fact | tagged | Exposure Base: “\\| Commercial general liability \\| Sales revenue, payroll, square footage, number of units \\|” |
| Hospital professional liability exposure is commonly measured by the volume of patients or medical care or by the number of medical profess… | fact | tagged | Exposure Base: “Friedland lists sales or square footage for general liability of corporations, and average occupied…” |

</details>

<details><summary><code>cas5-2016s-q10</code> · answerable</summary>

Tagged pages: Classification Ratemaking, Complement of Credibility, Full Credibility Standard, Loss Ratio Method, Credibility, Generalized Linear Model

| Item | Kind | Status | Where |
|---|---|---|---|
| A loss ratio is losses (including ALAE where applicable) divided by premium, with premium stated at current rate level for ratemaking. | formula | tagged | Loss Ratio Method: “$\text{Projected Loss \& LAE Ratio}$ is the projected ultimate losses and LAE divided by the projec…” |
| Under the loss ratio method, a class's indicated relativity is its current relativity multiplied by the ratio of its loss ratio to the tota… | formula | tagged | Classification Ratemaking: “In the loss ratio approach, each level's loss ratio, on premium at current rate level, divided by t…” |
| Under the square root rule, partial credibility is Z = min(1, √(n/n_F)), where n is the observed number of claims and n_F is the full credi… | formula | tagged | Credibility: “$$Z = \min\left(\sqrt{\frac{n}{n_F}},\; 1\right)$$” |
| A credibility-weighted estimate is Z times the indicated value plus (1 − Z) times the complement of credibility. | formula | tagged | Credibility: “$$U = Z D + (1 - Z) M$$” |
| When credibility-weighting class relativities, the current relativity (representing no change) can serve as the complement of credibility f… | procedure | tagged | Credibility (collapsed): “The complement here is the current relativity.” |
| Relativities are rebased to the base class by dividing each class's relativity by the base class's relativity. | procedure | tagged | Classification Ratemaking: “and the set is then rebased so the base level is 1.00.” |
| To make relativity changes revenue-neutral, compute the premium-weighted average change (the off-balance) and multiply each class's change … | procedure | linked | Rate Change: “The factor $1/(1 + \text{Relativity Effect})$ is the off-balance factor. A revenue-neutral change t…” |
| Multivariate classification methods consider all rating variables simultaneously and so adjust for exposure correlations between them. | fact | tagged | Generalized Linear Model: “A GLM estimates the effects of all the predictors at the same time, so each coefficient is the effe…” |
| Multivariate classification methods can investigate interactions (response correlation) between rating variables. | fact | tagged | Generalized Linear Model: “4. can include an [[Interaction\\|interaction]], where the effect of one variable depends on the lev…” |
| Multivariate methods provide statistical diagnostics for evaluating the model and the significance of its variables. | fact | tagged | Generalized Linear Model: “3. provides diagnostics for the model and for each variable, such as standard errors and significan…” |
| Multivariate methods aim to capture the systematic signal in the data while excluding random noise. | fact | tagged | Generalized Linear Model: “2. separates the systematic effect of each variable from random noise,” |

</details>

<details><summary><code>cas5-2016s-q22</code> · answerable</summary>

Tagged pages: Accident Year, Development Factor, Calendar Year, Loss Development, Unallocated Loss Adjustment Expenses ULAE, Allocated Loss Adjustment Expense

| Item | Kind | Status | Where |
|---|---|---|---|
| An age-to-ultimate development factor is the product of the age-to-age factors from that age through ultimate. | formula | tagged | Development Factor: “The selected factors, multiplied together from an age to the last, give the [[Cumulative Developmen…” |
| A calendar-year change in claim or expense handling distorts historical development patterns, so applying unadjusted development factors to… | fact | syllabus | Paid Losses: “When claims settle faster, the paid claims on the latest diagonal are further along than the histor…” |
| The Bornhuetter-Ferguson unpaid estimate for payment data is the expected ultimate amount multiplied by the expected unpaid proportion, 1 −… | formula | linked | Bornhuetter-Ferguson Method: “$$\text{Ultimate Claims} = \text{Reported Claims} + \text{Expected Claims} \times \left(1 - \frac{1…” |
| When an operational change is expected to persist, adjust the expected future amounts or selected ratios taken from historical experience t… | procedure | syllabus | Changing Conditions: “The incremental payments made before the date are restated to the new level, and the triangle is cu…” |
| The classical technique's ULAE ratio is calendar-year paid ULAE divided by calendar-year paid claims (which may include ALAE), selected to … | formula | tagged | Unallocated Loss Adjustment Expenses ULAE: “In the classical technique, the ULAE ratio is the calendar year's paid ULAE divided by its paid cla…” |
| Under the classical technique, unpaid ULAE equals the ULAE ratio multiplied by the sum of 50% of case outstanding and 100% of IBNR. | formula | tagged | Unallocated Loss Adjustment Expenses ULAE: “\quad \times (50\% \times \text{Case Outstanding} + 100\% \times \text{IBNR})” |
| The classical technique assumes that half of ULAE is sustained when a claim is reported (opened) and the other half when it is closed. | fact | tagged | Unallocated Loss Adjustment Expenses ULAE: “The classical technique assumes that half of a claim's ULAE is spent when it is opened and half whe…” |
| If more ULAE is incurred after claims are reported than the classical 50/50 split assumes, a larger share of the ULAE ratio should apply to… | fact | tagged | Unallocated Loss Adjustment Expenses ULAE: “if ULAE shifts later in a claim's life, such as in-house legal costs after reporting, the technique…” |

</details>

<details><summary><code>cas5-2016s-q24</code> · answerable</summary>

Tagged pages: Actual vs Expected Analysis, Development Factor, Unpaid Claims, Chain Ladder Method, Bornhuetter-Ferguson Method, Expected Loss Method

| Item | Kind | Status | Where |
|---|---|---|---|
| Age-to-age development factors are the ratios of cumulative claims at successive maturities for each accident year, and a selected factor f… | procedure | tagged | Development Factor: “One factor is selected for each age from the column of observed factors, usually by an average:” |
| The age-to-ultimate factor at a given maturity is the product of all remaining age-to-age factors and the tail factor, and its reciprocal i… | formula | tagged | Chain Ladder Method: “The CDF at age $n$ is the product of the selected factors from age $n$ onward and the [[Tail Factor…” |
| IBNR, including development on known claims, is the ultimate claims less the reported claims as of the evaluation date. | definition | tagged | Unpaid Claims: “$\text{IBNR}$ is the broad [[IBNR]]: ultimate claims minus reported claims, where reported claims a…” |
| Expected reported emergence over a period equals the IBNR at the start of the period times the increase in percent reported during the peri… | formula | tagged | Actual vs Expected Analysis: “$$\text{Expected Emergence} = \frac{\text{Ultimate} - \text{Reported}}{1 - p_{\text{start}}} \times…” |
| Actual reported emergence over a period is the change in cumulative reported claims between the beginning and end of the period, which is c… | definition | tagged | Actual vs Expected Analysis: “The actual emergence in the period is the change in cumulative reported claims between the two eval…” |
| The reported development technique applies development factors to actual reported claims, so lower-than-expected emergence lowers the estim… | fact | linked | Ultimate Loss: “Actual emergence above expected suggests the factors and ultimates were understated, and below expe…” |
| Under the Bornhuetter-Ferguson technique the unreported claims depend on the a priori expected claims and the percent unreported, so a devi… | fact | tagged | Bornhuetter-Ferguson Method: “The key assumption is that unreported (or unpaid) claims will develop based on expected claims. The…” |
| The expected claims technique holds ultimate claims at the a priori estimate regardless of actual experience, so lower-than-expected report… | fact | tagged | Expected Loss Method: “Claims emerging below expectation raise the IBNR instead, as if the shortfall will reverse.” |

</details>

<details><summary><code>cas5-2016s-q3</code> · answerable</summary>

Tagged pages: Exposure Base, Adverse Selection, Credibility, Homogeneity, Classification Ratemaking

| Item | Kind | Status | Where |
|---|---|---|---|
| An exposure base is the unit of risk by which the rate is multiplied to determine premium, such as car-years for personal auto. | definition | tagged | Exposure Base: “An **Exposure Base** is the unit that measures a policy's exposure to loss, such as a car-year, a h…” |
| A good exposure base should be directly proportional to expected loss. | fact | tagged | Exposure Base: “1. **Proportional to expected loss.** All else equal, a policy with two exposures should have twice…” |
| A good exposure base should be practical: objectively defined, easy and inexpensive to obtain and verify, and not easily manipulated. | fact | tagged | Exposure Base: “2. **Practical.** The base is objective, and relatively easy and inexpensive to obtain and verify. …” |
| A good exposure base should consider historical precedence, because changing it can cause large premium swings, require costly system and r… | fact | tagged | Exposure Base: “3. **Consistent with historical precedence.** A change of base can cause large premium swings for i…” |
| ASOP 12 says a risk characteristic should be related to expected outcomes, with rates reflecting material, statistically demonstrable diffe… | fact | tagged | Classification Ratemaking: “[[ASOP 12 - Risk Classification (ASB - 2005)\\|ASOP 12]] asks that risk characteristics be related t…” |
| ASOP 12 practical considerations for a risk characteristic include objectivity, practicality and cost of obtaining and verifying it, and su… | fact | tagged | Classification Ratemaking: “2. **Operational:** objective, inexpensive to obtain and verify, not manipulable by the insured.” |
| ASOP 12 asks the actuary to consider applicable law, industry practices and business practices, including public acceptability issues such … | fact | tagged | Classification Ratemaking: “ASOP 12 also asks the actuary to comply with applicable law, consider industry and business practic…” |
| A risk classification system should produce classes that are homogeneous and large enough to be credible, which limits adverse selection. | fact | tagged | Credibility: “A class must be large enough for its experience to give credible predictions.” |

</details>

<details><summary><code>cas5-2019-q12</code> · answerable</summary>

Tagged pages: Overall Rate Level Indication, Permissible Loss Ratio, Territory Ratemaking, Classification Ratemaking, Non-Pricing Solutions, Loss Ratio Method, Considerations for Implementing Rates

| Item | Kind | Status | Where |
|---|---|---|---|
| Under the loss ratio method with all expenses variable, the indicated rate change equals the projected ultimate loss (and LAE) ratio divide… | formula | tagged | Permissible Loss Ratio: “The indicated change is then the projected loss and LAE ratio divided by the PLR, less one, and its…” |
| The retention ratio is the proportion of existing policies that renew, and it typically varies with the size of the rate change offered. | definition | linked | Rate Change: “Large increases prompt renewing customers to shop, and the insurer may cap the change any one polic…” |
| When a business constraint caps one segment's rate change below its indication, the resulting premium shortfall can be recovered by raising… | procedure | tagged | Considerations for Implementing Rates: “A cap on the change for any level of a rating variable is made up by adjusting the base rate and th…” |
| Adverse selection occurs when an insurer's rates differ from true cost and competitors price more accurately, so overcharged lower-cost ins… | definition | tagged | Classification Ratemaking: “In a competitive market an insurer that charges one average rate to a heterogeneous group loses the…” |
| The fundamental insurance equation states that premium equals losses plus loss adjustment expenses plus underwriting expenses plus underwri… | formula | tagged | Permissible Loss Ratio: “is the share of each premium dollar intended to pay for the projected losses and LAE, once the [[Ex…” |
| Besides changing rates, an insurer can restore balance to the fundamental insurance equation by reducing expenses or by reducing expected l… | fact | tagged | Non-Pricing Solutions: “A **Non-Pricing Solution** is an action that brings the fundamental insurance equation back into ba…” |

</details>

<details><summary><code>cas5-2019-q16</code> · answerable</summary>

Tagged pages: Chain Ladder Method, Age to Age Factor, Tail Factor, Development Triangle, External Information in Reserving, Claims Processing Changes

| Item | Kind | Status | Where |
|---|---|---|---|
| An age-to-age development factor is the cumulative claims of an accident year at a later maturity divided by its cumulative claims at the i… | formula | tagged | Chain Ladder Method: “$$f_{n \to n+1} = \frac{\text{Claims at age } n+1}{\text{Claims at age } n}$$” |
| A selected age-to-age factor for each development interval is chosen from the historical factors, for example using a simple or volume-weig… | procedure | tagged | Chain Ladder Method: “One factor is selected for each age from the column of observed factors, usually an average (simple…” |
| The cumulative development factor to ultimate at a given maturity is the product of all selected age-to-age factors from that maturity onwa… | formula | tagged | Chain Ladder Method: “The CDF at age $n$ is the product of the selected factors from age $n$ onward and the [[Tail Factor…” |
| Under the reported development technique, ultimate claims for an accident year equal its latest cumulative reported claims multiplied by th… | formula | tagged | Chain Ladder Method: “$$\text{Ultimate Claims} = \text{Reported Claims} \times \text{CDF}$$” |
| Before supplementing own data with industry development data, an insurer should check that the industry data is comparable to its own, sinc… | fact | tagged | External Information in Reserving: “Industry data must also be on the same basis as the insurer's: gross or net of reinsurance, the sam…” |
| Reported claims are the sum of paid claims and case reserves, so faster settlement that only moves amounts from case reserves to paid, with… | definition | tagged | Claims Processing Changes: “With case adequacy unchanged, reported claims are largely unaffected, because each payment is offse…” |
| The development technique assumes past development patterns will continue, so operational changes that alter the timing of case reserving o… | fact | tagged | Chain Ladder Method: “A [[Case Adequacy\\|strengthening of case reserves]] raises the latest diagonal and the factors buil…” |

</details>

<details><summary><code>cas5-2019-q19</code> · gap</summary>

Tagged pages: Bornhuetter-Ferguson Method, Chain Ladder Method, Ultimate Loss, IBNR, Changing Conditions

| Item | Kind | Status | Where |
|---|---|---|---|
| The reported development technique estimates ultimate claims as reported claims multiplied by the reported age-to-ultimate development fact… | formula | tagged | Chain Ladder Method: “$$\text{Ultimate Claims} = \text{Reported Claims} \times \text{CDF}$$” |
| The reported Bornhuetter-Ferguson technique estimates expected unreported claims (IBNR) as expected claims ratio times earned premium times… | formula | tagged | Bornhuetter-Ferguson Method: “$$\text{Ultimate Claims} = \text{Reported Claims} + \text{Expected Claims} \times \left(1 - \frac{1…” |
| Total unpaid claims equal ultimate claims minus paid claims, consisting of case outstanding (reported minus paid claims) plus IBNR (ultimat… | definition | tagged | IBNR: “$$\text{IBNR} = \text{Ultimate Claims} - \text{Reported Claims}$$” |
| A law change such as tort reform that applies to future payments on existing claims affects both case outstanding and IBNR but leaves claim… | fact | tagged | Changing Conditions: “A legal change that lowers severity on open claims makes historical development factors too high, s…” |
| To reflect a change in future claim payment levels, apply the adjustment factor to the estimated unpaid claims and add the unadjusted paid … | procedure | missing |  |

</details>

<details><summary><code>cas5-an-005</code> · answerable</summary>

Tagged pages: Types of Insurance, Short Tail Insurance, Long Tail Lines, Claims Made Coverage, Frequency

| Item | Kind | Status | Where |
|---|---|---|---|
| Short-tail lines such as automobile physical damage and property are reported and settled quickly, so paid claims and case outstanding make… | fact | tagged | Types of Insurance: “Paid claims and case outstanding are a high proportion of their ultimate claims at early maturities…” |
| Long-tail lines such as medical malpractice occurrence have lengthy reporting and settlement periods, so IBNR is a large share of unpaid cl… | fact | tagged | Types of Insurance: “[[Long Tail Lines\\|Long-tail]] lines, such as medical malpractice occurrence, U.S. workers compensa…” |
| For long-tail lines, cumulative development factors for the most recent accident years can be very large, making projections highly leverag… | fact | tagged | Long Tail Lines: “Because the [[Cumulative Development Factor\\|CDF]] at early maturities is large, estimates are high…” |
| A claims-made policy covers claims reported during the policy period, whereas occurrence coverage applies to claims from events occurring d… | definition | tagged | Claims Made Coverage: “**Claims-Made Coverage** is a policy trigger under which the policy responds to claims *reported* d…” |
| Claims-made experience should be segregated from occurrence experience when analyzing unpaid claims. | fact | linked | Report Year: “The two triggers group the same claims differently, so claims-made and occurrence experience are no…” |
| Actuaries often prefer report-year aggregation for analyzing claims-made coverage. | fact | linked | Report Year: “Report year aggregation therefore matches claims-made losses to the premium of the policy that cove…” |
| Reserve estimates for low-frequency, high-severity claim groups tend to be less accurate than for high-frequency, low-severity groups and o… | fact | tagged | Types of Insurance: “A single [[Large Loss\\|large loss]] can move a whole accident year, so their estimates are less acc…” |

</details>

<details><summary><code>cas5-an-008</code> · answerable</summary>

Tagged pages: Loss Trend

| Item | Kind | Status | Where |
|---|---|---|---|
| The loss trend period is measured from the average accident (loss) date of the experience period to the average accident date of the foreca… | procedure | tagged | Loss Trend: “$t$ is the selected annual trend and $n$ the **trend period**, measured from the average date of lo…” |
| When losses occur uniformly, the average accident date of an accident year is its midpoint, July 1. | fact | tagged | Loss Trend: “With losses occurring uniformly, its average loss date is $7/1/2023$.” |
| Annual policies written uniformly over a period produce accidents from the first policy's effective date to the last policy's expiration, o… | fact | tagged | Loss Trend: “The first policy is exposed from $7/1/2025$ and the last until $6/30/2027$, so the average loss dat…” |
| The trend factor is (1 + annual trend rate) raised to the power of the trend period in years. | formula | tagged | Loss Trend: “$$\text{Trend Factor} = (1 + t)^{n}$$” |
| Trended ultimate losses equal ultimate losses for the experience period multiplied by the loss trend factor. | formula | syllabus | Exposure Trend: “$$\text{Trended Exposure} = \text{Historical Exposure} \times (1 + t_E)^{n}$$” |

</details>

<details><summary><code>cas5-an-009</code> · answerable</summary>

Tagged pages: Loss Ratio Method, Permissible Loss Ratio, Fixed Expenses, Variable Expenses

| Item | Kind | Status | Where |
|---|---|---|---|
| The variable permissible loss ratio equals 1 minus the variable expense ratio minus the target profit and contingencies provision. | formula | tagged | Permissible Loss Ratio: “$$\text{VPLR} = 1 - V - Q_T$$” |
| Under the loss ratio method, the indicated rate change equals the projected loss and LAE ratio plus the fixed expense ratio, divided by the… | formula | tagged | Loss Ratio Method: “$$\text{Indicated Change} = \frac{\text{Projected Loss \& LAE Ratio} + F\%}{1 - V - Q_T} - 1$$” |

</details>

<details><summary><code>cas5-an-010</code> · untagged</summary>

Tagged pages: Bayesian Credibility, Bühlmann Credibility

| Item | Kind | Status | Where |
|---|---|---|---|
| Bayesian analysis requires an assumed distribution for the observations (the model) and a prior distribution for the risk parameter. | fact | elsewhere | Bayesian Estimation: “- $f(\mathbf{x} \mid \theta) = \prod_{i=1}^{n} f(x_i \mid \theta)$ is the likelihood, and $f(x \mid…” |
| Bayesian analysis incorporates new observations into the prior estimate directly through Bayes' theorem, without calculating a separate cre… | fact | tagged | Bayesian Credibility: “The posterior comes from [[Bayes Theorem\\|Bayes' theorem]], $\pi(\theta \mid \mathbf{x}) \propto f(…” |
| The Bühlmann credibility estimate is the weighted least squares linear approximation to the Bayesian estimate, which is why it is also call… | fact | tagged | Bühlmann Credibility: “The Bühlmann premium is the best linear approximation to the [[Bayesian Credibility\\|Bayesian premi…” |
| The Bühlmann and Bayesian estimates are equal only in special cases, such as a Poisson claim count with a gamma prior, and not in general e… | fact | tagged | Bayesian Credibility: “The two coincide when the Bayesian premium is itself linear in the observations, which is [[Exact C…” |

</details>

<details><summary><code>cas5-an-011</code> · answerable</summary>

Tagged pages: Bayesian Credibility, Bayes Theorem

| Item | Kind | Status | Where |
|---|---|---|---|
| Bayes' theorem gives the posterior probability of each class as its prior probability times the likelihood of the observed data, divided by… | formula | tagged | Bayes Theorem: “$$P(F_j \mid E) = \frac{P(E \mid F_j)\,P(F_j)}{\sum_{i=1}^{n} P(E \mid F_i)\,P(F_i)}$$” |
| The Bayesian credibility estimate of next period's outcome is the average of each class's conditional expected value, weighted by the poste… | procedure | tagged | Bayesian Credibility (collapsed): “The Bayesian premium is $\tfrac{1}{3}(0.1) + \tfrac{2}{3}(0.3) = 0.2333$, up from the prior mean of…” |

</details>

<details><summary><code>cas5-an-012</code> · answerable</summary>

Tagged pages: Loss Cost, Complement of Credibility, Credibility

| Item | Kind | Status | Where |
|---|---|---|---|
| The credibility-weighted estimate is Z times the subject experience estimate plus (1 − Z) times the complement of credibility. | formula | tagged | Complement of Credibility: “$$U = Z D + (1 - Z) M$$” |
| To use a larger group's rate change as the complement, multiply the subject class's current loss cost by the ratio of the larger group's in… | procedure | tagged | Complement of Credibility: “the larger group's indicated change applied to the subject's current loss cost, rather than the lar…” |

</details>

<details><summary><code>cas5-an-013</code> · answerable</summary>

Tagged pages: Loss Cost, Complement of Credibility

| Item | Kind | Status | Where |
|---|---|---|---|
| The complement of credibility is the alternative estimate that receives the weight not given to the observed data, used when that data is n… | definition | tagged | Complement of Credibility: “A **Complement of Credibility** is the estimate that receives the weight $1 - Z$ when observed expe…” |
| A complement drawn from a group whose exposure to loss differs from the subject class, and not adjusted for that difference, is likely a bi… | fact | tagged | Complement of Credibility: “The loss costs of a larger related group may be biased.” |
| A larger volume of data makes a complement more stable but does not remove bias, because a low-variance estimate of the wrong quantity is s… | fact | tagged | Complement of Credibility: “a competitor with many more exposures has less process error. … Competitors may also have different…” |
| A complement is independent of the observed data when it excludes the subject class's experience, whereas a larger group that contains the … | fact | tagged | Complement of Credibility: “**Loss costs of a larger related group**, a *separate* but similar group, such as owners-form conte…” |

</details>

<details><summary><code>cas5-an-014</code> · answerable</summary>

Tagged pages: Deviance, Generalized Linear Model

| Item | Kind | Status | Where |
|---|---|---|---|
| To compare two nested GLMs with a chi-square (likelihood ratio) test, the test statistic is the scaled deviance of the smaller model minus … | procedure | tagged | Deviance: “When a smaller model is nested in a larger one, the drop in scaled deviance tests whether the extra…” |
| Under the hypothesis that the added parameters have no effect, the drop in scaled deviance between nested models is approximately chi-squar… | fact | tagged | Deviance: “Under the hypothesis that the smaller model is adequate, it has approximately a [[Chi-Squared Distr…” |
| The added variable is significant at the chosen level only if the test statistic exceeds the chi-square critical value; otherwise the impro… | procedure | linked | Likelihood Ratio Test: “The test rejects $H_0$ at significance level $\alpha$ when $-2 \ln \Lambda \ge \chi^2_{\alpha,r}$, …” |

</details>

<details><summary><code>cas5-an-015</code> · untagged</summary>

Tagged pages: Deviance, Generalized Linear Model

| Item | Kind | Status | Where |
|---|---|---|---|
| Deviance is a single goodness-of-fit measure of how far a GLM's fitted values are from the observations, with smaller values indicating a c… | definition | tagged | Deviance: “A smaller deviance means a fitted model closer to the saturated model, which is a better fit.” |
| For nested models fitted to the same data, adding parameters never increases the deviance. | fact | elsewhere | Model Fit: “Adding a parameter to a model never raises its deviance.” |
| Two models are nested when the explanatory variables of one are a subset of those of the other. | definition | linked | Likelihood Ratio Test: “A model is nested in a larger model when it is obtained by fixing some of the larger model's parame…” |
| AIC and BIC give each model its own penalized-fit score, so they can compare models fitted to the same data even when neither is nested in … | fact | elsewhere | Information Criteria: “Information criteria can rank any number of models, nested or not.” |
| Chi-square and F tests on the change in scaled deviance apply only to comparisons of nested models. | fact | linked | Likelihood Ratio Test: “The test is valid only for nested models.” |
| A deviance test assesses whether the improvement in fit from added variables is large enough to justify the additional parameters. | fact | tagged | Deviance: “When a smaller model is nested in a larger one, the drop in scaled deviance tests whether the extra…” |

</details>

<details><summary><code>cas5-an-016</code> · answerable</summary>

Tagged pages: Insurer, Unpaid Claims

| Item | Kind | Status | Where |
|---|---|---|---|
| An insurer prices its policies before claim costs are known, relying on estimates of unpaid claims from past experience, so an error in the… | fact | tagged | Unpaid Claims: “Indicated rates are built on estimates of ultimate claims, so the same error reaches the rate filin…” |
| Understated unpaid claim estimates make past experience look more profitable than it was, which can lead management to set inadequate rates. | fact | syllabus | Reserve Adequacy: “Unpaid claim estimates feed into reported loss ratios and profitability. A redundant estimate makes…” |
| When rates are inadequate, writing more business increases the insurer's total losses and can eventually threaten its solvency. | fact | syllabus | Reserve Adequacy: “The inadequate estimate in pricing compounds: rates set from understated losses are too low for the…” |

</details>

<details><summary><code>cas5-an-017</code> · answerable</summary>

Tagged pages: Risk, Self-Insured Retention, Expected Loss Method

| Item | Kind | Status | Where |
|---|---|---|---|
| An entity that retains its own risk (self-insures) pays its claims itself and therefore has unpaid claim liabilities that must be estimated… | fact | tagged | Self-Insured Retention: “Entities that retain risk this way, such as self-insured corporations, public entities, captives an…” |
| Under the expected claims method for a self-insurer, which collects no premium, expected ultimate claims equal the number of exposure units… | formula | tagged | Expected Loss Method: “$$\text{Ultimate Claims} = \text{Pure Premium} \times \text{Exposures}$$” |
| Total unpaid claims equal estimated ultimate claims minus paid claims to date. | formula | linked | Unpaid Claims: “$$\text{Unpaid Claims} = \text{Ultimate Claims} - \text{Paid Claims}$$” |
| Total unpaid claims consist of case outstanding plus IBNR, so reported claims (paid plus case outstanding) are not subtracted from ultimate… | definition | linked | Unpaid Claims: “$$\text{Unpaid Claims} = \text{Case Outstanding} + \text{IBNR}$$” |

</details>

<details><summary><code>cas5-practice-1</code> · gap</summary>

Tagged pages: Exposure Base

| Item | Kind | Status | Where |
|---|---|---|---|
| An exposure base is the basic unit that measures a policy's exposure to loss and to which the rate is applied to calculate premium. | definition | tagged | Exposure Base: “An **Exposure Base** is the unit that measures a policy's exposure to loss, such as a car-year, a h…” |
| A good exposure base should be directly proportional to expected loss, so that expected loss changes in proportion to the number of exposur… | fact | tagged | Exposure Base: “All else equal, a policy with two exposures should have twice the expected loss of a similar policy…” |
| To test whether a candidate exposure base is proportional to losses, compute the ratio of losses to exposure for each risk and check that t… | procedure | missing |  |
| A good exposure base should be practical, meaning it is objective, easy and inexpensive to obtain and verify, and available for all insured… | fact | tagged | Exposure Base: “The base is objective, and relatively easy and inexpensive to obtain and verify.” |

</details>

<details><summary><code>cas5-practice-10</code> · answerable</summary>

Tagged pages: Expected Loss Method, Long Tail Lines, Chain Ladder Method

| Item | Kind | Status | Where |
|---|---|---|---|
| The expected claims technique estimates ultimate claims from an a priori expected claims ratio (or pure premium) applied to an exposure bas… | definition | tagged | Expected Loss Method: “The **Expected Loss Method**, or expected claims technique, is the reserving method that sets an ac…” |
| The expected claims technique is appropriate when entering a new line of business or territory, because there is insufficient historical da… | fact | tagged | Expected Loss Method: “An insurer enters a new line of business or a new territory, with no history of its own. Industry b…” |
| The expected claims technique is useful when operational or environmental changes make historical data irrelevant for projecting ultimate c… | fact | tagged | Expected Loss Method: “Operational or environmental changes, such as a longer statute of limitations or coverage expanded …” |
| The expected claims technique is preferred at early maturities of long-tailed lines, where highly leveraged age-to-ultimate factors make de… | fact | tagged | Expected Loss Method: “The year is so immature that the [[Chain Ladder Method\\|development technique]]'s factors are too h…” |
| Because the expected claims technique ignores actual emerging claims, it is unresponsive and is generally inferior to development-based met… | fact | tagged | Expected Loss Method: “The cost is that it does not respond to actual experience: a catastrophe that has occurred, or clai…” |
| When consistent, credible historical claims data are available, the development technique can be used, since it relies only on claims data … | fact | tagged | Chain Ladder Method: “The method uses no premium, exposure or a priori expectation, so a rate change does not affect it.” |

</details>

<details><summary><code>cas5-practice-2</code> · answerable</summary>

Tagged pages: Permissible Loss Ratio, Variable Expenses, Fixed Expenses, Expense Ratio

| Item | Kind | Status | Where |
|---|---|---|---|
| Fixed expenses are assumed to be the same for each exposure or policy regardless of premium size, while variable expenses vary directly wit… | definition | tagged | Fixed Expenses: “**Fixed Expenses** are underwriting expenses assumed to be the same for each risk regardless of the…” |
| The premium-based projection method computes historical ratios of each expense category to premium, selects a ratio, and splits it into fix… | procedure | tagged | Expense Ratio: “For ratemaking, each category's ratio is split into [[Fixed Expenses\\|fixed]] and [[Variable Expens…” |
| Expenses incurred at the start of the policy (other acquisition, commissions and brokerage, and taxes, licenses and fees) are divided by wr… | procedure | tagged | Expense Ratio: “$\text{Premium}$ is [[Written Premium\\|written premium]] for the expenses incurred at the onset of …” |
| An expense ratio is selected from the historical years using an average when the ratios are stable, or giving weight to the latest year whe… | procedure | linked | Expense Provisions: “Stable ratios favour the multi-year average, and ratios with a trend over time may favour the lates…” |
| The variable permissible loss ratio is VPLR = 1 - V - Q, where V is the variable expense ratio and Q is the target profit provision. | formula | tagged | Permissible Loss Ratio: “$$\text{VPLR} = 1 - V - Q_T$$” |
| Under the premium-based projection method, a recent rate increase not fully reflected in historical premium leads to an overstated projecte… | fact | tagged | Fixed Expenses: “When the historical and projected premium levels differ, from rate changes or from shifts in the av…” |
| The distortion that rate changes cause in premium-based expense ratios can be avoided by using an exposure-based (or policy-based) projecti… | fact | linked | Expense Provisions: “The method corrects the distortions of the other two, but it has shortcomings of its own:” |

</details>

<details><summary><code>cas5-practice-4</code> · answerable</summary>

Tagged pages: Overall Rate Level Indication, Berquist-Sherman Method, Bornhuetter-Ferguson Method, Loss Trend, Expense Provisions

| Item | Kind | Status | Where |
|---|---|---|---|
| The Berquist-Sherman case outstanding adjustment restates historical average case outstanding by de-trending the latest diagonal's average … | procedure | tagged | Berquist-Sherman Method: “The latest diagonal's average case outstanding at each age is taken as the current adequacy and det…” |
| Adjusted reported losses equal paid losses plus the adjusted average case outstanding times the number of open claims. | formula | tagged | Berquist-Sherman Method: “\text{Adjusted Reported Claims} = \text{Paid Claims} + \text{Adjusted Average Case} \times \text{Op…” |
| In the chain ladder method, age-to-age factors are ratios of losses at successive maturities, selected (for example as a recent-year averag… | procedure | linked | Chain Ladder Method: “The CDF at age $n$ is the product of the selected factors from age $n$ onward and the [[Tail Factor…” |
| The Bornhuetter-Ferguson ultimate loss equals reported losses plus expected ultimate losses times the unreported proportion, 1 - 1/CDF. | formula | tagged | Bornhuetter-Ferguson Method: “\text{Ultimate Claims} = \text{Reported Claims} + \text{Expected Claims} \times \left(1 - \frac{1}{…” |
| Under the exposure-based projection method, the average fixed expense per exposure is fixed expense dollars divided by exposures, using ear… | formula | tagged | Expense Provisions: “$\text{Exposures}$ are written exposures for expenses incurred at the onset of the policy and earne…” |
| The variable expense ratio is variable expense dollars divided by premium, using written premium for expenses incurred at policy inception … | formula | tagged | Expense Provisions: “$\text{Premium}$ is the [[Written Premium\\|written premium]] of the same year for expenses incurred…” |
| Fixed expenses are trended from the average date they were incurred in the historical period to the average date they will be incurred in t… | procedure | tagged | Expense Provisions: “Expenses incurred at the onset of the policy are trended between average written dates, and expense…” |
| Premium and losses are trended from the average earned date of each historical year to the average earned date of policies written while th… | procedure | tagged | Loss Trend: “$t$ is the selected annual trend and $n$ the **trend period**, measured from the average date of lo…” |
| The annual loss pure premium trend combines frequency and severity trends as (1 + frequency trend)(1 + severity trend) - 1. | formula | tagged | Loss Trend: “1 + t_{PP} = (1 + t_{\text{freq}})(1 + t_{\text{sev}})” |
| Loss adjustment expenses not already included are loaded by multiplying projected ultimate loss and ALAE by the ULAE factor. | procedure | tagged | Overall Rate Level Indication: “[[Unallocated Loss Adjustment Expenses ULAE\\|ULAE]] as a percentage load, multiplying the loss and …” |
| The fixed expense ratio is the projected average fixed expense per exposure divided by the projected average premium per exposure. | formula | tagged | Expense Provisions: “- $F\%$ is the fixed expense ratio, the sum over categories of each selected ratio times its percen…” |
| The loss ratio method's indicated rate change equals (projected loss and LAE ratio + fixed expense ratio) / (1 - variable expense ratio - p… | formula | tagged | Overall Rate Level Indication: “\text{Indicated Change} = \frac{\text{Projected Loss \& LAE Ratio} + F\%}{1 - V - Q_T} - 1” |

</details>

<details><summary><code>cas5-practice-5</code> · answerable</summary>

Tagged pages: Experience Rating, Credibility

| Item | Kind | Status | Where |
|---|---|---|---|
| Under the square root rule, partial credibility is Z = min(1, sqrt(n / n_F)), where n is the observed exposure or claim volume and n_F is t… | formula | tagged | Credibility: “$$Z = \min\left(\sqrt{\frac{n}{n_F}},\; 1\right)$$” |
| The experience rating modification is M = Z × (actual experience / expected experience) + (1 − Z), so the credibility complement is a ratio… | formula | tagged | Experience Rating: “$$M = Z \times \frac{A}{E} + (1 - Z)$$” |
| In experience rating, expected losses for the experience period are the expected loss and ALAE ratio underlying manual rates multiplied by … | procedure | tagged | Experience Rating: “**Basic limits expected losses.** For each experience year and sub-line (premises/operations and pr…” |
| Historical losses are trended by multiplying by (1 + annual trend rate) raised to the number of years between the historical period and the… | procedure | syllabus | Loss Trend: “$$\text{Trend Factor} = (1 + t)^{n}$$” |
| The trend period runs from the average accident date of each historical policy year to the average accident date of the future policy perio… | procedure | syllabus | Loss Trend: “$n$ the **trend period**, measured from the average date of loss in the experience period to the av…” |
| The experience-rated premium is the manual premium for the rating period multiplied by the experience modification factor. | formula | tagged | Experience Rating: “$$\text{Modified Premium} = \text{Manual Premium} \times M$$” |

</details>

<details><summary><code>cas5-practice-6</code> · answerable</summary>

Tagged pages: Predictive Analytics, Generalized Linear Model, Classification Ratemaking

| Item | Kind | Status | Where |
|---|---|---|---|
| Multivariate methods consider all rating variables simultaneously and can model interactions between two or more rating variables, where th… | fact | tagged | Generalized Linear Model: “A GLM estimates the effects of all the predictors at the same time, so each coefficient is the effe…” |
| Multivariate methods provide statistical diagnostics, such as standard errors and measures of model fit, that help the modeler assess the c… | fact | tagged | Generalized Linear Model: “3. provides diagnostics for the model and for each variable, such as standard errors and significan…” |
| Multivariate methods attempt to capture only the systematic effects (signal) in the data and to exclude unsystematic effects (noise). | fact | tagged | Generalized Linear Model: “2. separates the systematic effect of each variable from random noise,” |
| Multivariate methods are more complex to build and explain than univariate methods and require substantial judgment and interaction from th… | fact | tagged | Predictive Analytics: “A table is easier to explain, needs less data and is stable from year to year.” |

</details>

<details><summary><code>cas5-practice-7</code> · answerable</summary>

Tagged pages: Case Outstanding Development Method, Chain Ladder Method

| Item | Kind | Status | Where |
|---|---|---|---|
| Case outstanding at a given maturity equals cumulative reported claims minus cumulative paid claims for the same accident year and age, so … | formula | tagged | Case Outstanding Development Method: “The case outstanding is the reported claims less the paid claims.” |
| Incremental paid claims for a development interval equal cumulative paid claims at the end of the interval minus cumulative paid claims at … | formula | tagged | Case Outstanding Development Method: “The incremental paid triangle comes from differencing the cumulative paid triangle.” |
| The case outstanding development technique uses the ratio of case outstanding at one age to the previous case outstanding, selected from hi… | formula | tagged | Case Outstanding Development Method: “$$\text{Case Outstanding}_{n+1} = c_{n+1} \times \text{Case Outstanding}_n$$” |
| The ratio of incremental paid claims in a development interval to the case outstanding at the start of the interval, selected from historic… | formula | tagged | Case Outstanding Development Method: “$$\text{Incremental Paid}_{n \to n+1} = r_{n+1} \times \text{Case Outstanding}_n$$” |
| The case outstanding development technique assumes that future development on unreported claims (IBNR) is related to claims already reporte… | fact | tagged | Case Outstanding Development Method: “Beyond the assumptions of the other development techniques, the method assumes that claims activity…” |

</details>

<details><summary><code>cas5-practice-9</code> · answerable</summary>

Tagged pages: Bornhuetter-Ferguson Method, Expected Loss Method, Chain Ladder Method

| Item | Kind | Status | Where |
|---|---|---|---|
| The expected claims technique estimates ultimate claims as earned premium multiplied by the expected claims ratio. | formula | tagged | Expected Loss Method: “$$\text{Ultimate Claims} = \text{Expected Claim Ratio} \times \text{Earned Premium}$$” |
| The reported development technique estimates ultimate claims as reported claims divided by the cumulative percent reported, which is the sa… | formula | tagged | Chain Ladder Method: “Since the percent reported at an age is $1/\text{CDF}$, the ultimate is also the reported claims di…” |
| The paid development technique estimates ultimate claims as paid claims divided by the cumulative percent paid, which is the same as multip… | formula | tagged | Chain Ladder Method: “For the paid development technique, paid claims and the paid CDF take their places.” |
| The reported Bornhuetter-Ferguson estimate of ultimate claims is actual reported claims plus expected claims multiplied by the percent unre… | formula | tagged | Bornhuetter-Ferguson Method: “$$\text{Ultimate Claims} = \text{Reported Claims} + \text{Expected Claims} \times \left(1 - \frac{1…” |
| The paid Bornhuetter-Ferguson estimate of ultimate claims is actual paid claims plus expected claims multiplied by the percent unpaid. | formula | tagged | Bornhuetter-Ferguson Method: “The paid Bornhuetter-Ferguson method adds the expected unpaid claims to the paid claims, with the p…” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
