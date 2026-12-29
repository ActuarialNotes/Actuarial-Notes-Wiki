# Symbols of a magnified formula

Built 2026-12-26. Tapping a formula magnifies it (`components/MathFocusOverlay.tsx`,
`lib/mathFocus.ts`); under it is now a row for each symbol and what it means, in the order the
formula writes them, a group before its parts ($Fr$, then $F$ and $r$).

| Piece | Where |
|---|---|
| Reading the symbols off a page | `quiz/src/lib/formulaSymbols.ts` (pure, tested) |
| Which pages to read for a tapped formula | `quiz/src/hooks/useFormulaSymbols.ts` |
| The rows | `quiz/src/components/FormulaSymbols.tsx` |
| Which concept pages write the same formula | `virtual:formula-pages`, built by `sharedFormulaPages` |
| Tests | `formulaSymbols.test.ts`, `formulaSymbolsVault.test.ts` (every formula in `Concepts/`), `e2e/math-focus.spec.ts` |

## Where the words come from

Nothing is authored but the few notations in `STANDARD` ($E[\cdot]$, Var, Cov, ln, e, ∩, ∪), and no
model writes anything. A concept page already defines its symbols, and these are read, the nearest
to the formula first:

1. **The bullets under it**: "$n$ is the number of trials." The best source, and the shape every
   concept page has.
2. **The sentence that leads into it**: "the price at a yield rate $i$ per coupon period is" names
   the formula's left side, and "face amount $F$" names $F$.
3. **The rest of its section, then the page's opening, then the sections between.** Never a later
   section, which may use the letter for something else, and never a worked example.
4. **Another page with the same formula**, for what this one leaves out. Yield Rate doesn't say
   what $v$ is; Bond Price does.

**A symbol nobody defines is left out, never guessed.** A sentence counts only where the words in
front of the symbol end in the name of a quantity (`QUANTITY_RE`), since a wrong meaning is worse
than a missing one. To fill a gap, or fix a row that reads badly, edit the concept page: add a
bullet under the formula.

## What keeps a row right

Each row records how it was read (`SymbolNote.via`). A `bullet`, a `stated` sentence ("where $X$ is
the loss") and a `lead-in` are the page's own sentence about the symbol. A `named` or `counted` row
is the words beside a symbol in a sentence about something else ("face amount $F$", "$n$ trials"),
and those are the readings that go wrong. Three things hold them:

1. **The symbol has to be what the words are about.** "$x$ is the …" counts only where $x$ opens
   the clause or follows nothing but its own name ("The sample standard deviation $S$ is"). In "the
   excess ratio at a limit $L$ is the expected loss" the sentence is about the ratio. A phrase that
   names several things ("parameters $\alpha$ and $\beta$"), a product ("each term $P(E \mid
   F_i)\,P(F_i)$") or one that could go either way ("the probability of an event $E$" names an
   event, "the probability of a claim $p$" a probability) gives no row.
2. **`rowProblem`** refuses any row that isn't a noun phrase: one that opens on a verb ("Finds the
   probability of an event"), stops mid-sentence, leans on the sentence before it ("This policy's
   limit") or is a word true of any symbol ("Term", "The value"). The reader drops these itself.
3. **`formulaSymbolsVault.test.ts`** runs every formula in `Concepts/` and fails on any row with a
   problem, naming the page and the row.

A new kind of misread is fixed in that order: a rule in the reader or in `rowProblem`, with the
sentence as a case in `formulaSymbols.test.ts`. Built 2026-12-28 after the Law of Total Probability
showed "Finds the probability of an event" for $E$ and "Term" for a product; the same pass took 366
misread rows out of 12,638 across the vault.

## Which surfaces have it

A surface that marks its concept with `data-focus-title` (`lib/focusTitle.ts`): the concept page,
the reader, a flashcard, the formula sheet. Elsewhere (a question's solution) a formula has rows
only when more than one concept page writes it exactly.
