---
id: "f2gb-an-008"
exam: "Exam F2GB"
topic: "Experience Study"
learning_objective: "Experience studies and predictive modelling"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Experience+Study
  - Concepts/Group+Long-Term+Disability+Termination+Study
  - Concepts/Mortality
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:f92da7f59c6e7d9a3a2c59db47b9ddc49340d62e5394797d1039500ff162312a
  sources:
    - "CIA, group long-term disability termination study, 2009-2015 (219012e), sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359"
    - "CIA, group life waiver of premium study, 2020 (220015e), sha256:781098283391cc8ab20707f8145a9a04ae5aa9da8bf6ecfda23396446908dcf7 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35655&fid=15713"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-008.md
---

A Canadian insurer is updating its group life and long-term disability (LTD) assumptions. An analyst proposes these sources:

| Task | Proposed source |
| :--- | :--- |
| Reserves for open LTD claims, all provinces | Canada Pension Plan (CPP) disability termination rates |
| Reserves for life insurance on waiver of premium | Krieger table (1970) |
| Number of new LTD claims to expect | Canadian Institute of Actuaries (CIA) group LTD termination study, 2009–2015 |

## Part a (4.5 points)

For each task, explain why the proposed source is a poor choice and recommend a better one.

### Explanation

1.5 points for each task:

- **Open LTD claims.** CPP pays only for a severe and prolonged disability, a stricter test than a group contract's own-occupation period. Fewer of its beneficiaries recover, so its rates would keep claims open too long and overstate reserves. The CIA's group LTD termination study measures group claims, with tables by region, gender, age and duration.
- **Waiver of premium.** The Krieger table is a U.S. table from 1970, and it isn't split by sex. The CIA's 2020 waiver study is Canadian and recent, and it gives deaths and recoveries separately. A waiver reserve needs both, because a recovery ends the waiver and a death pays the benefit.
- **New LTD claims.** The termination study starts with people who are already on claim. It says how long claims last and nothing about how many begin. The best start is the insurer's own incidence by age, sex and industry, blended with an outside incidence source on the same elimination period.

## Part b (2 points)

The CIA termination study's rates count claims and not dollars of benefit. It also reports that claims with benefits of \$8,000 a month or more ended at 91% of the table's rate. Explain why this matters for an insurer whose members include many highly paid professionals.

### Explanation

Points to make:

- A reserve is a sum of dollars, so what matters is how fast benefit dollars end.
- The largest claims end about 9% more slowly than the table assumes. A table that gives every claim the same weight understates the reserve for a block with many of them.
- The insurer should calculate its own actual-to-expected ratio by count and by amount, and look at claims with large benefits separately.

## Part c (1.5 points)

State three other checks to make before using an outside table.

### Explanation

Any three:

- The definition of disability or of the event counted
- The elimination period
- The population, such as country, province, industry and ages
- The years covered and the state of the job market in them
- Whether the rates include margins
- Whether insured plans and administrative services only plans are mixed

Source: Canadian Institute of Actuaries, group long-term disability termination study, 2009–2015 ([CIA](https://www.cia-ica.ca/publications/219012e/)); Canadian Institute of Actuaries, group life waiver of premium study, 2020 ([CIA](https://www.cia-ica.ca/publications/220015e/)).
