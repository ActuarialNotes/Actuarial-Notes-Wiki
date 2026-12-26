---
id: "f2fie-an-016"
exam: "Exam F2FIE"
topic: "Conceptual Framework for Financial Reporting"
learning_objective: "Financial reporting"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Conceptual+Framework+for+Financial+Reporting
  - Concepts/Fair+Value
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:6534ff07e0d4a060ce82b28d12fb9223b0e7ea0c413d8122d1fd594d6f87b68b
  sources:
    - "IFRS Foundation, Conceptual Framework Project Summary (March 2018), chapters 2 and 6, sha256:0e59b63faaddbcebad62b8fedc5ea467d5570458ad107ad9aa77b17d6678d80a — https://www.ifrs.org/content/dam/ifrs/project/conceptual-framework/fact-sheet-project-summary-and-feedback-statement/conceptual-framework-project-summary.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-016.md
---

An insurer in a country without IFRS 17 carries its bonds at fair value and its policy liabilities at an amount based on the interest rate when each policy was sold. At the start of the year the bonds are worth \$640 million, with a duration of 7.5. The liabilities are carried at \$600 million, which is also what they are worth at current rates, with a duration of 8. During the year all interest rates fall by 0.5 points. Ignore convexity and everything else that happens in the year.

## Part a (2 points)

Calculate the change in the insurer's reported equity, and the change if the liabilities were also measured at current rates.

### Answer

Reported equity rises by \$24 million; with both at current rates it doesn't change

### Explanation

- Bonds: ${}7.5(0.005)(640) = +24.0$
- Liabilities at current rates: ${}8(0.005)(600) = +24.0$, which lowers equity

Reported equity goes from \$40 million to \$64 million, because the carrying amount of the liabilities doesn't move. Measured on the same basis, the two changes cancel and equity stays at \$40 million.

## Part b (2 points)

Name the problem in the reported figures, and explain which fundamental quality of useful information it harms.

### Explanation

**Sample answer**

This is an **accounting mismatch**: related assets and liabilities are measured on different bases. The insurer shows a gain of 60% of its equity, although its economic position is the same.

It harms **faithful representation**. Each figure follows its own rule, but together they don't show the insurer's financial position and performance. A reader could conclude that the insurer has \$24 million more to pay out. The mismatch would show a false loss if rates rose.

## Part c (2 points)

The insurer suggests carrying the bonds at amortized cost, so that neither side moves. Compare this with measuring both sides at current values, using the framework's factors for choosing a measurement basis.

### Explanation

**Sample answer**

- **Both at cost** removes this mismatch and is cheap to apply. But neither figure then responds to rates. If the durations were far apart, the statements would hide a real loss, which is information investors would want.
- **Both at current values** shows any mismatch in duration when it happens, which is more relevant for an insurer that holds long guarantees. It costs more, and the value of the liabilities has to be estimated, because they aren't traded. That measurement uncertainty lowers faithful representation, though it doesn't by itself make the figure useless.

Current values are the better choice here, since the main risk of the business is interest rates. The insurer should disclose the assumptions behind the liability.

**What earns credit:** relevance and faithful representation applied to each choice; the weakness of matching at cost; a reasoned conclusion. An argument for cost earns credit if it deals with hidden losses.

Source: IFRS Foundation, [*Conceptual Framework for Financial Reporting: Project Summary*](https://www.ifrs.org/content/dam/ifrs/project/conceptual-framework/fact-sheet-project-summary-and-feedback-statement/conceptual-framework-project-summary.pdf) (March 2018), chapters 2 and 6. The figures are the solution's own.
