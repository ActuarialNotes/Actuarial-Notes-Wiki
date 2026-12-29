---
paths:
  - "quiz/src/pages/{Store,GemShop}.tsx"
  - "quiz/src/components/store/**"
  - "quiz/src/lib/store*"
  - "quiz/src/hooks/useStoreKit.ts"
  - "quiz/src/data/{store,examFees}*"
  - "quiz/e2e/store.spec.ts"
---

# The Store

- `docs/store.md` — the **Store** (`/store`, a row of You; its header is the
  Resources page's — a search bar and one switch, the exam in focus or All exams; an exam with
  regional syllabi like Exam 6 opens on the region of the page in focus — `lib/storeExams.ts`): real products
  — exam **registration**, **study materials**, the **calculators** SOA and CAS allow, the
  syllabus **textbooks** — each opening a sheet of what its seller says about it, whose one
  button goes to the seller in a new tab. **Nothing is sold here** (the Gem Shop at
  `/store/gems` is the one corner where gems buy cosmetics). The rule is the vault's:
  every name, price and list of contents is **transcribed from the seller's page with the
  date it was read** (`checked`, printed beside the button), never constructed — a fact
  the page doesn't state is absent. Registration is *assembled*, not authored: the fee
  from `data/examFees.ts` (the same table the study guide's info panel reads) and the
  deadline from the sittings tables (`registrationStatus`: open / opens / closed /
  unscheduled). Textbooks come from the vault (`virtual:store-books`, `lib/storeBooks.ts`);
  sellers' logos are local copies in `quiz/public/store-sellers/`, never hotlinks; products
  are drawn (`components/store/ProductArt.tsx`) in the exam's accent. Three refinements ride
  the URL beside exam and aisle — **Free**, **Price** bands and **Publisher / author** — a
  **comparison table** lays one exam's study materials side by side
  (`components/store/CompareSheet.tsx`), **reviews** are quoted verbatim with their links from
  r/actuary (via the Arctic Shift archive), Actuarial Outpost and the sellers themselves
  (`data/storeReviews.ts`, never paraphrased), and every listing ends in the legal notice
  `storeDisclaimer` writes. Read before touching
  anything named `store*`, `examFees` or `GemShop`.

- `storeKit.ts` — the Store's **exam kit** (`docs/store.md`, "The kit"): one exam's shelf as
  steps (register → calculator → learn → practice → review), what the kit costs (`kitCost`:
  the fee plus the lowest price of each product chosen), a step's products filtered and sorted
  for the chooser (`stepKinds`, `stepOptions`), prices on one scale (`priceScale` / `priceBar`,
  shared with the question-by-question comparison), and the reader's choices
  (`hooks/useStoreKit.ts`, localStorage). Drawn by `components/store/ExamKit.tsx` (cost,
  registration's status, a row per step, the aisles as rows, one filled button for the next
  decision) and `components/store/KitChooser.tsx` (a step's products in a popup); pure and tested.

- `store.ts` / `storeBooks.ts` — the **Store** (`docs/store.md`). `store.ts` is its logic,
  pure and tested: the four aisles, the exams the shelf narrows to (`STORE_EXAMS`, in
  ladder order), price printing (`Free` for nothing, "From" over choices), registration
  assembled from `data/examFees.ts` and the sittings tables (`registrationStatus` — a
  deadline transcribed into `examSittingDetails.ts` replaces the sittings row's), the shelf
  (`buildStoreItems`, `storeShelf`, `showcase` one exam at a time up the ladder,
  `registrationUrgency` soonest deadline first), and which calculators an exam allows
  (by the body that sets it; the DISCs, The Institutes' exams, none). `storeBooks.ts`
  runs at bundle time (relative imports, like `resourceExams.ts`): every `Resources/Books`
  Textbook or Casebook with an ISBN that an exam's Source Material lists, with each exam's
  chapters. The authored half is `data/storeCatalog.ts` (sellers, study materials,
  calculator policies and calculators — `storeCatalog.test.ts` holds each offer to its
  seller's domain and each calculator to its line on both lists).
