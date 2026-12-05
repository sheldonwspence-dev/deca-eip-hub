# Status

Last updated: 2026-12-05 (night) by Sheldon (Claude Code), after the website build

## Deadlines

| When | What |
|---|---|
| **Sun Dec 6, 2026, 11:59pm** (our target: **8pm**) | Slide deck and 3-5 minute video due. This is the whole district round. One person submits (Sheldon). |
| By Dec 18, 2026 | State (SCDC) qualifiers posted. |
| Mid-January 2027 | Final draft due if we qualify. |
| Unknown | SCDC and ICDC dates. |

## Current phase

The website is the deck: [web/](web/), exported to [deck/ACSSpartners-district-deck.pdf](deck/ACSSpartners-district-deck.pdf) (20 pages, checklist all pass). The fallback is [deck/ACSSpartners-district-deck.pptx](deck/ACSSpartners-district-deck.pptx). Next: Sheldon re-pastes Advik's HUB UPDATE (it didn't come through), connects Vercel (root directory `web`), and adds the live URL to ADVIK_NOW.md; Advik sends design direction; record the video; submit by 8pm Dec 6.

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
- Wasserman research: S13 verified (hedged "almost two-thirds" quote); the 65% figure (S14) is unverified and stays off slides.

## In progress (with owner)

| Task | Owner | Notes |
|---|---|---|
| Find Advik's earlier HUB UPDATE (new slide 4 lines, slide 10 motivation, video lines, S15 FreeFlow, S16/S17 MIT) | Sheldon | The research update saved Dec 5 doesn't contain these. |
| Connect Vercel (root directory `web`) and add the live URL to ADVIK_NOW.md | Sheldon | |
| Design direction: palette, fonts, one visual idea each for the pair, the stages and the money roles | Advik | See ADVIK_NOW.md. Claude Code applies it in web/theme.css. |
| Record video | Both | deck/video-beats.md |

## Next up

**Sheldon (Claude Code)**
- Outline
- Overview
- Business Opportunity
- Conclusion
- Cover, title, table of contents and bibliography slides
- Final rules check
- Submission

**Advik (ChatGPT)**
- Customer Segments
- Unique Value Proposition
- Solution
- Competitor research (started)
- Equity-range research
- University IP research
- Video talking points

**Together**
- Lock the open decisions
- Build the deck in shared Google Slides
- Record the video

## Open decisions

- [ ] Final studio name. ACSSpartners is a placeholder.

## Proposed north-star changes

- (Claude Code, 2026-12-05) Why-now point 2 rests on descriptive, not causal, evidence (S4) and can make builders sound like people who couldn't get jobs. Proposal: reword to "fewer entry-level seats, more reason to build." Not applied.
