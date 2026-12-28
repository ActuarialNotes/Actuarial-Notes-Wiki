---
paths:
  - "quiz/api/mcp.js"
  - "quiz/api/_mcp/**"
  - "quiz/skills/**"
  - "quiz/scripts/mcp-local.mjs"
  - "quiz/src/lib/{mcp,knowledgeBase,aiConnector}*"
---

# The AI connector (Claude and ChatGPT)

- `docs/ai-connector.md` — the **AI connector**: Actuarial Notes as an MCP server that Claude and
  ChatGPT add as a custom connector (facts = the build-time vault export, tools = search / fetch /
  syllabus / concept / practice / marking, skills = MCP prompts + the uploadable Agent Skill). Covers
  the contract (nothing invented, the fact check travels with every fact, withheld questions reach
  nobody, a practice answer is never shown first), why the function fetches its own static export,
  the **two MCP protocol eras** it speaks on one endpoint (the 2026-07-28 stateless revision and the
  `initialize`-handshake ones before it), and the mirrors kept in step with the app by tests. Read
  before touching anything under `quiz/api/_mcp/`, `quiz/api/mcp.js`, `lib/knowledgeBase.ts` or
  `quiz/skills/`.

- `knowledgeBase.ts` / `aiConnector.ts` — the **AI connector**'s build-time half
  (`docs/ai-connector.md`). `readKnowledgeBaseSources` is the one list of what an assistant can
  read (root exam pages, `Concepts/`, all of `Resources/`, `Guides/`, the question bank, the exam
  catalogue and alias table), taking an injected `VaultReader` so it stays free of Node imports;
  `buildKnowledgeBase` turns it into the export through the app's own parsers (`parseQuestion`,
  `parseExamSyllabus`, `extractSourceMaterial`, `factCheckBadge`), withholding any question with an
  open critical finding. `aiConnector.ts` holds the public addresses (connector URL, skill zip) the
  Settings popup (`AiAssistantsSheet` in `components/you/SettingsSheets.tsx`) and `llms.txt` hand out. The run-time half is
  plain JS under `quiz/api/_mcp/` (`protocol.js` both MCP eras, `server.js` tools/resources/prompts,
  `knowledgeBase.js` index + search, `load.js`, `usage.js` the usage log and link tags); a few helpers are mirrored there
  (`normalizeTerm`, `objectiveKey`, `normalizeAnswerText`) and pinned by `mcpServer.test.ts`.

A reader adds `https://quiz.actuarialnotes.com/api/mcp` as a custom connector in Claude
(*Customize → Connectors*) or ChatGPT (developer mode) — no sign-in, read-only — and the assistant
can search the vault, read syllabi and concept pages, draw practice questions without their
answers and mark the student's answer against the official solution. Settings → **AI assistants**
shows the address and the skill download. `docs/ai-connector.md` is the full account; three things
to know before changing it:

1. **It speaks two MCP eras on one endpoint.** Revision 2026-07-28 dropped the `initialize`
   handshake for per-request `_meta` plus `Mcp-Method`/`Mcp-Name` headers; older clients still
   handshake. `quiz/api/_mcp/protocol.js` reads the era off each request and answers each with the
   errors its era expects — keep `mcpProtocol.test.ts` green, and re-run the official SDK clients
   (`docs/ai-connector.md` → Testing) after touching it.
2. **The contract is the product.** Everything comes through the app's parsers, every result carries
   its fact-check verdict, withheld questions stay withheld, and practice never shows the answer
   first. `search`/`fetch` keep ChatGPT's exact result shapes; tool names are public API.
3. **The export and the endpoint are versioned together.** Change the export's shape → bump
   `KNOWLEDGE_BASE_VERSION` and `SUPPORTED_KB_VERSION` in the same change.
4. **Use is measured without people.** Every request is one `{"mcp_usage": …}` log line
   (`quiz/api/_mcp/usage.js`: method, tool, client, outcome, an allowlist of arguments — never an
   answer, a calculator's input or an IP), and the links it hands into the app carry
   `utm_source=mcp`. A new tool argument stays out of the log until it is added to that allowlist.
