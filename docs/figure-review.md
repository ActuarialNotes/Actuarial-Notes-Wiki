# Concept figure review

A review of all 545 concept figures (`Media/Figures/`, drawn by `scripts/figures/mass_*.py`) for
readability, done on 2026-12-14 after a reader found the Generalized Linear Model figure confusing.
Each figure was rendered at phone width in the dark theme and judged against its concept's opening
definition and its alt text. 98 had a problem: 7 high, 52 medium, 39 low. 447 read clearly.

The seven high findings are fixed, and the medium ones for Exam 5 and Exam 6C. Strike an item here when its fix lands.

## The kinds of problem

- **encoding**: what a mark means isn't shown (a sideways bar, an unexplained hatch or dash).
- **legibility**: too small at phone width, colliding labels, a sliver that reads as a stray mark.
- **link**: parts that relate aren't visibly joined (a label far from its shape, a curve that misses the points it summarises).
- **axis**: an axis whose meaning matters has no name.
- **mismatch**: the picture doesn't show what its alt text says, or a number is wrong.
- **abstract**: the idea can't be read without the alt text.

Severity: **high**, likely to confuse or mislead; **medium**, one label or tweak fixes it; **low**, polish.

## How to fix one

1. Read `scripts/figures/BRIEF.md` and the builder (the module named below), and the concept page:
   keep its running example and numbers. A figure's numbers that appear in its page's worked example
   stay as they are.
2. Edit the builder (never the SVG). Update the `@mass(...)` alt text if the picture changes.
3. `python3 scripts/figures/mass_render.py /tmp/out <module>` (0 problems), then
   `node scripts/figures/mass_sheet.js /tmp/out /tmp/sheet.png dark <Slug>.svg` and `light`, and look at both.
4. `python3 scripts/generate_concept_figures.py --only "<Concept>"`, then
   `python3 -m unittest scripts.test_figure_kit`. When a shared helper changes, regenerate all to a
   scratch folder (`--out`) and diff it against `Media/Figures/` to see what else moved.

## High

### Exam P

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| ~~Correlation Coefficient~~ (fixed 2026-12-14) | `mass_p_4` | encoding, legibility, abstract | Four points are hollow rings with filled or hatched rectangles while three are filled dots with only corner lines, and nothing says why; the rectangles overlap the axes and each other, and the dashed σX σY reference square is a small box in the corner. A student cannot recover 'correlation = net signed area ÷ σXσY' from this. | Draw every point the same way with its rectangle (solid for same-sign, hatched for opposite), label the axes crossing as the means, and make the σXσY square prominent (e.g. a large dashed square with 'ρ = net area / this' beside it). |
| ~~Variance~~ (fixed 2026-12-14) | `mass_p_2` | mismatch, legibility | The solid share of the 370² square was labelled 68,450; 0.2 × 370² = 27,380. | Correct the label to 27,380 (builder mass_p_2.py variance(), the label at px(315)), and either label the 30² square (270) or drop it and move 'μ' clear of the 100 tick. |

### MAS-I

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| ~~Correlation~~ (fixed 2026-12-14) | `mass_mas1_5` | mismatch, encoding, legibility | The alt describes five pairs, but only two rectangles show; the other three points lie on an axis and add nothing visible. The dashed σXσY unit square sits in the upper-left quadrant, where a rectangle would mean a negative product, so the reference square reads as a negative contribution. The two visible rectangles are each far bigger than the unit square, which makes r = 0.77 hard to see. | Use five points off the axes, with at least one in a negative-product quadrant drawn outlined. Move the unit square into a positive quadrant (or place it separately, outside the axes). |
| ~~Generalized Linear Model~~ (fixed 2026-12-14) | `mass_mas1_3` | axis, encoding, link, legibility | This one was already reported. The horizontal axis has no label. The sideways Poisson bars are not identified as probabilities, the curve does not pass through each group's mean, and the small bars read as stray marks. | Label the axis (η or predictor), draw each bar group centred on the curve's value at its x, and mark one group 'P(N = k)'. |
| ~~Interaction~~ (fixed 2026-12-14) | `mass_mas1_4` | encoding, link, legibility | Young drivers' actual line is not drawn as a line: it exists only as the lower edge of the white wedge, with the 'young' label floating under it. The mature line runs straight into the wedge's right side, so the two lines and the wedge merge into one shape. The vertical axis (frequency) is unlabelled. | Draw young's actual line as a solid stroke like mature's, keep the wedge between the dashed parallel and that line, stop the mature line before it meets the wedge (or lower it), and add 'frequency' on the vertical axis. |
| ~~p-Value~~ (fixed 2026-12-14) | `mass_mas1_3` | legibility, link, mismatch | The 'observed' line at 2.50 sits almost on μ1 and the H1 peak, so it looks like H1's centre line. The solid tail of H0 beyond it, which is the p-value itself, is too small to see. The arrow from 'p = 0.0062' points at empty baseline. | Move the observed statistic clearly past μ1, or redraw with a larger p-value so the H0 tail is visible as a solid area, and drop or dim the H1 curve, which the p-value doesn't use. |

### Exam 5

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| ~~Lifetime Value~~ (fixed 2026-12-14) | `mass_e5_4` | encoding, link, mismatch | The summary column puts the year-1 loss (hatched) on TOP of the stacked profits, prints 81 inside one inner segment rather than as the column's total, and an arrow points at the middle of the stack from nowhere; the policy-year axis has no label. A student cannot read that 115 of profits less 34 leaves 81. | Draw the five profits stacked solid, cut the 34 off their top as a hatched piece hanging below a dashed line, and label the remaining height 'lifetime 81'; drop the stray arrow and label the axis 'policy year'. |

## Medium

### Exam P

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| Coinsurance Percentage | `mass_p_3` | encoding, legibility | The insured's 20% is a thin hatched strip along the bottom of each solid bar, so a bar whose length is dollars also splits its height by share; at phone size the strip reads as a border artefact rather than a share. | Split the bar's length instead (80% solid then 20% hatched along the bar), or label the strip '20%' as the 80% is labelled. |
| Covariance | `mass_p_examples` | encoding, axis | Same construction as Correlation: some points are rings with rectangles and some are dots with only corner lines, with no reason given, and the axes are labelled X and Y, so the crossing reads as the origin rather than the two means the rectangles are measured from. | Label the crossing lines x̄ and ȳ (or E[X], E[Y]) and draw every point with its rectangle in one consistent style. |
| Expected Value | `mass_p_2` | encoding, axis | The claim amounts 0, 100, 500 are printed on top of bars whose heights are probabilities, so the bar labelled '0' is the tallest and reads as the biggest claim; the beam has no ticks for the amounts. | Put the claim amounts as ticks on the beam under each bar and keep only the probabilities on the bars. |
| Multivariate Distribution | `mass_p_4` | encoding, abstract | The two bars on the axes are the shared marginals, but nothing says so; without that the picture is two ellipses and two bars, and the point (one set of marginals, two different joints) is lost. | Label the bars 'marginal of X' / 'marginal of Y' (or 'same marginals') and the ellipses 'joint 1' / 'joint 2'. |
| Policy Information | `mass_p_3` | mismatch, encoding | 'u' is printed over the loss range 700–900 as if u were the amount above 700, but u is the payment cap (400), which Benefit Limit draws as a cut at 400; the coinsured 20% is the hatched band under the solid, making the shape a hatched U that reads as one region. | Label the 700 cut 'cap reached' or 'u = 400 paid', and give the 20% band its own label (e.g. '20%') so the U splits into deductible, coinsurance and excess. |
| Probability Multiplication Rule | `mass_p_1` | mismatch, encoding | The label 'E' sits in the small box at the bottom of the column, which is E without F, while the solid part (E and F, 0.24) and the 0.80 height (P(F\|E)) carry no F label; it reads as if E were the small box. | Put 'E' above the whole 0.30 column, label the solid part 'F' (or 'F given E'), and leave the bottom box unlabelled. |

### Exam FM

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| Convexity | `mass_fm_5` | encoding, link, axis | Only the filled gap is drawn: neither the price curve nor the tangent appears as its own line, yet 'tangent' is printed under the shape pointing at nothing; there is no price axis. | Draw the tangent as a dashed line with its label next to it, the price curve as the solid upper edge, and label the vertical 'price'. |
| Loan Repayment Comparison | `mass_fm_3` | encoding, legibility | Each date has a thin solid-and-outline bar and a thin dashed bar touching it; the level bars split principal (solid) and interest (outline) but the dashed bars split them only with a faint dashed line, and the two labels sit at opposite ends. | Draw both schemes with the same principal/interest split (solid principal, outline interest) and tell them apart by a gap or hatching, and put both labels at the left on their first bars. |
| Modified Duration | `mass_fm_5` | axis, encoding | The price curve and its tangent are two nearly identical white lines with no labels, and there is no price axis; only yields are ticked, so the −77 triangle has nothing saying it is price. | Label the curve 'price' and the straight line 'tangent' (or dash the tangent), and put 'price' at the vertical end. |
| Portfolio | `mass_fm_5` | axis | The beam looks like the time line the other duration figures use, but here its positions are durations (2.1, 6.4, 14.2); nothing says so, so the bars read as cash flows at times. | Label the beam 'duration' (or tick 2.1, 6.4 and 14.2 under the bars). |
| Real Rate of Interest | `mass_fm_2` | mismatch, legibility | The three year-20 bars are spread from about year 14 to past the end of the axis, so the real-value bar stands at about year 14, and 'real 2.88%' collides with the prices bar. | Group the three bars tightly around the 20 tick (or replace the axis with 'year 20') and stagger the labels. |
| Yield Curve | `mass_fm_5` | axis | Neither axis is labelled: the ticks 1, 10, 20, 30 have no unit and nothing says the height is a rate, which is the whole content of a yield curve. | Label the horizontal 'maturity (years)' and the vertical 'spot rate'. |

### MAS-I

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| ANOVA | `mass_mas1_4` | legibility, link | The pulled-out residual slice, 6.8, is a hairline on the baseline, so the comparison F = 340/6.8 has only one visible bar. The residual block in the column is one outlined box, so its 47 slices, where the 6.8 comes from, are not shown. | Draw the residual block cut into thin slices, and pull one out with a short link line to its source, or raise the 6.8 slice to a minimum visible height with its label. |
| Exponential Family | `mass_mas1_3` | axis | The axes have numbers but no names, so nothing says the curves are variance functions V(μ) plotted against the mean. The definition is about the density's form, so a student won't know what is plotted. | Add 'mean μ' under the horizontal axis and 'V(μ)' at the top of the vertical axis. |
| Linear Mixed Model | `mass_mas1_3` | legibility | The u2 arrow is a few pixels long, and the labels u1 and u2 crowd each other at the left end. u3's arrow starts partway along the population line, away from the other two arrows, so the three intercepts don't read as one set. | Start all three arrows from the same x on the population line, space the group lines further apart so u2 is visible, and put each label beside its own arrow. |
| Link Function | `mass_mas1_3` | axis, encoding | Neither axis is labelled, so it isn't clear the horizontal is η and the vertical is μ. The dashed identity line is labelled only 'η', which reads as an axis name rather than 'μ = η'. The base rate η = −2.3 is not marked on an axis. | Label the axes η and μ, label the dashed line 'identity' (or 'μ = η'), and tick −2.3 under the 0.10 point. |
| Parameter Estimate Tables | `mass_mas1_4` | legibility, link | The point of the figure is that prior claim's interval crosses zero, but it overruns the zero line by only a few pixels and sits under the bar rather than on it. The relativity labels float far to the right, away from both bar and interval. | Draw each interval through its bar's end, extend prior claim's well past zero, and put each relativity beside its bar end. |
| Sample Variance | `mass_mas1_2` | legibility, encoding | All five squares are built on the mean's edge and overlap: the 16 square is nested inside the 36 square, and the two 1-squares are a tiny bracket at the mean. They read as nested boxes, not five separate squared deviations. | Draw the squares of points left of the mean below the line, or space them so they don't overlap, and either drop the two 1-squares or label them '1'. |
| Whole Life Insurance | `mass_mas1_1` | encoding, legibility | Nothing says that the dashed bar is the benefit of 1 and the solid part is the chance of death. The solid parts for years 1 to 3 are slivers, and the A60 column at 0 is a stack of thin unlabelled slices with 0.84 printed inside its top. | Label the solid part of one bar 'q' (or 'dies'), and put 0.84 above the A60 column rather than inside it. |

### MAS-II

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| Differencing | `mass_mas2_5` | legibility, link, encoding | The staircase's 'risers' are drawn as solid blocks capped by dots, which look like odd tabs rather than changes; the lower panel's bars aren't visibly tied to the risers above, one difference is a near-zero sliver that reads as a stray dash, and the dashed line through the bars is unexplained. | Draw dotted drop lines from each riser to its bar below (or draw the risers as thin vertical strokes with the same widths as the bars), and remove or label the dashed line (e.g. 'mean'). |
| Double Lift Chart | `mass_mas2_4` | link, encoding | Each quintile has three bars (hatched, solid, outline) but 'new' floats between the solid and outline bars of group 4 and 'actual' over group 5's solid bar, so a reader can't tell which of solid/outline is the new model and which is actual; the comparison the chart exists for depends on that. | Label all three bars of one group directly (e.g. quintile 5: 'current' over hatched, 'actual' over solid, 'new' over outline), each label centred on its own bar. |
| Moving Average Model | `mass_mas2_5` | legibility, link | Everything happens in a few pixels at 'now': the shock is a thin hatched sliver (not the solid bar the alt describes), 'ŵ = −3' collides with the dashed now line, and '48.8' sits beside the observed dot rather than the forecast ring it labels. | Widen the shock bar and make it solid, move 'ŵ = −3' to the left of the now line, and put '48.8' next to the first outline forecast ring. |
| Predictive Distribution | `mass_mas2_1` | link, legibility | The labels 'predictive' and 'Poisson' are stacked at the top-left, and 'Poisson' sits over the bar pair at 1 near the solid bar, so it is not clear which of each pair (solid vs outline) is which; the bars at 5 and 6 are slivers that read as stray marks. | Place 'Poisson' directly above the outline bar at 0 and 'predictive' directly above the solid bar at 0 (or at the tail at 3-4 where they differ), and drop or thicken the bars at 5 and 6. |
| Random Effects | `mass_mas2_2` | encoding, link | The N(0, σ²_u) density stands on its side to the right of the bars, the same sideways-density device that confused readers of the GLM figure; nothing ties the five bars' heights to positions under that curve, so it reads as a stray bell shape. | Put a small tick or dot on the curve's spine at each u_i's height (dotted from the bar tops), or draw the density upright under the bars along a u axis with the five u_i marked on it. |
| Random Forest | `mass_mas2_3` | encoding, legibility | Each node is a row of nine tiny marks mixing dots, outlined squares and a solid square; at phone size the three kinds are hard to tell apart and nothing says that the dots are predictors not offered at that split, so the 'random m of p at each split' idea is hard to recover. | Draw all nine predictors as the same-size cells (ineligible as faint/dashed cells, the m = 3 eligible outlined, the chosen one solid) and make the cells larger. |
| Random Intercept and Slope | `mass_mas2_2` | encoding, legibility, axis | The 'heavy' population line is barely thicker than the five territory lines and several lines converge on one endpoint at the right, so the reference line is hard to find; the u_1i mark (an arc between a territory line and an unexplained dashed line) is cryptic; the horizontal axis 1-4 has no name. | Make the population line clearly heavier (or label it 'population'), label the dashed line as the population slope from that territory's start, and name the axis (e.g. 'year'). |

### Exam 5

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| ~~Actual vs Expected Analysis~~ (fixed 2026-12-14) | `mass_e5_7` | legibility, link | The legend glyphs (expected / actual) sit on the 2020 row where 2020's own pair of bars should be, so 2020 appears to have no comparison; the 2021 pair is tiny and the bars are not visibly tied to the diagonal cell they come from. | Move the legend above the chart (or label the 2024 pair directly) and draw the 2020 pair; add a short connector from each solid diagonal cell to its pair. |
| ~~Cape Cod Method~~ (fixed 2026-12-14) | `mass_e5_6` | abstract, encoding | The premium column's segments, the 'used up' label inside the stack, and the dashed outline linked by a dashed line need the alt to decode; the five reported segments are not tied to accident years and it is not evident that 66.2% is reported over used-up premium. | Label the reported column 'reported / used-up premium = 66.2%' and add year ticks (2020 ... 2024) beside both stacks. |
| ~~Cumulative Development Factor~~ (fixed 2026-12-14) | `mass_e5_5` | legibility | The factors (1.500, 1.160 ...) are printed in tiny type inside the dashed cells, and 1,500 (amount) sits right next to 1.500 (factor), so comma and decimal collide into the same-looking number. | Print the factors above the row as '× 1.500, × 1.160 ...' at a larger size and keep only 1,500 inside its cell. |
| ~~Exposure Trend~~ (fixed 2026-12-14) | `mass_e5_2` | link, encoding | The 3.5% payroll growth is drawn as a separate solid bar standing apart to the right of the rectangle, so it reads as a second quantity rather than the rectangle getting wider; the solid strip is not labelled payroll and the dashed top strip (+2.4%) uses a different style for the same kind of growth. | Attach the solid strip flush to the right edge of the rectangle (widening it) with 'payroll +3.5%' beside it, and draw the height growth the same way on top. |
| ~~Fixed Expenses~~ (fixed 2026-12-14) | `mass_e5_2` | legibility | The concept's own piece, the $25 fixed expense, is a 3-4 px solid sliver in a tall column; at phone width the highlighted part is almost invisible and the figure looks like an empty outline. | Break the column's loss segment (or scale it down) so the fixed expense piece is at least ~12 px tall, or call it out with a short leader and a magnified inset. |
| ~~Loss Development~~ (fixed 2026-12-14) | `mass_e5_2` | encoding, mismatch | The hatched pieces are the development that has already emerged since 12 months (each bar grows with age), but elsewhere in the set hatching means 'still to come' and the alt says hatched is the development still to come; only the 12-month and ultimate bars carry numbers. | Either draw every age at the ultimate height with the not-yet-reported part hatched on top, or make the emerged growth solid/outline and keep hatching for the future only. |
| ~~Mix of Business~~ (fixed 2026-12-14) | `mass_e5_6` | encoding, abstract | Each cell has a solid strip down its left side whose width is the share of the high-loss-ratio territory, but nothing in the figure says what the strip is; it reads as a rendering artefact. | Add a label such as 'high-LR territory share' with a leader to one strip, and print 20% / 40% on the first and last rows. |
| ~~Premium Trend~~ (fixed 2026-12-14) | `mass_e5_2` | legibility, mismatch, axis | The broken axis (slanted cut near the base) makes a 496 to 520 drift (about 5%) look like the bars nearly doubling, and the cut reads as a drawing artefact; the stacked solid tops have no label saying they are the year-on-year drift, and years 1-2 carry no value. | Drop the axis break and show the drift as thin solid caps on full-height bars (as Loss Trend does), or label the cut 'axis cut' and the tops 'drift'. |
| ~~Reinsurance~~ (fixed 2026-12-14) | `mass_e5_4` | encoding, axis | Only the top line is labelled ('1,500 xs 500'); the lower dashed line (the 500 retention) is unlabelled and the solid vs outline towers that distinguish reinsurer and cedant have no words, so the three bands (retained, ceded layer, above limit) must be guessed. | Label the lower line 'retention 500', the upper '2,000 limit', and the towers 'cedant' and 'reinsurer'. |
| ~~Reserving Data Organization~~ (fixed 2026-12-14) | `mass_e5_4` | legibility, mismatch, encoding | Each reported cell carries just one of four glyph styles (solid, outline, dot, outlined dot), so the top triangle reads as random texture rather than 'every cell a mix of four coverages'; the four small triangles below are made of ~10 px squares that are illegible at phone width. | Draw each top cell split into four strips (one per coverage style) and enlarge the four small triangles to fewer, larger cells (e.g. 3x3). |
| ~~Self-Insured Retention~~ (fixed 2026-12-14) | `mass_e5_4` | encoding, link | The two icons that say who pays (a columned building at the SIR line, an outline tower at the top) carry no labels, so it is not evident that solid = kept by the entity and outline = paid by the excess insurer. | Label the icons 'entity keeps' and 'excess insurer' (or put those words beside the solid and outline parts). |
| ~~Settlement Rate~~ (fixed 2026-12-14) | `mass_e5_6` | legibility, encoding | The fill showing the share closed in each 12-month cell is a thin strip, and the dashed 'old level' runs out of the column into the next cells, looking like a stray mark; the rest of the triangle is drawn but unused. | Draw only the 12-month column larger, fill each cell to its share with the percentage printed, and keep the dashed old level inside the column. |
| ~~Territory Ratemaking~~ (fixed 2026-12-14) | `mass_e5_4` | encoding, mismatch | The square areas vary so little (0.72 vs 1.45 differ about 1.4x in side) that at 300 px the grid reads as sixteen equal squares; the '1.45 city centre' sits in an off-centre cell of a 4x4 grid, so the smooth fall-off to the edge is not visible. | Use a 5x5 grid with the 1.45 cell in the middle and a stronger size range (or label one middle and one corner cell), so the gradient from centre to edge is obvious. |
| ~~Underwriting Changes~~ (fixed 2026-12-14) | `mass_e5_6` | encoding | The smaller solid squares inside dashed outlines for 2022-2024 carry no label, and the dashed outline (the 'expected' cell) uses the same dashed style as the future cells, so the 'lower claim level' meaning is not recoverable. | Label the shrunken cells 'new guidelines' and draw the expected-cell outline solid (or distinct from the future dashed cells). |

### Exam 6C

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| ~~Automobile Insurance Reform~~ (fixed 2026-12-14) | `mass_6c_2` | encoding, legibility | Busy: bars, a stepped rate line, hatched excesses and a dashed reform line all compete; the 'cost' label sits over the last hatched excess rather than on the bars as a series, and 'crisis' is far from most of the hatching. | Label the bars once as 'claim cost' at their base or on the first bar and drop the floating 'cost' label; place 'crisis' on the first hatched block. |
| ~~Court Case~~ (fixed 2026-12-14) | `mass_6c_2` | encoding | The four open claims are columns topped by a separate block, but neither the column (the reserve) nor the block (the increase the ruling adds) is named, so the arrows from the ruling land on unexplained shapes. | Label one column 'reserve' and its top block '+ ruling' (or 'increase'). |
| ~~Earthquake Reserves~~ (fixed 2026-12-14) | `mass_6c_7` | encoding, legibility | The '× 1.25' bracket over the ERC and EPR is unexplained, and the 'EPR 25' and 'capital 40' labels are crammed together against two thin segments. | Spread the left-hand labels to sit level with their segments and add a word to the bracket (e.g. 'reserve × 1.25'). |
| ~~Employment Insurance~~ (fixed 2026-12-14) | `mass_6c_3` | encoding | Nothing says the outline bars are weekly earnings and the solid parts the benefit; the percentages float above the bars and read as the bar heights, and the hatched part above 'max' is unexplained. | Label the first bar's outline 'earnings' and its solid part 'benefit', and move the 55% / 27.5% replacement rates under the benefit values. |
| ~~FCT~~ (fixed 2026-12-14) | `mass_6c_8` | axis, encoding | The bars are MCT ratios but the figure never says MCT, year 1 has only one bar while years 2 and 3 have a pair, and only year 3 says which bar is base and which adverse. | Add 'MCT ratio' to the vertical dimension and label the solid/outline pair at year 2 (or draw year 1's adverse bar too). |
| ~~Finite Reinsurance~~ (fixed 2026-12-14) | `mass_6c_7` | axis | The vertical dimension (the reinsurer's result) and the zero line are unlabelled, so the thin 'finite' band and the falling dashed line cannot be read as profit versus loss. | Label the horizontal baseline '0' and the vertical 'reinsurer's result'. |
| ~~Flood Insurance~~ (fixed 2026-12-14) | `mass_6c_3` | axis, legibility | The two dashed horizontal lines are flood levels but carry no label, so the logic (above both insurable, between priced high, below uninsurable) cannot be recovered; 'priced high' also runs into the bank slope. | Label the dashed lines with the return periods they stand for (e.g. '1-in-100', '1-in-20') and shift 'priced high' left off the slope. |
| ~~Liability for Incurred Claims~~ (fixed 2026-12-14) | `mass_6c_5` | legibility, link | The LIC total '450' is printed level with and right beside the 'RA 30' block, so it reads as a second figure for the risk adjustment rather than the height of the whole LIC bar. | Put the total above the bar as 'LIC 450' (below the dashed no-CSM slot) or bracket the PV + RA blocks and hang 450 on the bracket. |
| ~~Limitation Period~~ (fixed 2026-12-14) | `mass_6c_3` | encoding, legibility | The two-year basic period is a solid square floating mid-height, joined to the time line only by dotted drop lines, so it reads as an object rather than a stretch of time; the vertical position of the square, the small solid claim block and the dashed 'barred' box carries no meaning. | Draw the basic 2-year period as a bar lying on the time line from discovery to discovery + 2 yrs, under the ultimate 15-year bar, and put the claim marks as ticks on the line inside and after it. |
| ~~Structured Settlement~~ (fixed 2026-12-14) | `mass_6c_3` | legibility, encoding | The word 'buys' straddles the left edge of the $900k bar, half inside and half out, and nothing says what the $900k bar is (the cost of the annuity) or why it sits beside a dashed $1M. | Move 'buys' onto the arrow to the payments and label the $900k bar 'annuity cost' (and the dashed $1M 'lump sum' directly above it). |
| ~~Tort Reform~~ (fixed 2026-12-14) | `mass_6c_3` | axis | The bars are claim ratios but nothing says so; the numbers 88, 66, 70 have no unit and '× 0.75' floats at the top left without being tied to the hatched cuts. | Add a 'claim ratio %' label to the vertical dimension (or % signs on the values) and put '× 0.75' beside the hatched cut on the 2020 bar. |
| ~~Tort Threshold and Deductible~~ (fixed 2026-12-14) | `mass_6c_2` | encoding, axis | Rows are lettered A-D with no meaning, the assessed award is never shown (only the paid remainder), and the horizontal 'threshold' line doubles as the baseline of horizontal dollar bars, so it reads as an axis rather than a pass/fail divider. | Label each row with its assessed award ($350k, $120k, $40k, $18k) instead of a letter, and set the threshold divider apart from the bars (e.g. a gap with 'meets threshold' / 'fails' on either side). |

## Low

### Exam P

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| Axioms of Probability | `mass_p_1` | mismatch | 'S' is printed in the unfilled remainder from 0.55 to 1, so it reads as the leftover piece rather than the whole rectangle of probability 1. | Move 'S' to the rectangle's corner or above it (as the other set figures do) and leave the remainder unlabelled. |
| Bayes Theorem | `mass_p_2` | encoding | 0.40 and 0.10 are the claim rates within each column but float at the left edge and outside the bottom-right corner, where 0.10 reads like a coordinate. | Put each rate beside its own column's solid part (e.g. '40% claim', '10% claim'). |
| Beta | `mass_p_3` | abstract | The order-statistic reading of Beta(3, 2) (X is the 3rd of 4 uniforms) won't come from the definition of a distribution on (0, 1); the dots read as arbitrary. | Add a one-word cue such as 'uniform points' by the dots, or show the density shape faintly above the bar. |
| Discrete Mathematics | `mass_p_3` | encoding | The middle row of six tiles is boxed with no explanation, and the 2×2 tiles are small enough that solid and outline cells are hard to tell apart at phone size. | Drop the box or label it ('choose 2 of 4'), and enlarge the tiles. |
| Moments for Joint Distributions | `mass_p_4` | legibility | The balance-point marker at (1.2, 1.2) sits on top of the (1, 1) disc, so the two merge into one blob and the 1.2 labels crowd the 1 ticks. | Draw the joint discs as outlines here or shrink them so the marker stands clear, and nudge the 1.2 labels off the ticks. |
| Payment Random Variable | `mass_p_3` | legibility | Same thin hatched 20% strip under each payment as in Coinsurance Percentage; it looks like a stray line. | Use the same fix as Coinsurance Percentage so the two read alike. |

### Exam FM

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| 1st-Order Linear Approximation | `mass_fm_5` | axis, legibility | Curve and tangent are again two close, unlabelled lines with no price axis, and the hatched error boxes at each end are small slivers next to the ring and dot. | Dash the tangent and label the vertical 'price'; enlarge the gaps by using a longer-term bond or wider yield range. |
| Bonds | `mass_fm_4` | legibility | The last coupon is a small square floating above the redemption bar with a gap, which reads as a stray mark; the same detached square appears on Bond Price, Market Value, Face Value, Redemption Value, Yield Rate, Term of Bond, Callable and Non-Callable Bond and Call Price. | Join the final coupon to the top of the redemption bar (stacked, no gap) or set it beside the bar at the same baseline as the other coupons. |
| Fund Accumulation | `mass_fm_1` | encoding | Interest and the year's deposit are both solid, stacked and separated only by a hairline, so the '+300' seems to label the whole solid block including the interest. | Hatch the deposits or the interest so the two solid pieces differ. |

### MAS-I

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| AIC | `mass_mas1_4` | legibility, encoding | The penalty blocks for k = 1 and 2 are slivers, and the small breaks at the foot of each bar (a truncated axis) look like artefacts. With the axis cut, a penalty of 2k looks comparable to the fit. | Draw one clear axis-break mark on the vertical axis instead of breaks on every bar, and give the smallest penalty blocks a minimum visible height. |
| Added Variable Plot | `mass_mas1_5` | legibility | One data point sits inside the β̂4 slope triangle and another on its lower edge, crowding the label and making the triangle read as a region of data. | Move or drop the two points that fall in the slope triangle. |
| Bias-Variance Tradeoff | `mass_mas1_5` | link, encoding | The labels 'bias²' and 'variance' sit in the top corners, away from the segments they name, so a reader must work out that solid means bias² and outline means variance. | Put 'bias²' on the solid segment of the first bar and 'variance' on the outlined segment of the last bar. |
| Fisher Information | `mass_mas1_2` | legibility | At the right edge, the wide outlined '20 years' curve ends in a small upturned stub, which looks like a clipping artefact. | Let the tail run flat to the baseline inside the frame, or clip it cleanly at the edge without the stub. |
| Mean Square Error | `mass_mas1_2` | link | The bias² square is tied to the gap between the two triangles by dashed lines, but the Var square (side √50) is tied to nothing in the pile, so its size has no visible source. | Draw the spread as a bracket under the pile, one standard deviation wide, and connect it to the Var square the same way the bias is. |
| Minimum Variance | `mass_mas1_2` | encoding | The numbers at the right (1.00, 0.29, 0.26, 0.20) are not identified as variances. | Head the column 'Var' above the 1.00. |
| QQ Plot | `mass_mas1_5` | axis | Neither axis is named. The −2 to 2 ticks don't say that the horizontal axis is normal quantiles and the vertical is sample quantiles, which is what determines whether points above the line mean a heavy tail. | Add 'normal quantiles' under the axis and 'sample' at the top of the vertical. |

### MAS-II

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| Bagging | `mass_mas2_3` | legibility | The three trees are stacked so tightly that each tree's root nearly touches the leaves of the one above, and the sample digits are small at phone width. | Use two or three sample rows with more vertical spacing, or shrink the trees so each sits clearly beside its own sample row. |
| Bayesian Credibility | `mass_mas2_1` | axis, link | The horizontal axis (the claim frequency λ) is unnamed, and the μ and x̄ drop lines stop at the curve instead of reaching the baseline, so it is not obvious they are positions on the same axis as 0.231; the 'posterior' label floats in empty space right of the solid shape. | Extend the μ and x̄ lines to the baseline, add 'λ' under the axis, and put 'posterior' inside or touching the solid area. |
| Quantile Plot | `mass_mas2_4` | link | 'actual' sits beside pair 1 and 'predicted' floats over pair 2 roughly above the solid bar, so which of solid/outline is predicted is ambiguous; the dotted stub to the right of bar 5's 1.42 has no evident meaning. | Label both bars of one pair directly above each bar, and either extend the dotted line across the outline bar to show the gap or remove it. |
| Regularization | `mass_mas2_2` | encoding | In each λ group the negative coefficient is hatched while the other two are solid; nothing says what hatching means (it only marks the bar below zero, which the position already shows) and the three coefficients are not named. | Draw the third coefficient solid like the others (its sign is clear from hanging below the line), or label the three bars of the first group β1, β2, β3. |
| Restricted Maximum Likelihood | `mass_mas2_2` | legibility | The ML outline's right flank runs alongside REML's left edge as a doubled line, and ML's tail continues along the baseline past REML's, which look like rendering artefacts. | Draw the ML outline on top with a small gap (black stroke halo) or clip it where it meets the solid shape so it reads as one curve crossing another. |
| Time Series Forecast | `mass_mas2_5` | link | '53.96' is printed at the bottom of the dashed now line, far from the second forecast point it refers to, so it reads as a label for the now line. | Place '53.96' beside the second outline forecast ring, or drop it and keep only 61 and μ = 50. |

### Exam 5

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| Accident Year | `mass_e5_1` | encoding | The dots are accidents, but nothing says so and hollow (outside 2024) vs solid (inside) dots are unexplained. | Label one dot 'accident', as Report Year does. |
| Calendar Year | `mass_e5_1` | axis, encoding | The diagonal lines (policies) and the vertical dimension of the square of time are not labelled; a student who has not met this diagram cannot tell the diagonals are individual policies. Applies to the whole square-of-time family (Policy Year, Accident Year, Report Year, Close Year, Ratemaking Data Organization, In-Force, Underwriting Year). | Label one diagonal 'a policy' with a small leader on the first figure of the family (Calendar Year), or on each. |
| Exposure Base | `mass_e5_1` | legibility | The first column prints 360 twice (above and inside), which reads as two values. | Drop the inner 360 or label it 'per car-year'. |
| In-Force | `mass_e5_1` | mismatch | The picture labels '2 in force' with two heavy lines, but the alt says four policies cross the valuation date; one of the two is wrong. | Make the alt and the figure agree on the count. |
| Loss Elimination Ratio | `mass_e5_4` | legibility | The smallest losses at the top are 3-5 px hatched slivers that read as marks. | Use fewer, larger losses or start the smallest at a visible width. |
| Pure Premium Method | `mass_e5_3` | encoding | 'V + Q' (variable expense and profit) is jargon in a box with no gloss, and the $385 sum being divided is not shown. | Write 'variable + profit' instead of V + Q and print 385 beside the ÷ 0.69 arrow. |
| Reserve Adequacy | `mass_e5_7` | legibility | The carried 2,180 is a thin solid sliver next to the hatched 70 shortfall inside a tall range box whose height means nothing; the sliver can read as a stray mark. | Make the range a flat band on the number line and draw carried and indicated as tick marks with the 70 gap hatched between them. |
| Salvage and Subrogation | `mass_e5_6` | legibility | The hatched 250 that flows back is a thin sliver at the top of a tall bar, and the 90 and 160 pieces cannot be told apart. | Scale the bar or break it so the recovered top is larger, with the 90 and 160 pieces separated. |

### Exam 6C

| Figure | Builder | Kind | Problem | Fix |
|---|---|---|---|---|
| IFRS 17 | `mass_6c_5` | encoding | The outlined coverage before the reporting date is labelled 'given', a cryptic word that can read as 'given data'. | Relabel it 'expired' or 'coverage given'. |
| Internal Target Capital Ratio | `mass_6c_8` | link | The hatched worst-scenario loss floats beside the bar between 185% and 150% rather than hanging from the 185% line, so its relation to the target is loose. | Hang the hatched block from the 185% line (touching it) with a small down arrow to 150%. |
| Margin for Adverse Deviations | `mass_6c_6` | legibility | A small dashed open box sits in the gap between the two bars at their top, reading as a stray mark rather than the level connector it is. | Replace it with a single dashed line from the top of the MfADs to the top of the RA, or remove it. |
| Minor Injury Guideline | `mass_6c_2` | legibility | The third MIG claim's hatched excess is a tiny sliver above the cap that reads as a stray mark, and the vertical tick at '$3,500 cap' looks like an axis stub. | Make that claim's excess visibly taller or drop the hatch from it, and remove the tick. |
| Quarterly Return | `mass_6c_5` | axis | The bars are MCT ratios but are not named as such; the three quarterly bars carry no values. | Add 'MCT ratio' under the baseline or beside the 150% target. |
| Reinsurance Contract Liabilities | `mass_6c_6` | encoding | The solid part of each LIC (reported claims) is unlabelled, so the contrast with the hatched IBNR depends on guessing it. | Label the solid part 'reported' on the cedant's stack. |
| Solvency Regulation | `mass_6c_1` | mismatch | The block is labelled 'required 105' while the Solvency figure for the same running insurer says 'required +158'; one is the minimum and the other the target, but both just say 'required'. | Label this block 'minimum 105' (and Solvency's 'target 158'). |
| Territorial Rating | `mass_6c_1` | legibility | The dashed 1.00 line breaks up into scattered fragments, including stray dashes beyond the rural bar, and the '1.00' label sits on the line. | Draw the 1.00 line as one continuous dashed line over the bars and set its label just above it, left of the first bar. |
| Usage-Based Insurance | `mass_6c_1` | encoding, link | The bars 1.00 / 0.86 / 0.72 are not named as premiums, and the car's signal waves point nowhere near the insurer. | Label the bars 'premium' and draw an arrow from the signal to the insurer. |
