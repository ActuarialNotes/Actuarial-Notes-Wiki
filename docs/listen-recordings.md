# Listen recordings — a studio voice for a concept page

The Listen view reads a concept aloud and highlights each word as it is spoken. A **recording** is
the whole page read once, ahead of time, in the **daily podcast's voices** (Kokoro's `af_heart`,
with `bf_emma` reading an equation on its own). A **Pro** reader hears it wherever the page has
one; everyone else, and a page not recorded yet, gets a live voice: Google's for Pro where
`GOOGLE_CLOUD_TTS_API_KEY` is set on the project (it isn't, 2026-12-24), else the browser's.

## The nightly recorder

`.github/workflows/listen-recordings.yml` runs `node scripts/listen-recording.mjs sync --plans --all`:
every concept on a Pro reader's plan over the next 7 days, soonest first, then the rest of the
vault. By hand, *Actions → Listen Recordings → Run workflow* takes a list of concepts.

- **It reads what Listen reads.** The script is `buildNarration`'s, a paragraph a line
  (`narrationLines`), spoken by the podcast's own process (`podcast_tts_kokoro.py`), whose exact
  word times become the manifest's marks (`marksFromLineTimings`), moved by LAME's delay at 24 kHz
  (46 ms, `PAGE_ENCODER_DELAY`).
- **32 kb/s at 24 kHz**, Kokoro's own rate. A page is never joined to another clip, so it needn't
  match the podcast's encoding. The audio is `<slug>-<hash>-af-heart-bf-emma-32k.mp3`, so another
  voice or encoding records every page again.
- **`_index.json`** is the recorder's own list of what it made (audio, bytes, when). The app never
  reads it: a page's manifest is asked for by name.
- **It stops at a storage limit**, every bucket in the project counted: 950 MB, inside Supabase's
  free 1 GB, unless the repository variable `LISTEN_STORAGE_MB` says otherwise. The vault is 1,656
  pages, about 160 hours of audio and 2.3 GB, and the podcast alone holds about 770 MB, so on the
  free plan only some of the pages on Pro readers' plans fit (a page is about 1.4 MB). At the
  limit, the oldest pages on nobody's plan make way for one that is (`pagesToEvict`), and the rest
  of the vault only ever fills free space. With room for everything the backfill takes two to three
  weeks of nights (the runner makes about 10 hours of audio in its 5).
- **An edited page's recording is deleted** at the next run and made again; until then Listen
  falls back to a live voice.

The rest of this page is how the player and a recording fit together, and the older way of making
one by hand (ElevenLabs), which still works.

## How it fits together

```
Concepts/<Name>.md ──► listenTokens.ts ──► SpeechSegment[] ──► listenNarration.ts ──► the script
                         (words, math tokens)   (mathSpeech.ts reads the equations)      │
                                                                                         ▼
                              quiz/public/listen/<slug>.json ◄── scripts/listen-recording.mjs ◄── ElevenLabs
                              quiz/public/listen/<slug>-<hash>.mp3     (generate, or build from a transcript)
                                          │  (git-ignored)
                                          ▼  `upload`
                              Supabase Storage, public bucket `listen`  ──►  the app plays it
```

- **One script, three readers.** The browser voice, the Google voice and the recording all speak
  the same `SpeechSegment`s, so an equation is read the way `lib/mathSpeech.ts` says it, whichever
  voice is on. Fix how an equation sounds *there*, then re-record.
- **The manifest** (`<slug>.json`): `hash` of the script, the audio file's name, and `marks` — for
  every token, `[tokenIndex, startSeconds]`. A token's start is when the voice begins its first word.
- **Where it lives.** Recordings are **not in git**. They are in a public Supabase Storage bucket,
  `listen` (`supabase/migrations/20261011_listen_recordings_bucket.sql`; no write policy, so only the
  service role can write). The audio is named `<slug>-<hash>.mp3`, so it is cached for a year and a
  re-recording is a new URL; the manifest is the one file that changes under a name, cached for a
  minute. The app reads `VITE_SUPABASE_URL/storage/v1/object/public/listen/` unless
  `VITE_LISTEN_BASE_URL` says otherwise (`/listen` on a dev server serves the local folder).
- **The player** (`useListenRecording` → `useListenSpeech`'s `studio` engine) plays the mp3 and
  reads the highlight off `audio.currentTime` every animation frame (`timeupdate` is too slow for
  a short word). Skip / back seek to a paragraph's first mark; speed changes in place.
- **A stale recording is never played.** `readRecording` checks the manifest's `hash` against the
  script the page produces *now*; edit the page (or `mathSpeech.ts`) and Listen falls back to the
  live voices until the recording is made again. Concepts with no recording are untouched.

## Making one

```bash
cd quiz
node scripts/listen-recording.mjs script "Probability"        # the exact text the voice is given

# A. API key: audio + per-character timestamps in one call (mp3_44100_64, ≤ 4,500 characters)
ELEVENLABS_API_KEY=… node scripts/listen-recording.mjs generate "Probability" --voice <voice_id>

# B. Audio made elsewhere (ElevenLabs app / MCP connector) + a Scribe word transcript of it
node scripts/listen-recording.mjs build "Probability" --audio take.mp3 --words words.json \
  --voice-id <id> --voice-name "<name>" --model eleven_v4

# Put what was made into object storage (all of it, or one concept's)
SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… node scripts/listen-recording.mjs upload ["Probability"]
```

`upload` sends the audio first and the manifest last, so a manifest never names a file that isn't
there. Superseded audio (an older hash) is left in the bucket; sweep it occasionally. To hear local
recordings on a dev server before uploading: `VITE_LISTEN_BASE_URL=/listen npm run dev`.

`build` lines the script's words up with the transcript (longest common subsequence), prints how
many spoken tokens it matched and which it didn't hear, and refuses below 90%. Probability's
recording matched 153 / 153 and Bayes' Theorem's 158 / 158.

## Status and open decisions

- **Voice and access (D12, decided 2026-12-24):** the podcast's voices, for Pro. The check is in
  `ListenView`; the bucket is public, like the podcast's.
- **Storage:** the whole vault needs a plan with more than 1 GB; then set `LISTEN_STORAGE_MB`.
- **`generate` is untested** (no ElevenLabs key) and refuses a script over 4,500 characters.
- **Known reading quirk:** `your $|S|$` is spoken "your the size of S", a possessive before an
  inline set size. Rare; fixing it means rewording the page or special-casing the article.
