<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/logo-dark.png">
    <img src="media/logo.png" width="200" alt="optimized-learning: an ink drawing of a curious kid with a cowlick and freckles, looking up at a question mark">
  </picture>
</p>

<h1 align="center">optimized-learning</h1>

<p align="center">
  <em>Every "why?" deserves better than "because."</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/agent-skill-111111?style=flat-square" alt="Agent skill">
  <img src="https://img.shields.io/badge/one%20file-no%20engine-111111?style=flat-square" alt="One file, no engine">
  <img src="https://img.shields.io/badge/learning%20science-10--step%20units-111111?style=flat-square" alt="Learning science, 10-step units">
  <img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT license">
</p>

<p align="center">
  <img src="media/hero.png" width="880" alt="optimized-learning. One topic in. One narrated, animated lesson out. A real lesson frame shows photons passing two slits one at a time, with single dots on a screen building up stripes. A 10-step spine per unit, 6 to 12 short units, 0 invented numbers, 1 recall check per unit.">
</p>

## Install with a coding agent

Paste this into Claude Code, Codex, Cursor or any coding agent:

```text
Install the "optimized-learning" agent skill from https://github.com/sid0913/optimized-learning.
1. Clone the repo into a temporary folder.
2. Copy the folder skills/optimized-learning (it holds SKILL.md and assets/) into my agent's
   personal skills folder. For Claude Code that is ~/.claude/skills/optimized-learning.
   For another agent, use the skills folder it reads from.
3. Delete the temporary clone.
4. Show me the first lines of the installed SKILL.md so I can see it worked.
```

Then ask your agent: **"Use optimized-learning to make a lesson on how vaccines work."**

Other ways to install are under [Install by hand](#install-by-hand).

---

You know the moment. A kid asks if light is a wave or a particle. You say "a wave, like
sound," because that is what someone told you. It is half the story, and now two people
believe it.

This skill is the patient teacher you wish had been there. Give it a topic, and it builds
a short, narrated lesson that makes you predict, lets the wrong idea fail in front of you,
then shows the real reason, drawn stroke by stroke.

<p align="center">
  <img src="media/comic.png" width="880" alt="Comic, Is light a wave or a particle. Panel 1, 9:02 PM bedtime: the kid asks Is light a wave or a particle, and a voice from off-panel says Uh, a wave? Like sound? Panel 2, Unit 4, predict: Chalk, a stick of chalk with a deadpan face, points at a chalkboard with a light source, two slits and a screen with a few dots and a question mark, and asks One photon at a time: do the stripes go away? Panel 3, Unit 4, the reveal: the board shows many single dots that form stripes, labeled one dot per photon, Taylor, 1909, and the kid says Whoa. Panel 4, 7:40 AM, next morning: the kid tells a sleepy founder with a mug: Both, sort of! Each photon lands as one dot, but the dots make wave stripes. The founder says huh.">
</p>

## See it

This is a real lesson, made from `SKILL.md` alone: **Light: wave or particle?** Open
[examples/light/index.html](examples/light/index.html) from a local web server to play it
(`python3 -m http.server -d examples/light`).

<p align="center">
  <img src="media/demo.gif" width="640" alt="Animated demo of four scenes from the lesson. Waves from two slits add and cancel to make bright and dark stripes. Bright red light frees no electrons while dim blue light does. Single photons land one dot at a time and slowly build stripes. One photon at a beam splitter makes one click, never two. Each frame has its narration caption below.">
</p>

Each scene draws itself in time with the voice. A caption carries every sentence, so the
lesson also works on mute. The player is built for phones first: unit buttons at the top,
a big play button, ±10 s skip and a speed control.

<p align="center">
  <img src="media/screenshot-desktop.png" width="640" alt="The lesson page on a desktop. Left: units in four groups, Light as a wave, Light as a particle, Both at once, Review, and Checks done: 0 of 6. Right: previous and next buttons around the unit title, Two slits, many stripes, a dark stage with a Play with narration button, and the player controls with 10-second skips, a timeline, speed, sound and replay.">
  &nbsp;
  <img src="media/screenshot-phone.png" width="200" alt="The same lesson on a phone: previous and next buttons around an All units button, the unit title, the stage with its caption, a thick timeline, a large pause button between 10-second skip buttons, and the Check yourself card below.">
</p>

Six units, six ideas, one picture each. Hard ideas get a contrast, a prediction or a
graph, never a wall of text:

<p align="center">
  <img src="media/scenes.png" width="880" alt="Six final frames: two-slit stripes where waves add and cancel; a metal plate where only blue light frees electrons, with a threshold graph; a photon's energy split into work function and motion energy, with slope h; single dots building stripes in Taylor's 1909 faint-light test; a beam splitter where one photon gives one click; and a review that sorts facts into needs a wave and needs a packet.">
</p>

## What it does

**One topic in, one narrated, animated lesson page out.**

`optimized-learning` is an agent skill. It turns any topic into one self-contained HTML
page (an Artifact in Claude) that teaches the topic in short units.

| Part of each unit | What it is |
| --- | --- |
| Scene | A 3Blue1Brown-style canvas animation. Strokes draw themselves; every element carries meaning. |
| Narration | ElevenLabs. Without a key, the browser's built-in voice, with a warning on the page. The scene follows each sentence. |
| Notes | Description, a "Why?" prompt, "use it for", and a Note box, in ASD-STE100 English. |
| Check | A recall question with plausible wrong answers. Feedback says why, never shames. |

The page ends with a mixed Review unit and a numbered Sources list. It uses the Pomelo
look, with a light and a dark mode that the learner can switch in the top bar.

## How it teaches

Every unit follows the same order:

1. Open with a question the learner cannot answer yet.
2. Connect it to something they already know.
3. Show contrasting cases, or let a naive attempt fail, before any explanation.
4. Explain right when the need appears.
5. If a common misconception exists, make it visible, show it fail, then replace it.
6. End with a recall check and feedback.

Across the page: easy-to-hard order with visible progress, one surprise per unit, spaced
review, and a hands-on widget for skill topics.

### Why it works

The order rests on some of the most replicated findings in learning science. Pulling an
answer from memory (retrieval practice) makes it stick better than reading it again.
Reviewing after a gap (spacing) beats cramming. Worked examples help beginners more than
unguided problems. Comparing two cases first, and explaining "why" in your own words,
help the explanation land. None of this is new. The skill just applies it every time.

## Why one file

Most models can now write 3Blue1Brown-style canvas animations well. So this skill ships
no engine: `SKILL.md` tells the model how to build the page, the player and each scene,
and the rules that keep them good:

- **Scrubbing never breaks.** Each scene is a pure function of time, with seeded random
  scatter, so any frame can be drawn in any order.
- **Voice and picture stay in sync.** Browser speech moves the scene caption by caption.
  With ElevenLabs, scene time is mapped to the audio from character timestamps.
- **Works on phones.** Big touch targets, nothing fixed to the screen edge, a landscape
  mode where the stage fills the screen.
- **No invented facts.** Facts that can change are researched, and schematic graphs say so.
  Each unit shows its sources under the caption, and the page ends with a numbered Sources list.
- **The key never leaks.** If you use ElevenLabs, the skill tells the agent never to print
  the key.

## Install by hand

- **Claude Code and other agents:** copy `skills/optimized-learning/` into your skills
  folder (for Claude Code, `~/.claude/skills/`).
- **claude.ai:** download `optimized-learning.zip` from the
  [latest release](https://github.com/sid0913/optimized-learning/releases/latest) and
  upload it as a skill in your claude.ai settings.
- **ChatGPT and other chat apps:** upload the same zip as a skill where the app supports
  skills, or paste `SKILL.md` and ask for a lesson. You get one HTML page to open in a
  browser.

## ElevenLabs voice

Lessons are meant to be narrated with ElevenLabs. Put these in an env file outside any repo
and tell the agent where it is:

```
ELEVENLABS_API_KEY=...
ELEVENLABS_VOICE_ID=...
```

Without a key, the page falls back to the browser's built-in voice, which sounds robotic, and
shows a warning under the player: "ElevenLabs key not found." Add the key and rebuild to
remove it. Some hosts (for example ChatGPT's container) block api.elevenlabs.io. The page
then keeps the browser voice and the warning. To play a lesson with audio files, serve its folder from a local web
server; opened as a file, the browser blocks `audio/timings.json`.

## Layout

```
skills/optimized-learning/SKILL.md   the whole skill
  assets/pomelo-icon.png             badge icon
examples/light/                      the lesson shown above (index.html + audio/)
media/                               README art, screenshots and demo.gif
media/src/                           their sources; node media/src/render.js redraws them
```

## License

MIT

---

Free, MIT licensed, open source. Fork it and make it your own.

> **Want a whole course, not one lesson?** [Pomelo](https://learnpomelo.com/?utm_source=github&utm_medium=readme&utm_campaign=optimized-learning&utm_content=ad) builds a full
> course on any topic with the same learning science. It asks what you already know,
> shapes the plan to your depth and daily time, then teaches with narrated slides, real
> citations, quizzes and a chat tutor. Try it as a guest at [learnpomelo.com](https://learnpomelo.com/?utm_source=github&utm_medium=readme&utm_campaign=optimized-learning&utm_content=ad-guest).
