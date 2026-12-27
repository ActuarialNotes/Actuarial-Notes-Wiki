---
paths:
  - "quiz/src/pages/Battle.tsx"
  - "quiz/src/components/battle/**"
  - "quiz/src/lib/battle*"
  - "quiz/src/hooks/useBattle*"
  - "quiz/src/stores/battleQueueStore.ts"
  - "quiz/e2e/battle.spec.ts"
---

# Quiz Battle

- `docs/quiz-battle.md` — **Quiz Battle** (`/battle`, a row on Games — `/games`, opened from the
  Quiz tab's Games row): two
  players racing through the same questions, on one screen under **buzzer** rules (first to
  buzz answers, a miss hands the other the steal) or on two devices under **simultaneous**
  rules (each locks in unseen; the fastest right answer earns most). The scoring table (100 +
  speed + streak, final question ×2), the pure reducer in `lib/battle.ts`, and the online
  design — one **host** device runs the reducer and sends the whole room, redacted, over a
  Supabase Realtime broadcast channel named after a 4-character code (no table, nothing
  stored); the guest times its own answers and the host holds a round open 1.5 s for them;
  every message is untrusted and parsed field by field. Before every online battle (a room's,
  a matched one's, each rematch's) comes the **draft** — each player draws
  4 topics as flashcard tiles in 30 s and strikes 1 of the other's in 15 s, each hidden until
  both are in; the 3 cards left in each hand are **dealt to pairs** by Concept Craft's strength
  (`readPair`), the most pairs some question tests both of first, the strongest of those the
  final; a pair no question covers is settled by a **coin** the host tosses when its round
  comes up (`lib/battleDraft.ts`, `components/battle/deck/DeckDraft.tsx` and `DeckCoinFlip.tsx`).
  On random hands a coin settles
  most rounds (measured, `docs/quiz-battle-redesign.md` §4); a same-screen battle drafts with the phone passed between turns (`LocalDraft` in `DeckLocal.tsx`). **Random opponent** is a matchmaking
  lobby on one more public channel (`quiz-battle:lobby`, presence): every device computes the
  same pairing from the same queue (oldest first, same exam or *any*; the older hosts) and an
  offer → accept → go handshake seals each match, so nobody ends up in two rooms; a matched
  battle is three questions; an empty
  lobby says so, on the way in and inside it. A battle also has its own **cues** and a
  **generative soundtrack** (calm / play / pressure, held to the sound rules). Two rules to
  keep: **nothing is saved** (no mastery, XP, streak or attempts — the other player's answers
  are not the account's; the lobby pairs on the exam alone, since a rating would have to be
  stored), and only click-markable multiple choice is raced. Read before touching anything
  named `battle*` or `Deck*`.

- `battle.ts` / `battleDisplay.ts` / `battleSetup.ts` / `battleRoom.ts` / `battleSession.ts` /
  `battleTransport.ts` / `battleLobby.ts` / `battleMatchmaking.ts` / `battleTopics.ts` / `battleDraft.ts` /
  `battleMusic.ts` / `battleMusicPlayer.ts` — **Quiz Battle** (`docs/quiz-battle.md`). `battle.ts` is the game as a
  pure reducer (`battleReducer`: tick / buzz / answer / ready / next / forfeit, each carrying its
  own time; a disallowed event returns the state by identity), the scoring constants, the
  summary, and the question pool (`isBattleQuestion` — multiple choice only — over
  `filterQuestions`). `battleDisplay.ts` is how it is drawn: the two **player colours** (sky and
  fuchsia, `playerAccentStyle` — identity, never a verdict; style guide §2.3) and the words a
  round is told in. `battleSetup.ts` is the remembered setup. The online half:
  `battleRoom.ts` is room codes and the wire protocol, with a validator for every message
  (`parseMessage` / `parseBattleState` — the channel is public to whoever has the code);
  `battleSession.ts` is `HostSession` (runs the reducer, sends the redacted room on every change
  and every 2 s) and `GuestSession` (sends moves, draws the room shifted onto its own clock),
  framework-free and tested against each other over an in-memory channel — the host also runs
  the **draft** (`openDraft`, the draw's and the strikes' clocks and their grace, the deal, then
  `start`, and each coin round's toss — `settleCoin`, after the reducer, so its rules are
  untouched); `battleTopics.ts` is the topics an exam offers (`topicCatalogue`, grouped by the
  syllabus); `battleDraft.ts` is the draft as data: a hand (`cleanHand`, `topUpHand`), a missed
  strike (`autoStrike`), the pairing and its order (`dealPairs`, `orderPairs`, `roundPairs`), a
  round's question and its fallbacks (`drawRound`), the pair reader over Concept Craft's
  `readPair` (`battlePairReader`), and the `BattleDraft` the room carries, redacted per seat
  (`redactDraft`) — plus the words the draft is told in, kept out of `battleDisplay.ts` because
  that module is in the first-paint bundle; `battleDraftVault.test.ts` plays it on the real bank
  (`BATTLE_DRAFT_MEASURE=1` prints the coin share); `battleTransport.ts`
  is the channel — Supabase Realtime broadcast, or BroadcastChannel with
  `VITE_BATTLE_TRANSPORT=local` (the e2e suite). The **matchmaking lobby**: `battleLobby.ts` is
  its rules as data (entries and handshake messages validated, the queue, `planMatches` — the
  pairing every device computes alike — and the matched exam); `battleMatchmaking.ts` is
  `MatchmakingSession`, one player's end of it (or an *observer*, which only counts — the
  Battle page's "No one's in the lobby right now"), plus `presenceOverBroadcast`, the presence
  the BroadcastChannel build and the tests emulate (Supabase has its own). The **music**:
  `battleMusic.ts` writes the generative score (84 bpm, an eight-bar harmony, a line drawn
  per beat, three intensities; every note from the pentatonic, nothing sustained above 1 kHz)
  and holds its on/off switch; `battleMusicPlayer.ts` plays it, look-ahead scheduled onto
  `soundGraph()` from `soundEngine.ts`, driven by `setBattleMusic(intensity | null)` —
  `useBattleMusic` in `hooks/useBattle.ts`, with the intensity from `battleMusicIntensity` in
  `battleDisplay.ts`. The battle's cues are `BATTLE_RECIPES` in `soundConfig.ts`. All pure
  modules are tested.
