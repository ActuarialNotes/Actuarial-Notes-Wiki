## What changed
<!-- One or two sentences a reader of the app would understand. What do they see now? -->

## Why
<!-- The roadmap item (e.g. L35, X12) or the bug. -->

## How it was checked
<!-- Tests added or run, the e2e flow, a screenshot for a UI change. -->

## Only if it applies (delete the rest)
- [ ] Roadmap line updated (`docs/roadmap.md`), or the item added under §3.4 Proposed
- [ ] Doc under `docs/` written or updated, and named in its area's rule (`.claude/rules/`, listed in `CLAUDE.md`)
- [ ] New surface behind a flag in `lib/featureFlags.ts`; analytics events typed in `AnalyticsEventMap`
- [ ] UI copy follows `docs/writing-style.md` / the `app-copy` skill
- [ ] `lib/tools/` changed: `npm run tools:bundle` run
- [ ] Knowledge-base export shape changed: `KNOWLEDGE_BASE_VERSION` and `SUPPORTED_KB_VERSION` bumped
- [ ] Vault content edited: fact checks it made stale are listed; no figure retyped from a PDF
- [ ] A mirrored helper changed (edge function, SQL, `quiz/api/_mcp/`): both copies changed
- [ ] A `ready` exam's gates still pass (`publication_readiness.py --check <exam>`)
