# The Daily Podcast — Today's Study Plan, read aloud

A Pro reader's study plan, as an episode they can play on a commute: today's concepts, each read
from its page. It is reached from **Today's Study Plan** on the
Dashboard and from a **Listen** button in the [daily email](daily-plan-email.md), and it keeps
playing as the reader moves around the app, with controls on a phone's lock screen.

## User experience

- **Pro only**, like the plan it reads. The button sits on the Pro Today's Study Plan card; a
  free account sees that card locked, as before.
- **The button**: *Listen to today's plan · 5 concepts · 9 min*. It appears only when there is an
  episode — none of today's concepts recorded yet is no button, not a disabled one.
- **It reads the concepts on Today's card** (`planSessionEpisode`, from `sessionPlanItems`): the
  session's Learn and Review rows, in order, and no others. Never the plan itself: the session is
  kept for the day while the plan can be rebuilt under it, and it can leave out a plan concept or
  go on past the plan. The email has only the cached plan to go by, so its minutes can differ
  from the episode it opens.
- **The player** is a pill in the resume dock (beside the quiz's and Quiz Battle's pills) and,
  opened, a popup that fills a phone's screen: the exam and the facts the audio can't say (*Day 12
  of 56 · 45 days to go · On track*) held at the top; the scrubber, ±15 s, speed and Focus held at
  the **foot**, where the pill and focus mode have theirs (on a phone, Play and the skips don't move
  going in or out of focus mode — `e2e/podcast.spec.ts`); between them the **read along**, which is what the player opens on (no button, no second screen); then one row per chapter —
  tap to jump, **Read** to open the concept's page. Concepts on today's plan the episode doesn't
  read (not recorded yet, or past the caps) are listed under *Not in this episode*, each a link.
  **Closing it minimises it**: the X (a chevron), Escape, a tap outside or the sheet pulled down
  fold it back to the pill and the episode plays on. Only **End episode**, after the chapters,
  stops it and takes the pill away.
- **Read along** (`components/podcast/ReadAlong.tsx`, lazy, the body of the player's popup) shows the words of the clip playing —
  the concept's name, then the lines of its page the voice reads (`briefPieces` /
  `refresherPieces` in `lib/podcastScripts.ts`, the same pieces `briefScript` joins, so the text
  and the audio can't disagree; a bridge's fixed sentence) — drawn as the Listen view draws a
  page (`components/wiki/ListenText.tsx`), with the spoken word marked and kept in view. It moves
  on with the episode, a paragraph tapped plays from there, and a chapter's **Read** opens the
  concept in the reader. **Every word is marked when the voice starts it**: the recorder writes
  each clip's word timings beside it (below, "Word timings"), and the read-along reads them
  (`lib/podcastReadAlong.ts`). A clip without them (recorded before they were, or by ElevenLabs)
  falls back to an estimate: the clip's length, less the recorder's pauses, shared among the
  lines and their words by length in characters, which can put a word a second or so off.
- **The end**: once the last clip has run out, **Take today's quiz** is under the words, in the
  popup and in focus mode (`components/podcast/TakeQuizButton.tsx`, the store's `ended`), and the
  play button turns to an outline, so it is the one filled button. It ends the episode and starts
  the exam's session on Today as Start does; a session already finished shows its finished card.
  Playing or scrubbing back takes the button away.
- **Gems** (`lib/podcastGems.ts`): hearing the day's episode to the end pays 20 gems, once a day
  per exam the reader has added (`claim_podcast_gems`,
  `supabase/migrations/20261214_podcast_gems.sql`). "Heard" is the seconds of the track that
  played, each counted once: a skip or a drag of the scrubber hears nothing, and nine tenths of
  the episode must be heard. The button doesn't mention them (*· 💎 20* beside the
  minutes read as a price, removed 2026-12-23); once paid the player says so above its controls and the glass beads (`reward`) sound.
- **The email**: each exam's section gets *🎧 Listen to today's plan · 9 min*, linking to
  `/dashboard?episode=<exam key>` — the Dashboard switches to that exam and opens its episode.

### Focus mode

The popup's **Focus** button (right of the play controls, or F) lays the read-along alone over
the whole screen in larger type (`components/podcast/PodcastFocus.tsx`), as Flashcards' focus
mode lays a card: a line of progress, the chapter count, back 15, play and forward 15 and the
time left at the foot, faded until pointed at or reached by keyboard, and an X at the top. Space
plays and pauses, the arrows skip 15 seconds, and Esc, F or the X leave it. The popup stays
mounted under it (`suspended`, so Esc is focus mode's) and the read-along moves across, so
leaving lands back in the popup where the reader was. The desk lamp's `focusOn` / `focusOff`
cues play on the way in and out.

## What an episode says

Nothing is written by a model (the maintainer's decision, 2026-11-02): every word is the concept
page's own, read through the Listen pipeline (`listenTokens` → `mathSpeech`, so an equation is
spoken the way Listen speaks it), with fixed sentences around them.

| Part | Script (`lib/podcastScripts.ts`) | Typical length |
|---|---|---|
| Intro (shared) | `PODCAST_BRIDGES.intro` | 5 s |
| Each concept on Today's card — a **brief** | the name; the definition paragraph; the first **two** formula boxes; up to three of the opening's bullets or later paragraphs (~110 words); *The idea* card, if any; the first of its *Exam traps* | ~70 s (median 170 words) |
| The link to the refreshers (shared) | `PODCAST_BRIDGES.refreshers` | 4 s |
| Each concept, for a plan in review mode — a **refresher** | the name and the definition paragraph | ~15 s |
| Outro (shared) | `PODCAST_BRIDGES.outro` | 6 s |

Rules the script keeps: the opening ends at the first heading, callout, figure or all-bold line;
once a formula is left out the opening stops (what follows may refer to it — "the third is
GARCH…"); a "See also" bullet is skipped; Obsidian footnotes (`^[…]`) are dropped. The episode
reads at most 12 of today's concepts and 5 refreshers and stops adding concepts at 15 minutes
(always reading at least one); a plan in review mode reads only its refreshers. The intro and
outro are the same for everyone, so they can't name the exam or the day — the panel shows those.
Once the voice can be generated per reader (ElevenLabs, below), a personal intro is the next step.

`node scripts/podcast-segments.mjs script "Bayes Theorem" [--refresher]` prints any clip's script.

**Classes read the same clips.** A class (`docs/classes.md`) plays a concept's brief and
refresher from this index, and adds two things the recorder makes beside them: each concept's
worked example (`example/<slug>`, `examplePieces`) and a class's seven fixed sentences
(`CLASS_BRIDGES`, `bridge/class-…`). `sync --kinds brief,refresher,example` limits a run to those
kinds; `script "<Concept>" --example` prints an example's script. **The workflow leaves examples
out** (2026-12-24): `parsePodcastIndex` skips `example/` keys, so the app never saw one and every
run recorded the same ones again, about 190 MB pruned a day later. To give classes their examples,
accept the key there, drop `--kinds` from the workflow, and have about 500 MB of storage free.

## How it is built

**A clip is shared; only the order is personal.** Bayes' Theorem's brief is the same in every
reader's episode, so each clip is recorded once and named by a hash of its script and its voice.
An episode is the clips its plan calls for, joined end to end in the browser.

```
Concepts/*.md ──► podcastScripts.ts ──► scripts/podcast-segments.mjs sync ──► Kokoro (or ElevenLabs)
                     │ (vite build)                     │                         │
                     ▼                                  ▼                         ▼
          virtual:podcast-scripts          podcast/index.json  ◄──  podcast/<kind>/<slug>-<hash>-<voice>.mp3
          (every page's script hashes)          (public Supabase Storage bucket `podcast`)
                     │                                  │
                     └──────────► usePodcastEpisode ◄───┘  today's plan → planEpisode → the player
```

| Piece | Where |
|---|---|
| Scripts from a page (pure, tested over the real vault) | `quiz/src/lib/podcastScripts.ts` |
| Index, episode planning, chapters (pure, tested) | `quiz/src/lib/podcast.ts`, `podcastPlayback.ts` |
| Script hashes at build time | `virtual:podcast-scripts` (`podcastScriptsPlugin` in `vite.config.ts`) |
| Today's session → an episode | `quiz/src/hooks/usePodcastEpisode.ts` |
| The one `<audio>`, Media Session, analytics (and a Community show's episode, `playShow`) | `quiz/src/stores/podcastStore.ts` |
| The scrubber: a thick bar, a large thumb, the time (and chapter) in a bubble while dragged | `quiz/src/components/podcast/Scrubber.tsx` |
| Button / player | `quiz/src/components/podcast/PodcastButton.tsx` (in `ReadinessCard`), `PodcastPlayer.tsx` (in `ResumeDock`), both lazy |
| Read along | `quiz/src/components/podcast/ReadAlong.tsx` (lazy), `quiz/src/lib/podcastReadAlong.ts` (the timing estimate) |
| Recorder | `quiz/scripts/podcast-segments.mjs` + `podcast_tts_kokoro.py` |
| Nightly job | `.github/workflows/podcast-segments.yml` |
| Bucket | `supabase/migrations/20261102_podcast_bucket.sql` |
| Email button | `supabase/functions/daily-plan-email/index.ts` (mirrors `planEpisode`) |
| Flag | `PODCAST_ENABLED` in `quiz/src/lib/featureFlags.ts` |
| End to end | `quiz/e2e/podcast.spec.ts` |

### A stale clip is never played

Listen's rule, kept twice over:

- **The index lists only current clips.** Each `sync` drops from `index.json` every clip whose
  page's script has changed, whose page is gone, or that was made in another voice, before
  recording anything. The email reads the index alone, so it never counts a stale clip.
- **What the index drops is deleted a day later.** A clip's name holds its script's hash, so an
  edited page leaves its old recording behind. Each `sync` ends with a prune (`prune` runs it on
  its own; `--no-prune` skips it): audio the index doesn't name is marked in the bucket's
  `retired.json` the first time it is seen there, and deleted by a later run once it has been out
  for 24 hours (`--grace-hours`), so an episode planned off a recent index still finds every clip.
  Without it the bucket outgrew Supabase's free 1 GB on old clips alone.
- **The app checks again.** The build carries every page's script hashes
  (`virtual:podcast-scripts`, ~60 KB, its own chunk), and `isCurrentClip` rejects a clip made
  from any other script — so a deploy that edits a page silences that concept's clip at once,
  until the job records it again (a push to `main` that changes `Concepts/**` runs the job).

### Joining clips

Every clip is CBR 48 kb/s mono MP3 at 44.1 kHz with **no ID3 tag and no Xing header**
(`ffmpeg -write_xing 0 -id3v2_version 0 -write_id3v1 0 -map_metadata -1`). That lets the player
join clips byte for byte (`joinClips`) into one track the browser measures by its bitrate — one
track to scrub, and one track a phone keeps playing with the screen locked (a playlist of
separate files stalls between tracks in a background tab on iOS). A clip's length is exact from
its size: `bytes × 8 / 48000`.

The bitrate is `CLIP_KBPS` in `podcast-segments.mjs`, and it is part of each clip's name (the
`48k` in `…-af-heart-48k.mp3`), carried in the index as the voice entry's third element. The
first clips were 64 kb/s and carry no suffix. Changing the bitrate is a new encoding: the next
`sync` re-encodes every clip from its own audio under the new name, all before it writes the
index (one index never mixes bitrates, which would break the joined track's length), and the
prune deletes the old files a day later. The move to 48 kb/s took the bucket from about 1 GB to
about 760 MB.

### The index

`podcast/index.json`, compact because the Dashboard reads it (cached a minute; audio a year):

```json
{ "v": 1, "voices": [["af_heart", "kokoro-82m", "48k"]],
  "clips": { "brief/bayes-theorem": ["22q9qqw6i92", 52.17, 417332, 0], … } }
```

Each clip is `[script hash, seconds, bytes, voice index]`; its file is
`<key>-<hash>-<voice slug>.mp3`. The byte size is kept for the RSS feed (below), which needs
an enclosure's length. A voice entry's fourth element, `"timed"`, says its clips have word
timings: `["af_heart+bf_emma", "kokoro-82m", "48k", "timed"]`.

### Word timings

Beside every Kokoro clip is `<the audio's name>.json` (`clipTimingsFile`), named by the same
hash and cached as long:

```json
{ "v": 1, "lines": [[0.026, [0.131, 0.481]], [1.569, [1.62, 1.97, 2.445, …]], …] }
```

One entry per line of the script: when the line starts, and when each of its words (the line
split on whitespace) starts, in seconds from the clip's start. They are **exact, not
estimated**. Kokoro's duration predictor decides how many 25 ms frames every phoneme gets before
any audio is made; `podcast_tts_kokoro.py` adds that tensor to the model as a second output
(`timed_model`, an extra output and nothing else, so the audio is the same) and kokoro-onnx turns
it into phoneme times. The phonemes are matched back to the script's words in order (`align`:
each word phonemized alone, matched in groups of up to three, since espeak runs "of A" into one
word and reads "0.95" as several), and every time is moved by LAME's encoder delay (26 ms,
`ENCODER_DELAY`). The read-along marks a token when the word its text starts in starts
(`timedMarks`); timings whose lines or word counts don't fit the script are ignored for the
estimate. Adding the output needs the `onnx` package.

## The voice

**Now: Kokoro-82M**, voice `af_heart` (the maintainer's pick, 2026-11-02) — Apache-2.0 model
and voices, run with `kokoro-onnx` (MIT) on the CPU, no PyTorch. **A formula box is read by a
second voice**, `FORMULA_VOICE` in `podcast-segments.mjs` (`--formula-voice` for one run), so an
equation is heard as one: a brief's formula pieces carry `role: 'formula'` and `scriptLines`
marks their lines. The clip's voice is then both, `af_heart+bf_emma`, so changing either
re-records every clip. On a 4-core machine it reads
about 4× faster than real time; the whole vault (~1,380 briefs and refreshers, ~35 hours of
audio) is about 9 hours of recording, so the nightly job's 5-hour budget backfills it in two
nights. Each run records, in order: the three bridges; every concept on a Pro reader's plan in
the next 7 days, soonest first; then (nightly) the rest of the vault. Coqui XTTS was ruled out
(non-commercial licence) and Piper (voices' licences vary, lower quality).

**Later: ElevenLabs.** `--provider elevenlabs --voice <voice id> [--model <id>]` with
`ELEVENLABS_API_KEY` set records the same scripts through the text-to-speech API
(`mp3_44100_64`, re-encoded to the clip format). The voice is part of every clip's name and
index entry, so switching drops the Kokoro clips from the index as their replacements are made —
nothing needs deleting first. *Untested*: there was no key in the build environment. With
ElevenLabs the intro can also become personal — an edge function recording each reader's ~200
characters on demand.

## Running it

```bash
cd quiz
# Hear a script
node scripts/podcast-segments.mjs script "Loss Ratio"

# Record locally (no Supabase): quiz/public/podcast/, git-ignored
KOKORO_MODEL=…/kokoro-v1.0.onnx KOKORO_VOICES=…/voices-v1.0.bin \
  node scripts/podcast-segments.mjs sync --local --concepts "Loss Ratio,Pure Premium"
VITE_PODCAST_BASE_URL=/podcast npm run dev

# What a run would record, without recording
node scripts/podcast-segments.mjs sync --plans --all --dry-run
```

The model files are the kokoro-onnx release's `kokoro-v1.0.onnx` and `voices-v1.0.bin`; the
workflow downloads them and checks their sha256.

## Setup checklist (one-time)

1. Apply `20261102_podcast_bucket.sql` (creates the public `podcast` bucket).
2. Add the repository secrets the workflow reads (Settings → Secrets and variables → Actions):
   `SUPABASE_SERVICE_ROLE_KEY` — a dedicated secret key (`sb_secret_…`, Supabase → Project
   Settings → API Keys → New secret key) or the legacy `service_role` key — and the project:
   `SUPABASE_PROJECT_REF` (already set for `deploy-functions.yml`; the URL is built from it) or
   `SUPABASE_URL`.
3. Run **Actions → Podcast Segments → Run workflow** once (scope `all`), or wait for the nightly
   run. The Dashboard button and the email's Listen button appear as soon as today's concepts
   are recorded.
4. Redeploy `daily-plan-email` (it deploys on merge to `main`).

## Measuring it

`podcast_play` (once per episode per page load, with `source`: `dashboard` or `email`) and
`podcast_complete` (played to the end), each with the exam, the minutes and the number of
concepts. The email's Listen link carries `utm_source=daily-plan-email` and
`utm_content=podcast`, so it counts as a `reminder_opened` like the session link, told apart by
its content.

## Not yet

- **A private RSS feed** per account, so episodes arrive in Apple Podcasts, Overcast or Pocket
  Casts. Needs a secret feed token per account (a table and a Settings row to copy or replace it),
  an endpoint that joins the clips server side with byte-range support (Apple requires it — the
  index's byte sizes make that a matter of mapping a range onto clips), and each day's episode
  frozen when first built (a `podcast_episodes` row), since a podcast app may fetch yesterday's
  episode tomorrow. Podcasting 2.0 chapters come almost free from `episodeChapters`.
- **A personal intro**, once the voice is ElevenLabs.
- **Timings and a formula voice for ElevenLabs.** It reads a clip in one call, so in one voice
  and with no timings; `/with-timestamps` gives character times, which would map onto the words
  the way Kokoro's phonemes do.
- **Long-tail pages**: 19 concept pages have no opening paragraph (they start with a callout or a
  heading) and so no clip; they are listed under *Also on today's plan*.
