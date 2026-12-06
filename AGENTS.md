# Agents

All agent rules live in [CLAUDE.md](CLAUDE.md). Read it before doing anything in this repo. It applies to every AI tool, not just Claude.

## Extra rules for Advik's ChatGPT (direct write access)

ChatGPT and Claude Code both write to this repo, so they must not edit the same files at the same time.

1. **Never commit to `main`.** Work on the branch `advik`. Create it from `main` if it doesn't exist, and pull `main` into it before you start. Sheldon's Claude Code merges `advik` into `main`.
2. **Write only to these places:** `outputs/advik/` (your HUB UPDATEs, one file per session, named `YYYY-MM-DD-short-topic.md`), and `research/sources.md` rows S15–S29 (your reserved range).
3. **Never edit** `web/`, `deck/`, `NORTH_STAR.md`, `CLAUDE.md` or this file. Suggest changes to slides or design in your HUB UPDATE file instead; Claude Code applies them.
4. Every commit message starts with `Advik:`.
5. The deck backup at `deck/backup/` is the safe submission copy. Never touch it.
