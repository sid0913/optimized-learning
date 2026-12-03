---
name: optimized-learning
description: "Build a narrated, animated HTML learning experience for any topic, designed with proven learning-science methods, written in ASD-STE100 English, with 3Blue1Brown-style animations you write yourself. No bundled engine: this file is the whole skill."
---

# Optimized learning

Input: a topic (plus optional level, goal, source material). Output: one self-contained
HTML page that teaches the topic as a sequence of short units. Each unit has an animated
canvas scene in the 3Blue1Brown style, a voice that reads the captions in sync with the
scene, a recall check, and ASD-STE100 notes.

This skill ships no engine, player, template or build script. You write all of the page:
the HTML, the CSS, the player and every scene. This file tells you what the page must do
and how it must look. The only file next to it is `assets/pomelo-icon.png` (optional).

## 1. Scope the topic

- If the topic, the learner's level, or the goal is unclear, ask ONE question: level
  (new / some background / advanced) and goal (remember facts / understand concepts /
  build a skill). Otherwise assume "some background, understand concepts" and say so.
- Research facts that can change or that need precision with web search, if the host has
  it. Do not invent numbers. If a graph is schematic, say so on the page.
- Keep the source of each fact: a title and an https URL. Prefer the original paper (a DOI
  link), a textbook, or an official agency. Do not cite a source that you did not find.
  If you cannot check links in this host, say so in your reply.
- Break the topic into 6–12 units. Order them so each unit builds on the last. Group them
  into 2–4 named groups. The last unit is "Review".

## 2. Design each unit

Every unit follows this spine, in this order:

1. **Open with a question** the learner cannot answer yet. It is the first caption.
2. **Connect to what they know** (1 caption).
3. **Compare cases first:** two cases that differ in one feature, or a naive attempt that
   fails. Do this BEFORE the explanation.
4. **Explain when it is needed:** right after the need for it appears.
5. **Let the picture carry it:** every visual element encodes meaning. No decoration.
6. **Use an analogy, with limits:** name the shared structure and what does NOT transfer.
7. **Fix the misconception:** show the wrong prediction, show it fail, then replace it.
8. **Worked examples, then fading:** for procedures, show all steps, then fewer later.
9. **Ask "why?":** each sheet has a "Why?" prompt.
10. **Recall with feedback:** a multiple-choice check with plausible distractors. Feedback
    says why the right answer is right. It is about the task, not the person.

Across the page: order units easy to hard and show progress (a tick on done units and
"Checks done: n of N"); one surprise per unit; copy says mistakes are normal and useful
(the feedback for a wrong option starts "Not correct." + reason, never shame; the page
must not add a second "Not correct." in front of it, and the learner can pick again); the
Review unit mixes checks from all units and tells the learner to come back tomorrow and
after one week. For skill topics add one hands-on widget (slider, drag, step-through).

Per unit write: id, title, group, 4–6 captions with scene times `[t, text]` (16–25 s in
total, about 250–400 characters of speech), the scene plan, a description, a "Why?"
prompt, 2–4 "Use it for" chips, a note (one sentence on a limit of the picture or the
analogy, for example "The graph is schematic."), 1–3 sources `[title, url]`, and the
check. Start each source title with a short label and a period,
for example `Einstein (1905). On a heuristic point of view... Annalen der Physik.`
Do not start a caption with a number (voices rewrite numbers, which breaks timing).

## 3. Write all page text in ASD-STE100 style

- Max 20 words per sentence. One idea per sentence.
- Active voice, present tense, "you" or commands. One word for one meaning.
- Put the condition first ("If X, do Y").
- Simple verbs (do, make, show, use, find, put, keep, stop, start). Few phrasal verbs.
- Notes (limits of a picture or analogy) go in a separate "Note" box.
- Captions follow the same rules. The footer says the text follows ASD-STE100 rules
  approximately and was not checked against the official dictionary.

## 4. Build the page

Write one file, `index.html`, with all CSS and JS inline. Keep the lesson data in one
`LESSON` object and the scenes in one `SC` object keyed by unit id, so a reader can find
the content. Fonts only from Google Fonts: Fraunces (headings, labels in scenes), Outfit
(body, and the time readout with tabular numbers), Geist Mono (unit markers, key caps). No other external scripts, images or styles.

### Where the page runs

Most learners open the page on a phone, often inside the Claude app or a claude.ai
artifact. That host can put the page in an iframe that grows to the page's content
height. Then `position: fixed` and `position: sticky` attach to the iframe, not to the
screen, and `100vh` is the height of the whole page. So:

- **Keep all navigation in the document flow.** No fixed bars, no bottom sheets, no
  sticky element that the learner needs. (A sticky unit index on desktop is a bonus only.)
- **Never size anything from the iframe height.** Size the landscape stage from a
  `--vh` variable that a small script in `<head>` sets: `innerHeight` at top level, and
  `min(innerHeight, min(screen.width, screen.height))` inside an iframe. Otherwise the
  frame grows, the stage grows, and the frame grows again.
- **Scroll to show the unit after a change.** Inside an iframe, always call
  `scrollIntoView` (the frame cannot see the screen); at top level, only when the target
  is out of view. Then move focus to the unit title (`tabindex="-1"`, `preventScroll`).

### Page layout (top to bottom)

Write the CSS phone first. Desktop rules go in `@media (min-width: 900px)` and are
scoped to `html:not(.ls)` so a wide landscape phone (for example 932×430) keeps the phone
layout.

- **Header:** lesson title (Fraunces 700), the Pomelo badge and the theme control.
- **Unit index:** grouped by group name; one row per unit with a small marker (unit
  number, or a tick when its check is right) and the unit **title**; the current row is
  highlighted; under it, "Checks done: n of N". No eyebrow or kicker above any heading.
- **Unit row:** `[‹]  [☰ All units · n of N ⌄]  [›]`, with the **unit title** (h2,
  Fraunces) under it, directly above the player. ‹ and › are round 48px icon buttons
  (surface background, 1px line) with `aria-label="Previous unit: <title>"` /
  `"Next unit: <title>"`; at the ends they are `disabled` (opacity about .4). The middle
  is the units button (see Phones).
- **Player:** the stage (16:9 canvas, logical size 960×540, scaled by devicePixelRatio,
  background `#061817` in BOTH page themes), the caption, and the controls, modelled on
  an audiobook "now playing" screen (Libby): a thick timeline, the transport row
  `[back 10] [Play/Pause] [forward 10]`, and a small secondary row
  `[speed]  …  [narration] [replay]`. All are buttons with aria-labels
  ("Back 10 seconds", "Forward 10 seconds", "Playback speed 1×. Change speed").
- **Stage gestures and states:** tap the stage to play or pause, and show a brief play or
  pause glyph in its centre. Before the first play, a "Play with narration" overlay.
- **Voice warning** (only when the page has no ElevenLabs audio, or `audio/timings.json`
  fails to load): a warning box directly under the player controls, with a ⚠ icon and a
  bold first line: "**ElevenLabs key not found.** This lesson uses your browser's
  built-in voice, which sounds robotic. Add `ELEVENLABS_API_KEY` and
  `ELEVENLABS_VOICE_ID` and rebuild for natural narration." Amber tint background
  (about 12% alpha), 1px amber border, 8px radius, text in the normal text color so it
  passes contrast in both themes, `role="status"`. It stays visible; no close button.
  When the clip ends, an end card on the stage with "Replay" and "Check yourself ↓"
  (scrolls to the check and focuses its heading). Tap the end card's backdrop to see the
  final frame. No swipe gestures.
- **Check card** ("Check yourself") directly under the player: question, 3–4 option
  buttons (at least 48px), feedback line. A wrong pick shows its feedback once and "Pick
  another answer to try again."; the learner can pick again.
- **Next button:** full width, "Next: <unit title> →". It turns into the filled primary
  button once the learner has answered (before that it is a quiet outlined button, so
  skipping is still possible). Under it (beside it on desktop), a matching outlined
  "← Previous" secondary button, 48px tall, `aria-label="Previous unit: <title>"`. On
  the last unit, no Next; on the first, no Previous.
- **Notes:** a `<details>` disclosure ("Notes", with a chevron) that holds Description,
  Why?, Use it for (chips), the **Note** box, and the unit's source chips (a globe icon
  and the label before the first ". " if it is 42 characters or less, else the domain;
  `target="_blank" rel="noopener"`; at least 44px tall). Closed on phones, open on
  desktop.
- **Sources:** a numbered list: title · domain · "Unit(s) n, m".
- **More card**, then the **footer** (STE note, "Mistakes are normal and useful.",
  keyboard keys, credit).

### Phones (under 900px wide), portrait

Design for 390×844 first, then check 360 and 375×667. With these rules the check card
starts inside the first screen.

- **One compact header row:** title about 20px (it may wrap to two lines), then the
  theme toggle as ONE 44px icon button (moon in light, sun in dark) and the Pomelo badge
  (icon + word, 44px tall). Hide the subtitle here.
- **Units button** between ‹ and › in the unit row. It must look like a button at first
  glance: a rounded rectangle (radius 14px, surface background, 1px line, 48px tall,
  fills the space between the arrows), a list icon on the left in brand color, the label
  "All units · n of N" (count in the secondary text color, tabular numbers) with the N
  progress segments right under it (done = brand fill, current = outlined), and a
  chevron on the right that turns when open. Hover and pressed: brand border / brand
  wash; open state keeps the brand border and wash. It is a button (`aria-expanded`,
  `aria-controls`) that opens the unit list **inline**, in the flow under the unit row:
  a card with a "Units" title, a 44px close button, the subtitle, the rows (48px tall).
  Picking a unit closes the list and shows the unit. Escape closes it. ‹ › keep focus on
  themselves so the learner can tap through units.
- **The player is one dark object, edge to edge:** stage, caption band and controls
  share `#061817`, span the full screen width (negative margins equal to the side
  gutter, no rounded corners) and have a 1px line above and below.
- **Captions burned in:** the current caption shows in a band at the bottom of the
  player, directly under the picture (16px, light text on the dark stage, never over the
  picture, so it cannot hide a bottom label). Give the band the height of the unit's
  longest caption so the page does not jump. Keep an `aria-live="polite"` copy of the
  caption that is visually hidden on phones (desktop shows it under the controls).
- **Now-playing controls (Libby style), inside the dark player under the caption band:**
  - **Timeline:** a custom-styled range input, full width, 48px tall hit area, 8px
    rounded track (played part brand teal `#5ED1C2`, rest `rgba(228,244,240,.2)`; set
    the split with a `--p` percentage in a linear-gradient on
    `::-webkit-slider-runnable-track`, and `::-moz-range-progress` for Firefox), a 28px
    light round thumb with a soft shadow. Under it, elapsed time left and remaining time
    right ("-0:12"), Outfit 15px, tabular numbers. Give it `aria-valuetext`
    ("0:05 of 0:24").
  - **Transport row, centred:** skip back 10 (56px, a 36px drawn circular-arrow icon with
    "10" inside it), Play/Pause as a 72px filled brand-teal circle with a dark glyph
    (about 30px), skip forward 10 (mirror icon). Gap about 28px.
  - **Secondary row (44px):** the speed chip on the left (pill with a light 1px line,
    "1×"; a tap cycles 0.75×, 1×, 1.25×, 1.5×, 2×), then on the right narration on/off
    and replay, icon buttons with no border.
  - Light glyphs on the dark surface, a small press scale (0.94) on `:active`, no
    `position: fixed` or sticky anywhere.
- **Readable scene text:** the 960×540 scene shrinks to about 0.4×. Scale every scene
  label up when the stage is narrow (factor `clamp(600 / stageWidth, 1, 1.75)`, so a 16px
  label is about 10 CSS px from 360 to 390 wide), and have the text helper measure each
  label and shift it back inside a 10px margin. Lay out scenes with room for that:
  short labels, two lines instead of one long one near the right edge, and labels at
  least 40px apart at normal size. Check the final frame of every scene at 360 wide.
- **Touch:** targets at least 44px (option buttons and index rows 48px). Put `:hover`
  styles inside `@media (hover: hover)` so they do not stick after a tap. Hide the
  keyboard-keys footer line under `@media (hover: none) and (pointer: coarse)`. Make
  small text links (the footer "Pomelo" link) 44px tall with padding and a negative margin.
- Use `viewport-fit=cover` and safe-area insets for the side gutters and bottom padding.
  No horizontal scroll at 360px.

### Phones in landscape

When `(orientation: landscape) and (max-height: 500px)` matches (or, inside an iframe,
the screen is landscape and at most 500px tall), the head script adds `html.ls`:

- The player comes first and fills the screen height (`var(--vh)` minus the bottom safe
  area). The picture keeps 16:9 and is centred (width = height × 16/9); the dark stage
  fills the space at its sides.
- The caption band sits under the picture across the full width, centred, 15px, one or
  two lines. The controls are the compact single row (see Desktop): back 10, play (48px),
  forward 10, elapsed, timeline (6px track, 20px thumb, 44px hit area), remaining, speed,
  narration, replay. Check that the player bottom equals the viewport height and nothing
  overflows at 844×390.
- Everything else (header, unit title, check, Next, Notes, Sources) follows below.
  `display: contents` on the column wrappers plus `order: -1` on the player does this
  without a second copy of the markup.

### Desktop (900px and wider)

Two columns: the unit index (~260px, may be sticky) and the lesson. Title large
(Fraunces 700, `clamp(28px, 4vw, 42px)`) with the one-line subtitle; on the right a
light/dark switch (two icon buttons with `aria-pressed`) and the Pomelo badge. The stage
has rounded corners and a 1px line; the controls sit under it in page colors as the
same controls in one compact row: `[-10][▶][+10] 0:05 ━━━━ -0:19 [1×][narr][replay]`
(44px bordered buttons, a 48px filled brand play button). Write this compact row once,
under an `html.cmp` class that the head script sets for landscape phones and for widths
of 900px and more, using `display: contents` on the row wrappers and `order`. The unit
row on desktop is `[‹] Unit n of N / <title> [›]` (the units button is hidden because the
index column is visible). The caption shows under the controls at about 18px. Next and
Previous share one row.

Keys: Space plays or pauses, J and L go back or forward 10 seconds, M toggles narration,
Left and Right change the unit. Save the current unit, the check answers, the theme, the
narration on/off choice and the playback speed in localStorage (inside try/catch).

### Colors (the Pomelo "Hot spring" look)

Use CSS variables. Light: bg `#E3F4F0`, surface `#FFFFFF`, raised `#CBE9E3`, text
`#0B3A38`, text-2 `#33605D`, dim `#466E6A`, line `#BFDDD6`, brand `#0F6B66`, brand-wash
`#D3EEE8`, ok-wash `#D5F0DF`, bad-wash `#FDE6E3`. Dark: bg `#061817`, surface `#0E2726`,
raised `#16383A`, text `#E4F4F0`, text-2 `#A6CCC5`, dim `#7EA7A0`, line `#23403E`, brand
`#5ED1C2`, brand-wash `#123C39`, ok-wash `#10301F`, bad-wash `#3A1715`. The Note box is calm,
not red: note-wash `#DAECF4` with note-ink `#1B5873` for its label (light), note-wash
`#0F2E3A` with note-ink `#8CCDE6` (dark); body text stays `text`. With no saved
choice, follow `prefers-color-scheme`; a saved choice sets `data-theme` on `<html>`.
Never use terracotta or orange as the brand color. Rounded cards (14–18px radius), 1px
lines, no heavy shadows, no gradients.

### Pomelo links

Exactly three, never more, never reworded:

1. Top-bar badge: a pill link with the icon (26px, rounded) and the word **pomelo**
   (Fraunces 700, brand color). If `assets/pomelo-icon.png` is available, inline it as a
   base64 data URI; if not, show the word only.
2. After the Sources list, one small quiet card with the icon and
   "Want more? **Create a bite-sized course on <topic> →**".
3. Footer: "Built with optimized-learning, the open-source lesson skill from
   Pomelo." (link "Pomelo").

All three go to `https://learnpomelo.com/` with
`?utm_source=optimized-learning&utm_medium=lesson&utm_campaign=optimized-learning&utm_content=header|end|footer`.

### Scenes in the 3Blue1Brown style

Write your own small drawing helpers first (ease, progress between two times, partial
stroke along a path, circle, arrow, text that fades and rises in, axes, curve), then
one scene per unit.

- Each scene is a **pure function** `SC[id](ctx, t)` that draws the whole frame for scene
  time t from nothing. No state between frames, so scrubbing and replay work.
- Palette on the dark stage: blue `#5cc8e0`, yellow `#f2d25c`, green `#86c06c`, red
  `#f0645a`, violet `#b59ce0`, brown `#b08a6e`, dim `#6f7b88`, text `#E4F4F0`.
- Strokes draw themselves; motion uses ease-in-out cubic; labels (Fraunces) fade and rise.
  Fills at 0.3–0.6 alpha with a full-alpha stroke. Axes first, then curves left to right,
  then labels. One idea moves at a time; earlier elements stay.
- Time each visual beat to its caption time. Use a seeded random generator for scatter.
- Keep labels at least 24px apart and inside a 40px margin. Do not let a label sit on a
  line or on another label.

### Player and voice sync

Keep a clock `at` (narration time) and derive scene time `t` from it.

- **Without recorded audio** (fallback): play on the caption clock (`t = at`). If the
  browser has `speechSynthesis`, speak each caption as its own utterance when its caption
  time comes; when an utterance runs past the next caption time, hold the clock until it
  ends. So the scene always waits for the voice. Pick an English voice; rate = the chosen speed.
  Cancel speech on pause, scrub, unit change and mute. With this voice, show the
  **voice warning** (see Page layout), so nobody takes it for the intended narration.
- **With ElevenLabs audio** (the default; see step 5): set `at = audio.currentTime` and map it piecewise-
  linearly: caption i's scene span `[cap_i, cap_i+1]` stretches over its audio span
  `[start_i, start_i+1]`; the last span runs from the last start to `end + 0.8` and maps to
  the scene end.
- Browsers need a click before sound: show a "Play with narration" overlay on the stage
  until the first click. After that, play each unit when it opens.
- Mute stops the voice and plays on the caption clock.
- **Skip ±10 s:** with audio, set `audio.currentTime` ±10 (clamped to 0 and
  `audio.duration`) and map back to scene time (at the audio end, jump to the scene
  end); on the caption clock, move the clock ±10 (clamped to 0 and the unit length),
  cancel speech and set the spoken index so the caption at the new time is spoken again
  from its start. Both keep the play/pause state; reaching the end shows the end card.
  Note: audio seeking needs a server that answers HTTP Range requests; Python's
  `http.server` does not, so seeks jump back to 0 there.
- **Speed:** apply the rate to `audio.playbackRate` and `audio.defaultPlaybackRate` (a new
  `src` resets the rate), to each utterance's `rate`, and to the caption clock
  (`at += dt * rate`).
- Respect `prefers-reduced-motion`: start paused at the final frame.
- Draw with `requestAnimationFrame`; cap dt at 0.1 s so a hidden tab does not jump.

### Check your page before you deliver it

1. If the host can run JS (node or a headless browser), run every scene for t = 0 to its
   end in 0.1 s steps against a canvas (or a stub `ctx` that records calls) and fix any
   error. Check that the page has no console errors.
2. Look at the last frame of each scene (a screenshot if you can make one), at desktop
   width and at 360px wide. Fix overlaps by moving or splitting labels in the scene code.
3. On a phone-sized viewport (390×844 and 844×390, touch): play, tap the stage to
   pause, skip ±10 s (check that `audio.currentTime` and the caption move, and clamp at
   0), change the speed (check `audio.playbackRate`), use the top ‹ › and the bottom Next
   / Previous, reach the end card, answer the check wrong then right, open and close the
   unit list, open Notes. Measure that every player control is at least 44px and the
   play button at least 64px on phones. Check that nothing scrolls sideways at 360px. If you
   can, also load the page in an iframe whose height you set to the page's content height
   and check that the height stays stable and Next still brings the unit into view.
4. Check that every unit has 4–6 captions with strictly increasing times, every source is
   https, and the page contains `</script` only where a script really ends.

## 5. ElevenLabs narration

Always try this step. Read `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` from the
environment or from an env file the user named, without printing them (for example
`[ -n "$ELEVENLABS_API_KEY" ] && echo set`). Never print, echo or paste the key. If they
are not found, skip this step: the page keeps the browser voice and shows the voice
warning.

1. Count the characters (per unit: `"<title>. "` + captions joined by spaces) and tell the
   user the total before you spend credit.
2. Write a short script that POSTs per unit to
   `https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_64`
   with `{text, model_id: "eleven_turbo_v2_5"}`, saves `audio/<id>.mp3` from
   `audio_base64`, and from `normalized_alignment` (fallback `alignment`) finds where each
   caption starts (match its first 12 characters, in order). Save
   `audio/timings.json` as `{<id>: {starts: [...], end: <last char end>}}` with
   `starts[0] = 0`.
3. The page loads `audio/timings.json` with fetch; if it fails, use the browser voice.
4. If the network blocks ElevenLabs, say so and keep the browser voice. Do not try to get
   around the block. Give the user the script so they can run it on their own computer
   and add the `audio/` folder next to `index.html`.

## 6. Deliver

- If the host has an Artifact tool, publish `index.html` (with `audio/` files as supporting
  files if you made them). Use relative `audio/...` paths.
- Otherwise give the user `index.html` (and a zip with `audio/` if you made audio).
- Reply in 2–4 sentences: what the page teaches, which voice it uses, and anything you did
  not check (for example links or audio you could not test). If it uses the browser
  voice, say that this is the robotic fallback, not the intended narration, and that an
  ElevenLabs env file gives the natural voice on a re-run (only the audio is redone).
