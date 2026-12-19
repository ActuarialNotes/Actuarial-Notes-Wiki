---
target: Concepts/Calculus.md
created: 2026-09-27
---

## [F-001] Table pipes and stray \quad break the series and exponential rows
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- severity: minor
- status: open
- locus: Differentiation table line 40; Maclaurin table lines 101-102
- claim: $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}x^n}{n}$, \quad $|x| \leq 1$ (same shape on lines 40 and 102)
- evidence: In a GFM table an unescaped | ends the cell even inside $...$, so the rows on lines 101-102 split at |x| into cells beyond the two-column header: the convergence conditions drop out of the rendered table and a dangling $ is left in the series cell. On lines 40, 101 and 102 the \quad sits between two math spans, i.e. in plain text, where Markdown shows the literal characters \quad. The fix folds \quad into the math span and writes the absolute value as \lvert x \rvert (the vault table convention); no mathematical content changes.
- source_rank: 5
- proposed_action: Write $(e^x)' = e^x, \quad (a^x)' = a^x \ln a$ and put the conditions inside the series spans as \lvert x \rvert.
- applied: true
- fingerprint: 2e31cf34b685

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- resolves: F-001
- status: resolved
- note: Applied: \quad moved inside the math spans on lines 40, 101 and 102, and |x| written as \lvert x \rvert, so each row renders as two cells with its condition. The ln(1+x) interval itself is F-004, still open.

## [F-002] Limit-rule table omits the hypotheses of the limit laws and of L'Hôpital's rule
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- severity: major
- status: open
- locus: Limits and Continuity table, lines 23-27
- claim: Sum: lim[f + g] = L + M; Product: lim[f · g] = L · M; L'Hôpital: lim f/g = lim f'/g' when form is 0/0 or ∞/∞
- evidence: OpenStax Calculus Vol. 1 Theorem 2.5 Limit Laws (p.161, PDF p.169) assumes lim f(x) = L and lim g(x) = M with L and M real numbers; the page defines L on line 19 but never defines M and states no existence condition. Theorems 4.12 (0/0 case, p.455, PDF p.463) and 4.13 (∞/∞ case, p.457, PDF p.465) require f and g differentiable on an open interval containing a (except possibly at a) and hold only assuming the limit on the right exists or is ±∞. As written, a reader could conclude lim f/g does not exist whenever lim f'/g' does not.
- source_rank: 3
- proposed_action: State: provided lim f = L and lim g = M exist (finite); for L'Hôpital, f and g differentiable near a and lim f'/g' exists or is ±∞.
- applied: false
- fingerprint: 02cd0c995556

## [F-003] Integral power rule missing n ≠ -1; FTC missing continuity of f
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- severity: major
- status: open
- locus: Integration section, lines 59-61 and technique table line 67
- claim: ∫ x^n dx = x^{n+1}/(n+1) + C; ∫_a^b f(x) dx = F(b) - F(a) where F'(x) = f(x)
- evidence: OpenStax Calculus Vol. 1 Theorem 4.15 Power Rule for Integrals (p.488, PDF p.496): For n ≠ -1, ∫ x^n dx = x^{n+1}/(n+1) + C; at n = -1 the page formula divides by zero (the antiderivative is ln|x|). Theorem 5.5 FTC Part 2 (p.555, PDF p.563): If f is continuous over [a, b] and F is any antiderivative of f, then ∫_a^b f(x) dx = F(b) - F(a); the page states no condition on f.
- source_rank: 3
- proposed_action: Add n ≠ -1 to the power-rule row and f continuous on [a, b] to the FTC statement.
- applied: false
- fingerprint: 3eb49de97014

## [F-004] ln(1+x) Maclaurin series stated to converge on |x| ≤ 1; it diverges at x = -1
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- severity: major
- status: open
- locus: Maclaurin table, line 101
- claim: ln(1+x) = Σ_{n≥1} (-1)^{n+1} x^n / n, |x| ≤ 1
- evidence: NIST DLMF §4.6 eq. 4.6.1 (https://dlmf.nist.gov/4.6, fetched 2026-09-27, sha256:dda80a4ebca6bab85fc738f032fe4fe06100a976a0728f2a8651715903addec6): ln(1+z) = z - z^2/2 + z^3/3 - ..., |z| ≤ 1, z ≠ -1. Recomputed: at x = -1 the series is -Σ 1/n (harmonic, divergent) and ln(0) is undefined, so the real interval is -1 < x ≤ 1. The series itself is correct.
- source_rank: 3
- proposed_action: Change the condition to -1 < x ≤ 1 (\lvert x \rvert \leq 1, x \neq -1).
- applied: false
- fingerprint: a8d05b81db0e

## [F-005] Partial fractions described as decomposing into linear factors only
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- severity: minor
- status: open
- locus: technique table, line 70
- claim: Partial Fractions | Rational functions | Decompose denominator into linear factors
- evidence: OpenStax Calculus Vol. 2 §3.4 Partial Fractions (p.262, PDF p.270), learning objectives 3.4.2-3.4.4, treats simple linear, repeated linear and irreducible quadratic factors; a denominator such as x^2 + 1 has no real linear factors, so the row as written does not cover it.
- source_rank: 3
- proposed_action: Say: decompose the denominator into linear and irreducible quadratic factors.
- applied: false
- fingerprint: aeb4ca505a78

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- status_set: in_review
- checks_run: Limit laws (sum, product) = OpenStax V1 Thm 2.5 PDF p.169 (hypotheses missing: F-002); continuity definition = V1 PDF p.188; derivative limit definition = V1 eq. 3.6 PDF p.228; power, product, quotient, chain rules = V1 Thm 3.3 PDF p.257, Thm 3.5 p.261, Thm 3.6 p.263, chain rule eq. 3.17 p.296; (a^x)' = a^x ln a = V1 Thm 3.16 eq. 3.34 PDF p.335; (ln x)' = 1/x (x > 0) = V1 Thm 3.15 PDF p.332; L'Hôpital = V1 Thms 4.12-4.13 PDF pp.463,465 (F-002); integral power rule = V1 Thm 4.15 PDF p.496 (n ≠ -1 missing: F-003); FTC = V1 Thm 5.5 PDF p.563 (F-003); substitution = V1 Thm 5.7 PDF p.592; integration by parts ∫u dv = uv - ∫v du = V2 Thm 3.1 PDF p.240 (page image); improper integral lim_{b→∞} = V2 Def. eq. 3.16 PDF p.296 (page image); partial fractions V2 §3.4 PDF p.270 (F-005); partial derivative holds y fixed = V3 eq. 4.12 and example PDF pp.377,379; joint cdf double integral = G&S Def. 4.6 p.165 (PDF p.173); geometric series Σ r^k = 1/(1-r), |r| < 1 = binomial series with r = -1 (V2 Def. PDF p.522, |x| < 1) and V2 worked geometric sum a/(1-r) PDF p.425; Maclaurin series = Taylor series at a = 0 (V2 PDF p.515), e^x series converges for all real x (V2 Example 6.16 PDF p.516); binomial series (1+x)^k = Σ C(k,n) x^n, |x| < 1 = V2 Def. PDF p.522 and DLMF 4.6.7 (|z| < 1); ln(1+x) series = DLMF 4.6.1 (interval wrong: F-004). Examples recomputed before reading answers: S(t) = e^{-λt} gives μ = λ = stated; E[X] = 1/λ by parts = stated, agrees with SOA Tables for Exam C A.3.3.1 exponential E[X] = θ with λ = 1/θ (PDF p.11); perpetuity Σ_{k≥1} v^k = v/(1-v) = 1/i = stated. Syllabus: SOA Exam P Nov 2026 p.1 assumes an understanding of calculus, including series, differentiation, and integration, consistent with the page and Exam P-1 (SOA).md line 26. Links (Probability Theory, Hazard Rate, Multivariate Distribution) and figure embed resolve; LaTeX fixed per F-001.
- sources_checked: OpenStax, Calculus Volume 1 (Strang, Herman et al., 2016), Thm 2.5 p.161 (PDF p.169); continuity def. p.180; derivative def. p.220; Thms 3.3, 3.5, 3.6 pp.249-255; chain rule p.288; Thms 3.15-3.16 pp.324-327; Thms 4.12-4.13 pp.455-457; Thm 4.15 p.488; Thm 5.5 p.555; Thm 5.7 p.584 (PDF = printed + 8), sha256:202c86537285adf7e5abeb64057c39ee7333ad8c8473b6dd6a9ddf3e72443286 — https://assets.openstax.org/oscms-prodcms/media/documents/CalculusVolume1-OP.pdf; OpenStax, Calculus Volume 2 (Strang, Herman et al., web PDF), Thm 3.1 p.232; §3.4 p.262; Def. eq. 3.16 p.288; p.417; §6.3 p.507-508; binomial series Def. p.514 (PDF = printed + 8), sha256:f6ac06038088711766e5b664a8114c8fcb0b7b88cfb38e92bbaf56ba2df43f4a — https://assets.openstax.org/oscms-prodcms/media/documents/calculus-volume-2_-_WEB.pdf; OpenStax, Calculus Volume 3 (Strang, Herman et al., 2016), §4.3 partial derivatives, eq. 4.12, PDF pp.377-379, sha256:63d36af23d6f9a163b5e627aaa714b63e4196d8159b9d5fa3ea93bdbdd284ca9 — https://assets.openstax.org/oscms-prodcms/media/documents/CalculusVolume3-OP.pdf; NIST Digital Library of Mathematical Functions, §4.6 Series Expansions, eqs. 4.6.1 and 4.6.7 (HTML fetched 2026-09-27), sha256:dda80a4ebca6bab85fc738f032fe4fe06100a976a0728f2a8651715903addec6 — https://dlmf.nist.gov/4.6; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.2 Def. 4.6 joint density and cumulative distribution p.165 (PDF p.173), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Tables for Exam C (Fall 2009), A.3.3.1 Exponential, PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, p.1 (calculus including series, differentiation and integration is assumed), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Every formula on the page was checked against OpenStax Calculus Vols 1-3 and NIST DLMF §4.6 this pass. Held at in_review rather than verified because three open major findings (F-002 limit and L'Hôpital hypotheses, F-003 power rule n ≠ -1 and FTC continuity, F-004 ln(1+x) interval) concern formula conditions.

## [F-002/R] Limit laws and L’Hôpital’s rule now carry their hypotheses
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-002
- status: resolved
- note: Limit table now opens "If lim f(x) = L and lim g(x) = M as x → a, where L and M are real numbers" (OpenStax V1 Thm 2.5, p.161) and writes the limits at x → a. L’Hôpital moved out of the table into a statement with the hypotheses of V1 Thms 4.12-4.13 (pp.455, 457): f and g differentiable on an open interval containing a (except possibly at a), 0/0 or ∞/∞ form, conclusion holds provided the limit on the right exists or is ±∞.

## [F-003/R] Power rule n ≠ −1 and FTC continuity added
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-003
- status: resolved
- note: Power-rule row now reads "n ≠ −1 (for n = −1: ln|x| + C)" per V1 Thm 4.15 (p.488) and the antiderivative of 1/x (p.486); the FTC sentence now requires f continuous on [a, b] and F any antiderivative of f, per V1 Thm 5.5 FTC Part 2 (p.555).

## [F-004/R] ln(1+x) interval corrected to −1 < x ≤ 1
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-004
- status: resolved
- note: Maclaurin row for ln(1+x) now reads −1 < x ≤ 1. NIST DLMF eq. 4.6.1: ln(1+z) = z − z^2/2 + z^3/3 − ..., |z| ≤ 1, z ≠ −1; at x = −1 the series is the negative harmonic series.

## [F-005/R] Partial fractions row covers irreducible quadratic factors
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-005
- status: resolved
- note: Row now reads "Decompose denominator into linear and irreducible quadratic factors", per OpenStax V2 §3.4 problem-solving strategy step 2 (p.267, PDF p.275: factor into the product of linear and irreducible quadratic factors).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: high
- checks_run: Re-verified after resolving F-002 to F-005: limit laws with L, M real = V1 Thm 2.5; continuity = V1 p.180; derivative = V1 eq. 3.6; power, product, quotient, chain = V1 Thms 3.3, 3.5, 3.6, eq. 3.17; (ln x)′ = 1/x (x > 0) = Thm 3.15; (b^x)′ = b^x ln b = eq. 3.34; L’Hôpital hypotheses = Thms 4.12-4.13; ∫x^n dx with n ≠ −1 = Thm 4.15, n = −1 gives ln|x| + C (p.486); FTC with f continuous on [a, b] = Thm 5.5; substitution u = g(x), du = g′(x)dx = Thm 5.7; integration by parts = V2 Thm 3.1; partial fractions (linear and irreducible quadratic) = V2 §3.4; improper integral as lim of ∫_0^b = V2 eq. 3.16; partial derivative holds the other variable fixed = V3 §4.3; joint cdf as double integral of the density = G&S Def. 4.6; geometric Σ r^k = 1/(1 − r), |r| < 1 = V2 eq. 5.7 with a = 1; Maclaurin = Taylor at 0 = V2 eq. 6.5; e^x series = DLMF 4.2.19; ln(1+x) on −1 < x ≤ 1 = DLMF 4.6.1; (1+x)^k with |x| < 1 = DLMF 4.6.7. Examples recomputed: S(t) = e^{−λt} gives S′ = −λe^{−λt}, μ = λ; E[X] = [−x e^{−λx}]_0^∞ + ∫_0^∞ e^{−λx} dx = 0 + 1/λ; perpetuity Σ_{k≥1} v^k = v/(1 − v) = 1/i with v = 1/(1+i).
- sources_checked: OpenStax, Calculus Volume 1 (Strang, Herman et al., 2016), Thm 2.5 p.161 (PDF p.169); continuity def. p.180 (PDF p.188); derivative def. eqs. 3.5-3.6 p.220 (PDF p.228); Thm 3.3 p.249, Thm 3.5 p.253, Thm 3.6 p.255 (PDF pp.257-263); chain rule eq. 3.17 p.288 (PDF p.296); Thms 3.15-3.16 pp.324-327 (PDF pp.332-335); Thms 4.12-4.13 pp.455, 457 (PDF pp.463, 465); antiderivative ln|x| + C p.486 (PDF p.494); Thm 4.15 p.488 (PDF p.496); Thm 5.5 p.555 (PDF p.563); Thm 5.7 p.584 (PDF p.592), sha256:202c86537285adf7e5abeb64057c39ee7333ad8c8473b6dd6a9ddf3e72443286 — https://assets.openstax.org/oscms-prodcms/media/documents/CalculusVolume1-OP.pdf; OpenStax, Calculus Volume 2 (Strang, Herman et al., web PDF), Thm 3.1 p.232 (PDF p.240, page image); §3.4 partial fractions, strategy step 2 p.267 (PDF p.275); §3.7 Def. eq. 3.16 p.288 (PDF p.296, page image); §5.2 geometric series Def. eq. 5.7 p.401 (PDF p.409, page image); §6.3 Taylor/Maclaurin Def. eq. 6.5 p.498 (PDF p.506), sha256:f6ac06038088711766e5b664a8114c8fcb0b7b88cfb38e92bbaf56ba2df43f4a — https://assets.openstax.org/oscms-prodcms/media/documents/calculus-volume-2_-_WEB.pdf; OpenStax, Calculus Volume 3 (Strang, Herman et al., 2016), §4.3 partial derivatives, eq. 4.12 and the fix-one-variable argument, PDF pp.377-379, sha256:63d36af23d6f9a163b5e627aaa714b63e4196d8159b9d5fa3ea93bdbdd284ca9 — https://assets.openstax.org/oscms-prodcms/media/documents/CalculusVolume3-OP.pdf; NIST Digital Library of Mathematical Functions, §4.6 Power Series, eqs. 4.6.1 and 4.6.7 (HTML fetched 2026-09-27), sha256:dda80a4ebca6bab85fc738f032fe4fe06100a976a0728f2a8651715903addec6 — https://dlmf.nist.gov/4.6; NIST Digital Library of Mathematical Functions, §4.2 eq. 4.2.19 exp series (HTML fetched 2026-09-27), sha256:7b3a39ea2b1dc72440b0469070ef5d9e857ad09673e010036c06580d450bd50c — https://dlmf.nist.gov/4.2; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.2 Def. 4.6 joint cumulative distribution (p.165, PDF p.173), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T18:41Z/6d53
- date: 2026-10-30
- status_set: verified
- confidence: high
- checks_run: Diff vs 0287511f is additions only (no existing line changed or removed); earlier content unchanged and its prior sources re-cited; every added claim/formula read against the cited section; every added example recomputed (incl. numeric quadrature where relevant); no question's numbers, scenario or wording on the page (compared with the item question files); Optimization: closed-interval method, second derivative test, constraint substitution and domain of consideration (OpenStax §4.3, Thm 4.11, §4.7); vertex -q/(2p) from g'=0 with g''=2p>0; feasible interval for a probability parameter from G&S Thm 1.1 (probabilities in [0,1]); x(12-x) example recomputed; integral additivity eq. 5.14 and |x| example 5/2 recomputed; finite geometric sum read off the Vol 2 page image
- sources_checked: OpenStax, Calculus Volume 1 (Strang, Herman et al., 2016), Thm 2.5 p.161 (PDF p.169); continuity def. p.180 (PDF p.188); derivative def. eqs. 3.5-3.6 p.220 (PDF p.228); Thm 3.3 p.249, Thm 3.5 p.253, Thm 3.6 p.255 (PDF pp.257-263); chain rule eq. 3.17 p.288 (PDF p.296); Thms 3.15-3.16 pp.324-327 (PDF pp.332-335); Thms 4.12-4.13 pp.455, 457 (PDF pp.463, 465); antiderivative ln|x| + C p.486 (PDF p.494); Thm 4.15 p.488 (PDF p.496); Thm 5.5 p.555 (PDF p.563); Thm 5.7 p.584 (PDF p.592), sha256:202c86537285adf7e5abeb64057c39ee7333ad8c8473b6dd6a9ddf3e72443286 — https://assets.openstax.org/oscms-prodcms/media/documents/CalculusVolume1-OP.pdf; OpenStax, Calculus Volume 2 (Strang, Herman et al., web PDF), Thm 3.1 p.232 (PDF p.240, page image); §3.4 partial fractions, strategy step 2 p.267 (PDF p.275); §3.7 Def. eq. 3.16 p.288 (PDF p.296, page image); §5.2 geometric series Def. eq. 5.7 p.401 (PDF p.409, page image); §6.3 Taylor/Maclaurin Def. eq. 6.5 p.498 (PDF p.506), sha256:f6ac06038088711766e5b664a8114c8fcb0b7b88cfb38e92bbaf56ba2df43f4a — https://assets.openstax.org/oscms-prodcms/media/documents/calculus-volume-2_-_WEB.pdf; OpenStax, Calculus Volume 3 (Strang, Herman et al., 2016), §4.3 partial derivatives, eq. 4.12 and the fix-one-variable argument, PDF pp.377-379, sha256:63d36af23d6f9a163b5e627aaa714b63e4196d8159b9d5fa3ea93bdbdd284ca9 — https://assets.openstax.org/oscms-prodcms/media/documents/CalculusVolume3-OP.pdf; NIST Digital Library of Mathematical Functions, §4.6 Power Series, eqs. 4.6.1 and 4.6.7 (HTML fetched 2026-09-27), sha256:dda80a4ebca6bab85fc738f032fe4fe06100a976a0728f2a8651715903addec6 — https://dlmf.nist.gov/4.6; NIST Digital Library of Mathematical Functions, §4.2 eq. 4.2.19 exp series (HTML fetched 2026-09-27), sha256:7b3a39ea2b1dc72440b0469070ef5d9e857ad09673e010036c06580d450bd50c — https://dlmf.nist.gov/4.2; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.2 Def. 4.6 joint cumulative distribution (p.165, PDF p.173), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; OpenStax, Calculus Volume 1 (Strang, Herman et al., 2016), §4.3 Problem-Solving Strategy: Locating Absolute Extrema over a Closed Interval p.372 (PDF p.380); Thm 4.11 Second Derivative Test p.400 (PDF p.408); §4.7 Problem-Solving Strategy: Solving Optimization Problems, steps 4-5 (use the constraint to write the quantity as a function of one variable; identify the domain of consideration) p.441 (PDF p.449); §5.2 eq. 5.14 p.538 (PDF p.546), sha256:202c86537285adf7e5abeb64057c39ee7333ad8c8473b6dd6a9ddf3e72443286 — https://assets.openstax.org/oscms-prodcms/media/documents/CalculusVolume1-OP.pdf; OpenStax, Calculus Volume 2 (Strang, Herman et al., web PDF), §5.2 Geometric Series, S_k=a(1-r^k)/(1-r) for r != 1 and S_k -> a/(1-r) for |r|<1, p.401 (PDF p.409, page image read), sha256:f6ac06038088711766e5b664a8114c8fcb0b7b88cfb38e92bbaf56ba2df43f4a — https://assets.openstax.org/oscms-prodcms/media/documents/calculus-volume-2_-_WEB.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Theorem 1.1 (P(E)>=0, P(Omega)=1, monotonicity), p.22 (PDF p.30), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T01:07Z/3baf
- date: 2026-11-04
- status_set: verified
- confidence: high
- checks_run: diff only (b578a615): FTC 'where F'(x)=f(x)' moved from the formula box to a bullet, meaning unchanged; three opening bullets read in G&S Def. 2.1, Thm 2.1, Def. 6.4, eq. 5.2 (Poisson) with the page's verified e^x series; idea card follows from the same; exam bullets: Exam P syllabus PDF p.1 states calculus is assumed, grep finds 0 questions tagged Concepts/Calculus, p-171 maximizes Var(XY) (consistency); traps — sum from k=1 is r/(1-r) from OpenStax Vol 2 eq. 5.7 with a=r, 1/(1-v)=(1+i)/i vs v/(1-v)=1/i recomputed at i=5% (21 vs 20); Type I region inner limits read in OpenStax Vol 3 §5.2; chain-rule trap read in G&S Cor. 5.1 and checked in code (Y=2X, X~Exp(1): dropping g' integrates to 2)
- sources_checked: SOA Probability Exam (Exam P) syllabus, November 2026, introduction: an understanding of calculus, including series, differentiation, and integration is assumed (PDF p.1), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Def. 2.1 density P(a<=X<=b) = int_a^b f (p.59, PDF p.67); Thm 2.1 d/dx F(x) = f(x) via the Fundamental Theorem of Calculus (p.61, PDF p.69); eq. 5.2 Poisson distribution, values must sum to 1 (p.189, PDF p.197); Thm 5.1 and Cor. 5.1 f_Y(y) = f_X(phi^-1(y)) d/dy phi^-1(y) (p.210, PDF p.218); Def. 6.4 E(X) = int x f(x) dx (p.268, PDF p.276), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; OpenStax, Calculus Volume 2, §5.2 Infinite Series (web), Definition, eq. 5.7: sum_{n>=1} a r^(n-1) = a/(1-r) for |r|<1, and S_k = a(1-r^k)/(1-r), sha256:23f52fc4e749f10aea27cd134eaf650430594beb5356f1af81fb5a82c7f5735c — https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series; OpenStax, Calculus Volume 3, §5.2 Double Integrals over General Regions (web), Type I region D = {a<=x<=b, g1(x)<=y<=g2(x)}: inner limits are functions of the outer variable, sha256:c715085bda7da7011462c865ca0bc0867b5edb0bbbe87ce69d9c3f7b280ab25b — https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions
- note: Diff-only re-pass after the concept-page restructure; no findings.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T04:24Z/40e5
- date: 2026-11-04
- status_set: verified
- confidence: high
- checks_run: diff only (wording pass, 94c30f2a): idea card's new opening (a continuous random variable takes any single value with probability 0) read in G&S p.60 (P({x}) of a single point is 0); 'integrating x f(x) gives the mean' = G&S Def. 6.4; differentiating the CDF returns the density = G&S Thm 2.1 (FTC); splitting-integral sentence moved to a bullet unchanged; Maclaurin series = Taylor series about a = 0 read in OpenStax Calc 2 §6.3, displayed formula unchanged; finite geometric limit a/(1-r) for |r|<1 same claim (OpenStax §5.2); optimization bullet split in two, no change; L'Hopital, piecewise |x| example (1/2 + 2 = 5/2), definition sentence and traps reworded with no fact, number or formula changed
- sources_checked: SOA Probability Exam (Exam P) syllabus, November 2026, introduction: an understanding of calculus, including series, differentiation, and integration is assumed (PDF p.1), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Def. 2.1 density P(a<=X<=b) = int_a^b f (p.59, PDF p.67); Thm 2.1 d/dx F(x) = f(x) via the Fundamental Theorem of Calculus (p.61, PDF p.69); eq. 5.2 Poisson distribution, values must sum to 1 (p.189, PDF p.197); Thm 5.1 and Cor. 5.1 f_Y(y) = f_X(phi^-1(y)) d/dy phi^-1(y) (p.210, PDF p.218); Def. 6.4 E(X) = int x f(x) dx (p.268, PDF p.276), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; OpenStax, Calculus Volume 2, §5.2 Infinite Series (web), Definition, eq. 5.7: sum_{n>=1} a r^(n-1) = a/(1-r) for |r|<1, and S_k = a(1-r^k)/(1-r), sha256:23f52fc4e749f10aea27cd134eaf650430594beb5356f1af81fb5a82c7f5735c — https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series; OpenStax, Calculus Volume 3, §5.2 Double Integrals over General Regions (web), Type I region D = {a<=x<=b, g1(x)<=y<=g2(x)}: inner limits are functions of the outer variable, sha256:c715085bda7da7011462c865ca0bc0867b5edb0bbbe87ce69d9c3f7b280ab25b — https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 continuous density: as dx -> 0 the probability P({x}) of a single point is 0 (p.60, PDF p.68), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; OpenStax, Calculus Volume 2, §6.3 Taylor and Maclaurin Series (web), Definition: if a = 0 the Taylor series for f at a is known as the Maclaurin series; the Taylor series for f at 0 is the Maclaurin series, sha256:d31b601074d1b8cc7241191e2d4ec581e3524ae4ec5907a6c500f2ad4683f9dd — https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series
- note: Wording pass: the two sharpened claims (single value has probability 0; Maclaurin = Taylor at 0) are sourced. No findings.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:03Z/b32c
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: FTC with f continuous and any antiderivative = OpenStax Vol1 Thm 5.5; L'Hôpital hypotheses and both forms = OpenStax Vol1 Thms 4.12-4.13; power rule n≠−1, by parts, partial fractions incl. irreducible quadratics = OpenStax Vol2 §3.4; density integrates to probabilities, F'=f, E[X]=∫x f = G&S Def. 2.1, Thm 2.1, Def. 6.4; single value probability 0 = G&S Ex. 2.7; transformed density with inner derivative = G&S Thm 5.1; exponential CDF, density, mean 1/r, hazard −S'/S constant = Siegrist Ch.13 Exponential Distribution; geometric series finite and infinite = OpenStax Vol2 §5.2; Maclaurin = Taylor at 0, e^x series = §6.3; binomial series |x|<1 = §6.4; ln(1+x) on −1<x≤1 = DLMF 4.6.1; double integral inner limits depend on outer variable = OpenStax Vol3 §5.2. 'On other exams': Exam P assumes calculus incl. series, differentiation, integration (syllabus p.1); FM assumes calculus and examines level annuities and perpetuities (syllabus p.1, p.3), whose present values are geometric sums (perpetuity Try-it); FAM examines the force of mortality function (syllabus p.6); MAS-II 'Thorough knowledge of calculus and probability is assumed' (outline p.5). Recomputed in python: e^−0.4−e^−1=0.3024; E[X]=500, E[X^2]=500,000, variance 250,000; expected payment 500e^−0.4=335.16 and retained 164.84 (numerical integral 164.840) summing to 500; ∫_{−1}^{2}|x|=5/2; P(X<Y)=1/2; vertex 1000/2=500; max x(12−x)=36 at 6; Σk C(4,k) etc. n/a; μ(t)=λ; perpetuity v/(1−v)=1/i; f_Y=1/(2√y) integrates to 1; Poisson Σ=1. Links/embed resolve; $$ balanced.
- sources_checked: SOA, Probability Exam (Exam P) syllabus, November 2026, introduction (calculus incl. series, differentiation, integration assumed, PDF p.1) and Topic 1 General Probability learning objective and outcomes a-g (PDF p.2), read 2026-11-06, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 Ex. 2.7 continuous model assigns probability 0 to each single outcome, probabilities from a density over intervals (p.55, PDF p.63), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 Def. 2.1 density, Thm 2.1 F'(x)=f(x) via the FTC (pp.59-61, PDF pp.67-69); §5.2 Thm 5.1/Cor. 5.1 density of a transformed variable (p.210, PDF p.218); Def. 6.4 E(X)=∫x f(x)dx (p.268, PDF p.276), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, Ch.13 The Poisson Process, section The Exponential Distribution: F^c(t)=e^(-rt), f(t)=re^(-rt), failure rate h=f/F^c with -h=(F^c)'/F^c, constant failure rate characterizes the exponential, read 2026-11-06, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html; OpenStax, Calculus Volume 1 (PDF), Thm 4.12 L'Hôpital's Rule 0/0 case and Thm 4.13 ∞/∞ case (hypotheses: differentiable on an open interval containing a except possibly at a; limit on the right exists or is ±∞) (PDF pp.463-465), Thm 5.5 Fundamental Theorem of Calculus Part 2 (f continuous on [a,b], F any antiderivative) (PDF p.563), read 2026-11-06, sha256:202c86537285adf7e5abeb64057c39ee7333ad8c8473b6dd6a9ddf3e72443286 — https://assets.openstax.org/oscms-prodcms/media/documents/CalculusVolume1-OP.pdf; OpenStax, Calculus Volume 2 (PDF), §3.4 Partial Fractions incl. irreducible quadratic factors (PDF pp.275-278), read 2026-11-06, sha256:f6ac06038088711766e5b664a8114c8fcb0b7b88cfb38e92bbaf56ba2df43f4a — https://assets.openstax.org/oscms-prodcms/media/documents/calculus-volume-2_-_WEB.pdf; OpenStax, Calculus Volume 2, §5.2 Infinite Series (web): S_k = a(1-r^k)/(1-r) for r≠1, Σ_(n≥1) a r^(n-1) = a/(1-r) for |r|<1, read 2026-11-06, sha256:23f52fc4e749f10aea27cd134eaf650430594beb5356f1af81fb5a82c7f5735c — https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series; OpenStax, Calculus Volume 2, §6.3 Taylor and Maclaurin Series (web): Maclaurin series = Taylor series at a=0; Example 6.12a e^x = Σ x^n/n!, read 2026-11-06, sha256:d31b601074d1b8cc7241191e2d4ec581e3524ae4ec5907a6c500f2ad4683f9dd — https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series; OpenStax, Calculus Volume 2, §6.4 Working with Taylor Series (web): binomial series for (1+x)^r converges for |x|<1; Table 6.1 incl. ln(1+x), read 2026-11-06, sha256:fa4db7d5fe8747c4cb81744feb0b74b425aa650201cd46e28c4c21ff94a74f9a — https://openstax.org/books/calculus-volume-2/pages/6-4-working-with-taylor-series; OpenStax, Calculus Volume 3, §5.2 Double Integrals over General Regions (web): inner limits as functions of the outer variable, read 2026-11-06, sha256:c715085bda7da7011462c865ca0bc0867b5edb0bbbe87ce69d9c3f7b280ab25b — https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions; NIST DLMF §4.6(i) eq. 4.6.1: ln(1+z) = z − z^2/2 + z^3/3 − ⋯, |z| ≤ 1, z ≠ −1, read 2026-11-06, sha256:e24188e2fe24e129346bdcfd540d411df79d9357e86e9c263b06dcc57c54ba58 — https://dlmf.nist.gov/4.6; SOA, Financial Mathematics Exam (FM) syllabus, 2026: basic knowledge of calculus assumed (p.1); Topic 2 Annuities/cash flows, outcome b: level annuity finite term, level perpetuity (p.3), read 2026-11-06, sha256:055ccb5e05a984e8c1397521608e7b3678115df190c76a802c2aedea83bfa03f — https://www.soa.org/globalassets/assets/files/edu/2026/syllabi/2026-06-exam-fm-syllabus.pdf; SOA, FAM syllabus, Spring 2027: long-term topic outcomes a-d, survival models and the force of mortality function (p.6), read 2026-11-06, sha256:da98474b74b0a9e9153b8ce198f30195dfbe394b3e300e785e58f12663b447e4 — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-2-fam-syllabus.pdf; CAS, Exam MAS-II Content Outline 2026, Assumed Knowledge: 'Thorough knowledge of calculus and probability is assumed' (PDF p.5), read 2026-11-06, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Rewritten page, including the new 'On other exams' section, re-checked against OpenStax, G&S, Siegrist, DLMF and the Exam P, FM, FAM and MAS-II syllabi; every number recomputed and agrees. No findings.

## [F-006] Unsourced claim about what the exam's densities need
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-19T03:02Z/3d8e
- date: 2026-12-19
- severity: minor
- status: open
- locus: Techniques of integration, line 53
- claim: Finding the antiderivative is the work, and four techniques cover almost every density on the exam.
- evidence: No source read this session says how many integration techniques the Exam P densities need. The Exam P syllabus (Nov 2026, PDF p.1) only says calculus, including integration, is assumed; the four techniques themselves are standard (OpenStax Calculus Vol. 1 §4.10, §5.5; Vol. 2 §3.1, §3.4). The words 'almost every density on the exam' are a claim about the exam that nothing backs.
- source_rank: 1
- proposed_action: Drop 'and four techniques cover almost every density on the exam', or say only which techniques the table lists. A writer should reword it; this sentence was not changed here.
- applied: false
- fingerprint: 6092550e2447

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:02Z/3d8e
- date: 2026-12-19
- status_set: verified
- confidence: medium
- checks_run: full re-check of the page as rewritten into the short concept shape (not a diff pass); prior log read in full (no open findings, no human comments); every number on the page recomputed in python before comparing (rank 5, falsify only: all agree); wiki-links, heading anchors and Media embeds resolve; $$ and \begin/\end balanced. Page-specific: every formula and table row matched to the OpenStax section named in the sources; probability uses (density areas, E[X], CDF as antiderivative, transformed density, hazard −S′/S, joint CDF partial derivative) to G&S, Siegrist and Pishro-Nik. Numbers: e^{-0.4}−e^{-1}=0.302, mean 500 by parts, ∫3x^{-4}=1, Y=X² density, expected payment 500e^{-0.4}=335.16 (also by numerical integration), P(X<Y)=1/2, min 250,000, perpetuity 1/i. One minor finding opened (unsourced claim about the exam).
- sources_checked: SOA, Probability Exam (Exam P) syllabus, November 2026, introduction: calculus incl. series, differentiation and integration assumed (PDF p.1), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §2.2 continuous model assigns probability 0 to each outcome, probabilities as areas under the density (PDF pp.63, 67-69); Thm 5.1/Cor. 5.1 density of a transformed variable (PDF p.218); Def. 6.4 E(X)=∫x f(x)dx (PDF p.276), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Poisson process > The Exponential Distribution: failure rate h=f/F^c; constant failure rate characterizes the exponential, read 2026-12-19, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.2.2 Joint CDF: f_XY = ∂²F_XY/∂x∂y, read 2026-12-19, sha256:6ae633ddf4fa944ab537f5edc8aeb0887d3ebaf3ce51e72789b15376f2a28cc0 — https://www.probabilitycourse.com/chapter5/5_2_2_joint_cdf.php; OpenStax, Calculus Volume 1, §5.3 FTC Part 2 (f continuous on [a,b], F any antiderivative), read 2026-12-19, sha256:2dcd17fba7ca1ab1e995bfa8b39efefefc3cde41adec1e6fd5821b2fd7583605 — https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus; OpenStax, Calculus Volume 1, §5.2 additivity ∫_a^b=∫_a^c+∫_c^b, read 2026-12-19, sha256:1d96760182f93613d83dd55a886c20974398111fd1942b8ceb3de76858da5cfa — https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral; OpenStax, Calculus Volume 1, §4.10 power rule for integrals n≠−1, ∫1/x=ln|x|+C, read 2026-12-19, sha256:94cad6cac70d0385bc39b975a210e9510adfdec38e4d6501e943b3467a5f4e36 — https://openstax.org/books/calculus-volume-1/pages/4-10-antiderivatives; OpenStax, Calculus Volume 1, §5.5 substitution u=g(x), du=g′(x)dx, read 2026-12-19, sha256:0e1a55f525a749062338323f1805fcd7b9b8c34253e414e1630dbcec8a5d14f9 — https://openstax.org/books/calculus-volume-1/pages/5-5-substitution; OpenStax, Calculus Volume 2, §3.1 integration by parts ∫u dv=uv−∫v du, read 2026-12-19, sha256:c462033f7ce615a027fdb1f2499440452c6ad45a3d9e545f278cc80db68dbdb0 — https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts; OpenStax, Calculus Volume 2, §3.4 partial fractions: linear and irreducible quadratic factors, read 2026-12-19, sha256:485b117a812e044dd086f5e3a20ae9da81c24cfbe9ab371875529787abe96162 — https://openstax.org/books/calculus-volume-2/pages/3-4-partial-fractions; OpenStax, Calculus Volume 2, §3.7 improper integral ∫_a^∞=lim_{t→∞}∫_a^t, read 2026-12-19, sha256:8239381c6e4cdcbc0cf32fdf991651151df5ba4f55c6ba410b63bbc711844965 — https://openstax.org/books/calculus-volume-2/pages/3-7-improper-integrals; OpenStax, Calculus Volume 1, §4.8 L'Hôpital's rule 0/0 and ∞/∞ cases: differentiable on an open interval containing a except possibly at a; limit on the right exists or is ±∞, read 2026-12-19, sha256:6808cec994eeafff1ac3e8589b79997cd894a3222443383a07d63a48496203d7 — https://openstax.org/books/calculus-volume-1/pages/4-8-lhopitals-rule; OpenStax, Calculus Volume 1, §3.1 f′(a)=lim_{h→0}(f(a+h)−f(a))/h, instantaneous rate of change, read 2026-12-19, sha256:fd1cecd25cc095a37d95974e0a6e7734d3152d9092c05326fc0dde4e5b2187b3 — https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative; OpenStax, Calculus Volume 1, §3.3 power, product and quotient rules, read 2026-12-19, sha256:253b21870273be5798be35bc1956d7c908733c8898d013ce57c9e2f9795f1b1c — https://openstax.org/books/calculus-volume-1/pages/3-3-differentiation-rules; OpenStax, Calculus Volume 1, §3.6 chain rule h′(x)=f′(g(x))g′(x), read 2026-12-19, sha256:c0188250ad0f586f9bfb79e8a7f8976cb8a88b167b81f38a5373af9e915169e0 — https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule; OpenStax, Calculus Volume 1, §3.9 d/dx b^x=b^x ln b, d/dx ln x=1/x, read 2026-12-19, sha256:debd72d10fef4728360881e524c1cfc7d997631a36149a18d7a9a7c3c8ce86a5 — https://openstax.org/books/calculus-volume-1/pages/3-9-derivatives-of-exponential-and-logarithmic-functions; OpenStax, Calculus Volume 1, §4.3 absolute extrema at endpoints or critical points, read 2026-12-19, sha256:411f43e878105f023707118012a13666a38a6e2bb7770154132e487464cdaae1 — https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima; OpenStax, Calculus Volume 1, §4.5 second derivative test, read 2026-12-19, sha256:22c62259e2de72c6dbca17e8bf20871219dc186455e700b4031cd568b374571c — https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph; OpenStax, Calculus Volume 3, §5.2 double integrals over general regions: inner limits g1(x)≤y≤g2(x), read 2026-12-19, sha256:9e3e27986940ffbe23ad1f290145186253d76d49eac9d522d78ef3b0b0da55f2 — https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions; OpenStax, Calculus Volume 3, §4.3 partial derivatives hold the other variables constant, read 2026-12-19, sha256:8fc8d16f95a3a7c315e8f62eb386c15a99eceb89e30a9c04ed82e5fc7c1675bb — https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives; OpenStax, Calculus Volume 2, §5.2 geometric series S_k=a(1−r^k)/(1−r), r≠1; Σ ar^{n−1}=a/(1−r) for |r|<1, read 2026-12-19, sha256:041e10fc162bf2d6b57901382f887039e2e3dad8f9732599a449cf48fd7856f6 — https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series; OpenStax, Calculus Volume 2, §6.3 Maclaurin series = Taylor series at a=0; e^x=Σx^n/n!, read 2026-12-19, sha256:e877ecfc7a135fa47b93b1a7fa3819abedc018744bdfc632035d64a40efb221a — https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series; OpenStax, Calculus Volume 2, §6.4 binomial series for (1+x)^r converges for |x|<1, read 2026-12-19, sha256:b73f3165edc74cf0321e1e76147c0ba2a7db07671128ef412c9e9cf714cf36ab — https://openstax.org/books/calculus-volume-2/pages/6-4-working-with-taylor-series; NIST DLMF, §4.6(i) eq. 4.6.1 ln(1+z) series, |z|≤1, z≠−1, read 2026-12-19, sha256:f3cc5bddd64eedb58bdd6f8f8870eb1d4aac2ac1d14421a108391639406724e4 — https://dlmf.nist.gov/4.6; SOA, Financial Mathematics Exam (FM) syllabus, 2026, Topic 2 outcome b: level annuity finite term, level perpetuity (p.3), read 2026-12-19, sha256:055ccb5e05a984e8c1397521608e7b3678115df190c76a802c2aedea83bfa03f — https://www.soa.org/globalassets/assets/files/edu/2026/syllabi/2026-06-exam-fm-syllabus.pdf
- note: Full re-check after the rewrite into the short concept shape; checker did not write the page. Medium because one minor finding is open. No edits made.
