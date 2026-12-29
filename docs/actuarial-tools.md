# Actuarial Tools — plan

_Last updated: 2026-12-29 · Status: **Phase 1 nearly built; V2 built** — fifty-one tools on
the Tools page and in the MCP connector: forty-six calculators and five Data Sources (§16 says
which calculators are checked against a published source; §16.5 is the latest batch). **§16.2** is the trend review (batch runs, fit
diagnostics, marks, two-step and frequency × severity trend). §16 says what is built and §15 what is next. **§18 is the V2
review**: what the first build looked like on a phone, and the four changes it led to —
assumptions picked rather than typed (§6.6), a live figure on every card (§6.7), **Data Sources**
as a practice area (§4.11) and a search bar on the Tools page (§6.2). §16.1 says what of V2 was
built and where the build departs from the plan. **§16.3** is the ease-of-use review: what
each card says it's for, inputs that look like inputs, paste / clear, kept inputs and undo._

**Actuarial Tools** is a new section of the app: a catalogue of actuarial calculators that
people and AI agents both use. A person uses a tool card. An agent uses the same tool through
the MCP connector or a JSON endpoint. Both run the same code on the same inputs and get the
same numbers, the same working and the same citations.

Two design choices shape everything below:
- **Each tool does one thing.** It answers one question with one method: *Bornhuetter-Ferguson
  ultimate*, not *Reserving*. Bigger jobs are built by passing one tool's output to the next.
- **Each tool is small and live**, in the shape of the distribution simulators
  (`docs/distribution-simulators.md`): one card, the answer on top, the inputs below it,
  recomputed as they change, and nothing else on screen.

This document is the build spec. §4 lists which tools practitioners need, what each is for,
and its features. The rest covers how the tools are built, verified, shown to people and
exposed to agents, phase by phase.

> **Where it fits.** `docs/actuarial-agent-product-plan.md` §9 calls for calculation tools in
> its item **B3** ("actuarial calculators grounded in the question bank's methods … with
> checkable outputs"). `docs/ai-connector.md`'s *Not yet* list names calculators as the next
> connector capability, and notes the obstacle: the tested maths is TypeScript, and the MCP
> function can't import it. This plan delivers B3 and removes that obstacle (§8.2). It is
> also the "Populate" half of Cowork (`docs/cowork.md`). Cowork exports blank value cells
> because the app holds no data. Tools compute values from the reader's own data, so those
> values aren't invented (§10).

---

## 1. What it is, and what it isn't

**It is** a set of deterministic, documented calculators for actuarial methods. Each one:
- takes the user's data (a triangle, a loss listing, a rate history, cash flows or
  distribution parameters);
- applies one named method, as a cited reading defines it, to answer one question;
- returns the result, the step-by-step working, and the judgments that went into it.

**It is not:**
- **A reserving or pricing system.** There are no books of business, no system-of-record
  integration, no scheduled runs. A tool answers one calculation and forgets it unless the
  user saves it.
- **An actuarial opinion.** A tool computes. It never concludes. Every choice that's a matter
  of judgment (an LDF selection, a trend rate, a credibility standard, a tail) is an explicit
  input. The output lists the judgments made, including the ones left at their defaults.
- **A source of parameters.** No "industry LDFs", benchmark trends or typical ELRs. A factor
  either comes from the user or is transcribed from a published source with its citation
  (§3, R2). This is the rule that the pass-rate tables, Cowork and the Store already follow.
- **A spreadsheet.** Excel is where practitioners work. Tools import from it (paste) and
  export to it (`.xlsx`). They don't try to replace it.
- **Part of the game.** Tool runs earn no XP, gems or mastery and keep no streak. A tool is
  for doing the work, and the learning surfaces stay separate.

---

## 2. Who uses it, and for what

| User | Job to be done | Example |
|---|---|---|
| **Exam candidate** | "Show me the method working on numbers, step by step, and check my hand calculation." | Works an Exam 5 BF problem by hand, enters the triangle, and compares their result line by line with the tool's **Working**. |
| **Practicing actuary** | "Run the standard method on my data quickly and correctly, with workpapers I can file." | Pastes a paid triangle from Excel into Age-to-Age Factors, then sends the selections on to Development to Ultimate, and from there to Chain Ladder, BF and Cape Cod. Exports each run as an `.xlsx` with the method references for the ASOP 41 documentation. |
| **Pricing analyst** | "Build the indication from rate history, premium and losses." | Gets on-level factors from the rate history, a trend factor from the selected trend, and the indicated change from the Loss Ratio Method tool. Each step is its own tool. |
| **Reviewer / regulator / auditor** | "Re-perform a filed calculation from its exhibit numbers." | Enters the filing's factors and checks that the indicated change reproduces. |
| **Adjacent professional** | "Understand what the number means." | Taps the tool's title, which opens the concept page in the popup, without reading a textbook. |
| **AI agent acting for any of these** | "Do the arithmetic with a verified engine instead of in the model's head, and give the human something to inspect." | Claude, with the connector, runs Age-to-Age Factors on an uploaded CSV, asks the user to pick the LDFs, runs each method as its own call, drafts commentary citing the concept pages, and returns an `app_url` for each run. |

The agent row is the reason the section exists. A general model will do a chain ladder
"by hand" in its reply. It miscounts the triangle, rounds partway through, and invents a
tail. A tool call fixes all three, and every number becomes something the human can check.

---

## 3. Ground rules

These hold up the whole section. Each is enforced in code and pinned by a test, as in
`docs/ai-connector.md`.

- **R1 — One engine, two front doors.** A tool is a pure function in `quiz/src/lib/tools/`.
  The tool card, the MCP connector and the HTTP endpoint all call that function. Nothing is
  re-implemented for a surface. A parity test runs every tool's fixtures through all three
  and requires identical output.
- **R2 — Nothing is invented.** Results are derived from inputs. A tool ships no default
  *parameter* that stands for a fact about the world, such as an industry factor, a trend or
  a mortality rate. Published tables, such as a life table, OSFI's MCT risk factors or the
  MBBEFD curve parameters, are **transcribed** with their source and the date read, never
  reconstructed. Sample inputs ("Load an example") are **published worked examples** with
  their citation (a Friedland exhibit, a Werner & Modlin appendix, a bank question), never
  plausible-looking made-up data. A **Data Source** (§4.11) is the one way a published table
  reaches a tool: a dated snapshot, extracted mechanically from the publisher's own file, its
  licence named, chosen by the reader and never filled in silently.
- **R3 — Tools compute; people judge.** A judgment is an input. Where a tool offers a default
  method choice (for example, all-year volume-weighted averages), the output's `judgments`
  list names it and marks it `default: true`. An agent therefore can't present a default as
  a selection. Where a standard governs the choice, the judgment links the vault's page for
  it (ASOP 13, 23, 43, 56), never an invented section number.
- **R4 — Show the working.** Every result carries a **trace**: each step's formula (LaTeX),
  the values substituted and the result, in order. A run is reproducible. The result names
  the tool version and engine version and a hash of the canonicalised input. Anything random
  (bootstrap, simulation) takes a seed and echoes it.
- **R5 — The method is a vault page.** A tool's title opens its concept page in
  `ConceptPopup` (there is no second reader; see `docs/cowork.md` §4). The tool's metadata
  links its concept pages and the readings with chapters. The method page's fact-check
  verdict travels with every result, as it does for every MCP result today.
- **R6 — Tested against a source.** A tool can leave Preview only once it reproduces at
  least one **published** worked example to the source's precision (§9). The tool card shows
  what it was tested against, for example "Reproduces Friedland (2010) Ch. 7 example". It
  shows nothing until such a test passes in CI.
- **R7 — The user's data stays theirs.** In the app, tools compute in the browser, and data
  never leaves the device unless the user saves a run to their account. The HTTP and MCP
  endpoints are stateless: no input is stored, and logs record only the tool id, duration and
  outcome. Analytics events carry the tool id and never a value.
- **R8 — Tool ids are public API.** `reserving.chain_ladder` is a contract, like the MCP tool
  names. Tools are semver'd. A breaking change ships as a new major version, and the old one
  keeps answering through a deprecation window.
- **R9 — One tool, one job.** A tool answers **one question**, which its spec states in one
  sentence (`answers`), and produces **one kind of output**. The test for whether two methods
  are one tool or two: if they answer the same question **from the same inputs**, they're
  options of one tool (the averages in Age-to-Age Factors, the curves in Tail Factor). If
  they need different inputs, they're different tools (the loss ratio and pure premium
  methods need premium and exposure respectively). Anything that combines several
  calculations is a chain of tools, never a bigger tool (§6.5). A registry test holds every
  spec to it: one `answers` sentence, one produced kind, at most three headline results and
  at most six scalar inputs.
- **R10 — Small and live.** Every tool is one card in the distribution simulator's shape
  (§6.3): the answer above, then one small **figure** of it (§6.7), then the inputs,
  recomputed on every change, with no Run button and no form to submit. It shows only what
  the answer needs. Everything else waits behind one menu. A scalar tool fits an iPhone
  screen without scrolling, and an e2e test holds it there. As with the simulator, a change
  that adds a row has to take one away.
- **R11 — A figure only draws what the tool computed.** The figure is drawn from the run's
  input and output, and where it needs more points (a price–yield curve, the Z curve) it gets
  them by calling the same tool's `compute` again, never a second formula. It has no title and
  no caption: axis ticks where a scale is needed and labels of a word or two, as
  `docs/concept-figures.md` asks of the concept figures. A registry test requires every tool
  to have one.

---

## 4. The tool catalogue

The catalogue is organised by **practice area**: what a practitioner calls the work, not
which exam examines it. Each tool lists the vault concept pages it implements and the exams
that examine them, and its catalogue row shows those exams' logos, as an exam row does.
That's the bridge back to Study mode.

Every tool is discrete (R9). Each row gives the one question it answers and what goes in
and comes out. **→** means "can be sent to": the output of one tool is the input of the
next.

**Phase** is when the tool is built (§11). Priority comes from three things: how often
practitioners do the calculation, how deep the vault's coverage is (P&C ratemaking and
reserving are deep, life contingencies are still `development`), and how much existing code
the tool can reuse.

### 4.1 Data preparation

| Tool | Answers | In → out | Vault pages | Phase |
|---|---|---|---|---|
| **Triangle from Claim Listing** | What are the triangles in this claim data? | Transactions (claim, accident/report/transaction date, paid, case; columns mapped by the user), origin basis (AY/RY/PY), evaluation interval → one triangle: paid, reported, or reported/closed/open counts. ASOP 23-style checks (negative values, dates out of order, a claim closed with case open, totals reconciled) appear as warnings | Ratemaking Data Organization, Accident Year, Report Year, Policy Year; ASOP 23 | 2 |
| **Ratio Triangle** | How does one triangle compare to another, cell by cell? | Two triangles → their ratio, shaded by size so a diagonal shift stands out. Covers paid ÷ reported, closed ÷ reported, average case O/S (case ÷ open counts) and average paid | Development Triangle; Friedland Ch. 6 | 1 |

Cumulative ↔ incremental is not a tool. It's a switch on every triangle grid. Published data
— a mortality table, a price index, a yield curve, a public triangle — is a different thing,
the **Data Sources** area (§4.11): looking a table up is not preparing the reader's own data.

### 4.2 Reserving (Friedland 2010; Exam 5, 6C, 7)

| Tool | Answers | In → out | Vault pages / reading | Phase |
|---|---|---|---|---|
| **Age-to-Age Factors** | How has each origin developed between ages? | Triangle, average (simple, volume-weighted, medial, geometric; all or latest *n*), excluded cells → factor triangle and the average at each age. → Development to Ultimate | Loss Development; Friedland Ch. 7 | 0 |
| **Tail Factor** | How much development is left after the last age? | Selected age-to-age factors, curve (exponential decay or inverse power fitted to factor − 1, or Bondy) → tail factor and the fitted curve | Tail Factor | 1 |
| **Development to Ultimate** | What are the CDFs? | Selected age-to-age factors, tail → CDF and % developed by age. → Chain Ladder, BF, Benktander, Cape Cod | Chain Ladder Method | 1 |
| **Chain Ladder** | What's the ultimate by development? | Latest diagonal, CDFs → ultimate and IBNR by origin | Chain Ladder Method, Chain Ladder Assumptions; Friedland Ch. 7 | 1 |
| **Expected Claims** | What's the a priori ultimate? | Earned premium (or exposure), ELR (or pure premium) → expected claims by origin. → BF, Benktander | Friedland Ch. 8 | 1 |
| **Bornhuetter-Ferguson** | What's the BF ultimate? | Latest diagonal, CDFs, expected claims → ultimate and IBNR by origin | Bornhuetter-Ferguson Method; Friedland Ch. 9 | 1 |
| **Benktander** | What's the iterated BF ultimate? | As BF, plus the number of iterations → ultimate and IBNR | Benktander Method; Mack (2000) | 1 |
| **Cape Cod** | What ELR do the data imply, and what ultimate follows? | Latest diagonal, CDFs, on-level earned premium, decay (optional) → the Cape Cod ELR and ultimates | Cape Cod Method; Friedland Ch. 10 | 1 |
| **Frequency-Severity** | What's the ultimate from counts and severities? | Ultimate counts, ultimate severities, severity trend → ultimate by origin | Frequency-Severity Method; Friedland Ch. 11 | 2 |
| **Case Outstanding Development** | What's the IBNR from case reserves? | Case triangle, paid triangle → IBNR by origin (self-insurer method) | Friedland Ch. 12 | 2 |
| **Case Adequacy Adjustment** | What would the reported triangle be at today's case adequacy? | Reported, paid and open-count triangles, severity trend → adjusted reported triangle. → Age-to-Age Factors | Berquist-Sherman Method; Friedland Ch. 13 | 2 |
| **Settlement Rate Adjustment** | What would the paid triangle be at today's settlement rate? | Paid, closed-count and ultimate-count triangles → adjusted paid triangle. → Age-to-Age Factors | Berquist-Sherman Method; Friedland Ch. 13 | 2 |
| **ULAE — Classical** | What's the unpaid ULAE? | Paid ULAE, paid claims, IBNR, case → unpaid ULAE (paid-to-paid ratio) | Friedland Ch. 17 | 2 |
| **ULAE — Kittel** | What's the unpaid ULAE, allowing for reporting? | As Classical, plus reported claims → unpaid ULAE | Friedland Ch. 17 | 2 |
| **Mack Standard Error** | How uncertain is the chain-ladder reserve? | Triangle, selected factors → standard error by origin and in total | Mack Chain Ladder Model; Mack (1994) | 2 |
| **ODP Bootstrap** | What's the distribution of the unpaid? | Incremental triangle, iterations, seed → percentiles and a histogram (in a Web Worker). → VaR & TVaR | ODP Bootstrap Model; Shapland (2016) | 2 |
| **Clark Growth Curve** | What's the ultimate and its variance from a growth curve? | Incremental triangle, curve (loglogistic or Weibull), LDF or Cape Cod form → ultimates, reserve and its standard deviation | Clark (2003) | 2 |
| **Expected Emergence** | How much should have emerged since the last review? | Prior ultimates, prior CDFs, ages now → expected emergence by origin, to compare with actual | Roll Forward Analysis | 3 |
| **Risk Adjustment — Cost of Capital** | What's the IFRS 17 risk adjustment by the cost-of-capital method? | Projected capital by period, cost-of-capital rate, discount curve → risk adjustment | Insurance Risk Margin; CIA IFRS 17 pages | 3 |
| **Risk Adjustment — Confidence Level** | What risk adjustment reaches a confidence level? | A distribution of unpaid (from ODP Bootstrap or a fit), confidence level, best estimate → risk adjustment | Insurance Risk Margin | 3 |

Discounting claim payments is **Present Value** (§4.7). It's the same question as any other
cash-flow PV.

### 4.3 Ratemaking (Werner & Modlin 2016; Exam 5)

| Tool | Answers | In → out | Vault pages / reading | Phase |
|---|---|---|---|---|
| **Earned Premium** | How much of this premium is earned in a period? | Written premium (or exposure) by period, policy term, CY or PY basis → earned and unearned, with the parallelogram drawn | Earned Premium, Earned Exposure; W&M Ch. 4–5 | 1 |
| **On-Level Factors** | What brings each year's premium to current rates? | Rate changes (date, %), policy term, CY or PY basis → on-level factor by year, with the parallelogram's areas drawn | Parallelogram Method, On-Leveling; W&M Ch. 5 | 1 |
| **Extension of Exposures** | What would each policy pay at current rates? | Policies with their rating characteristics, current rate manual → on-level premium | On Level Premium; W&M Ch. 5 | 2 |
| **Trend Fit** | What annual trend do these data show? | Points by period (frequency, severity, pure premium or average premium), each optionally marked exclude / start / end / shift / break; exponential or linear, latest *n*, seasons → annual trend with its standard error, p-value and 95% interval, R², level shifts and the trend before a break, with the fit drawn and warnings on few points, a low R², a trend indistinguishable from zero and an unmarked level shift | Exponential Trend, Linear Trend; ASOP 13 | 1 ✓ (§16.2) |
| **Frequency × Severity Trend** | What pure premium trend do these frequency and severity trends make? | Frequency trend, severity trend, optionally a direct pure premium fit → (1 + t_f)(1 + t_s) − 1 and its gap to the direct fit | Loss Trend; W&M Ch. 6 | 1 ✓ (§16.2) |
| **Trend Factor** | How far do these amounts trend to the future period? | Annual trend, experience period, effective date, policy term, rates-in-effect length → trend period and factor | Loss Trend, Premium Trend; W&M Ch. 5–6 | 1 |
| **Two-Step Loss Trend** | How far do these losses trend when the past and the future trend differ? | Past and future trend, accident year, the latest data point's date, the future average accident date → the two periods and factors and their product | Loss Trend; W&M Ch. 6 | 1 ✓ (§16.2) |
| **Two-Step Trend Factor** | How far does premium trend when the latest year isn't current? | Average premium history, current average premium, projected trend, dates → the two-step factor | Premium Trend; W&M Ch. 5 | 2 |
| **Expense Ratios** | What are the fixed and variable expense ratios? | Expenses by type and year, premium; all-variable or premium-based fixed → fixed and variable ratios | Expense Provisions, Fixed Expenses; W&M Ch. 7 | 1 |
| **Permissible Loss Ratio** | What loss ratio do the rates allow? | Variable expense ratio, profit and contingency → permissible loss ratio | Permissible Loss Ratio; W&M Ch. 7 | 1 |
| **Loss Ratio Method** | What's the indicated rate change? | Projected loss & LAE ratio, fixed expense ratio, variable expense ratio, profit → indicated change | Loss Ratio Method, Overall Rate Level Indication; W&M Ch. 8 | 1 |
| **Pure Premium Method** | What's the indicated average rate? | Projected pure premium, fixed expense per exposure, variable expense ratio, profit → indicated average rate | Pure Premium Method; W&M Ch. 8 | 1 |
| **Credibility Weighting** | What's the blended indication? | Indication, complement, Z → credibility-weighted indication | Complement of Credibility; W&M Ch. 12 | 2 |
| **Relativities — Pure Premium** | What are the indicated class relativities, from pure premiums? | Losses and exposures by class, base class → indicated relativities | Classification Ratemaking; W&M Ch. 9 | 2 |
| **Relativities — Loss Ratio** | What are the indicated class relativities, from loss ratios? | Losses and premium at current relativities by class, current relativities → indicated relativities | Classification Ratemaking; W&M Ch. 9 | 2 |
| **Base Rate Offset** | What base rate gives the overall change, after relativity changes? | Exposure distribution, current and proposed relativities, overall change → base rate | Considerations for Implementing Rates; W&M Ch. 14 | 2 |
| **Increased Limit Factors** | What are the ILFs from these losses? | Ground-up losses by size, limits, basic limit → ILF by limit and the consistency check | Increased Limits; W&M Ch. 11 | 2 |
| **Loss Elimination Ratio** | What share of losses does a deductible remove? | Ground-up losses by size, deductible → LER | Deductible; W&M Ch. 11 | 2 |

### 4.4 Loss distributions (Exam P, MAS-I)

| Tool | Answers | In → out | Vault pages | Phase |
|---|---|---|---|---|
| **Distribution** | What's the probability, quantile or moment? | Distribution and parameters (the exam parameterisations in `lib/distributions.ts`), bounds or a level → probability or quantile, with the moments. This is the simulator itself, given a readout | Continuous / Discrete Univariate Distributions | 1 |
| **Limited Expected Value** | What's the expected loss capped at *u*? | Distribution, limit → E[X∧u], E[X] and the LER, with the layer shaded | Limited Expected Value, Layer of Insurance | 1 |
| **Expected Payment** | What does the insurer expect to pay per loss and per payment? | Distribution, deductible (ordinary or franchise), limit, coinsurance, inflation → per-loss and per-payment expected payment | Deductible | 1 |
| **Aggregate Moments** | What are the mean and variance of aggregate losses? | Frequency and severity distributions → E[S], Var[S] | Aggregate Loss Model | 2 |
| **Aggregate Distribution** | What's the distribution of aggregate losses? | Frequency, severity, discretisation span → the CDF by Panjer recursion | Aggregate Loss Model, Frequency-Severity Models | 2 |
| **Stop-Loss Premium** | What does a stop-loss cover above *d* cost? | Frequency, severity, retention → E[(S − d)₊] | Aggregate Loss Model | 2 |
| **Maximum Likelihood Fit** | Which parameters best fit these losses? | Data (individual, grouped, censored or truncated), family → parameters, log-likelihood, AIC/BIC. → Goodness of Fit, Distribution | Fisher Information, Model Selection | 2 |
| **Goodness of Fit** | Does this distribution fit these data? | Data, fitted distribution → KS, Anderson-Darling and chi-square statistics, with a P-P plot | Model Selection | 2 |
| **VaR & TVaR** | How big is the tail at level *p*? | Distribution or sample, *p* → VaR and TVaR | Risk Measure | 2 |

### 4.5 Credibility (Exam MAS-II, Exam 5, Exam 8)

| Tool | Answers | In → out | Vault pages | Phase |
|---|---|---|---|---|
| **Full Credibility Standard** | How many claims make full credibility? | *p*, *k*, what's being estimated (frequency, severity, pure premium), severity CV → the standard | Full Credibility Standard, Limited Fluctuation Credibility | 1 |
| **Partial Credibility** | How much credibility does this experience get? | Observed claims, the full standard → Z by the square-root rule. → Credibility Weighting | Limited Fluctuation Credibility | 1 |
| **Bühlmann Credibility** | What's Z from the structural parameters? | EPV, VHM, exposure → *k*, Z and the credibility premium | Bühlmann Credibility, Bühlmann-Straub Credibility | 1 |
| **Empirical Bayes** | What are Z and the premiums from these data? | Experience by risk and period, with exposures → estimated EPV and VHM, Z and premium by risk | Empirical Bayes Credibility | 2 |
| **Bayesian Update** | What's the posterior after this experience? | Conjugate pair (Poisson-gamma, binomial-beta, normal-normal, exponential-inverse gamma), prior, observations → posterior and predictive mean | Bayesian Credibility, Exact Credibility | 2 |

### 4.6 Reinsurance and individual risk rating (Exam 7, 8, 9)

| Tool | Answers | In → out | Vault pages / reading | Phase |
|---|---|---|---|---|
| **Quota Share** | What's ceded and retained? | Losses (and premium), ceded share → ceded and net | Types of Reinsurance | 2 |
| **Surplus Share** | What's ceded under a surplus treaty? | Risks with limits and losses, retained line, number of lines → ceded share and amounts | Types of Reinsurance | 2 |
| **Per-Risk Excess** | What does the layer pay on these losses? | Losses, retention, limit → layer losses and net | Excess of Loss | 2 |
| **Cat Excess with Reinstatements** | What does a cat layer pay, and what do reinstatements cost? | Event losses, retention, limit, reinstatement terms → recoveries and reinstatement premium | Excess of Loss | 2 |
| **Aggregate Stop Loss** | What does an aggregate cover recover? | Annual losses, attachment, limit (as amounts or loss ratios) → recovery | Aggregate Excess of Loss | 2 |
| **Burning Cost** | What has the layer cost historically? | Large losses trended and developed (factors as input), subject premium, layer → burn cost by year and on average | Reinsurance Pricing; Clark (2014) | 2 |
| **Exposure Rating** | What should a property layer cost from exposure? | Risk profile, MBBEFD curve (the Swiss Re Y1–Y4 parameters transcribed from Bernegger, or user *b* and *g*), layer → expected layer loss | Exposure Curves; Bernegger (1997), Clark (2014) | 2 |
| **Retrospective Premium** | What's the retro premium on these losses? | Basic premium, losses, LCF, tax multiplier, min and max → retro premium | Retrospective Rating | 3 |
| **Insurance Charge** | What's the charge for a maximum? | Aggregate loss distribution, entry ratio → charge and savings (Table M built from the distribution, never copied) | Retrospective Rating | 3 |
| **Experience Mod** | What's the experience modification? | Actual and expected losses (primary and excess), credibility parameters supplied by the user or transcribed with source → mod | Experience Rating | 3 |

### 4.7 Financial mathematics (Exam FM, Exam 9)

| Tool | Answers | In → out | Vault pages | Phase |
|---|---|---|---|---|
| **Interest Converter** | What's this rate in another form? | A rate in any form (effective, nominal *m*-thly interest or discount, force) → every other form | Interest Rate, Nominal Interest Rate Convertible m-thly, Force of Interest | 0 |
| **Present Value** | What are these cash flows worth today? | Cash flows with times, flat rate or spot curve → PV (and FV), with the flows drawn on a timeline | Discount Function | 1 |
| **Internal Rate of Return** | What rate makes these flows worth zero? | Cash flows with times → IRR, flagging more than one root | Rate of Return | 1 |
| **Annuity** | Solve the annuity equation for one unknown | Type (immediate, due, continuous, deferred, increasing), three of PV, payment, *n*, *i* → the fourth | Annuities and its variants | 1 |
| **Loan Schedule** | How is this loan repaid? | Amount, rate, term, payment frequency → amortisation schedule and the balance at any time | Loan Amortization | 1 |
| **Bond Price ↔ Yield** | What's the price at this yield, or the yield at this price? | Face, coupon, term, frequency, and price or yield → the other; yield-to-worst for a callable bond | Bond Price, Callable Bond | 1 |
| **Bond Amortization** | How does the book value move? | Bond terms, yield → book-value schedule with premium or discount amortised | Bond Amortization | 1 |
| **Duration & Convexity** | How sensitive is this value to the rate? | Cash flows, rate → Macaulay and modified duration, convexity | Duration | 1 |
| **Redington Immunization** | Is this portfolio immunized? | Asset and liability flows, rate → the three Redington conditions, each passed or failed | Immunization, Full Immunization | 1 |
| **Spot & Forward Rates** | What's the spot curve under these bonds? | Coupon bonds or par yields → spot and forward rates | Spot Rates and Forward Rates, Yield Curve | 2 |

### 4.8 Risk and capital (Exam 9, Exam 6C)

| Tool | Answers | In → out | Vault pages / reading | Phase |
|---|---|---|---|---|
| **Copula Aggregation** | What's the combined distribution of these lines? | Marginal distributions, correlation, copula (Gaussian or t), seed → combined sample and the diversification benefit. → VaR & TVaR, Capital Allocation | Brehm et al. | 3 |
| **Capital Allocation** | How much capital does each unit use? | Joint sample by unit, measure (TVaR), method (proportional, marginal, Euler) → allocation by unit | Cummins (2000) | 3 |
| **MCT Ratio** | What's the MCT ratio? | Test (MCT or BAAT), capital available and the four risk margins at target, each typed or taken as filed with OSFI → the diversification credit, the minimum and the ratio, beside the filing's own ratio when the inputs are one filing's. **Built** (`capital.mct_ratio`, `docs/osfi-tools-design.md` §8): reproduces all 2,037 MCT and BAAT ratios filed Q1 2023 – Q3 2026, and CAS Exam 6C Spring 2017 Q24 | OSFI MCT | ✓ |

### 4.9 Life contingencies (SOA, ALTAM/FAM and the FSA tracks)

These exams are `development` in `lib/examStatus.ts`, so the tools wait for the vault:
they're built once the concept pages exist and the tables are transcribed with their source.

| Tool | Answers | In → out | Phase |
|---|---|---|---|
| **Survival Probability** | What's the chance (*x*) survives *t* years? | Table (transcribed) or law (Gompertz, Makeham), *x*, *t*, fractional-age assumption → *ₜp_x*, *ₜq_x*, *e_x* | 3 |
| **Life Insurance Value** | What's the APV of this insurance? | Table, *x*, type (whole, term, endowment, deferred), interest → APV | 3 |
| **Life Annuity Value** | What's the APV of this annuity? | Table, *x*, type, interest → APV | 3 |
| **Net Premium** | What's the net premium? | Benefit and premium patterns, table, interest → net premium | 3 |
| **Policy Value** | What's the reserve at time *t*? | Policy terms, basis, *t* → policy value, by recursion | 3 |

### 4.10 Statistical modelling (MAS-I, MAS-II, PA)

| Tool | Answers | In → out | Phase |
|---|---|---|---|
| **GLM Relativities** | What relativities does a GLM give? | Data, rating variables, family (Poisson, gamma, Tweedie), log link, offset → relativities with standard errors. → Base Rate Offset | 3 |
| **Linear Regression** | What's the fitted line? | Response, predictors → coefficients, R², residual plot | 3 |

For anything heavier, a tool can offer **Open in workspace**. That opens the PCPA
simulator's webR / Pyodide workspace (`docs/pcpa-project.md`) with the data and an
equivalent R or Python snippet, rather than re-implementing a modelling library.

### 4.11 Data Sources

A data source answers **"what does this publisher's table say?"** It computes nothing. It looks
up a slice of a published table, draws it, and hands it on. Data sources are what make the rest
of the catalogue usable without a spreadsheet open beside it: Trend Fit wants an index, Present
Value a yield curve, the life tools a mortality table, Age-to-Age Factors a triangle. In the
app they're no longer in the Tools catalogue: since 2026-11-14 they are the **Tables** of the
**Data Sources** page (`/data-sources`, each at `/data-sources/<slug>` — `toolPath`; docs/cowork.md),
beside the Assumptions Bank, and the catalogue ends in one row leading there. In the engine
they're still the area `data` (`PracticeArea`), and every one of them is
held to R1–R11 like any other tool, plus these rules, which are R2 applied to a whole table:

- **Extracted mechanically, never retyped.** `scripts/dataset_extract.py` reads the publisher's
  own file (a CSV inside StatCan's table zip, BLS's tab-separated time-series files, NCHS's
  `.xlsx`, the Treasury's CSV) into `quiz/src/lib/tools/data/datasets/<id>.json`, with each
  file's URL, the sha256 of the bytes it read, the date read and the licence. It's the same pattern as `.syllabus/` (`docs/syllabus-pipeline.md`) and
  `tool_fixtures.py` (§17). A table no script can read isn't offered.
- **Free to reuse, licence named.** A dataset ships only under terms that allow redistribution:
  a US federal work (public domain), the Statistics Canada Open Licence, or a publisher's terms
  that say so. The licence is printed in the card's ⋯ menu and on the dataset's page. Anything
  else, including the insurance-industry trend studies sold by subscription, stays a paste from
  the reader's own copy.
- **A dated snapshot.** A source is the edition read on a date, never fetched live when a tool
  runs, because a run has to reproduce (R4): the dataset id and edition are part of the input
  hash. A newer edition is a new snapshot, added by a PR. A scheduled workflow can open that
  PR, the way the Monday validate sweep does, and older editions stay addressable.
- **A page in the vault.** Each dataset has a `Resources/Data/<Name>.md` page written to the
  resource-page standard (`docs/resource-pages.md`): what it is, who publishes it, the edition,
  the licence. The card's title opens that page (R5), and its Fact Check verdict travels with
  every value the dataset supplies.
- **Chosen, never a default.** A value a data source supplies arrives in the next tool as a
  judgment carrying its provenance (`source: { dataset, edition, slice }`). It's never
  `default: true`, and nothing is filled in from a dataset unless the reader picked it there.
- **Small, and carried by the engine.** A tool computes synchronously and the connector runs
  the same engine, so the tables ride with it (`lib/tools/data/datasets.ts` imports them). That
  keeps them out of the main chunk — the engine loads only in the Tools page's lazy chunk — and
  they are kept small: monthly index values since 2000, the Treasury's curve at each month-end,
  single-age life tables (about 100 KB in all). A table too big for that (daily curves, the CAS
  triangles) is the point to move to fetched static files (`ai/datasets/<id>.json`), as first
  planned.

| Tool | Answers | In → out | Datasets, first wave | Sends to | Phase |
|---|---|---|---|---|---|
| **Life Table** | What does this published life table give at each age? | Table, population (all, male, female), age *x*, years ahead *t* → *q_x*, *l_x*, *e_x* from *x* to *x + t*, and *ₜp_x* | **Built:** *United States Life Tables, 2024* (NCHS, NVSR 75-05, Tables 1–3, ages 0–100+); Statistics Canada's complete life table, 2022–2024 (Table 13-10-0114-01, ages 0–110+). **Waiting:** the SOA's exam tables, the Standard Ultimate Life Table and the Illustrative Life Table, until their terms are confirmed (§14) | Survival Probability, Life Insurance Value, Life Annuity Value, Net Premium, Policy Value (§4.9), once built | V2 ✓ |
| **Price Index** | How has this price index moved? | Series, from and to → the values by period, each one's 12-month (or 4-quarter) change, and the annualised and total change between the first and last | **Built:** BLS CPI-U (all items, medical care, motor vehicle maintenance and repair, motor vehicle insurance, used cars and trucks, shelter) and ECI (wages and salaries, private industry), monthly or quarterly since 2000; Statistics Canada CPI (all items, passenger vehicle insurance premiums, passenger vehicle parts, maintenance and repairs, health care, shelter), monthly since 2000. **Not yet:** Statistics Canada's building construction price indexes | Trend Fit (the window as points), Trend Factor (the annualised change as the selected trend, a judgment) | V2 ✓ |
| **Yield Curve** | What were interest rates on this date? | Curve, date, term → the curve on or before the date, the yield at the term and the 10Y − 2Y slope | **Built:** the Treasury's daily par yield curve, its last trading day of each month since January 2000 (and the latest day of the month in progress). **Waiting:** the Bank of Canada's zero-coupon curves (§14) | Interest Converter (a par yield is nominal, convertible semiannually; the converter gives the effective rate), and through it Present Value, Annuity, Duration & Convexity and Redington Immunization, whose rate offers it as a source | V2 ✓ |
| **Loss Development Data** | What are this insurer's published triangles? | Line of business, company → paid and incurred triangles and earned premium by accident year | The CAS Loss Reserving Database (Meyers & Shi, built from NAIC Schedule P: six lines, accident years 1988–1997, ten years of development, the later diagonals kept for back-testing) | Age-to-Age Factors, Ratio Triangle, Expected Claims (premium), Cape Cod | Waits on §14's terms |
| **Exposure Curve** | What share of a risk's loss sits below this point? | Curve, a point as a share of the sum insured → the share of expected loss | Bernegger's (1997) MBBEFD parameters for the Swiss Re Y1–Y4 curves | Exposure Rating (§4.6) | 2 |
| **Insurer Return** | What did this insurer file with OSFI? | Insurer, quarter, line of PC4 page 10.00 → the value as filed, the page around it and the line's history; hands the filed lines to MCT Ratio as references | OSFI's *Property and casualty companies* (Open Government Licence – Canada), installed rather than carried (`lib/tools/filings.ts`, `docs/osfi-tools-design.md` §8) | MCT Ratio (§4.8) | ✓ |
| **Capital Factors** | What factor does the regulator set for this risk? | Guideline in force, risk category → the factor, with the guideline's section | OSFI's MCT guideline, by year | MCT Ratio (§4.8) | 3 |

Second-wave candidates, each waiting on its terms or an extraction script: the SOA's Mortality
and Other Rate Tables site (CPM2014, Pri-2012 and the other pension and annuity tables, published
as XTbML), the Human Mortality Database (CC BY 4.0, behind a registration), the published
loss-trend reviews of Canadian auto regulators, and OSFI's quarterly P&C returns, which the vault
already describes (`Resources/Data/OSFI/`). The OSFI returns now have a plan of their own,
`docs/osfi-pc-data.md` (roadmap A11): OSFI's open-data API as the source, an *Insurer Return* data
source, and MCT Ratio proven against every company's filed ratio.

The Loss Development Data triangles are real filed data, not a worked example, so they're not
the "Load an example" a card offers (R2 keeps that for cited worked examples). They're what a
student practices the reserving chain on once the textbook's examples run out, and what an
agent can be asked to analyse when the reader has no triangle of their own.

### 4.12 Deliberately not tools

- **Benchmark factors** ("industry LDFs", typical trends). By R2 they can't exist unless
  transcribed from a public source with its date. Even then they ship as a Data Source the
  user chooses (§4.11), never as a default.
- **Opinions, sign-offs, statements of actuarial opinion, filings.** Drafting belongs to
  the Agent plan's Phase C and to Cowork, with a human reviewer. A tool's output is an
  exhibit, not a conclusion.
- **Checklists and documentation templates** (ASOP 41 disclosures and similar). That's
  document work, so it belongs to Cowork.

---

## 5. Anatomy of a tool

One shape for every tool, so that the card, MCP schemas, OpenAPI, docs and tests can all be
generated from it. A spec is to a tool what a `DistributionSpec` is to the simulator: write
the spec, and the card draws itself.

```ts
// quiz/src/lib/tools/types.ts (sketch)
interface ToolSpec<I, O> {
  id: string                    // 'reserving.chain_ladder' — public API (R8)
  version: string               // semver of this tool
  name: string                  // 'Chain Ladder'
  area: PracticeArea            // 'reserving' | 'ratemaking' | 'distributions' | …
  answers: string               // the one question, e.g. "What's the ultimate by development?" (R9)
  input: JsonSchema             // the one source of truth for validation, the card and agents;
                                // each field carries x-ui: slider {min,max,step} | choice | grid column
  output: JsonSchema
  notation(input: I): string    // the formula with live values, under the title (LaTeX)
  tiles(result: O): Tile[]      // the headline results, at most three (R9)
  view: 'plot' | 'grid' | null  // the one thing drawn under the tiles
  figure: FigureKind            // the small live picture of the answer (§6.7, R11)
  run(input: I, ctx: RunContext): ToolResult<O>   // pure, deterministic (seeded if random)
  method: {
    concepts: string[]          // vault concept paths → Method tab, exam logos, fact check
    readings: { resource: string; locator: string }[]   // Resources/Books page + chapters
    standards?: string[]        // e.g. the ASOP 43 resource page
  }
  examples: ToolExample[]       // published worked examples, cited (R2) — also fixtures
  checkedAgainst: Fixture[]     // what CI reproduces (R6)
  limits: { maxCells?: number; maxIterations?: number }
  consumes: DataKind[]          // what it can take from another tool's output (chaining)
  produces: DataKind            // exactly one kind (R9)
}

interface ToolResult<O> {
  tool: string; version: string; engine: string; inputHash: string; seed?: number
  results: O                    // typed values
  tables: Table[]               // what the UI renders and the xlsx export writes
  summary: string               // a few lines of markdown, for agents and the page header
  judgments: Judgment[]         // { field, value, default: boolean, note, standard? } (R3)
  warnings: Warning[]           // e.g. 'factor for 12–24 rests on 2 points'
  trace: TraceStep[]            // { label, latex, values, result } (R4)
  method: MethodRef             // concept URLs, readings, fact-check verdict (R5)
}
```

A field that is an **assumption** (a CDF, an ELR, a trend, a selected factor) also names
where a value for it can come from, so the card can offer it (§6.6):

```ts
// on a NumberField or a TableColumn
pick?: {
  kind: DataKind                // what fills it: 'FactorVector', 'TrendRate', 'SpotCurve'…
  candidates?: (input) => { label: string; value: number }[]   // e.g. this triangle's averages
  step: number                  // the stepper's nudge (0.001 for a factor, 0.5% for a rate)
}
```

**Typed data kinds** let tools chain together, and let an agent pass one tool's output
straight into the next: `Triangle` (origins, ages, values, cumulative|incremental, measure,
units), `OriginVector` (ultimates, CDFs, ELRs by origin), `FactorVector`, `LossListing`,
`ClaimTransactions`, `RateHistory`, `CashFlows`, `Distribution` (family + parameters,
the `lib/distributions.ts` keys), `Sample` (simulated values), and the kinds the Data Sources
produce (§4.11): `LifeTable`, `IndexSeries`, `SpotCurve`.

**Lenient in, strict out.** Agents and humans hand data over in whatever form they have it.
`coerce` accepts a triangle as a matrix with labels, as long-format rows, or as CSV text. It
accepts percentages as `5%`, `0.05` or `5` with an explicit unit, and dates as ISO or
`2019-Q3`. It normalises everything before validation and records each coercion as a
warning. The output is always the one canonical shape.

**Errors are instructions.** A validation failure names the field, says what was expected
and gives a corrected example. The MCP connector already does this
(`isError: true` with a message the model can act on).

---

## 6. The human surface

### 6.1 Where it lives

**Decided: Tools is a page in the sidebar** (`/tools`, between Projects and the Shop), inside
Study mode and open to every reader, gated by `TOOLS_ENABLED`. The rest of this section is the
option weighed against it, kept for the record.

The option was a third app mode, beside Study and Cowork, in `lib/appMode.ts`:

```ts
{ id: 'tools', label: 'Tools', tagline: 'Actuarial calculators, for you and your AI',
  home: '/tools', routes: ['/tools'], access: 'open', preview: true }
```

A mode is "a place, not a filter", with its own navigation and readers. Tools has its own
nav (the practice areas) and serves both of the other modes' readers. It's open (`access:
'open'`) because a calculator on public methods has nothing to sell and a great deal to
offer: search traffic ("parallelogram method calculator") and the AI connector. While
`preview: true` it's limited to `PREVIEW_APPROVED_EMAILS`. Leaving Preview makes the mode
pill appear for every reader (`showsModeSwitcher` counts visible modes), which is a product
decision in its own right (§14).

The alternative is a `/tools` sidebar row inside Study mode. It's cheaper, but it files
practitioner tools under "Study". See §14.

### 6.2 Routes and pages

| Route | Page |
|---|---|
| `/tools` | **Catalogue.** A search bar on top, then the practice areas as `ListPanel` groups (`components/ui/ListPanel.tsx`), Data Sources first. Each row leads with its tool's figure in miniature (§6.7), then the tool's name, the question it answers, and the logos of the exams that examine it. See *The search bar* below. |
| `/tools/:toolId` | **The tool card**, alone on the page under a back arrow. |
| `/tools/runs` | **My runs.** Saved runs, localStorage first and synced to the account when signed in (§8.5). |
| `/tools/analyses/:id` | **Analysis** (Phase 4). A saved chain of runs (§6.5). |

The sidebar lists the practice areas while the mode is open, the way Study Guides lists
Exams / Resources.

**The search bar.** The Tools page gets the bar every other tab has, built from the
`FloatingSearchBar` parts (`components/FloatingSearchBar.tsx`) the way `FlashcardsSearchBar`
is, so a search feels the same here as anywhere else:
- **What it matches**, ranked by `rankMatch` / `searchBy` (`lib/appSearch.ts`): the tool's
  name first, then the question it answers ("what loss ratio do my rates allow" finds
  Permissible Loss Ratio), then its method's concept names and the abbreviations its spec lists
  (a new `aka` field: "BF", "LDF", "ELR", so "BF" and "Bornhuetter Ferguson" both land), its exams ("Exam 5"), and for a data source
  the names of its datasets ("CPI", "medical care", "life table", "Treasury"). The matched run
  is marked with `SearchHighlight`.
- **Scope pills** under the input, one per practice area (`SearchScopePill`), narrow the list
  while a query is typed. With no query, the page is the grouped catalogue as it is now.
- **The query rides the URL** (`/tools?q=…&area=…`), so Back from a tool returns to the same
  results, and the search is reported through `hooks/useSearchTracking.ts` like every other box.
- **On a tool's page** the same bar sits above the card with the back link in its title strip
  (`FloatingSearchStrip`), so the next tool in a chain is one search away rather than two taps
  back to the list.
- **The hamburger moves onto the bar's line.** `/tools` joins `lib/mobileNavHost.ts`, and the
  page gains `<MobileNavButton />` in its bar in the same change, as that module requires. The
  app header row the screenshots show above the page goes away.
- **No match** says so in one line and hands the query to the Search page, which gains a
  **Tools** pill (§6.4), as the Dashboard's bar hands over what it can't answer.

The catalogue's search, the Search page's Tools pill and the connector's `list_tools` query
read the same fields (`toolSearchText` in `lib/tools/registry.ts`, relative imports like the rest
of the engine), so a person and an agent find the same tool with the same words. Today
`list_tools` matches only the name and the question.

### 6.3 The tool card

Every tool is one card, `components/tools/ToolCard.tsx`, and it renders any spec. Its rules
are the distribution simulator's (`docs/distribution-simulators.md`, *Layout & touch*),
because that's the design this section is copying:

```
┌──────────────────────────────────────┐
│ Bornhuetter-Ferguson          ⟲   ⋯  │  title opens the method · reset · one menu
│ U = L + E(1 − 1/CDF)                 │  the notation, with live values
│ ┌───────────┐ ┌───────────┐          │
│ │ U 5,504.8 │ │ IBNR 954.8│          │  at most three tiles
│ └───────────┘ └───────────┘          │
│ ▇▇▇▇▇▇▇▇▇▇▇▇                         │  the figure (§6.7): latest, and IBNR
│ ▇▇▇▇▇▇▇▇▇▇▇▇▒▒                       │  on top of it in the result colour,
│ ▇▇▇▇▇▇▇▇▒▒▒▒▒▒▒                      │  one bar per origin; redrawn live
│  AY      L    CDF ▾    E ▾  │   U    │  one view: here the grid, which is
│  2021  1,650  1.000  1,700  │1,650.0 │  also the input (L, CDF and E are
│  2022  1,700  1.100  1,850  │1,868.2 │  editable; U is computed, shaded and
│  2023  1,200  1.676  1,950  │1,986.7 │  pinned at the right edge). ▾ opens
│ ▸ Show working                       │  the column's sources (§6.6)
└──────────────────────────────────────┘
```

- **It reads top-down**: title, reset and menu → notation → up to three tiles → the figure
  (§6.7) → one view (a plot or a grid) → the inputs that aren't in the view (sliders and
  choices) → at most one action. A plot tool's plot *is* its figure; it isn't drawn twice. The only tools with an action are the random ones (ODP Bootstrap, Copula
  Aggregation), which get the simulator's one **Simulate** button and nothing more.
- **It's live.** Every change recomputes the result. There's no Run button and no form to
  submit. A slider moves the tiles while it's being dragged.
- **The answer comes first.** The tiles sit above what they summarise, each led by its
  symbol (*U*, IBNR, *Z*, *PV*), as the simulator's μ, σ and γ₁ do.
- **For a table tool the grid is both the input and the output.** The editable columns are
  the inputs and the computed columns are the result, shaded. There's no input form beside
  a result table. Pasting from Excel fills the grid. A triangle grid has the cumulative ↔
  incremental switch.
- **The answer column never scrolls away.** The origin column is pinned at the left edge
  and the computed columns at the right; only the input columns between them scroll. On a
  phone the first screenshot in §18 shows the opposite: the inputs take the width and the
  ultimate, the one column the reader came for, is cut off at "1,".
- **Every number in a column is printed alike.** An input is shown with the thousands
  separators and decimals of its unit once it loses focus, so a typed `1700` reads `1,700`
  beside a total of `6,650`, and a column's total uses the column's own precision.
- **Scalar inputs are sliders**, the shared `.sim-slider` (a 32px knob, a 44px row). Each one's
  value can be tapped to type an exact number, since an actuary often has the exact figure.
  A method option with the same inputs (R9) is a segmented choice, never a dropdown of forms.
- **A default says so in place.** An input left at its default carries a small dot, with
  "default" in its accessible name. That's R3 on screen. There's no separate judgments
  list in the card; the full list is in the export and the agent envelope.
- **One line of purpose, no other explanatory text.** Under the title sits the one question
  the tool answers (`spec.answers`), then the notation; on a phone each is one line and a tap
  shows the rest (§16.3). Units go in the labels. A warning is one line under the tiles, shown
  only when there is one (`docs/visual-noise-review.md`); a problem with an input is said under
  that input, which is ringed.
- **The working is one fold.** "Show working" opens the trace as KaTeX steps, so math focus
  works on it unchanged.
- **The title is the way to the method.** It opens the concept page in the concept popup,
  the same way an exam's title opens its menu. The page shows the readings and the fact
  check.
- **Everything else is in the ⋯ menu**: what it was tested against (R6), Export `.xlsx` /
  `.csv` (through `lib/xlsx.ts`), Copy JSON, Copy for AI (the exact `run_tool` call),
  Share (the input deflated into the URL fragment, which never reaches a server), Save,
  and **Send to…** (the tools that consume this output).
- **It fits a phone.** A scalar tool fits an iPhone screen without scrolling. A table tool
  scrolls its grid and nothing else. Every button is `h-10`, as in the simulator. Charts
  follow the style guide: `--primary` for the result only, everything else `currentColor` at
  low opacity.
- **Heavy work stays smooth.** Bootstrap, simulation and MLE run in a Web Worker, and the card
  keeps its last result on screen until the new one is ready.

### 6.4 One card, everywhere

The card is the same component wherever it appears, as the simulator is:
- **On the tool's route**, alone.
- **On a concept page**, inline. A `%%tool reserving.bornhuetter_ferguson%%` line, an
  Obsidian comment that shows nothing in the vault, is swapped for the card by
  `WikiArticle`, the way `%%credential-path%%` is. It opens empty or with the tool's cited
  example (R2), never with invented numbers.
- **Full screen**, in the image gallery, the way a distribution card opens there.
- **From a question explanation**, after the answer is revealed and never while the
  question is live (the same rule as `showMeta`): a **Work it in a tool** link opens the card
  with the question's data loaded, where a fixture maps that question (§9.2).
- **From the concept action menu** (`components/ConceptActionMenu.tsx`): an **Open in Tools**
  row for any concept a tool implements.
- **From search**: tools join the Dashboard and Search page indexes (`lib/appSearch.ts`) as a
  **Tools** pill.
- **From a search engine**: one static page per tool (`dist/tools/<id>/index.html`) with its
  question, notation and readings, generated alongside the wiki's (`docs/seo.md`).

The distribution simulator becomes the **Distribution** tool's card: the same sliders, plot
and tiles, plus a probability and quantile readout. The concept pages keep showing it
exactly as they do now.

### 6.5 Bigger jobs are chains, not bigger tools

A reserve review or a rate indication is many questions, so it's many tools. Three things
make that easy instead of tedious:
- **Send to…** carries a result into the next tool, already filled in. Age-to-Age Factors
  sends its averages to Development to Ultimate as the starting selections (each marked
  as a default until the user changes it), which sends CDFs to Chain Ladder, BF and Cape Cod.
- **Any grid column accepts a pasted column**, so data can come from Excel as easily as
  from another tool.
- **Analyses** (Phase 4) save a chain: the runs and the wiring between them, re-run when an
  input upstream changes. Comparing methods side by side (the old "summary of indications")
  is a view of an Analysis, not a tool, because comparing is choosing, and choosing is the
  actuary's job (R3).

### 6.6 Picking assumptions, not typing them

Most of what a reader enters into a table tool isn't data. It's an **assumption**: a CDF, an
expected-claims amount, an ELR, a selected factor, a trend. In the first build every one of
those is a bare text box in a narrow cell, typed digit by digit on a phone keyboard. In Excel an
actuary doesn't type a CDF; they point at where it comes from. The card should work the same
way. Six pieces, each small:

1. **A column's header is its menu.** Tapping an assumption column's header (`CDF ▾`,
   `Expected ▾`) opens a short sheet of where its values can come from:
   - **From a tool**: the tools that produce the column's kind (`pick.kind`, §5). Picking one
     opens that tool's card in the sheet, filled from this card's grid where it can be (the
     origins, the latest diagonal, the premium). Its result fills the column when the sheet
     closes. BF's CDF column opens Development to Ultimate; its Expected column opens
     Expected Claims, where an ELR slider and a premium column produce the amounts. This is
     Send to… run backwards, so a chain can start from the tool the reader is actually in.
   - **From a data source**: the Data Sources that produce the kind (§4.11). A trend comes
     from Price Index, a discount curve from Yield Curve.
   - **From a run**: the reader's saved runs and the last run of each tool this session that
     produced the kind (§8.5).
   - **Set every row to…**, **Scale by…** (×1.05, or +5%) and **Paste a column**, the things
     a spreadsheet does to a column in one move.

   Whatever fills the column is recorded as the judgment's source (R3), so an agent reading
   the envelope sees "CDFs from Development to Ultimate, run `sha256:…`" rather than numbers
   with no history.
2. **On a touch screen a number cell opens a stepper, not a keyboard.** Tapping it opens a
   small sheet under the grid: the value large, a `.sim-slider` centred on the current value
   (±10% for a factor, the field's own range otherwise), − and + steppers at the field's
   `pick.step`, and ‹ › to move to the cell above or below without closing it. **Candidates**
   sit above the slider as chips: for an LDF, this triangle's averages (*Vol-wtd 3: 1.133*,
   *Simple 5: 1.128*); for an ELR, the Cape Cod ELR if a Cape Cod run exists. One tap picks
   one. The keyboard is still one tap away (the value is a text field) for an exact figure.
3. **Factor selection is a tap on the averages.** In Age-to-Age Factors the averages rows
   under the factor triangle become a selection grid. Tapping an average selects it for that
   age, tapping an average's row label selects it at every age, and a **Selected** row at the
   bottom shows each pick with the average it came from, or "typed" for a figure entered by
   hand. That's the selection exhibit every reserving workpaper has, and it's what Send to…
   carries to Development to Ultimate. Until the reader taps, the selections are the default
   average and say so (R3).
4. **Arithmetic in a cell.** Any number cell accepts `1700*1.05`, `=1850/1.1` or `5%`,
   evaluated on blur by a small parser in `lib/tools/input.ts` (numbers, + − × ÷, brackets and
   %; never `eval`). The cell keeps the result; the trace records what was typed.
5. **The spreadsheet keys.** Enter moves down and Tab across, arrows move between cells, a
   drag or shift-click selects a block, ⌘/Ctrl+D fills down, Delete clears the block, and
   ⌘/Ctrl+Z undoes. That's in `ToolGrid.tsx` alone, so every table tool gets it at once.
6. **A scalar has the same picker.** A slider's value is already tappable to type. It gains the
   same steppers and, where the field has a `pick`, the same **From a tool / data source**
   choices in the field's menu (Trend Factor's annual trend from Trend Fit or Price Index).

None of this adds a row to the card (R10). The menu lives in the header that's already there,
the stepper replaces the keyboard rather than sitting beside it, and the candidates appear only
while a cell is being edited.

**A published figure** is the seventh source (2026-11-08, `docs/assumptions-bank.md` §5.2): a
number field that names Assumptions Bank kinds (`bank` on the field) lists the bank's figures of
those kinds under its **From…** menu. A figure taken is a reference, `{ "assumption": id }`, and
the run records its document, edition, locator and fact check in the judgment's `source` (R3),
the working and the input hash (R4). The bank is installed into the engine, never bundled
(`lib/tools/bank.ts`).

### 6.7 A figure on every card

Every tool has one small figure, drawn under the tiles and redrawn on every change, including
while a slider is being dragged. It's the picture of the answer that the tiles put in numbers.
Most readers check a result by its shape before its digits: a BF ultimate whose bar towers over
its neighbours, a trend line that misses the points, a loan whose interest share never falls.
The figure is that check.

- **One component, a handful of kinds.** `components/tools/ToolFigure.tsx` draws a
  `FigureSpec`, and each tool's spec says which kind and how to read its result into it. The
  kinds: **bars** (stacked, one per origin or period), **curve** (a function with the current
  point marked, a tangent or a shaded region), **points** (a scatter with a fitted line, or each
  origin's factor as a dot over its age's average), **flows** (cash flows on a timeline, height
  as amount), **split** (one 100% bar of a premium dollar), **heat** (a triangle shaded by
  size) and **calendar** (policies as diagonals across calendar years, the parallelogram).
  The data → shapes step is pure and tested (`lib/toolFigures.ts`, in the shape of
  `lib/distributionPlot.ts`), and it lives app-side so the engine bundle stays as it is.
- **The style guide's chart rules.** About 120px tall on a phone, the full card width,
  `--primary` for the result and `currentColor` at low opacity for everything else (§6.3); in
  an exam's tool the accent is the exam's (`examAccentStyle`). Hovering or touching a mark
  names it in one line under the figure, the way the readiness ring names a concept.
- **Some figures can be dragged.** Where a figure plots the input it depends on, dragging the
  marked point sets that input: the point on Partial Credibility's Z curve sets the claim
  count, the point on Bond Price's price–yield curve sets the yield. A dragged figure is just
  another slider, so nothing else on the card changes.
- **R11 holds it honest.** The figure only draws numbers the tool computed. A curve's other
  points come from running the same `compute` over a range of the input, never from a second
  formula, so the figure can't disagree with the tiles.
- **The catalogue row's icon is the figure.** Each row in the catalogue leads with its tool's
  figure in miniature, drawn from its first published example (R2). Eight reserving tools stop
  being eight identical bank icons (§18).
- **The phone fit still holds.** The figure is the one row V2 adds to a scalar card. R10's
  e2e test keeps a scalar card on one iPhone screen, so the figure's height is set to fit. If
  a card doesn't, its notation drops to one line before the figure shrinks.

| Tool | The figure |
|---|---|
| Life Table | *q_x* by age on a log scale, the chosen ages highlighted |
| Price Index | the series, the chosen window shaded and its annualised line drawn across it |
| Yield Curve | yield by term, with the term a later tool reads marked |
| Loss Development Data | each accident year's development to ultimate as a line |
| Ratio Triangle | the heat triangle (the shading §4.1 already describes) |
| Age-to-Age Factors | points: each origin's factor at each age, with the selected average as a short bar, so an outlier shows before it's averaged in |
| Development to Ultimate | curve: percent developed by age, rising to 100% at the tail |
| Chain Ladder, Bornhuetter-Ferguson, Benktander | bars: the latest diagonal, with IBNR stacked on it in the result colour, by origin |
| Expected Claims | bars: expected claims by origin, the premium behind each as an outline |
| Cape Cod | bars: used-up premium and reported claims by origin, the Cape Cod ELR as a line |
| Earned Premium, On-Level Factors | calendar: the policies' diagonals over the years, each year's earned share (or each rate level's area) shaded |
| Trend Fit | points: the data, with the fitted curve |
| Trend Factor | a timeline from the experience period's average date to the future one, the trend period marked |
| Expense Ratios, Permissible Loss Ratio | split: the premium dollar into losses, fixed expense, variable expense and profit |
| Loss Ratio Method, Pure Premium Method | split: the indicated rate's dollar, beside the current one |
| Distribution | the simulator's own plot (`components/wiki/DistributionPlot.tsx`) |
| Limited Expected Value, Expected Payment | curve: the density, with the layer the insurer pays shaded |
| Full Credibility Standard | curve: the normal density with the central *p* shaded between ±*k* |
| Partial Credibility, Bühlmann Credibility | curve: *Z* against the claim count (or exposure), today's point marked and draggable |
| Interest Converter | one axis, each equivalent form of the rate a tick on it (δ < *d* < *i*) |
| Present Value, Annuity, Internal Rate of Return | flows: the cash flows on a timeline, each with its discounted height inside it; IRR adds the NPV-against-rate curve with its root (or roots) marked |
| Loan Schedule | bars: each payment split into interest and principal, the balance as a line |
| Bond Price, Bond Yield | curve: price against yield, the bond's point marked and draggable |
| Bond Amortization | curve: book value by period, converging on the redemption value |
| Duration & Convexity | curve: price against rate, with the duration's tangent at the current rate |
| Redington Immunization | curve: assets and liabilities against the rate, the surplus shaded where it's positive |

A tool added later picks a figure kind as part of its spec. The registry test fails a tool with
none (R11).

---

## 7. The agent surface

### 7.1 MCP: three tools on the existing connector

The calculators join the existing endpoint (`quiz/api/mcp.js`) rather than a new server, so
a reader who has added Actuarial Notes already has them. To keep eighty schemas out of every
model's context, the connector exposes the catalogue **progressively**:

| MCP tool | Input | Returns |
|---|---|---|
| `list_tools` | optional `area` (including `data`), `query`, `exam` | id, name, one line, area, exams, tested-against, version; for a data source, its datasets with edition and licence |
| `describe_tool` | `tool` | the full input/output JSON Schema, a cited example input, method concepts and readings with URLs, the judgments the tool will ask for |
| `run_tool` | `tool`, `input`, optional `trace` (default on), `format` (`json`/`markdown`) | the `ToolResult` envelope, as `structuredContent` with an `outputSchema` where the client's era supports it, and as text for older clients, plus an `app_url` that opens the same run in the app |

Discrete tools suit agents. Each schema is small and asks for what one question needs, so
a model fills it correctly more often, and a run's envelope is short enough to quote. The
question in `answers` is what `list_tools` searches, so a model finds a tool by asking what
it wants to know.

All three are `readOnlyHint: true`, `idempotentHint: true` and `openWorldHint: false`. Nothing
is written anywhere, and the same input always gives the same output. The connector's
contract in `docs/ai-connector.md` ("read-only, public, nothing invented, the fact check
travels with the fact") holds unchanged. A result is derived from the caller's own input,
and its method page's verdict travels with it.

**Prompts** (the skills in MCP form) teach the workflows that chain tools and stop for human
judgment:
- `reserve_analysis`: Ratio Triangle for diagnostics → Age-to-Age Factors → **ask the human
  to select** → Development to Ultimate → Chain Ladder, BF and Cape Cod as separate calls →
  lay the ultimates side by side → ask the human to select an ultimate → draft commentary
  citing the method pages.
- `rate_indication`: On-Level Factors → Trend Fit (the human picks the trend) → Trend Factor
  → Loss Ratio Method.
- `check_my_work`: the candidate gives their hand result, the agent runs the tool, and the
  two are compared step by step against the trace.

The **Agent Skill** (`quiz/skills/actuarial-notes/SKILL.md`) gains a "Calculations" section
with four rules: never compute an actuarial method in prose when a tool exists; surface
`judgments` to the user instead of choosing silently; quote `warnings`; and give the user
the `app_url`.

### 7.2 HTTP and OpenAPI, for agents that don't speak MCP

- `GET /api/tools`: the catalogue. `POST /api/tools/{id}`: the same envelope as `run_tool`.
- The build emits `/ai/tools-openapi.json` beside `knowledge-base.json` (the
  `ai-connector-assets` plugin), for GPT Actions, function calling, LangChain and plain
  scripts. `llms.txt` points at it.
- No sign-in and no stored state (R7), rate-limited per IP on the `api/chat.js` pattern, with
  input-size caps from each tool's `limits`. API keys are a later, deliberate step (§14).

### 7.3 An agent chain, end to end

Three discrete calls. Each takes the previous one's output:

```jsonc
// 1. run_tool reserving.age_to_age_factors
{ "triangle": { "origins": ["2021","2022","2023"], "ages": [12,24,36],
                "values": [[1000,1500,1650],[1100,1700,null],[1200,null,null]],
                "kind": "cumulative", "measure": "reported" },
  "average": "volume_weighted_all" }
// → factors 12–24: 1.5238, 24–36: 1.1000; warning: "The 24–36 factor rests on one origin."

// 2. run_tool reserving.development_to_ultimate   (after the user accepts those as selections)
{ "factors": { "12-24": 1.5238, "24-36": 1.1 } }
// → CDFs 12: 1.6762, 24: 1.1000, 36: 1.0000; judgment: tail = 1.0 (default)

// 3. run_tool reserving.bornhuetter_ferguson
{ "origins": ["2021","2022","2023"], "latest": [1650,1700,1200],
  "cdf": [1.0, 1.1, 1.6762], "expected_claims": [1700,1850,1950] }
```

The third call's envelope:

```jsonc
{ "tool": "reserving.bornhuetter_ferguson", "version": "1.0.0", "inputHash": "sha256:…",
  "summary": "BF ultimate 5,504.8; IBNR 954.8.",
  "results": { "ultimate": [1650.0, 1868.2, 1986.7], "ibnr": [0.0, 168.2, 786.7] },
  "judgments": [],
  "warnings": [],
  "trace": [ { "label": "% unreported, 2023", "latex": "1 - 1/1.6762", "result": 0.4034 } ],
  "method": { "concepts": ["https://…/wiki/concept/bornhuetter-ferguson-method"],
              "readings": [{ "title": "Estimating Unpaid Claims Using Basic Techniques",
                             "locator": "Ch. 9" }],
              "fact_check": "Not fact checked" },
  "app_url": "https://quiz.actuarialnotes.com/tools/reserving.bornhuetter_ferguson#run=…" }
```

The judgments sit where they were made: the averaging in call 1 and the tail in call 2. BF
itself takes none, so its list is empty. (The triangle is a toy, there only to show the
shape. The examples a tool ships and the docs print come from cited sources, by R2.)

---

## 8. Architecture

### 8.1 Code layout

```
quiz/src/lib/tools/
  types.ts              ToolSpec, ToolResult, DataKind, Judgment, TraceStep
  schema.ts             a small JSON-Schema subset: validate + defaults (no new dependency)
  coerce.ts             lenient-in normalisation (§5)
  registry.ts           every ToolSpec; lookups by id, area, concept, data kind
  envelope.ts           inputHash (canonical JSON → sha256), engine version, method refs
  trace.ts              trace builder helpers
  triangle.ts           Triangle kind: shape, cum/incr, diagonals, ratios (shared by all P&C tools)
  numeric.ts            root finding, least squares, IRLS, optimisers (MLE), quadrature
  reserving/*.ts        one file per tool
  ratemaking/*.ts
  distributions/*.ts    wraps lib/distributionMath.ts + lib/distributions.ts (moved under, re-exported)
  credibility/*.ts  finance/*.ts  reinsurance/*.ts  capital/*.ts  life/*.ts  stats/*.ts
  data/*.ts             the Data Sources (§4.11): one file per tool, reading a dataset by id
  fixtures/<tool>/*.json   cited published examples (§9)
  *.test.ts
quiz/src/pages/Tools/      Catalogue, ToolRoute, Runs, Analysis (lazy chunk)
quiz/src/components/tools/ ToolCard (renders any spec), ToolGrid (with the column panel and
                           the cell stepper, §6.6), ToolMenu, SourceSheet, FactorSelection,
                           ToolFigure (§6.7), ToolsSearchBar (§6.2)
quiz/src/lib/toolFigures.ts   result → FigureSpec, pure (app-side; not in the engine bundle)
quiz/src/lib/toolColumns.ts   cell printing, steps, column moves, sources and candidates (§6.6)
quiz/src/lib/toolSearch.ts    the catalogue's search; toolRuns.ts, the session's last runs
quiz/src/lib/tools/data/      the Data Sources and their datasets/<id>.json (§4.11)
Resources/Data/<Name>.md      one page per dataset: what it is, edition, licence (R5)
quiz/src/hooks/useToolRuns.ts, useToolWorker.ts
quiz/api/tools.js          GET catalogue / POST run (HTTP)
quiz/api/_tools/engine.js  the engine, bundled for the functions (§8.2)
quiz/api/_mcp/server.js    + list_tools / describe_tool / run_tool, + prompts
```

Every module under `lib/tools/` uses **relative imports only**, never `@/`. That's the same
rule `lib/resourceExams.ts` and `lib/seo.ts` follow, for the same reason: the module is
pulled into a non-app graph.

### 8.2 One engine in the browser and in the function

The MCP function is plain JS and can't import TypeScript (`docs/ai-connector.md`, *Not
yet*). Bundling fixes this instead of mirroring the code: a build step uses the esbuild that
Vite already ships to bundle `lib/tools/index.ts` into one dependency-free ESM file,
`quiz/api/_tools/engine.js`, which `mcp.js` and `tools.js` import.

**Phase 0 spike:** confirm that Vercel packages a function file generated during `npm run
build`. If it doesn't, **commit** the bundle and add a test that rebuilds it and fails when
the committed copy differs. That's the same freshness contract the repo's other mirrors
have (`mcpServer.test.ts`). Either way, there is one implementation (R1).

### 8.3 Performance and limits

- Pure TypeScript with doubles throughout. Rounding happens only at display and in the
  export's number formats, never in the middle of a calculation. (Exam answers often round
  intermediate steps. Fixtures compare at the source's stated precision, §9.)
- Each tool declares `limits` (cells, iterations, sample size). The server enforces them
  with a clear error. The browser warns but allows more, since it's the user's own CPU.
- Bootstrap, simulation and MLE run in a Web Worker in the app. Server-side they're capped
  to stay within the function's time budget (for example, 10,000 bootstrap iterations on a
  20×20 triangle).

### 8.4 Flag, mode and chunk

- `TOOLS_ENABLED` in `featureFlags.ts` (annotated `: boolean`), off until Phase 0 exits.
- The `tools` mode in `appMode.ts` (§6.1), its sidebar nav, and its route guard in `App.tsx`.
- `/tools` is a `lib/lazyRoute.ts` route, a lazy chunk the way Cowork's is. The catalogue
  page imports only the registry's metadata (`registry.meta.ts`), not every engine, and each
  tool card loads its own engine module.
- A `deskPlace` entry in `lib/viewTransition.ts` for the new tab and its depths.

### 8.5 Persistence

- **Runs**: `{ id, tool, version, input, savedAt, label }`. The result is *recomputed* on
  open, not stored, so a fixed tool fixes old runs too. If the version changed, the page says
  "computed with v1.2, now v1.3" and offers the old figures from a stored summary.
  localStorage first; a signed-in user syncs to a `user_tool_runs` table (RLS: own rows only;
  last writer wins per row, with tombstones, like `lib/project/projectSync.ts`). Saving is
  opt-in, and it's the only time user data leaves the browser (R7).
- **Analyses** (Phase 4): a DAG of run ids with the wiring between outputs and inputs.

### 8.6 Analytics

`tool_view` and `tool_run` (`{ tool_id, surface: 'ui', ok, ms }`), `tool_export`, and
`tool_share`, typed in `AnalyticsEventMap`. They never include an input value
(`docs/analytics-and-monitoring.md`). The server endpoints count runs per tool and surface
(`mcp`/`http`) in logs, without payloads.

---

## 9. Verification and testing

A calculator that's confidently wrong is worse than none. That's the agent plan's
"existential risk" and the reason for R6.

### 9.1 Published fixtures (the R6 gate)

Each fixture under `fixtures/<tool>/` holds:
- the source (a `Resources/Books` page) and a locator (chapter, exhibit, page);
- the inputs, transcribed;
- the expected outputs, transcribed;
- the precision the source prints.

CI runs every fixture. A tool's **Tested against** line is generated from passing fixtures
and can't be hand-written. The transcriptions are content, so they follow the vault's VERIFY
discipline: a fixture records who checked it against the source, and a reviewer can open
the cited exhibit.

Priority sources: Friedland's worked chapters (Ch. 7–17), Werner & Modlin's examples and
appendices, Mack (1994), Clark (2003), Shapland (2016, deterministic parts and a seeded
distribution summary), Bernegger (1997), and the SOA FM / P sample solutions.

### 9.2 The question bank as a test suite

The bank holds hundreds of numeric questions with official answers. A **question fixture**
maps one question to a tool input: `{ question: 'cas5-2016s-q14', tool, input,
answerPath }`. The test reads the **official answer from the bank at test time** (never
retyped, as in `docs/pdf-question-pipeline.md`) and requires the tool to reproduce it to the
question's precision. Questions with an open critical finding are skipped, as
`filterQuestions` skips them. Two benefits:
- each mapped question gains the **Work it in a tool** link (§6.4);
- the set is the **agent eval** below.

### 9.3 Property and parity tests

- **Method identities**: BF with every origin fully developed equals chain ladder; Benktander
  converges to chain ladder; Cape Cod with a known ELR equals BF; on-level factors are 1 for
  a flat rate history; annuity identities (ä = (1+i)a, the perpetuity limit); Panjer
  reproduces the compound Poisson moments; Bühlmann Z ∈ [0,1).
- **Parity (R1)**: every fixture through `run()`, through the bundled engine via `run_tool`,
  and through `POST /api/tools/{id}` returns byte-identical envelopes.
- **Schema**: every tool's examples validate against its own input schema; every output
  validates against its output schema; every concept path in `method.concepts` resolves to a
  vault file (as `coworkContent.test.ts` holds `wikiRef`s).
- **Discreteness (R9)**: every spec has one `answers` sentence, one `produces` kind, at most
  three tiles and at most six scalar inputs, and every `consumes` kind is some tool's
  `produces`, so no Send to… leads nowhere.
- **Figures (R11)**: every tool has a figure kind; `toolFigures.test.ts` builds each tool's
  figure from its published examples and checks every plotted value is one the run produced
  (or one `compute` produced over the range a curve sweeps).
- **Datasets (§4.11)**: every dataset file's sha256 matches the source file its record names,
  every dataset has a `Resources/Data/` page and a licence, and `dataset_extract.py`'s parsers
  are tested on a saved copy of each publisher's format (`scripts/test_datasets.py`).
- **E2E**: `e2e/tools.spec.ts` covers pasting a triangle, the result changing as an input
  changes, Show working, export, Send to…, and opening a share link. At iPhone size, every
  scalar tool's card fits the viewport without scrolling (R10). V2 adds: a search that finds
  BF by "BF" and Permissible Loss Ratio by its question; a column filled from another tool
  through its header; an LDF picked from the averages; and, at iPhone width, a table tool's
  computed column fully on screen without scrolling the grid.

### 9.4 Agent eval

A harness under `simulations/tools-eval/` gives a model the bank's mapped numeric questions
in two arms: connector without calculators, and connector with them. It measures accuracy,
calls per question and invalid-input rate. That's the agent plan's §7 factuality metric,
measured on calculation. The invalid-input rate is the main feedback for improving schemas,
`coerce` and error messages.

---

## 10. Integration with the rest of the product

| Surface | Integration |
|---|---|
| **Study mode** | Open in Tools from concept pages; Work it in a tool from revealed explanations; exam logos on each tool lead back to the exam. Tools never affect mastery. |
| **Workflows** | **Workflows** (`/workflows`, docs/workflows.md) run the tools as steps, chained by their hand-offs, beside the documents from Data Sources' publishers they rest on — a source's published table (FSRA's loss trend benchmarks) mapped into a tool's inputs as a CSV's columns are. (Cowork's Deliverables, which this row once planned to fill from tool runs, were retired for Workflows.) |
| **AI connector** | `list_tools` / `describe_tool` / `run_tool`, the prompts, and the skill section (§7). Bump the connector's version documentation in the same change. The knowledge-base export is untouched, so `KNOWLEDGE_BASE_VERSION` stays as it is. |
| **Agent product plan** | Delivers B3. Its eval harness gains the calculation arm (§9.4). Phase C copilots (reserve review, method rationale) are built on these tools. |
| **Distribution simulators** | One engine. The simulator becomes a view of the Distribution Calculator. |
| **PCPA workspace** | "Open in workspace" for modelling beyond the tools (§4.10). |

---

## 11. Phased build plan

Phases are gated by exit criteria, not dates. No phase widens the catalogue until the
previous phase's tools pass R6.

### Phase 0 — Foundations: two tools end to end
- `lib/tools/` core: types, schema subset, coerce, envelope (hash, versions), trace,
  registry, the `Triangle` kind.
- The engine-bundling spike (§8.2) and the chosen mechanism with its test.
- `TOOLS_ENABLED`, the `tools` mode in Preview, the `/tools` catalogue, and `ToolCard`
  rendering a spec: notation, tiles, the grid with Excel paste, sliders, Show working, the ⋯
  menu with `.xlsx` export.
- MCP `list_tools` / `describe_tool` / `run_tool`; `POST /api/tools/{id}`.
- **Two tools**: *Interest Converter* (a scalar card) and *Age-to-Age Factors* (a grid card),
  each with a published fixture.
- **Exit:** both tools return byte-identical envelopes through the UI engine, MCP and HTTP
  (parity test green). An agent in Claude can list, describe and run them, and its `app_url`
  opens the same run in the app.

### Phase 1 — The core practice set (~30 tools)
- Data: Ratio Triangle.
- Reserving: Tail Factor, Development to Ultimate, Chain Ladder, Expected Claims, BF,
  Benktander, Cape Cod.
- Ratemaking: Earned Premium, On-Level Factors, Trend Fit, Trend Factor, Expense Ratios,
  Permissible Loss Ratio, Loss Ratio Method, Pure Premium Method.
- Distributions: Distribution (the simulator re-pointed at it), Limited Expected Value,
  Expected Payment.
- Credibility: Full Credibility Standard, Partial Credibility, Bühlmann Credibility.
- Finance: Present Value, Internal Rate of Return, Annuity, Loan Schedule, Bond Price ↔ Yield,
  Bond Amortization, Duration & Convexity, Redington Immunization.
- Send to…, saved runs (local), share links, the `%%tool%%` marker on concept pages, the
  concept-menu row. Prompts `reserve_analysis`, `rate_indication`, `check_my_work`. Skill
  section. OpenAPI.
- **Exit:** every Phase 1 tool has at least one published fixture passing (R6). At least 50
  bank questions are mapped and reproduced. The tools-eval harness has a baseline for both
  arms. Then the mode can leave Preview (a §14 decision).

### V2 — Easier to use, and data to use it on (before Phase 2) — built, §16.1

The first build is correct but hard to drive on a phone (§18). V2 fixes that before the
catalogue grows, because every Phase 2 tool would inherit the same grid and the same blank card.
In order, each step shippable alone:
1. **The search bar** (§6.2): `ToolsSearchBar`, the `aka` field on specs, `/tools` in
   `mobileNavHost.ts`, the Tools pill on the Search page, and `list_tools` matching the same
   fields.
2. **The grid's layout** (§6.3): pinned origin and result columns, inputs formatted on blur.
3. **Picking assumptions** (§6.6): the column-header menu (From a tool, Set every row, Scale,
   Paste), the cell stepper with candidates, the selection grid in Age-to-Age Factors, cell
   arithmetic and the spreadsheet keys. Judgments gain `source`.
4. **Figures** (§6.7): `ToolFigure` and `lib/toolFigures.ts`, a figure for each of the
   thirty-two tools, the draggable points, and the miniatures on the catalogue rows.
5. **Data Sources** (§4.11): `dataset_extract.py`, the `data` area, Life Table, Price Index,
   Yield Curve and Loss Development Data with their first-wave datasets and their
   `Resources/Data/` pages, the From a data source choice in the column menu, and
   `ai/datasets/` served to the connector.

- **Exit:** at iPhone width, a reader can run BF from Development to Ultimate's CDFs and Expected
  Claims' amounts without typing a factor or leaving the BF card; every tool draws its figure;
  each first-wave data source feeds the tool it names in §4.11; and the e2e additions in §9.3
  pass.

### Phase 2 — Depth for practitioners
- Triangle from Claim Listing; Frequency-Severity, Case Outstanding Development, Case
  Adequacy and Settlement Rate Adjustments, ULAE (Classical, Kittel); Mack Standard Error,
  ODP Bootstrap (Worker), Clark Growth Curve.
- Extension of Exposures, Two-Step Trend Factor, Credibility Weighting, both Relativities
  tools, Base Rate Offset, Increased Limit Factors, Loss Elimination Ratio.
- Aggregate Moments, Aggregate Distribution, Stop-Loss Premium, Maximum Likelihood Fit,
  Goodness of Fit, VaR & TVaR; Empirical Bayes, Bayesian Update.
- Quota Share, Surplus Share, Per-Risk Excess, Cat Excess with Reinstatements, Aggregate Stop
  Loss, Burning Cost, Exposure Rating (MBBEFD transcribed); Spot & Forward Rates.
- Saved runs synced to the account (`user_tool_runs` migration).
- **Exit:** a complete reserving analysis can be done from a pasted transaction listing by
  chaining tools, in the app and through an agent. The tools-eval arm shows a
  measured accuracy gain on Exam 5 / 7 numeric questions.

### Phase 3 — Breadth
- Expected Emergence; Risk Adjustment (Cost of Capital, Confidence Level).
- Retrospective Premium, Insurance Charge, Experience Mod; Copula Aggregation, Capital
  Allocation, MCT Ratio (factors transcribed).
- GLM Relativities, Linear Regression, with Open in workspace for anything beyond them.
- Life contingencies, once the SOA life exams leave `development` and the tables are
  transcribed.

### Phase 4 — Workflows and distribution
- **Analyses**: chained, saved, re-runnable chains of tools (§6.5), with the side-by-side
  comparison view, and an `analysis` envelope agents can run as one call.
- Cowork population (§10).
- `.xlsx` with **live formulas** where a method is spreadsheet-native (chain ladder, BF,
  indication), so the workpaper recalculates in Excel. That's an extension of `lib/xlsx.ts`
  to write `<f>` cells.
- Distribution of the engine outside the app: an npm package of `lib/tools/` and a thin
  Python client over the HTTP API (§14). Connector-directory listings.

---

## 12. Success metrics

| Metric | Why |
|---|---|
| **Fixture coverage**: % of tools with a passing published fixture (target 100% before a tool leaves Preview) | R6, the trust gate |
| **Bank questions reproduced** by a tool | Breadth of verified correctness, and the size of the eval set |
| **Agent accuracy uplift** (tools-eval, with vs. without) | The core claim: agents are better with these tools |
| **Invalid-input rate on agent calls** | How usable the schemas, coercion and errors are for models |
| **Time to first result**: seconds from opening a card to its first computed answer | Whether the cards are as easy as R10 intends |
| **Send to… use** | Whether discrete tools chain as easily as one big tool would have been |
| **Runs per surface** (UI / MCP / HTTP) and **exports per run** | Adoption by humans vs. agents; whether outputs reach real workpapers |
| **Judgments surfaced vs. defaults left in place** | Whether R3 works: are people and agents making selections? |
| **Study → Tools and Tools → Study clicks** | Whether the section strengthens the learning product |
| **Assumption cells picked vs typed** (§6.6) | Whether the column menu and stepper replace the keyboard; counted per tool, never with a value |
| **Searches that open a tool**, and searches with no result | Whether the search bar finds tools by the words people use; a no-result query is a missing `aka` or a missing tool |
| **Data Source runs sent on** | Whether the datasets feed real chains, or are only browsed |

---

## 13. Risks and mitigations

- **A wrong number.** Mitigated by R6 fixtures, property tests, the parity test, the trace on
  every result, and "Tested against" shown only when CI proves it.
- **Method variants.** Sources differ: medial averages, tail conventions, the Cape Cod used-up
  premium, the exam's rounding vs. a practitioner's. Every variant is an explicit option
  named after its source, never a silent choice, and the trace states which one ran.
- **Agents presenting computation as opinion.** Mitigated by `judgments` with
  `default: true`, the skill's rules, and the prompts that stop for human selection. Every
  envelope says it's a calculation for review.
- **Confidential data.** Browser compute, stateless endpoints, no payload logging, and
  opt-in saving (R7). This is stated plainly on the page and in the connector's docs.
- **Licensing of parameter tables** (mortality tables, NCCI and Swiss Re curves, OSFI
  factors). Transcribe only tables published for free use, with source and date. Anything
  else is a user-supplied input.
- **Catalogue sprawl** (eighty small tools, half-built). Phase gates, R6 before Preview
  exits, and the shared kinds, `numeric.ts` and the one `ToolCard`, so each new tool is a
  spec and a method, not a page.
- **Too many small tools to find, or to chain by hand.** The catalogue and `list_tools`
  search the question each tool answers. Send to… pre-fills the next tool. Analyses save a
  chain. The metrics for Send to… use and time to first result say whether it's working.
- **The card growing.** Every request to add a field or a panel to a card is pressure against
  R10. The rule from the simulator applies: a change that adds a row takes one away, and the
  e2e phone-size test fails otherwise.
- **Tool bloat in model context.** Progressive disclosure (`list` → `describe` → `run`)
  instead of eighty MCP tools.
- **A stale or unlicensed dataset.** Every dataset carries its edition and the date it was
  read on the card, and none ships before its terms are confirmed (§14). The run's input hash
  includes the edition, so an old run is reproducible after a refresh.
- **A misleading figure.** A figure can only draw what its tool computed (R11), with axes from
  zero where a bar's length is the point, and the test in §9.3 checks every plotted value.
- **Function packaging** (§8.2). Resolved in the Phase 0 spike, with the committed-bundle
  fallback.
- **Maintenance across three surfaces.** There's only one implementation. The surfaces are
  generated from the spec, and the parity test fails the build if they drift.

---

## 14. Open decisions (the product owner's call)

1. ~~**Mode or section?**~~ Decided: a page in the sidebar, in Study mode (§6.1).
2. **Access and pricing.** Recommended: every calculator free and signed-out (it's public
   method maths, it's the SEO and connector story, and an agent needs no account), with
   **Pro** for synced runs, Analyses, Cowork population and, later, higher API limits.
3. **MCP shape.** Progressive `list/describe/run` (recommended) or a handful of the most-used
   tools promoted to first-class MCP tools. The second suits clients that don't follow a
   describe step well. The eval (§9.4) can decide it with data.
4. **API keys.** Keep the HTTP API keyless and rate-limited, or issue keys (needed for
   batch use and for anything that ever stores state)?
5. **Life contingencies timing.** Build alongside the SOA life exams' content, or ahead of
   it for practitioners?
6. **Dataset terms.** Before they ship (§4.11): may the SOA's exam tables (the Standard
   Ultimate Life Table and the Illustrative Life Table) and its Mortality and Other Rate Tables
   be redistributed as data, or only linked? Do the Bank of Canada's terms and the CAS Loss
   Reserving Database's cover redistribution with attribution? Until each is confirmed in
   writing or by the publisher's published terms, that dataset isn't bundled.
7. **Dataset refresh.** A scheduled workflow opening a PR for each new edition (recommended,
   like the validate sweep), or refreshed by hand when someone notices?
8. **Open-sourcing the engine.** Publish `lib/tools/` as a package? It strengthens the
   "checkable, not black-box" story and invites review. It also makes the engine a public
   artifact to maintain.

---

## 15. Immediate next steps

0. **The rest of V2 (§16.1, *Not built*)**: the Search page's Tools pill, block selection and
   undo in the grid, From a saved run, and the datasets waiting on §14's terms (the SOA's exam
   tables, the CAS triangles, the Bank of Canada's curves). A scheduled refresh of the datasets
   (§14, decision 7) is the other open piece.
1. **Finish Phase 1's tools (§11).** One tool is left, **Tail Factor**, waiting on a source
   that prints a fitted tail to check it against (R6): Friedland's Chapter 7 discusses the
   curves but its exhibits select the tail by judgment. Two parts of built tools are left too:
   the callable bond's yield-to-worst (SOA FM sample questions 41, 136 and 292 would check it),
   and Annuity solving for whichever of PV, payment, *n* or *i* is unknown.
2. The Phase 1 workflow pieces: the MCP prompts `reserve_analysis` / `rate_indication` /
   `check_my_work`, the `%%tool%%` marker on concept pages and the concept-menu row, saved runs,
   and the OpenAPI export (§7.2).
3. Map more bank questions to tools (§9.2) — now 46 — toward the 50 Phase 1's exit asks for,
   and give the question explanations a **Work it in a tool** link. Exam 5's own past papers are
   the richest seam left.
4. The agent eval (§9.4): with 32 checked tools and their questions, the eval set exists.

## 16. What's built (2026-10-10)

**Forty-six calculators and five Data Sources**, each in its own file under
`quiz/src/lib/tools/<area>/` (Classical ULAE and Kittel ULAE share `reserving/ulae.ts`), every
calculator but Frequency × Severity Trend (§16.2) and Reconcile (§16.4) reproducing a published
worked example or exam question in CI (§17):

| Area | Tools |
|---|---|
| Data Sources (V2, §16.1) | Life Table, Price Index, Yield Curve — these read published tables rather than compute, so they carry no "Tested against" mark |
| Reserving | Triangle from Claim Listing (§16.4), Ratio Triangle, Case Adequacy Adjustment and Settlement Rate Adjustment (§16.5), Age-to-Age Factors, Development to Ultimate, Chain Ladder, Expected Claims, Bornhuetter-Ferguson, Benktander, Cape Cod, Frequency-Severity, Case Outstanding Development, Classical ULAE and Kittel ULAE (§16.5), Expected Emergence (§16.4) |
| Ratemaking | Earned Premium, On-Level Factors, Trend Fit, Frequency × Severity Trend, Trend Factor, Two-Step Loss Trend, Expense Ratios, Permissible Loss Ratio, Loss Ratio Method, Pure Premium Method, Credibility Weighting (§16.5) |
| Loss distributions | Distribution, Limited Expected Value, Expected Payment |
| Credibility | Full Credibility Standard, Partial Credibility, Bühlmann Credibility |
| Financial mathematics | Interest Converter, Annuity, Present Value, Internal Rate of Return, Loan Schedule, Bond Price, Bond Yield, Bond Amortization, Duration & Convexity, Redington Immunization |
| General | Reconcile (§16.4). **Column Arithmetic** (2026-12-28): adds, subtracts, multiplies or divides two columns row by row, or takes A ÷ B − 1, and does the same to the columns' totals. Checked against Werner & Modlin's exhibit A-21 (each expense type's three-year ratio). It is the arithmetic a workflow needs between two calculators; it is not the Formula tool, which is still held (`workflows-redesign.md`, W2) |

Where the build departs from the §4 catalogue, it is to keep a tool to one job (R9) or to what a
source can check:
- **Bond Price ↔ Yield** is two tools, Bond Price and Bond Yield: one card with both a yield and
  a price input would carry eight scalar inputs. Callable bonds wait (§15).
- **Earned Premium** takes policies with their effective dates, as Werner & Modlin's Chapter 4
  examples do, and aggregates by calendar or policy year as of a year end.
- **Trend Factor** is the one-step trend from an accident or policy year's average accident date
  to the future one; **Two-Step Loss Trend** is its own tool (§16.2), since the two trends and the
  latest data point would take Trend Factor past six inputs.
- **Limited Expected Value** and **Expected Payment** run seven loss models in closed form
  (`distributions/lossModels.ts`: exponential, uniform, Pareto, single-parameter Pareto, gamma,
  lognormal, Weibull), each tested against ∫ S(x) dx. Coinsurance multiplies both expected
  payments, so it is said in the field's description rather than added as a seventh input.
- **Distribution** is the simulators' catalogue (`lib/distributions.ts`), its parameters drawn
  only for the family chosen (`showWhen`); R9's six-input rule counts what a card draws at once.

**The engine** (`quiz/src/lib/tools/`): `types.ts` (the spec and the result envelope),
`input.ts` (lenient in, strict out: `"5%"`, `"$1,200"`, a bare matrix for a triangle, rows as
objects or arrays; errors that name the field and the fix), `hash.ts` (a synchronous SHA-256 of
the canonical input), `run.ts` (the envelope: judgments marked `default` when the caller left
them out), `schema.ts` (the JSON Schema an agent reads), `share.ts` (`#input=` run links),
`registry.ts`. Relative imports only. Tested in `tools.test.ts`, including the registry's R9
rules (one question, at most six scalar inputs, at most three tiles, every handoff accepted by
its target).

**One engine for the connector (§8.2).** The spike's answer was the fallback: the bundle is
committed. `npm run tools:bundle` writes `quiz/api/_tools/engine.js` with esbuild (pinned as a
dev dependency), and `lib/tools/bundle.test.ts` rebuilds it and fails when the committed copy
differs, then runs every tool through both engines and requires byte-identical results (R1).

**The connector** (`quiz/api/_mcp/server.js`): `list_tools`, `describe_tool`, `run_tool`, the
server instructions' line on using them, and the skill's "Calculations" section. The three are
`standalone`: they answer even when the knowledge base can't be loaded, with the method's
pages unlinked. `run_tool` returns the envelope with `input_hash`, the method's concept pages
(URL and fact check) and an `app_url` that opens the same run.

**The app**: the sidebar row, `/tools` (catalogue: practice areas as `ListPanel`s, each row the
tool's question) and `/tools/:slug` (the card alone), `pages/Tools.tsx`, lazy. The card is
`components/tools/ToolCard.tsx` with `ToolGrid.tsx` (the editable table whose computed columns
sit beside the inputs; the triangle with its cumulative ↔ incremental switch; Excel paste
into both) and `ToolMenu.tsx` (copy link, copy for AI, copy JSON, `.xlsx` via
`lib/toolExport.ts`, Send to…). Pure helpers are `lib/toolDraft.ts`. The title opens the
method's concept pages in the concept popup, loading the wiki bundle on that first tap.
`e2e/tools.spec.ts` covers the sidebar, a live recompute, an error kept to one line, Send to…,
a run link and the phone fit.

**Not built yet**, from §3–§11 (V2 is built, apart from what §16.1 lists): the six Phase 1 tools and pieces in §15; the agent eval (§9.4);
`POST /api/tools/{id}` and the OpenAPI export (§7.2); saved runs and Analyses (§6.5, §8.5);
analytics events (§8.6); the notation and working as KaTeX rather than plain text.

**The card's new shapes.** A tool may take several grids: Ratio Triangle's two triangles, each
named, or On-Level Factors' rate changes beside the factors they produce. A `date` field (an
effective date) is the browser's date picker over an ISO date; `lib/tools/dates.ts` reads the
texts' `01/01/17` too, and measures time in months as Werner & Modlin do. A number field may
set `sliderMin` where its valid range starts far below where values live (a year, a mean).

### 16.1 V2, built (2026-10-10)

The four changes of §18, as built. Where the build departs from §4.11, §6.2, §6.6 or §6.7, it says so.

**Search (§6.2).** `components/tools/ToolsSearchBar.tsx`, built from the `FloatingSearchBar`
parts: on the catalogue the page itself is the result list, its query and practice-area pill in
the URL (`?q=…&area=…`); on a tool's page a query opens a dropdown of tools over the card, and the
strip under it carries the back control (`useBack`, so it returns to the page left). `/tools` is in
`lib/mobileNavHost.ts`, so the app header row is gone there. A tool is found by
`toolSearchText` (`lib/tools/registry.ts`): its name, a new `aka` field of short names ("BF",
"LDF", "YTM"), its question, its concept pages and its area — ranked by `searchBy`
(`lib/toolSearch.ts`), and the connector's `list_tools` matches the same words. Catalogue rows
let the question wrap to two lines (`ListRow`'s new `subtitleLines`).

**The grid (§6.3).** The origin column is pinned at the left and the **first** computed column at
the right: pinning every computed column, as first tried, left a phone one input column. Cells
print as their column does once they lose focus (`formatCell`), and input-column totals print the
same way.

**Picking assumptions (§6.6)**, in `lib/toolColumns.ts` (pure, tested) and
`components/tools/ToolGrid.tsx`:
- A number column's header opens a panel under the grid: **From** the tool that produces it
  (`COLUMN_SOURCES`: CDFs from Development to Ultimate by position, expected claims from Expected
  Claims by origin, latest values from Age-to-Age Factors' diagonal, selected factors from its
  averages), **Every row** and **Scale by** (`×1.05`, `+5%`, `+100`). A scalar has the same
  **From** as a button beside its value (`SCALAR_SOURCES`: a trend from Trend Fit or Price Index,
  expense provisions from Expense Ratios, an ELR from Cape Cod, a rate from Yield Curve). Either
  opens `components/tools/SourceSheet.tsx`: the source tool's own card, filled from this one where
  it can be, and **Use these**.
- Every number field reads arithmetic (`readNumber` → `evaluateArithmetic` in
  `lib/tools/input.ts`, a recursive-descent reader, never `eval`), so an agent can send it too.
  The cell keeps the result once it loses focus.
- Enter and ↓ move down a column, ↑ up, ⌘/Ctrl+D fills from the cell above.
- On a touch screen a number cell opens the **stepper** (no keyboard): the value, − and + at the
  column's step (`stepFor`), a slider centred on it (`sliderRange`), and ‹ › to the next row.
  Its **candidates** come from the session's last runs (`lib/toolRuns.ts`, sessionStorage):
  every distinct average of an interval's factors for a selected factor, the last CDFs for a CDF
  cell. With a mouse, a cell that has candidates shows them as chips under the grid.
- Age-to-Age Factors gains the **selection exhibit** (`components/tools/FactorSelection.tsx`):
  seven averages × every interval, each value the engine's own run; tap a value, or an average's
  name for every interval; the **Selected** row names each pick's source, or "default". Send to…
  carries the selections when there are any ("Send selections to Development to Ultimate").

**Figures (§6.7).** `lib/toolFigures.ts` (pure, tested) and `components/tools/ToolFigure.tsx`,
for all thirty-five tools. Curves come from `sweep` — the same engine over a range of one input —
and `toolFigures.test.ts` checks every tool's default figure, that a reserve stacked on the latest
diagonal reaches the ultimate the tool computed, and that a run's point sits on its swept curve.
Draggable points: Distribution's *x*, Limited Expected Value's *u*, Expected Payment's
deductible, Partial and Bühlmann Credibility's claims and exposure, Bond Price's yield, Duration
& Convexity's and Redington's rate, and Life Table's age. The figure is 96 px tall, 72 px on a
card with five inputs on screen and 56 px with six, and the notation is one line on a phone (a tap
shows the rest), which keeps every scalar card on one 390 × 844 screen; the e2e test now checks
thirteen of them. Departures from §6.7's table: Earned Premium and On-Level Factors are stacked
bars (earned and unearned by year; each year's share of each rate level) rather than the
calendar of policy diagonals; Cape Cod outlines each year's used-up premium × the Cape Cod ELR;
Price Index joins its first and last values rather than drawing a growth curve, which would be a
formula of the figure's own (R11). The catalogue's rows lead with the figure in miniature.

**Data Sources (§4.11).** Built: Life Table, Price Index and Yield Curve, in `lib/tools/data/`,
the practice area `data` (since 2026-11-14 on the Data Sources page, not the catalogue); their datasets from
`scripts/dataset_extract.py` (tests: `scripts/test_datasets.py`) with a `Resources/Data/` page
each; the ⋯ menu names what a data tool reads, its edition, date read and licence; the
connector's instructions point an agent at them for published figures. `datasets.test.ts` holds
each dataset to its sha256s, licence and page.

**Not built yet**, from V2: the Search page's **Tools** pill and the hand-off to it from a search
with no result; block selection and undo in the grid; **From a run** (the saved runs it needs are
§8.5's); Loss Development Data, the SOA tables and the Bank of Canada curves (§14); Statistics
Canada's construction price indexes; a scheduled dataset refresh.

### 16.2 Trend review (2026-10-30)

Recalculating FSRA's private passenger auto loss trends with the tools (eight coverages, plus
frequency and severity) found the trend tools too thin for real work. What changed:

- **Batch runs.** `run_tool` takes `runs: [{label, input}]` beside a shared `input` and answers
  with one comparison table — a row per run, the columns the spec's `compare` names (else its
  tiles) — and each run short: summary, values, warnings, defaulted judgments, `app_url`
  (`runBatch` in `lib/tools/run.ts`, at most 50 runs; a run whose input can't be read carries an
  error and the rest still run). Fourteen `trend_fit` calls become one; a trend factor per
  accident year is one call. It is many runs of one tool, not a bigger tool (R9).
- **Diagnostics.** Trend Fit is a least-squares fit with its errors (`lib/tools/regression.ts`):
  the slope's standard error, a two-sided p-value and a 95% interval on Student's t, mapped
  through e^(m·b) − 1, beside R² and adjusted R². It warns on fewer than four residual degrees of
  freedom (a 3-point R² of 0.99999 means nothing), on R² under 0.5, on a trend whose interval
  spans zero, and on a **level shift nobody marked** — every place with three fitted points each
  side is tried with a step, and the best one is reported only if it still clears 5% after a
  Bonferroni allowance for the places tried. Werner's 16- and 20-point frequency fits (Appendix A)
  trip it, at 2012 Q3–Q4: the series does step down there.
- **Fitting options**, as a **Mark** column on the points rather than more scalar inputs (R9's
  six): `exclude` (a pandemic quarter, kept in its place in time), `start` / `end` (the window;
  *latest n* counts back from the end), `shift` (a level-shift parameter from that period on — a
  reform), `break` (the trend changes from that period on; the trend reported is the one after,
  the one before is in `values.trend_before`). **Seasons** (one level per period of the year) is a
  judgment for figures that aren't year-ending.
- **Two-Step Loss Trend** (`ratemaking.two_step_trend`): the past trend from the accident year's
  middle to the latest data point, then the future trend on to the future average accident date
  (Trend Factor's `to`, handed over by its hand-off). Tested against both Werner two-step
  exhibits, row by row. Accident years only: a policy year would need the term, a seventh input.
- **Frequency × Severity Trend** (`ratemaking.combined_trend`): (1 + t_f)(1 + t_s) − 1, and
  optionally its gap to a direct pure premium fit, warning beyond one point. It is an identity, and
  no source prints the product as such: Werner's Loss Trend - 1 fits frequency, severity and pure
  premium separately, from points rounded to four figures, so their fits disagree by up to 0.1
  point (4 quarters: 1.81% combined, 1.9% direct). It therefore carries no "Tested against" mark
  yet; a test holds it to the direct fit on unrounded data instead.

### 16.3 Ease-of-use review (2026-10-30)

A review of every card at phone width, starting from Ratio Triangle, found the tools hard to pick
up cold: nothing said what a card was for, nothing said which cells could be typed into, and a
reader's own figures were easy to lose. What changed (`ToolCard.tsx`, `ToolGrid.tsx`,
`ToolFigure.tsx`; the pure halves in `lib/toolDraft.ts`):

- **The card says what it's for.** The question the tool answers, which only the ⋯ menu used to
  show, is under the title (`Lead`). The title carries a book icon, so a reader can see it opens
  the method, and the ⋯ menu gains *Read about the method*.
- **Inputs look like inputs.** A cell that takes typing is drawn as a well (recessed and ringed),
  and a computed cell is shaded and bold. Ratio Triangle's two input triangles and its result
  used to be three identical tables. A scalar's value box is drawn as a field too.
- **Inputs are named against the notation.** A grid input carries the notation's symbol
  ("A — Numerator", "B — Denominator"). A result table drawn under its input grids is named
  (`spec.resultLabel`, "Ratios, A / B") so it isn't read as a third input.
- **Tiles say their whole label.** A tile label wraps to two lines instead of being cut off
  ("e40 Life exp…", "ELR Cape Co…"). A barred symbol is drawn with a rule over the letter
  (`Sym`): fonts that set the combining macron badly showed "R̄" as a second "R".
- **Getting data in.** Every grid ends in one row of moves: − / + for its rows (a triangle's
  origins and ages), **Paste**, which reads a whole block from the clipboard in one tap, and
  **Clear**, which empties every cell and keeps the shape. A pasted block laid out with its ages
  across the top and origins down the side replaces the whole triangle, labels included
  (`pastedTriangle`); a table drops a leading header row (`withoutHeader`). Triangle cells now
  print and take arithmetic the way table cells do (`1,000`), and Enter and the arrow keys move
  between them. The per-row × column went (it took the width the answer column needed, and on
  Trend Fit it read as part of *Mark*), and a column of fixed words shows them faintly when
  empty (`TableColumn.placeholder`: Mark's "exclude…").
- **Factors read down their decimal points**: 1.000 over 1.030 over 1.6995 (`formatCell`). A
  cell still keeps every digit typed, and shows them when focused.
- **Nothing is lost by accident.** The tool page keeps the reader's inputs on this device between
  visits (`persist`, `draftToStore` / `draftFromStore`, localStorage, R7). A run link still opens
  its own run. **Reset** goes back to the example and offers **Undo** for eight seconds.
- **Problems are said where they are.** An input the engine refuses is ringed, with the
  message under it (`ToolInputError.field`), instead of in a line at the top of the card.
- **Sources say what they do.** A scalar's way in from another tool was a bare ↓ icon, which read
  as "download", and Trend Factor's three of them squeezed its label onto three lines. It's now
  one **From…** pill, which opens a choice when there are several sources.
- **Figures say what they show.** Ratio Triangle's heat triangle has its origins and ages, and
  each cell's ratio where there's room. Every bar chart with more than one kind of mark has a
  legend (Latest / IBNR / Used-up premium × ELR).

R10 still holds: every scalar card fits a 390 × 844 screen (the e2e check). Each card section's
gap is 2.5 rather than 3 on a phone, a figure is shorter on a card with four or more inputs, and
the question and notation are one line each until tapped.

### 16.4 Three tools for the work around a method (2026-12-28)

The first of the tools an analyst needs before and after the methods (roadmap A20):

- **Triangle from Claim Listing** (`reserving.claim_triangle`, §4.1): a listing with one row for
  each claim at each date it was evaluated or paid (claim, accident date, report date, the row's
  date, paid since the claim's previous row, case outstanding at the row's date) becomes one
  triangle: cumulative paid, case outstanding, reported claims or reported counts. Accident years
  down; the valuation date is the latest diagonal, each earlier one the same day a year before,
  and an age is the months from the start of the accident year. A claim is in a cell only once it
  is reported (its report date, or its first row's date when it has none), as Friedland builds
  his. A blank case outstanding keeps the previous row's. The data checks are warnings, never
  corrections: a report date before the accident date, a row before the accident date, a negative
  amount, rows and claims after the valuation date, a valuation that isn't a month-end. A claim
  with two accident dates is an error. It hands its triangle to Age-to-Age Factors. Not built:
  report-year and policy-year origins, quarterly origins, and closed and open counts (a listing
  doesn't say when a claim closed).
- **Expected Emergence** (`reserving.expected_emergence`, §4.2): Friedland's monitoring test.
  Expected = (ultimate − claims at start) ÷ (1 − % at start) × (% at end − % at start), by
  origin, beside the actual emergence where the claims at the end are given. Reported or paid.
  An origin 100% developed at the start expects nothing, with a warning when its ultimate and its
  claims differ. The percentages were typed (1 / CDF) until §16.5, which reads them off
  Development to Ultimate.
- **Reconcile** (`general.reconcile`): each figure against its control total, less what is
  already explained; an item ties when what is left is within the tolerance, a share of the
  control and a judgment that defaults to 0. Every item that doesn't tie is a warning. It sits in
  **General**, beside Column Arithmetic. It reproduces
  the worked example on the vault's Data Reconciliation page and has **no published check**: no
  source in the vault prints a reconciliation exhibit, so it carries no "Tested against" mark.

### 16.5 Seven more tools, and Expected Emergence's percentages (2026-12-29)

The second batch of roadmap A20. Each tool is one question and one method, and each is held to a
Friedland or Werner & Modlin exhibit in CI (§17).

- **Frequency-Severity** (`reserving.frequency_severity`, Friedland Ch. 11): ultimate claims =
  ultimate counts × ultimate severity by origin, and IBNR where reported claims are given. The
  counts and severities are inputs: projecting each is Age-to-Age Factors' and Chain Ladder's
  job, and trending a severity is Trend Factor's, so the tool has no trend input.
- **Case Outstanding Development** (`reserving.case_outstanding_development`, Ch. 12, Approach
  #1, Wiser's): from a case outstanding triangle and a cumulative paid triangle, the ratios of
  incremental paid to the previous case outstanding and of case outstanding to the previous case
  outstanding, each averaged over the latest n origins (a judgment; 0 is all), then run out to
  the last age, where a ratio to ultimate (a judgment, default 1) closes the case outstanding.
  Friedland projects on ratios rounded to three decimals, so *Ratios* offers Unrounded or 3
  decimals. Not built: a ratio selected age by age, and Approach #2 (the self-insurer's, Exhibit
  III), which needs industry development factors.
- **Case Adequacy Adjustment** (`reserving.case_adequacy_adjustment`, Ch. 13, the first
  Berquist-Sherman adjustment): the latest diagonal's average case outstanding, taken back one
  origin step at a time at an annual severity trend (a judgment), times open counts, plus paid
  claims. It gives the adjusted reported claim triangle and hands it to Age-to-Age Factors. The
  trend is per origin step, so origins are annual.
- **Settlement Rate Adjustment** (`reserving.settlement_rate_adjustment`, Ch. 13, the second):
  the latest diagonal's disposal rates times each origin's ultimate counts give the adjusted
  closed counts; adjusted paid claims are read at those counts off an exponential curve through
  the two points of paid against closed counts on either side (the nearest pair, where the count
  is outside them). It gives the adjusted paid triangle and hands it to Age-to-Age Factors. The
  ultimate counts are an input.
- **Classical ULAE** and **Kittel ULAE** (`reserving.ulae_classical`, `reserving.ulae_kittel`,
  Ch. 17; one file, `reserving/ulae.ts`): the ratio of paid ULAE to paid claims, or to the
  average of paid and reported claims, by year and over all years; the selected ratio is a
  judgment (0 takes the all-year ratio). Unpaid ULAE = ratio × [(1 − share spent opening) × case
  outstanding + IBNR], with the share a judgment (default 50%) and the IBNR taken whole or as
  pure IBNR with the rest treated as case. Not built: Mango-Allen (Exhibit III) and
  Conger-Nolibos.
- **Credibility Weighting** (`ratemaking.credibility_weighting`, Werner & Modlin Ch. 12): Z ×
  indication + (1 − Z) × complement, for rate changes or amounts. Z and the complement are
  judgments. Partial Credibility hands it Z. It sits in Ratemaking, where the indication is.
- **Expected Emergence** now takes its two percentages from Development to Ultimate: a *Use in*
  hand-off, and a **From** source on each of the two columns (`percentsAt` in
  `reserving/handoffs.ts`, `COLUMN_SOURCES` in `lib/toolColumns.ts`), so a workflow can fill
  them too. By position, as the CDFs are laid over a method: the latest origin starts at the
  first age's percentage and ends at the second's, and an origin past the last age stays at the
  last percentage. The period is therefore one age long. A period of another length (a quarter
  on annual ages) still needs the percentages typed, since no tool interpolates a pattern.

## 17. Tested against (R6)

Every calculator but Frequency × Severity Trend (§16.2) and Reconcile (§16.4) reproduces
published work in CI: 895 printed values (`CHECKS`, counted 2026-12-29), most of them from the
two Exam 5 texts, and the published exam questions of `QUESTION_CHECKS`. One pair of lists — `CHECKS` in
`quiz/src/lib/tools/checks.ts` and `QUESTION_CHECKS` in `questionChecks.ts` — is both what
`checks.test.ts` runs and what the card's ⋯ menu, the catalogue's tick and the connector's
`tested_against` say, so a tool can only claim a check that passes.

**Published documents (§9.1).** `scripts/tool_fixtures.py` reads the exhibits off the CAS's free
copies of Friedland and Werner & Modlin, mechanically, with no model retyping a number: the same
rule as the question pipeline. It refuses a PDF whose sha256 isn't the printing it was written
for, and records each exhibit's PDF page and printed page. Even an appendix's assumptions — the
policy term, the effective date, how long rates are in effect — are read off its first page by a
pattern, not typed. The output is `quiz/src/lib/tools/fixtures/*.json`, committed;
`scripts/test_tool_fixtures.py` tests the parsers.

| Tool | Source | Held to |
|---|---|---|
| Ratio Triangle | Friedland (2010), Ch. 6, Tables 2, 3, 6, 8–10 | 56 ratios: paid-to-reported (Table 3 over Table 2) and closed-to-reported counts (Table 9 over Table 8) |
| Triangle from Claim Listing | Friedland (2010), Ch. 5, Tables 5, 8, 10, 11 and 12 | 40 cells: the cumulative paid, case outstanding, reported claim and reported count triangles, each built from the 15-claim listing of Table 5 |
| Age-to-Age Factors | Ch. 7, Exhibit I, Sheet 1 | the 45 age-to-age factors, and all six rows of averages: simple, medial and volume-weighted over the latest 3 or 5, geometric over the latest 4 |
| Development to Ultimate | the same sheet, Part 4 | 10 CDFs and 10 percents reported, from the selected factors |
| Chain Ladder | Ch. 7, Exhibit I, Sheet 3 | 20 ultimates, reported and paid |
| Expected Claims | Ch. 8, Exhibit II, Sheet 1 | 10 expected claims, at each year's own ELR |
| Bornhuetter-Ferguson | Ch. 9, Exhibit I, Sheet 1 | 60 values: percent unreported, expected unreported and ultimate, reported and paid |
| Benktander | Ch. 9, Exhibits III and V | 60 ultimates under the changing-conditions scenarios, from Exhibit III's expected claims |
| Cape Cod | Ch. 10, Exhibit I, Sheets 1–2 | the used-up premium, the 69.5% claim ratio, and 30 expected claims, IBNR and ultimates |
| Expected Emergence | Ch. 15, Exhibit IV, Sheet 3 | 34 values: each accident year's expected and actual emergence in 2008 and their difference, and the total expected. The printed total actual (407) is left out, because the origins' printed claims sum to 408 |
| Frequency-Severity | Ch. 11, Exhibit I, Sheets 7 and 8; Exhibit III, Sheet 10; Exhibit IV, Sheet 3 | 30 values: ultimate claims from the selected counts and severities, and Exhibit I's IBNR. Exhibit IV's 2008 ultimate is held within half a claim at the severity, because its counts are printed rounded |
| Case Outstanding Development | Ch. 12, Exhibit I, Sheets 2, 3 and 5 | 51 values: the latest-3 averages of both ratios, and each accident year's ultimate, IBNR and unpaid with their totals, on ratios rounded to three decimals as the exhibit's are. Exhibit II (an irregular triangle) and Exhibit III (Approach #2) are left out |
| Case Adequacy Adjustment | Ch. 13, Exhibit I, Sheet 6 | 72 cells: the adjusted average case outstanding and the adjusted reported claims, to the dollar |
| Settlement Rate Adjustment | Ch. 13, Exhibit II, Sheets 2, 4, 5 and 8 | 72 cells: the adjusted closed counts within one claim, and the adjusted paid claims with the rounding of the printed counts carried through. Sheet 7's fitted a and b are left out: the page prints them two-up and they are not read |
| Classical ULAE | Ch. 17, Exhibit I; Exhibit IV, Sheet 2 | 16 values: the yearly and all-year ratios and the unpaid ULAE, on total IBNR and on pure IBNR |
| Kittel ULAE | Ch. 17, Exhibit II; Exhibit IV, Sheet 2 | 27 values: the same, with the average of paid and reported claims under the ratio |
| Credibility Weighting | Werner & Modlin (2016), Appendices A-7, B-5, C-7 | the three credibility-weighted rows: −6.2% and 41.6% indicated changes and the $493.63 pure premium |
| Earned Premium | Werner & Modlin (2016), Ch. 4, Tables 4.7, 4.11, 4.13, 4.18–4.21 | 24 written and earned exposures, annual and six-month policies, calendar and policy year |
| On-Level Factors | Appendix A, Current Rate Level - 1 and - 2 | 35 shares of earned premium by rate level group, 5 average rate levels, 5 on-level factors |
| Trend Fit | Appendix A, Premium Trend - 1; Loss Trend - 1 | 24 exponential fits: average premium, frequency, severity and pure premium over 20, 16, 12, 8, 6 and 4 points |
| Trend Factor | Appendix A, Loss Trend - 5; Appendix B, Loss Trend - 3 | the projected trend periods (2.25 and 2.5 years) and factors |
| Two-Step Loss Trend | Appendix A, Loss Trend - 5; Appendix B, Loss Trend - 3 | every accident year's current trend period and factor, projected period and factor, and total: 50 values |
| Expense Ratios | Appendix A, Expense | each type's three-year ratio, fixed and variable share, and the 11.3% and 17.0% provisions |
| Permissible Loss Ratio | Appendices A-7, B-5, C-7 | the (variable) permissible loss ratio of each indication |
| Loss Ratio Method | Appendix A, LR Indication; Appendix C, LR Indication | the variable permissible loss ratio and indicated change, with and without a fixed provision |
| Pure Premium Method | Appendix B, PP Indication | the 81.2% permissible loss ratio and the $850.76 indicated rate |
| Full Credibility Standard | Werner & Modlin, Ch. 12, p. 218 | z and the 1,082-claim standard at p = 90%, k = 5% |
| Partial Credibility | Werner & Modlin, Ch. 12, p. 219; Appendices A-8, B-5, C-7 | Z for 100, 3,612, 683 and 283 claims |

Each value is compared at the precision the source prints: three decimals for factors, four for
rate levels, a tenth of a percent for percentages, a dollar or a cent for amounts. Where an
exhibit's own inputs are printed rounded, the tolerance carries that rounding through the
formula — ½(1 + q + q²) dollars for a Benktander ultimate, ½(1 + a/b)/b for a ratio of two
amounts in $000 — and the comment beside the check says so.

**Published questions (§9.2).** The official answer is never copied into a check: the test reads
the keyed option from the bank and requires the tool to land within its printed precision *and*
nearer it than any other option — or, for a CAS question answered by a range ("At least 21, but
less than 23"), inside the keyed range. Every input's printed form is quoted from the question's
stem, and the test finds each quote there. A check is a **chain** of runs, as a person or an agent
would work the question, and every tool in the chain counts it — which is how Interest Converter
and Annuity, which no question asks about alone, are checked.

| Tool | Questions |
|---|---|
| Present Value | SOA FM 26, 71, 82, 225, 245, 281 |
| Interest Converter | SOA FM 90, 291, 367, 370 (chained) |
| Annuity | SOA FM 334, 367 (chained) |
| Internal Rate of Return | SOA FM 291, 334, 370 (chained) |
| Loan Schedule | SOA FM 90, 190, 212, 232, 380 |
| Bond Price, Bond Yield, Bond Amortization | SOA FM 71; 213, 325; 7, 281 |
| Duration & Convexity, Redington Immunization | SOA FM 50, 101, 165, 183, 228, 372, 409, 429; 219 |
| Distribution | SOA P 66, 124, 158, 164, 327, 355, 390, 670 |
| Limited Expected Value, Expected Payment | SOA P 48, 50, 563; 337, 601, and CAS MAS-I Fall 2019 questions 1 and 23 |
| Bühlmann Credibility | CAS MAS-II Fall 2018 questions 4 and 5 |

**Conventions the checks surfaced**, now explicit options rather than silent choices (§13):
- *Latest n.* Friedland averages the latest 3 or 5 years, and the geometric mean over 4. Age-to-Age
  Factors' average is two judgments, the method and the latest years (0 for all), and Expected
  Claims takes an optional ELR per origin, as Friedland's Chapter 8 sets 75% and 65%.
- *Rounded CDFs.* Friedland rounds each CDF to three decimals, and takes percent reported and the
  ultimates from the rounded CDF: unrounded, 1/1.0508 is 95.2% where the book prints 95.1%.
  Development to Ultimate has a **CDFs: Unrounded / 3 decimals** choice. The Chain Ladder and B-F
  checks take the printed CDFs as inputs, as a reader working the exhibit would.
- *Rounded rate levels.* Werner & Modlin round each cumulative rate level to four decimals at
  every step of the product (1.0973 × 0.98 → 1.0754, and on to 1.1857 where unrounded gives
  1.1855), and the average level before dividing. On-Level Factors has a **Rate level indices:
  Unrounded / 4 decimals** choice, half-up as a spreadsheet's ROUND.
- *Percentages, not CDFs.* Friedland's changing-conditions scenarios are built from percentages
  unreported (1.0%, 23.0%), and his Benktander arithmetic uses them, so that check gives the
  CDF as 1 / (1 − the printed percentage). Exhibit V's reported claims under case strengthening
  develop on averages printed only rounded, both ways, so those two scenarios aren't held to the
  dollar; their paid claims are.
- *Fits of printed figures.* Appendix A's trend fits reproduce from the averages and frequencies
  the exhibit prints, not from the totals behind them (the 4-point premium fit is 1.95% from the
  totals, 1.947% from the printed averages, and the exhibit prints 1.9%).

## 18. V2 review (2026-10-10)

What the first build looks like on an iPhone, from two screenshots of the live site (the
Bornhuetter-Ferguson card and the catalogue), and what each finding changes in this plan.

**The BF card.**
- *The answer is off screen.* The grid is Origin · Latest · CDF · Expected · Ultimate. At phone
  width the input columns take the space and the computed Ultimate, the column the reader came
  for, is cut off at "1,", with no sign that the grid scrolls. → Pin the origin and result
  columns (§6.3).
- *Assumptions are typed digit by digit.* The CDFs (1, 1.03, 1.133, 1.6995) and expected claims
  are bare text cells. Nothing connects the CDF column to Development to Ultimate unless the
  reader started there and used Send to…, and a reader who opened BF first has no way back. →
  The column-header menu, From a tool, the stepper and its candidates (§6.6).
- *Numbers print three ways.* Inputs are raw (`1700`), the totals have two decimals
  (`6,650.00`), the tiles have two decimals (`7,734.52`). → Inputs formatted on blur, each total
  at its column's precision (§6.3).
- *Nothing to look at.* Tiles, then a table, then a toggle: no picture of how much of each year's
  ultimate is IBNR, which is the BF method's whole idea. → A figure on every card (§6.7).
- *What works.* The answer leads, the formula sits under the title, the card is live with no Run
  button, and the Reported / Paid choice is one segmented control. All of that stays.

**The catalogue.**
- *Every row has the same icon.* Each tool takes its practice area's icon, so the reserving
  list is a column of identical bank buildings, and the rows are told apart only by their names.
  → Each row leads with its figure in miniature (§6.7).
- *The questions are cut off.* "How does one triangle compare…", "What's the Bornhuetter-Fergus…":
  the one line that says what a tool is for is the line that gets truncated. → Let the subtitle
  wrap to two lines (a two-line clamp as an option on `ListRow`, which truncates to one today); the search makes the question findable
  as well as readable.
- *No search.* Thirty-two tools on one long page, and no way to type "BF" or "trend". Every other
  tab has a search bar. → §6.2.
- *The app header.* The hamburger and wordmark sit in a row of their own above the page title,
  where every page with a search bar carries the hamburger on the bar's line instead. → `/tools`
  joins `mobileNavHost.ts` with the search bar (§6.2).

**And one gap that isn't on screen.** Every tool asks for data the reader has to bring. A student
with no triangle of their own, or an analyst wanting the latest medical CPI, leaves the app to get
it. → Data Sources (§4.11).

The changes are planned as **V2**, ahead of Phase 2 (§11).

---

## 19. The tool template (2026-11-09)

A redesign of the tool page, worked out over three rounds of mock-ups and built first on five
tools so it could be checked on a phone before the other tools moved over (**every tool's page
draws it since 2026-11-09**; see the end of this section). The five were: **Bornhuetter-Ferguson** (a grid), **Permissible Loss Ratio**
(three inputs, one a published figure), **Bond Price** (six inputs), and two test tools,
**Limited Expected Value** (a choice that changes which inputs exist) and **Age-to-Age Factors**
(a triangle with its selection exhibit). Every other tool still draws `ToolCard`; both run one
hook, `components/tools/useToolCard.ts`, so moving a tool changes how it looks and nothing it
computes. The workflow board's embedded cards stay `ToolCard`. The **Assumptions Bank** shelf
(`/tools/assumptions`, since 2026-11-14 `/data-sources/assumptions`) takes the same shape. The catalogue (`/tools`) is next, after the template.

**The page** (`components/tools/ToolTemplate.tsx`), top to bottom:

- **The answer card**: the info popup's banner (style guide §7.2c), tinted in the tool's exam
  (below). The exam's logo, the area and the reading ("Reserving · Friedland, Ch. 9"), the name
  (which opens the method), then the answer as one big figure with the rest beside it, and the
  live figure (§6.7) inside the card. Reset and the ⋯ menu sit at its corner. The question the
  tool answers is not repeated under the name: it is in the menu and the page's description.
- **The answer stays on screen.** Once the card scrolls under the search bar, the first figure
  rides in the title strip at the right (`PinnedPill` in `pages/Tools.tsx`, through
  `ToolsSearchBar`'s `pinned`). That replaces R10's "fits a phone without scrolling" for template
  tools, which a six-input tool can't keep with a slider per row.
- **Your judgments first** (`inputGroups`): the inputs flagged `judgment` (R3), in their own
  group above the rest.
- **The grid** is numbered as a published exhibit: every column but the origin, inputs then
  computed (`columnNumbers`), and each computed column carrying a `formula` (on `TableColumn`,
  written in `{key}`s) printed under the grid in those numbers, `(4) = (1) + (5)`. Each input
  column carries its source tag under its name.
- **Input rows**: label, value pill, source tag. A tool with **three scalar inputs or fewer**
  keeps a slider on every row (`INLINE_SLIDER_LIMIT`); past that, a row is one line and opens the
  edit sheet, which has the slider. A short choice is a segmented control in its row; a long one
  opens a sheet of options.
- **The edit sheet** (`components/tools/ValueSheet.tsx`), opened by a value pill: the slider,
  the published figures the bank holds for the field, the tools it can be taken from, the reader's
  own value typed on **the app's own keypad** (so the phone's keyboard never covers the sheet;
  `pressKey` / `keypadValue`), and the way back to the default. A field with none of the first
  two gets just the slider and the keypad.
- Then the working (one fold, the notation at its head), where the result can go next, Download
  .xlsx, and one line of fine print: what it was tested against.

**Where a value came from** — the source tag on every input (`components/tools/SourceTag.tsx`,
`scalarSource` / `columnSource`): **Default** (still the example's value: the draft holds every
non-judgment input from the start, so "in the draft" is not the test, `touched` is), **Yours**,
**Published** (the document and locator, plus *Not fact checked* in amber until it is), and
**Linked** (taken from another tool, for as long as the input still holds what that tool gave
it — an `Origin` is remembered with its value, so no edit has to clear it). Colour belongs to the
exam, so a tag is told by its mark and its words.

**A tool's colour** is the **earliest exam whose syllabus teaches its method** (`lib/toolExam.ts`):
the exam pages whose learning objectives link any of `spec.method.concepts`, and of those the one
lowest on the ladder, read off the exam hues themselves. Both bodies' ladders count, so a method
the SOA's FAM teaches before CAS Exam 5 takes FAM's colour (Bornhuetter-Ferguson, Loss Ratio
Method). A bank set takes the exam whose Source Material lists its document (OSFI's MCT → Exam 6);
one on no syllabus is neutral. `toolExam.test.ts` pins the template tools' exams against the vault.

**The Assumptions Bank shelf**: each document is a banner (its exam's tint, the publisher over
the title, "N of M figures read" and the effective date), its figures as rows (value, locator, how
many tools take it), the Fact Check badge and the source links under it. A figure a tool takes
opens **Use in…**, a sheet of those tools, each with its exam's logo.

**Every tool, simplified (2026-11-09).** After template v2 every tool page moved to the template,
in variation A of the simplified card (`docs/tool-template-v2.md` §8.1): sliders in place (a row
opens its own past three inputs), the keypad only from the number, tools that can supply a value
offered on that value as alternatives, and less text on the answer card. `ToolCard` remains for
the embedded cards (a workflow step, a source sheet).

**Template v2, built 2026-11-09.** A phone review of this template led to a second pass on
navigation and connection, `docs/tool-template-v2.md` (mock-ups in
`docs/tool-template-v2-mockups.html`; §8 there records what was built). What changed from the
description above:

- **No exam logo** on the answer card or the shelf; the tint stays.
- **One colour per quantity**: a split's segments carry their symbol and value inside the bar
  ("F 11.028"), each quantity on a fixed step of the exam's hue (`QUANTITY_STEPS` in
  `lib/toolFigures.ts`), and the input it is wears the same swatch on its row.
- **A breadcrumb** (`Tools › Ratemaking › Permissible Loss Ratio`) replaces the back arrow.
- **Takes from** above the answer card and **Gives to** below the inputs, read off `spec.next`
  both ways (`takesFrom` / `givesTo` in `lib/toolTemplate.ts`). Gives to lists what each tool
  would receive; following it opens the run with `?from=<sender>`, and the carried values arrive
  **linked**.
- **Inputs in the formula's order** at three or fewer; past three, judgments still lead.
- **One "from" chip** on a judgment and on any changed input; rows at their default share "All ●
  Default". A published figure or a link opens its explanation **in place**, in two levels.
- **The edit sheet**: slider, *Take from a tool* (with this session's result), *Published* (and
  figures the document holds that the bank hasn't entered, listed but not selectable), *Your own*.
- **The bank** carries each figure's basis, meaning and, for a figure that matches an answer, the
  tool it fits (`docs/assumptions-bank.md` §4.1).
- **Trend Factor** and **Expense Ratios** moved to the template.

**Template v3, the Ledger (2026-11-09).** After a full phone review (`docs/tools-ux-review.md`)
the maintainer chose the *Ledger* direction: `docs/tool-template-v3.md`. Every tool page now draws
its number rows as one line (the slider opens on a tap, at any count), choices first, provenance
only for a value that isn't the default, a scale on its figure, and grids that count their hidden
columns and name the columns a formula cites; a Data Source asks its question before it answers.
Bond Price solves for any of its unknowns (`ToolSpec.solveFor`), Bornhuetter-Ferguson shows the
reserving chain, Insurer Return sets capital against the minimum, and the catalogue leads with
area chips and the tools used last.

**Template v4, the simplified page (2026-12-19).** `docs/tool-template-v4.md`: a tool's page is its
answer, one picture and its inputs, with **Use in** rows for the tools that take its result and
Practice at the foot. The method, the working, what it was tested against, its chain and the copy
and download actions are in the More sheet. The ◆ marks, the Solve for strip (now *Solve for this
instead* on an open row) and the Data Sources' question-first order went with it, and Trend Fit
reads its points a year from the period labels (1.2.0).

## 20. Clips: a figure or a table taken off any page (2026-12-19)

The clipping tool lets a reader take what a tool needs straight off the page it is printed on: an
exhibit in a PDF, a triangle in a concept's worked example, a rate in a sentence. It is open to the
same accounts as Tools (`useToolsAccess`).

**Starting a clip.** The scissors in the PDF reader's header, **Clip** in the profile menu, or
Ctrl/⌘ Shift X on any page. The screen dims and the reader drags a box (mouse or finger); Escape
or Cancel stops. `components/clip/ClipHost.tsx` is mounted once in `App` and fetches the box and the
popup (`ClipLayer.tsx`) only when a clip is started; the state is `stores/clips.ts`.

**What is read** (`lib/clipExtract.ts`, the DOM half):

- the page's own words whose middle is in the box, one `Range` per word, a formula read as its TeX
  (KaTeX's annotation), never its glyphs;
- an element that knows its words better than the DOM: the PDF reader's page is a canvas, so
  `PdfDocumentView` registers it with `registerClipSource`, and a clip reads the page's text runs
  from pdf.js (`getTextContent`), each placed where it is drawn (`pdfItemBox`, `splitRun`). A scanned
  page has no text layer, so its clip is a picture only, and says so;
- a picture: the part of every canvas and image under the box, drawn onto one PNG (a JPEG past
  600 KB). A picture from another site can't be read back and is left out.

**What a clip becomes** (`lib/clip.ts`, pure and tested): its **text** in reading order; a **table**
when two lines or more cut into cells at wide gaps (lined up under the columns of the widest line,
a title above or a sentence below left out); and its **figures**, read as printed (a percent stays
a percent, brackets make a figure negative, "50 million" is 50,000,000; ordinals and codes are not
figures), each labelled by the words before it or, in a table, by its row and column ("2019 · 24").
Nothing is computed from a clip.

**Where it is used.**

- Every number field's keypad sheet lists **From your clips** (`ClipFigures` in `ValueSheet.tsx`):
  the newest clips' figures that the field can take: only percents for a rate, nothing outside
  the field's range, a percent into any other field as its decimal.
- A clipped table opens in a tool (`toolsForTable` in `ClipView.tsx`) through the CSV mapping
  Workflows uses (`guessMapping`, `csvInput`): a triangle-shaped clip in the tools that take a
  triangle, any other table in the tools whose table it fills. The run opens as `#input=…`.
- **Copy text** and **Copy as CSV**, for anything else.

**Kept** in this browser (`lib/clipStore.ts`, `actuarial_clips_v1`): the newest 40, a picture past
about 900 KB dropped rather than the clip. They are listed on **Clips** (`/tools/clips`,
`pages/Clips.tsx`), the row under Data Sources on the Tools screen, where each opens again with
Delete. Not yet: clips kept with the account, and clips as a Workflows data step.
