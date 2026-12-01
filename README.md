# optimized-learning

An agent skill that turns any topic into a narrated, animated lesson page. You get short
units with 3Blue1Brown-style animations, a synced voice, a recall check after each unit,
and a source on every claim.

The whole skill is one file, [`SKILL.md`](skills/optimized-learning/SKILL.md). It has no
engine, no build step and no dependencies. The model writes the page, the player and
every scene itself.

<p align="center"><img src="media/phone.png" alt="A lesson on a phone: unit buttons at the top, a large animated player with 10-second skip buttons, and the unit list" width="640"></p>

## What a lesson has

- **Learning-science spine:** every unit opens with a question, compares two cases,
  explains when the need appears, fixes a common misconception, and ends with a recall
  check. A final Review unit mixes questions from all units.
- **Plain text:** captions and notes follow ASD-STE100 rules (short sentences, one idea
  each, active voice).
- **Sources:** each unit cites papers, textbooks or agencies, with working links.
- **Phone-first player:** big play button, ±10 s skip, speed control, unit buttons at the
  top. Works in landscape and on desktop.
- **Voice:** the browser's built-in speech by default (works on phones, no key needed),
  or ElevenLabs if you have a key.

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

## Install by hand

- **Claude Code and other agents:** copy `skills/optimized-learning/` into your skills
  folder (for Claude Code, `~/.claude/skills/`).
- **claude.ai:** download `optimized-learning.zip` from the
  [latest release](https://github.com/sid0913/optimized-learning/releases/latest) and
  upload it as a skill in your claude.ai settings.
- **Other chat apps:** upload or paste `SKILL.md` and ask for a lesson. The model builds
  one HTML page you can open in a browser.

## ElevenLabs voice (optional)

If you want a studio voice instead of browser speech, put `ELEVENLABS_API_KEY` and
`ELEVENLABS_VOICE_ID` in an env file and tell the agent where it is. The skill tells the
agent never to print the key. Some hosts block api.elevenlabs.io; the page then keeps
browser speech.

## License

MIT. Made by [Pomelo](https://learnpomelo.com/?utm_source=optimized-learning&utm_medium=readme&utm_campaign=optimized-learning).
