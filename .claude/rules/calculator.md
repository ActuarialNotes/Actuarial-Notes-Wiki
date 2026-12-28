---
paths:
  - "Keystrokes/**"
  - "quiz/src/components/calculator/**"
  - "quiz/src/components/SolutionCalculator.tsx"
  - "quiz/src/lib/calculator/**"
  - "quiz/src/stores/calculator*"
  - "quiz/e2e/calculator.spec.ts"
  - "quiz/src/components/exampleFoot.ts"
---

# Calculator keys and the simulator

- `docs/calculator.md` — **Calculator keys and the simulator** (roadmap L38; Exam FM's worked
  examples and practice questions, and the quiz, built 2026-12-25; other exams not yet): the BA II Plus
  and TI-30XS keys for a worked example or a solution, pressed on a working calculator. The button, **On your calculator**, is
  drawn **only while the example is unfolded** (`ExampleFootContext`, `components/exampleFoot.ts`), on
  the concept page and in the reader. The keys are `Keystrokes/<Concept>.md`, apart from the page so
  its fact check stays current, bundled as `virtual:calculator-keys` in a lazy chunk. The engines are
  `lib/calculator/` (pure), the screens `components/calculator/`, the state `stores/calculator.ts`.
  Its rule: keys are shown only when the simulator, run on them in CI (`calculatorKeys.test.ts`),
  shows the figures the example prints, so **rewording an example's question or changing its figures
  means editing its `Keystrokes/` section too**. A practice question's keys
  (`Keystrokes/questions/<bank>/<id>.md`, `lib/calculator/questionKeys.ts`, a chunk per bank) end on its
  keyed answer choice, and their button is drawn only with the solution (`SolutionCalculator` in
  `QuestionCard`), never before the answer is checked. The quiz's More menu opens a blank one
  (`QuizCalculator.tsx`), never beside the spreadsheet. The flow is `e2e/calculator.spec.ts`. Read before
  adding keys or touching anything named `calculator*`. Mock-up: `docs/calculator-mockup.html`.
