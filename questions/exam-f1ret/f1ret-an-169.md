---
id: "f1ret-an-169"
exam: "Exam F1RET"
topic: "Plausible Adverse Scenario"
learning_objective: "Professionalism and standards of practice relative to plan funding"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Plausible+Adverse+Scenario
  - Concepts/Sensitivity+Analysis
  - Concepts/Actuarial+Communication
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:cfb1085b477d90855451ae1b1fd9d8545a4f31915a371d139cb0680e0112b4cb
  sources:
    - "CIA, Standards of Practice (April 1, 2026), paras. 3260.10 to 3260.13, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-169.md
---

A pension plan has assets of \$520 million at market value and a going-concern liability of \$500 million. The liability has a duration of 13. The assets are 45% bonds, with a duration of 8, and 55% shares.

The actuary, after talking with the plan sponsor, tests two plausible adverse scenarios:

- **Interest rates:** bond yields fall by 1.0%. The discount rate reflects the bonds' share of the assets, so it falls by 0.45%.
- **Asset values:** shares fall by 20%. The discount rate doesn't change.

Use duration alone to estimate each change.

## Part a (3 points)

Calculate the surplus or deficit after each scenario, in \$ millions to two decimal places.

### Answer

Interest rates: surplus of 9.47; asset values: deficit of 37.20

### Explanation

| (\$ millions) | Base | Interest rates | Asset values |
| :--- | ---: | ---: | ---: |
| Assets | 520.00 | ${}520 + 0.08(234) = 538.72$ | ${}520 - 0.20(286) = 462.80$ |
| Liability | 500.00 | ${}500(1 + 13 \times 0.0045) = 529.25$ | 500.00 |
| Surplus (deficit) | 20.00 | 9.47 | (37.20) |

## Part b (2 points)

The same report shows that a discount rate 1.0% lower raises the liability by about \$65 million. A reader asks why that is so different from the interest rate scenario. Explain.

### Explanation

The two tests answer different questions.

- The 1.0% test moves the discount rate alone. It shows how much the liability depends on that one assumption.
- The scenario is a fall in market yields. The discount rate falls by only 0.45%, because shares make up the rest of the expected return. The bonds also gain \$18.72 million.

The net effect of the scenario is a loss of \$10.53 million, compared with \$65 million in the 1.0% test.

## Part c (3 points)

The sponsor asks you to leave the asset scenario out of the report because it "will only frighten members". Evaluate the request, and draft two sentences for the report that state the result fairly.

### Explanation

**Sample answer**

I would not leave it out. The standards ask the actuary to consider the risks that threaten the plan and list deterioration of asset values among them. The sponsor's view helps in choosing scenarios, but the choice is mine. With 55% in shares, this is the plan's largest exposure, and a report without it would mislead the reader.

I can deal with the concern through the wording:

*"If share prices fell by 20% and nothing else changed, the plan would move from a surplus of \$20 million to a deficit of about \$37 million. This is a test of what could happen and not a prediction; if such a deficit remained at the next valuation, contributions might have to increase."*

Good answers give the result in dollars, say what is assumed, say that it isn't a forecast and state what follows from it.

Source: Canadian Institute of Actuaries, [Standards of Practice](https://www.cia-ica.ca/publications/226011e/) (April 2026), paragraphs 3260.10 to 3260.13; Actuarial Notes, *Plausible Adverse Scenario* and *Sensitivity Analysis*.
