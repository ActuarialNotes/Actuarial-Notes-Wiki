---
target: questions/exam-mas-i/masi-an-178.md
created: 2026-12-23
---

## [F-001] Whether option C is true depends on which deviance is meant
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- severity: major
- status: open
- locus: option C and its explanation
- claim: For a normal response with the identity link, the deviance equals the residual sum of squares.
- evidence: The CAS monograph, section 6.1.2, note 12 (PDF p.73), says texts disagree on the name: Dobson & Barnett, the MAS-I reading, call 2[l(saturated) - l(model)] the deviance, which the monograph calls the scaled deviance. For a normal response that quantity is the residual sum of squares divided by sigma squared, so under the reading's definition option C is false unless sigma squared is 1. Under the monograph's unscaled deviance, and in statsmodels (deviance and residual sum of squares both 27,375.73 on a simulated fit with dispersion 9.13), it is true. The explanation defines only the scaled deviance D* and then gives the unscaled D for option C without saying the two differ.
- source_rank: 2
- proposed_action: Say 'unscaled deviance' in option C, and in the explanation say that D = phi D*, so D* is the residual sum of squares divided by sigma squared.
- applied: false
- fingerprint: 0b88e5534997

## [C-001] Validation pass — disputed
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: disputed
- checks_run: solved from the stem before reading the key, answers agree; every option judged; A, B, D and E hold as marked; C holds only for the unscaled deviance
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §6.1.2-6.2.1 PDF pp.73-75 (deviance definitions and note 12, saturated deviance zero, same distribution needed, added predictors), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: The readings use the name for two different quantities, and option C is true for only one of them.

## [C-002] F-001 re-checked after the rewording: still open
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:45Z/d812
- date: 2026-12-23
- locus: option C and the first paragraph of the explanation
- note: Option C now says 'unscaled deviance', as F-001 proposed, but that wording doesn't settle it. The CAS monograph, section 6.1.2, note 12 (PDF p.73), says Dobson & Barnett use both names the other way round: their 'deviance' is the monograph's scaled deviance, and their 'scaled deviance' is that amount multiplied by the dispersion parameter, which is the monograph's unscaled deviance. A reader of Dobson & Barnett can take 'unscaled deviance' as their plain deviance, which is the residual sum of squares divided by sigma squared, and mark C false. In the explanation, 'Texts differ on which of the two they call the deviance' leaves out that 'scaled' is also swapped, so 'The scaled deviance is this sum divided by sigma squared' is wrong in the reading's terms. The formulas are right: D = phi D*, phi = sigma squared for a normal response, and D is the residual sum of squares. This replaces F-001's proposed action: define the deviance in the stem as 2[l(saturated) - l(model)], and have option C say that for a normal response with the identity link and variance sigma squared it equals the residual sum of squares divided by sigma squared. B, C and E then hold under any naming.

## [C-003] Validation pass — disputed
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:45Z/d812
- date: 2026-12-23
- status_set: disputed
- checks_run: reworded option C and explanation read cold against note 12; A, B, D and E hold as marked; every formula in the explanation is right
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §6.1.2-6.2.1 PDF pp.73-75 (deviance definitions and note 12, saturated deviance zero, same distribution needed, added predictors), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: Option C still depends on whose names are used, so F-001 stays open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:45Z/3315
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The stem now defines the deviance as 2[l(saturated) - l(model)], and option C says it equals the residual sum of squares divided by sigma squared. No option depends on what a text calls the quantity, and the naming sentences are gone.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:45Z/3315
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: whole question read cold after the rewrite; B, C and E follow from the stem's definition and A and D fail; with one known sigma squared in both log-likelihoods, the normal constants cancel and the deviance is RSS / sigma squared (388.1487 both ways on a simulated fit with sigma squared 9), and adding a predictor lowers it to 386.4597; definition, saturated deviance of 0, added predictors and same-distribution rule checked against the monograph
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §6.1.2-6.2.1 PDF pp.73-75 (deviance definitions and note 12, saturated deviance zero, same distribution needed, added predictors), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: B and C take the dispersion as the same value in both log-likelihoods, which is how the monograph defines the measure.
