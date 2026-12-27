---
id: "pcpa-an-012"
exam: "Exam PCPA"
topic: "Data Visualization"
learning_objective: "Model Interpretation and Presentation"
difficulty: easy
type: matching
bloom: understand
wiki_link:
  - Concepts/Data+Visualization
  - Concepts/Histogram
  - Concepts/Scatter+Plot
answer: "1D 2A 3E 4B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6fcd910171b43f5a85e47b547376040f0bb43c24a954681c990be574e404871a
  sources:
    - "Few, Show Me the Numbers, 2nd ed., table of contents (publisher's PDF), ch.3 Differing Roles of Tables and Graphs, ch.6 Fundamental Variations of Graphs, sha256:e4e5b5ed484f452144ae85f18519c229f7a78a57daca05c9c5e03d108cc804cc — https://www.analyticspress.com/images/SMTN-TOC.pdf"
    - "Few, Effectively Communicating Numbers (Perceptual Edge), tables for precise values; lines for the shape of a series; bars must include zero, sha256:4de4c11e00faec2ea5fb3f4f31e240908e8356808a0253938d268359144f3a4e — https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf"
    - "Few, Graph Selection Matrix, associated with Show Me the Numbers, time series: lines; correlation: scatter plot; nominal comparison: bars, never lines; distribution: histogram, sha256:0a5982767727892168d2a40008ac32c9f5509e9ffaffc83d947334e7337fc93f — https://www.perceptualedge.com/articles/misc/Graph_Selection_Matrix.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-012.md
---

An actuary is choosing one display for each message in a project report. Match each message to the display that suits it best. Each option is used at most once.

## Items
1. The filing team needs the exact relativity of each of 12 territories, to three decimal places.
2. Average claim severity rose steadily over 24 consecutive quarters.
3. For 800 claims, repair cost tends to rise with the vehicle's value.
4. The Coastal region's loss ratio is well above that of the other five regions.

## Matches
- A) Line graph
- B) Bar graph with its axis starting at zero
- C) Histogram
- D) Table
- E) Scatter plot

## Explanation
**Item 1: D.** A table is the choice when the reader needs precise individual values. Three decimal places can't be read off **B**.

**Item 2: A.** The message is the shape of a change over time, and a line joins the quarters in order so that the trend shows. **D** holds the same 24 figures, but the reader would have to find the trend.

**Item 3: E.** The message is how two numeric variables move together across many claims, and a scatter plot draws one point for each claim. **C** shows the distribution of one variable at a time.

**Item 4: B.** The message compares six separate categories. A bar shows a value by its length, so the axis must start at zero for the comparison to be fair. **A** would join regions that have no order.

**C** is not used. A histogram shows how the values of a single numeric variable are distributed, which none of the four messages is about.

**Reading:** Few, *Show Me the Numbers*, Chapters 3 and 6, on when to use tables and graphs and which graph suits which relationship.
