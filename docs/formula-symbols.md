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

## Which surfaces have it

A surface that marks its concept with `data-focus-title` (`lib/focusTitle.ts`): the concept page,
the reader, a flashcard, the formula sheet. Elsewhere (a question's solution) a formula has rows
only when more than one concept page writes it exactly.
