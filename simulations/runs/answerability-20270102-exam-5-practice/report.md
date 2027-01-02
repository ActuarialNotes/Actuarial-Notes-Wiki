# Answerability: Exam 5 (CAS)

Run `answerability-20270102-exam-5-practice` · 3 questions checked of 3 attempted · cost $0.29

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 2 | 67% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 0 | 0% |
| **Gap** — something the solution uses is taught on no page | 1 | 33% |

Requirements: 24 — tagged 18 (75%), linked 2 (8%), syllabus 3 (12%), prerequisite 0 (0%), elsewhere 0 (0%), missing 1 (4%)

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 3 | 2 | 0 | 1 (33%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

### `Concepts/Premium Trend.md` — 1 question(s)

- `cas5-practice-4` (formula): Projected earned premium equals historical on-level earned premium multiplied by (1 + annual premium trend) raised to the trend period.

## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

None.

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

None.

## Every question

<details><summary><code>cas5-practice-4</code> · gap</summary>

Tagged pages: Overall Rate Level Indication, Berquist-Sherman Method, Bornhuetter-Ferguson Method, Loss Trend, Expense Provisions

| Item | Kind | Status | Where |
|---|---|---|---|
| The Berquist-Sherman case outstanding adjustment restates historical average case outstanding by de-trending the latest diagonal value at e… | procedure | tagged | Berquist-Sherman Method: “The latest diagonal's average case outstanding at each age is taken as the current adequacy and det…” |
| Adjusted reported loss equals paid loss plus the adjusted average case outstanding multiplied by the open claim count. | formula | tagged | Berquist-Sherman Method: “$$\text{Adjusted Reported Claims} = \text{Paid Claims} + \text{Adjusted Average Case} \times \text{…” |
| In the chain ladder method, age-to-age factors are ratios of losses at successive maturities, and a factor is selected for each age from an… | procedure | linked | Loss Development: “$f_{k \to k+1}$ is the selected [[Age to Age Factor\\|age-to-age factor]] from age $k$ to the next a…” |
| The cumulative development factor to ultimate for an age is the product of the selected age-to-age factors from that age onward, including … | formula | linked | Loss Development: “$$\text{CDF}_{n \to \text{ult}} = \prod_{k \ge n} f_{k \to k+1} \times \text{Tail}$$” |
| Bornhuetter-Ferguson ultimate loss equals actual reported loss plus expected ultimate loss multiplied by the unreported percentage, 1 - 1/C… | formula | tagged | Bornhuetter-Ferguson Method: “$$\text{Ultimate Claims} = \text{Reported Claims} + \text{Expected Claims} \times \left(1 - \frac{1…” |
| Premium and losses are trended over a period running from the average date earned in the experience period to the average date earned in th… | procedure | tagged | Loss Trend: “$t$ is the selected annual trend and $n$ the **trend period**, measured from the average date of lo…” |
| Projected earned premium equals historical on-level earned premium multiplied by (1 + annual premium trend) raised to the trend period. | formula | missing |  |
| The loss trend factor combines frequency and severity trends as [(1 + frequency trend)(1 + severity trend)] raised to the trend period. | formula | tagged | Loss Trend: “$$1 + t_{PP} = (1 + t_{\text{freq}})(1 + t_{\text{sev}})$$” |
| A multiplicative ULAE factor is applied to trended ultimate loss and ALAE to obtain ultimate loss and all LAE. | procedure | tagged | Overall Rate Level Indication: “**LAE** is included with the losses: [[Allocated Loss Adjustment Expense\\|ALAE]] with them, and [[U…” |
| Under the exposure-based projection method, the historical fixed expense per exposure is fixed expense dollars divided by exposures, using … | procedure | tagged | Expense Provisions: “$$F = \frac{\text{Fixed Expenses}}{\text{Exposures}}$$ … - $\text{Exposures}$ are written exposures…” |
| Fixed expenses are trended from the average date incurred in the historical period to the average date incurred in the forecast period, usi… | procedure | tagged | Expense Provisions: “Expenses incurred at the onset of the policy are trended between average written dates, and expense…” |
| The fixed expense ratio equals the projected fixed expense per exposure divided by the projected average premium per exposure. | formula | tagged | Expense Provisions: “A loss ratio indication needs the fixed expense as a ratio, so $F$ is then divided by the projected…” |
| The variable expense ratio is historical variable expense divided by premium, using written premium for expenses incurred at policy incepti… | formula | tagged | Expense Provisions: “$$\text{Expense Ratio} = \frac{\text{Expenses}}{\text{Premium}}$$ … - $\text{Premium}$ is the [[Wri…” |
| The loss ratio method indicated rate change equals (projected loss and LAE ratio + fixed expense ratio) divided by (1 - variable expense ra… | formula | tagged | Overall Rate Level Indication: “$$\text{Indicated Change} = \frac{\text{Projected Loss \& LAE Ratio} + F\%}{1 - V - Q_T} - 1$$” |

</details>

<details><summary><code>cas5-practice-5</code> · answerable</summary>

Tagged pages: Experience Rating, Credibility

| Item | Kind | Status | Where |
|---|---|---|---|
| Expected losses for the experience period equal the expected loss ratio underlying the manual rates multiplied by the experience-period man… | formula | syllabus | Expected Loss Method: “$$\text{Ultimate Claims} = \text{Expected Claim Ratio} \times \text{Earned Premium}$$” |
| Historical losses used in experience rating are trended to the cost level of the future policy period by multiplying by (1 + annual trend r… | procedure | syllabus | Loss Trend: “$$\text{Trend Factor} = (1 + t)^{n}$$” |
| The trend period runs from the average accident date of the historical policy period to the average accident date of the future policy peri… | procedure | syllabus | Loss Trend: “$n$ the **trend period**, measured from the average date of loss in the experience period to the av…” |
| The experience ratio is the insured's actual (trended, ultimate) loss and ALAE divided by the expected loss and ALAE. | formula | tagged | Experience Rating: “$A$ is the insured's actual losses over the experience period and $E$ the losses expected for a ris…” |
| Under the square root rule, partial credibility is Z = min(1, sqrt(n / n_F)), where n is the observed exposure or claim volume and n_F is t… | formula | tagged | Credibility: “$$Z = \min\left(\sqrt{\frac{n}{n_F}},\; 1\right)$$” |
| The experience modification factor is the credibility-weighted average of the experience ratio and unity, M = Z × (experience ratio) + (1 −… | formula | tagged | Experience Rating: “$$M = Z \times \frac{A}{E} + (1 - Z)$$” |
| The experience-rated premium equals the manual premium for the upcoming policy period multiplied by the experience modification factor. | formula | tagged | Experience Rating: “$$\text{Modified Premium} = \text{Manual Premium} \times M$$” |

</details>

<details><summary><code>cas5-practice-9</code> · answerable</summary>

Tagged pages: Bornhuetter-Ferguson Method, Expected Loss Method, Chain Ladder Method

| Item | Kind | Status | Where |
|---|---|---|---|
| The expected claims technique estimates ultimate claims as earned premium multiplied by the expected claims ratio. | formula | tagged | Expected Loss Method: “$$\text{Ultimate Claims} = \text{Expected Claim Ratio} \times \text{Earned Premium}$$” |
| The development (chain ladder) technique estimates ultimate claims as reported or paid claims to date multiplied by the cumulative developm… | formula | tagged | Chain Ladder Method: “Since the percent reported at an age is $1/\text{CDF}$, the ultimate is also the reported claims di…” |
| The Bornhuetter-Ferguson technique estimates ultimate claims as actual reported (or paid) claims plus expected claims multiplied by the per… | formula | tagged | Bornhuetter-Ferguson Method: “$$\text{Ultimate Claims} = \text{Reported Claims} + \text{Expected Claims} \times \left(1 - \frac{1…” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
