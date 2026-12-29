---
paths:
  - "quiz/src/components/podcast/**"
  - "quiz/src/components/wiki/Listen*"
  - "quiz/src/lib/{podcast,listen,mathSpeech}*"
  - "quiz/src/hooks/{usePodcast,useListen}*"
  - "quiz/src/stores/podcastStore.ts"
  - "quiz/scripts/{podcast,listen}*"
  - ".github/workflows/{podcast-segments,listen-recordings}.yml"
  - "quiz/e2e/{podcast,listen-recording}.spec.ts"
---

# The daily podcast and Listen recordings

- `docs/daily-podcast.md` — the **daily podcast** (Pro): Today's Study Plan read aloud, from the
  plan card's *Listen to today's plan* (`components/podcast/PodcastButton.tsx`, lazy, the card's outlined
  secondary button under Start) and the daily email's Listen button (`/dashboard?episode=<exam key>`). Every
  word is the concept page's, through the Listen pipeline, with fixed links between — **no model
  writes anything** (`lib/podcastScripts.ts`: definition, two formulas, a few bullets, *The
  idea*, the first exam trap). A clip is shared by every reader and named by its script's hash
  and voice; `scripts/podcast-segments.mjs sync` records what is missing (Kokoro-82M `af_heart`
  on the CPU now, ElevenLabs later — `--provider elevenlabs`) into the public `podcast` bucket,
  nightly in `.github/workflows/podcast-segments.yml`, and rewrites `index.json` with only the
  clips current with the vault. The app checks each clip again against the build's script
  hashes (`virtual:podcast-scripts`), plans the episode (`planEpisode` in `lib/podcast.ts`,
  mirrored in the email's edge function and held to it by `duplicationContracts.test.ts`) and
  joins the clips byte for byte into one track — every clip is CBR MP3 with no tags and no Xing
  header, which is what makes that work. The one `<audio>` and its lock-screen controls are
  `stores/podcastStore.ts`; the player is a pill in the resume dock
  (`components/podcast/PodcastPlayer.tsx`, lazy) that opens a popup — closing it minimises, only
  *End episode* stops — and opens on **Read along** (`components/podcast/ReadAlong.tsx`, the popup's body, its controls held at the foot), which shows the clip's
  words with the spoken one marked, at the times the recorder wrote beside each clip (Kokoro's
  own phoneme durations, matched to the script's words — `podcast_tts_kokoro.py`; an estimate
  for a clip without them, `lib/podcastReadAlong.ts`); a formula box is read by a second voice
  (`FORMULA_VOICE` in `podcast-segments.mjs`). Read before touching anything named
  `podcast*`.

- `docs/listen-recordings.md` — **Listen recordings** (Pro): a whole concept page read in the daily
  podcast's voices, recorded nightly (`listen-recording.mjs sync`, `.github/workflows/listen-recordings.yml`:
  Pro plans' next 7 days first, up to a storage limit), which Listen plays instead of the browser voice, with the same
  word-by-word highlight (read off the audio clock from per-token start times). One script —
  `lib/listenTokens.ts` → `lib/mathSpeech.ts` (equations in spoken English) →
  `lib/listenNarration.ts` — feeds every voice; `scripts/listen-recording.mjs` makes
  `public/listen/<slug>-<hash>.mp3` + `<slug>.json` (git-ignored) and `upload`s them to the public
  Supabase Storage bucket `listen` — recordings are never committed — and a recording whose script
  hash no longer matches the page is ignored. Read before touching `useListenSpeech`, `mathSpeech.ts` or that script.
