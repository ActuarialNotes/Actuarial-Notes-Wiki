---
paths:
  - "quiz/src/pages/Class.tsx"
  - "quiz/src/components/ami/**"
  - "quiz/src/lib/{class,ami}*"
  - "quiz/src/hooks/useClass*"
  - "quiz/src/stores/classStore.ts"
  - "quiz/e2e/class.spec.ts"
---

# Classes, taught by Ami

- `docs/classes.md` — **Classes, taught by Ami** (Pro, `CLASSES_ENABLED`, roadmap L31; Preview: one
  approved account, `CLASSES_APPROVED_EMAILS` in `lib/classAccess.ts`): **one
  class per exam**, `/class/<exam page>`, opened from a row on **Today**
  (`components/today/ClassTodayRow.tsx`, which shows who is in it now by reading the room's
  presence without joining — `useClassRoomPeek`). It is **on demand**: the first reader into an
  empty room starts it, the next joins it where it is, and it is gone when the last one leaves.
  **The room steers it by voting**: after each concept a vote offers the next concept of the
  objective, the next of a few other objectives and Finish (`voteOptions`); the sitting's
  **leader** (longest present, `sittingLeader`) decides it and every device holds the longest
  path its sitting has (`longestPath`). Every word is the
  podcast's recordings: each concept's brief, its **worked example** (a clip kind of its own,
  `examplePieces` in `lib/podcastScripts.ts`, recorded as `example/<slug>`) and eight fixed
  sentences (`CLASS_BRIDGES` in `lib/podcast.ts`), joined into one track that **stops for a
  check** after each concept (a question from the exam's bank, the same one for everyone that
  day — `pickCheck`) and for each vote. A class is **live**: the room's clock is a function of
  when its sitting started and the path it voted for (`livePosition` over `planExamClass` in
  `lib/classes.ts`; a longer path plans the same class up to where the shorter one ended), so
  everyone in a sitting hears the same moment, and they talk in the room's chat, open beside the
  board or under it on a phone, over a Realtime channel per exam with presence
  (`lib/classRoom.ts`, `lib/classTransport.ts` — the lobby's `supabasePresenceTransport`,
  generalised — `hooks/useClassRoom.ts`; nothing stored, Mute only). **Ami** is the teacher: the
  podcast's voice, drawn as a ribbon of ink loops moving with the voice's spectrum (an
  AnalyserNode on the class's `<audio>`) and pulsing on every word at its recorded time
  (`lib/ami.ts`, `components/ami/Ami.tsx`). `stores/classStore.ts` is the player (a reader can
  fall behind the room and come back to live; the track is joined again as the path grows);
  `lib/audioFocus.ts` stops the podcast when a class
  starts and the reverse. Answers are banked through `recordReviewAnswers`. Ami doesn't read the
  chat yet: answering the room in spoken asides needs a model and is the planned next phase (§7).
  The flow is `e2e/class.spec.ts`. Read before touching anything named `class*`, `ami*` or
  `CLASS_BRIDGES`.
