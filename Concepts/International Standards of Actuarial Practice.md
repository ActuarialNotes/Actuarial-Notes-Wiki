---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:579bcdbe285fac4dab35fedbd236edb23b665e0125913485980edc216429f2cc
  sources:
    - "IAA, ISAP 1 (2018), 1.3 to 1.6 and 2.3 to 2.13, sha256:f845c45e744f6b4263387c4b13c90b7ea1ae5821c6d77f983b3a3e22c23327da — https://actuaries.org/app/uploads/2025/04/ISAP1_Review_adopted_1Dec2018_V2_16April2019-1.pdf"
    - "IAA, ISAP 4 (2019), introduction, 1.2, 2.2.2, sha256:49561af4b5ebcf4a1cf65b06017e46cf8b3e6e369a36b704720a4f88d62048fe — https://actuaries.org/app/uploads/2025/04/IAA_ISAP4_ApprovedFinal_21Nov2019-1.pdf"
    - "IAA, ISAP 5 (2018), 1.2, sha256:e6d76b64f3c8ef659421efda4cae4ea095ae57a937380aba5a60a62a81a87419 — https://actuaries.org/app/uploads/2025/04/ISAP5_ConformanceChanges_1Dec2018-1.pdf"
    - "IAA, ISAP 6 (2018), 1.2, sha256:2d53c8b455a9bd049dedf9069b64fdf68a142b396d9acca7ac14b4467ff294c0 — https://actuaries.org/app/uploads/2025/04/ISAP6_Final_Adopted1Dec2018-1.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/International Standards of Actuarial Practice.md
---

An **International Standard of Actuarial Practice** (ISAP) is a model standard published by the [[International Actuarial Association]] for local standard-setters to adopt or adapt. It binds an actuary only where a local standard-setter has adopted it, or where the actuary states in a report that the work complies with it.

Four ISAPs matter most to insurers:

| ISAP | Subject | When it applies |
| --- | --- | --- |
| 1 | General actuarial practice | Every actuarial service |
| 4 | [[IFRS 17]] insurance contracts | Work that supports an entity's IFRS 17 financial statements |
| 5 | Insurer enterprise risk models | Selecting, changing, building or using models for solvency, [[Capital Adequacy|capital adequacy]] and risk measures, including stress tests |
| 6 | [[Enterprise Risk Management|Enterprise risk management]] programs | Responsibility for, or a large part in, an insurer's program, including its own risk and solvency assessment ([[ORSA]]) |

An actuary must comply with ISAP 1 before claiming to comply with any other ISAP.

## Must, should and may

The verb in an ISAP sets the strength of its guidance:

- **Must** allows no departure, except where the law or the actuary's code conflicts with it.
- **Should** allows a departure if the report states its nature, reason and effect.
- **May** describes something that is permitted.

An actuary who departs in one of these permitted ways still complies with the ISAP.

## General practice under ISAP 1

- **Data.** The actuary considers whether the data are sufficient and reliable, and takes reasonable steps to check their consistency, completeness and accuracy. If a deficiency is material and cannot be resolved, the actuary declines the work, agrees with the client to modify it or obtain more data, or does it and discloses the deficiency.
- **[[Materiality]].** An omission or misstatement is material if the actuary expects it to significantly affect an intended user's decisions or reasonable expectations.
- **Assumptions.** The actuary, the client or the law may set them. If a report does not say who set one, the actuary is taken to be responsible.
- **Reliance on others.** The actuary may use data or analysis prepared by someone else, and either takes responsibility for it or discloses the reliance.
- **[[Peer Review|Peer review]].** The actuary considers whether an independent person who knows the practice area should review a report before it is delivered.
- **Subsequent events.** The actuary discloses an event after the valuation date that could materially change the results.
- **Proportionality.** The effort suits the nature, scale and complexity of the work.

> [!example]- How does ISAP 1 treat each of these assumptions? {Example}
> 1. The client prescribes a claims trend that the actuary finds reasonable.
> 2. The client prescribes a claims trend that the actuary finds clearly too low for the purpose.
> 3. The law fixes the discount rate.
> 4. The report uses an expense ratio and does not say who chose it.
>
> > [!answer]-
> > - Assumption 1: the actuary may disclose who prescribed it and that the actuary supports it.
> > - Assumption 2: the actuary discloses that they do not support it, who prescribed it, and why that party set it instead of the actuary.
> > - Assumption 3: the actuary discloses that the law set it, and whether this limits the use of the results for other purposes.
> > - Assumption 4: the actuary is taken to have accepted responsibility for it.

## IFRS 17 under ISAP 4

ISAP 4 covers actuarial services for preparing actual or pro forma IFRS 17 statements. An actuary who works for an auditor, a regulator or a buyer applies it as far as it is relevant.

The reporting entity stays responsible for the information in its statements. The actuary advises it, and the actuary's threshold for materiality is no higher than the entity's.

## How a country adopts an ISAP

1. **Adopt** the ISAP with only the changes its drafting instructions allow.
2. **Base** a local standard on it, with larger changes.
3. **Revise** an existing standard until it is substantially consistent with it.
4. **Conclude** that an existing standard is already substantially consistent.

Two standards are **substantially consistent** when there are no material gaps between them and they do not contradict each other.

> [!trap] Claiming ISAP 4 without ISAP 1
> ISAP 4 leaves out the general guidance on data, reliance and reporting because ISAP 1 gives it. A report that meets every paragraph of ISAP 4 and breaks ISAP 1 does not comply with ISAP 4.
