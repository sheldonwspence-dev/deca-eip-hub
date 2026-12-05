# Status

Last updated: 2026-12-05, 6pm, by Sheldon (Claude chat): added Advik's task list and saved his first HUB UPDATE

## Deadlines

| When | What |
|---|---|
| **Sun Dec 6, 2026, 11:59pm** (our target: **8pm**) | Slide deck and 3-5 minute video due. This is the whole district round. One person submits (Sheldon). |
| By Dec 18, 2026 | State (SCDC) qualifiers posted. |
| Mid-January 2027 | Final draft due if we qualify. |
| Unknown | SCDC and ICDC dates. |

## Current phase

The website is the deck: [web/](web/), exported to [deck/ACSSpartners-district-deck.pdf](deck/ACSSpartners-district-deck.pdf) (20 pages, checklist all pass). The fallback is [deck/ACSSpartners-district-deck.pptx](deck/ACSSpartners-district-deck.pptx). Live site (once it redeploys): https://deca-eip-hub.vercel.app. Next: the red-and-cream restyle and the founder-role swap, then design notes, video and submission. Sunday plan below.

## Sunday, Dec 6

| Time | What | Who |
|---|---|---|
| Morning | Cold read of the PDF; apply fixes and design notes | Advik reads, Sheldon applies |
| 1pm | Record the video (4 minutes, no slides, professional dress) | Both |
| By 6pm | Final checklist run on the PDF | Sheldon |
| By 8pm | Submit deck and video (one person submits) | Sheldon |

## Advik's tasks

Advik: this is your list. Do them in order and end each session with a HUB UPDATE for Sheldon.

**Tonight**
1. **Check the submission form.** Open it and report three things: does it take a file upload, a link, or either? Does it ask for the signed Statement of Assurances? What does it say about using AI?
2. **Approve your new slide 4 lines.** Roles are now: Sheldon brings the AI builders, you bring the PhD experts, both of you bring investors. Your draft lines (edit freely; no real company, firm or person named):
   - Advik Chaudhary, Co-founder: Research & Experts
   - Spent three years at a university innovation office, helping doctoral researchers turn their findings into ventures.
   - Built a network of PhD candidates and recent doctoral graduates across fields.
   - Leads expert recruiting and research opportunity assessment.
3. **Plan the video.** Have ChatGPT turn [deck/video-beats.md](deck/video-beats.md) into a 4-minute run-of-show: each beat, who says it, and how many seconds. Pick a quiet, well-lit place to record at 1pm Sunday, and confirm professional dress.

**Once the red-and-cream version is live** (Sheldon will text you)

4. **Send design notes.** Open https://deca-eip-hub.vercel.app, compare it with the red-and-cream template we picked, and send up to 10 notes by slide number. Design only: colors, fonts, spacing, visuals. Wording changes go to Sheldon.

**Sunday morning**

5. **Cold read.** Read [deck/ACSSpartners-district-deck.pdf](deck/ACSSpartners-district-deck.pdf) as if you were a judge who has never heard of us. List every typo, confusing line and anything that looks unfinished, by slide number.

**After districts (state prep, not now)**
- Quotes for S56 (Carta) and S57 (WilmerHale), which couldn't be opened, or we drop them.
- First and second pick in detail, incentives for coaches who aren't investors, and compatibility criteria (see [deck/after-districts.md](deck/after-districts.md)).

## Done

- Plan of action (prompt 01): three story options produced; we chose following one expert-builder pair, with milestone logic inside Solution.
- Hub repo set up (prompt 03). Advik invited as collaborator.
- Outline (prompt 02): [deck/outline.md](deck/outline.md), [deck/video-beats.md](deck/video-beats.md), [deck/checklist.md](deck/checklist.md), [deck/after-districts.md](deck/after-districts.md). Sources S1–S8 verified in research/sources.md; S9–S12 unverified and kept off slides.
- Open decisions locked by Sheldon and Advik (2026-12-05) and added to NORTH_STAR.md: studio name ACSSpartners (placeholder), pair Maya Okafor + Daniel Reyes building Soilgrowth, $2.0M ask as in outline, hardware rule (any field, mostly software), title slide school and names.
- Matchmaker framing locked and threaded through deck/outline.md and deck/video-beats.md. Couples therapists on slide 15; three roles of money on slide 16; university IP moved to slide 13 + appendix.
- Second lock (2026-12-05): investor order (judge's firm first pick), running equity 2-6% / 7-9% / 12-18%, stage names with relationship labels, competitive position, role-play rules, team roles, recruiting pipelines, segments = two sides of the match, new 20-slide structure. Added to NORTH_STAR.md.
- Deck v1 built with python-pptx (deck/build_deck.py); outline regenerated from it; video beats reordered; old hard-questions table moved to deck/after-districts.md as state Q&A prep.
- Research by Claude Code (Advik's HUB UPDATE hadn't arrived): competitors, equity, university IP (S30–S41) and soil/hunger (S42–S45). S15–S29 reserved for Advik.
- Advisor confirmed (2026-12-05): the district deck must be 100% complete.
- Website deck built in web/ (content.js for words, theme.css for design), PDF export script in tools/, text fixes applied ("your firm", slide 8 headline, slide 12 cells, slide 13 consent, slides 14/16/20 wording, slide 18 story). Fallback .pptx rebuilt with the same text.
- Slide additions (in web/content.js; not yet rebuilt or exported, per Sheldon): S51 on slide 8, S54 on slide 15, both with bibliography entries. S53 tried and dropped because slide 19 overflowed. S48 skipped.
- Advik's research HUB UPDATE saved to outputs/advik/ (S46–S58); priorities re-checked.
- Advik's first HUB UPDATE (slide audit, FreeFlow S15, MIT S16–S17, slide 10 motivation, video lines) and his role-correction update saved to [outputs/advik/2026-12-05-slide-audit-and-roles.md](outputs/advik/2026-12-05-slide-audit-and-roles.md). Not yet applied to the deck.
- Vercel connected, root directory `web`. The first deployments ran before that setting, so they show a 404 until the next deploy.
- Wasserman research: S13 verified (hedged "almost two-thirds" quote); the 65% figure (S14) is unverified and stays off slides.

## In progress (with owner)

| Task | Owner | Notes |
|---|---|---|
| Restyle the site red-and-cream, swap founder roles, fold in Advik's first update (verify FreeFlow and MIT) | Sheldon (Claude Code) | One prompt; its push redeploys Vercel. |
| Advik's tasks 1–3 (form, slide 4 lines, video plan) | Advik | See "Advik's tasks" above. |
| Record video | Both | 1pm Sunday. |

## Next up

**Sheldon (Claude Code)**
- Restyle and role swap
- Apply Advik's design notes and cold-read fixes
- Final checklist on the PDF
- Submit by 8pm Sunday

**Advik (ChatGPT)**
- See "Advik's tasks" above

**Together**
- Record the video at 1pm Sunday

## Open decisions

- [ ] Final studio name. ACSSpartners is a placeholder.

## Proposed north-star changes

- (Claude Code, 2026-12-05) Why-now point 2 rests on descriptive, not causal, evidence (S4) and can make builders sound like people who couldn't get jobs. Proposal: reword to "fewer entry-level seats, more reason to build." Not applied.
