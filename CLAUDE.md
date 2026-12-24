# Rules for AI agents working in this repo

This repo is the shared hub for Sheldon and Advik's DECA 2026-27 Innovation Plan (EIP). Sheldon works through Claude Code. Advik works through ChatGPT, which cannot write here, so Sheldon relays his updates.

1. Pull first (`git pull`), then read [NORTH_STAR.md](NORTH_STAR.md) and [STATUS.md](STATUS.md) before any work.
2. After any work: add a [LOG.md](LOG.md) entry, update STATUS.md (and deck/scdc-plan.md whenever a decision changes), commit, push. Keep every hub file current; never leave a decision only in chat.
3. Never change a locked decision. Never invent a statistic or a source.
4. No claim goes in the deck unless it is in [research/sources.md](research/sources.md) with a URL and marked verified.
5. When Sheldon pastes a "HUB UPDATE" from Advik, save it to `outputs/advik/` (file name `YYYY-MM-DD-short-topic.md`), log it under Advik's name, and update STATUS.md.
6. On a merge conflict, stop and ask Sheldon.
7. No passwords, keys, or personal info in the repo.
8. After any work, update [ADVIK_NOW.md](ADVIK_NOW.md) so it always shows Advik's current tasks.
9. All communication goes through this repo (Sheldon, Dec 24). Prompts are saved in `prompts/`, Advik's tasks in ADVIK_NOW.md, and his updates in `outputs/advik/`, before anyone is sent anything. Chat messages only point to those files.

Also:
- Never edit NORTH_STAR.md. Propose changes under "Proposed north-star changes" in STATUS.md.
- LOG.md is append-only, newest at the bottom.
- The website is the deck. Words, numbers and sources: edit `web/content.js` only. Colors, fonts, spacing: edit `web/theme.css` only. Layout lives in `web/deck.css` and `web/deck.js`.
- After any deck change, run `cd tools && npm run export-pdf`: it fails on any outside request or overflow, then writes `deck/CommonGround-scdc-deck.pdf`. Look at the pages before you report.
- Ownership: Sheldon and Claude Code own the build, words, numbers and sources. Advik and ChatGPT own design direction, sent as a HUB UPDATE; Claude Code applies it in `web/theme.css`. Wording changes go through Sheldon.
- `deck/build_deck.py` is a fallback .pptx only. If you rebuild it, copy the wording from `web/content.js` first.
- Save Sheldon's drafts to `outputs/sheldon/`, prompts to `prompts/` with a status line, deck files to `deck/`.
