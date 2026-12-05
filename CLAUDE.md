# Rules for AI agents working in this repo

This repo is the shared hub for Sheldon and Advik's DECA 2026-27 Innovation Plan (EIP). Sheldon works through Claude Code. Advik works through ChatGPT, which cannot write here, so Sheldon relays his updates.

1. Pull first (`git pull`), then read [NORTH_STAR.md](NORTH_STAR.md) and [STATUS.md](STATUS.md) before any work.
2. After any work: add a [LOG.md](LOG.md) entry, update STATUS.md, commit, push.
3. Never change a locked decision. Never invent a statistic or a source.
4. No claim goes in the deck unless it is in [research/sources.md](research/sources.md) with a URL and marked verified.
5. When Sheldon pastes a "HUB UPDATE" from Advik, save it to `outputs/advik/` (file name `YYYY-MM-DD-short-topic.md`), log it under Advik's name, and update STATUS.md.
6. On a merge conflict, stop and ask Sheldon.
7. No passwords, keys, or personal info in the repo.
8. After any work, update [ADVIK_NOW.md](ADVIK_NOW.md) so it always shows Advik's current tasks.

Also:
- Never edit NORTH_STAR.md. Propose changes under "Proposed north-star changes" in STATUS.md.
- LOG.md is append-only, newest at the bottom.
- The deck is generated: edit `deck/build_deck.py`, rebuild, run `deck/render_check.py`, then update `deck/outline.md` so its on-slide text matches the .pptx. Don't hand-edit the .pptx.
- Save Sheldon's drafts to `outputs/sheldon/`, prompts to `prompts/` with a status line, deck files to `deck/`.
