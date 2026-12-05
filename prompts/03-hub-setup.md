# 03 — Hub setup

Status: **run** (2026-12-05, Sheldon, Claude Code)

Output: this repo. The NORTH STAR section the prompt ended with is saved as [NORTH_STAR.md](../NORTH_STAR.md); the DEADLINES, TASK SPLIT and OPEN DECISIONS sections seeded [STATUS.md](../STATUS.md).

## Prompt

Set up a private GitHub repo as the shared hub for a two-person DECA project. Sheldon (me) works through Claude Code. My partner Advik works through ChatGPT, which can't write to the repo, so I relay his updates to you.

Create a new folder called deca-eip-hub in the current directory and work inside it. Use the gh CLI to create a private repo with the same name and push to it. If gh is missing or not logged in, stop and tell me the exact command to run. Ask me one thing before you start: Advik's GitHub username, so you can invite him. If I don't have it, skip the invite and tell me how to add him later.

Create these files:

README.md: the hub page. One paragraph on the project, the next deadline, and links to every file below.

NORTH_STAR.md: copy the NORTH STAR section at the bottom of this prompt. Agents never edit this file; they propose changes in STATUS.md.

STATUS.md: sections for Deadlines, Current phase, Done, In progress (with owner), Next up, Open decisions, and Proposed north-star changes. Seed it from the DEADLINES, TASK SPLIT and OPEN DECISIONS sections below.

LOG.md: append-only, newest at the bottom. Each entry: date, who (Sheldon or Advik), which AI, what was asked, what was produced, file link. Add the first entry for this setup.

CLAUDE.md, plus an AGENTS.md pointing to it, with these rules:
1. Pull first, then read NORTH_STAR.md and STATUS.md before any work.
2. After any work: add a LOG.md entry, update STATUS.md, commit, push.
3. Never change a locked decision. Never invent a statistic or a source.
4. No claim goes in the deck unless it is in research/sources.md with a URL and marked verified.
5. When I paste a "HUB UPDATE" from Advik, save it to outputs/advik/, log it under his name, and update STATUS.md.
6. On a merge conflict, stop and ask me.
7. No passwords, keys, or personal info in the repo.

prompts/: 01-plan-of-action.md (status: run; output was three story options; we chose following one expert-builder pair, with milestone logic inside Solution). 03-hub-setup.md (this prompt, status: run). Leave 02 for the outline prompt I'll paste next.

outputs/sheldon/ and outputs/advik/, research/sources.md (columns: claim, source, URL, date checked, verified yes/no, which slide), and deck/.

ADVIK_START.md: a block Advik can paste into ChatGPT as-is. It must contain: a short summary of the project, the full north star, the deadlines, his tasks from the TASK SPLIT, and these rules: bullets not prose, a real URL for every number, never invent a stat, flag anything unverified. Tell ChatGPT to start with his first task: research how Entrepreneur First, Antler, Y Combinator co-founder matching, Activate, StartX, Berkeley SkyDeck and typical venture studios each work (who they start with, what they provide, what equity they take), then say plainly where our model is different and where it isn't. It must end every session with a block titled HUB UPDATE: date, what was asked, what was produced, sources with URLs, open questions.

When done: commit, push, show me the README, and print ADVIK_START.md so I can send it to him.

DEADLINES, TASK SPLIT, OPEN DECISIONS: see [STATUS.md](../STATUS.md).

NORTH STAR: see [NORTH_STAR.md](../NORTH_STAR.md).
