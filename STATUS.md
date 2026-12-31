# Status

Last updated: 2026-12-31, by Sheldon (Claude chat): Seed, Support, Sustain is now slide 5

## Deadlines

| When | What |
|---|---|
| Sun Dec 6, 2026 | District round. **Submitted.** |
| Dec 27 | Plain-language pass done (finished Dec 24) |
| Jan 3, 2027 | New art in, design pass |
| Jan 7 | Cold reads done, including one adult who doesn't know the idea |
| Jan 10 | Submit (our target) |
| **Mon Jan 11, 2027, 11:59pm** | **SCDC final draft due** |
| **Feb 26-28, 2027** | **SCDC** |

## Current phase

**Dec 31, latest: Seed, Support, Sustain is slide 5,** right after our names (it was slide 11). Old slides 5 to 10 are now 6 to 11; 12 to 20 did not move. Overview 4, Business Opportunity 7, Customer Segments 10, Unique Value Proposition 12. Its headline is "Here's how we garden." because "Bring the idea. We'll help you grow it." talks to the expert, whom the judge has not met yet; that line is now said out loud on 12. **Notes below this line use the old numbers.**

**Dec 31, earlier: Seed, Support, Sustain, and a second cut.** The three words changed from plant, water, sustain (Sheldon): Seed = pair, Support = fund, Sustain = mentor. Slides 4 to 18 went from 776 to 526 words, headlines and labels included (a stricter count than the 800 below). The line under the headline is gone everywhere, slide 12 is four pictures instead of a table, and slide 11 is the model for how little a slide should say. Everything cut is in [deck/what-we-say.md](deck/what-we-say.md).

- **Some scored questions are now answered only out loud.** They are the bold lines in what-we-say.md: who the customers are in detail (9, 10), why it matters to the investor (12), key feature 1 (13), what each step of money buys and what the percentages mean (14), feasibility (16) and the month-18 goals (18). If anyone scores the deck without hearing us, those go back on a slide.
- **"Seed" means pairing, not seed funding and not the idea.** Slide 11's headline is now "Bring the idea" and slide 9 says "They bring the idea," so the word has one meaning.
- Slide 17 is unchanged (Sheldon: perfect).

**Dec 31, earlier: fewer words.** Slides 4 to 18 went from 997 to 800 words, headlines and labels included. The guidelines set no minimum. Every question in the outline is still answered on a slide; cut lines are in [deck/speaker-notes.md](deck/speaker-notes.md). Sheldon: use the two student quotes we have, no more outreach needed.

**Dec 31: first real student quotes are in the deck.** UChicago on slide 9, UC Berkeley on slide 10, logged in [research/quotes.md](research/quotes.md). They show the problem is real, not yet that students would sign up.

**Dec 31: the garden thread runs through the whole deck.** We are the gardeners. Plant = pair, water = fund, sustain = mentor, with the plain meaning next to the garden word. Introduced on slide 5, promised on 11, shown step by step on 13, then one slide each. Also: Poppins font; no colons except "Customer segment 1:" and "Key feature 2:" (rubric words such as Scope and Urgency moved to the label above the headline); no "Illustrative example" tags; symbols replace every drawing of people (5, 9, 10, 14, 15), and slide 4 has no pictures. The names Maya and Daniel are only on slides 9 and 10; funding stages are Step 1, 2 and 3; the flower grows from slide 18 to 20. The deck before this is commit 12c71f3.

**Dec 24, latest: Advik's art is in.** All seven drawings are on slides 5, 9, 10, 14 and 15 (made by tools/make_growth_art.py; restore point: commit ac25ccc). Slide 13 is "How it works." The design is settled; from here the work is evidence, the script and practice.

**Dec 24, how-it-works prompt done** (prompts/2026-12-24-how-it-works.md is DONE, slides-only version). Slide 13 is now "How it works: six steps from idea to return": a root line, five sprouts and the flower, the six labels, and the closing line "One page in. One company out." No web address or link; a comment in web/content.js marks where the website demo goes later. The old slide 13 lines are in deck/speaker-notes.md. Small fixes: picture backgrounds are transparent (tools/make_transparent.mjs; run it again after make_photos.py rebuilds the pictures); slide 7 closing line; closing line at one height on every slide; slide 14 "Our share so far"; slide 17 caption under $6.4M and source line; slide 18 gap between closing line and flower measured at about 75px. The 80/20 terms are now in NORTH_STAR.md. Export passes the self-check; changed slides viewed. Not done: Advik's new drawings (they go in together once all seven are here); the parked page was left alone.

**Dec 24, next:** Advik draws the last five pictures (growth-3, 5, 6, 7, 8); all seven go in together. The website stays paused.

**Dec 24, lean look done** (prompts/2026-12-24-lean-look.md is DONE; tag `pre-lean-look` marks the deck before it). Slides 1 and 4 to 18 rebuilt to the mock in deck/mock/lean-look.png: headline in two colors, one sentence, one picture, one closing line, one source line; no story lines, "Solves" tags, packet frames or sprigs (slide 2 keeps one). Slides 6, 7, 8, 11, 16, 17, 18 are new pictures (100 sprouts, two bars, roots that do not meet, money loop, two numbers, the ask leaf). Everything cut is in deck/speaker-notes.md. Bibliography down to the ten sources a slide cites. Numerals are lining. Open: Advik's growth-1 to growth-8 art replaces the current pictures when it arrives (picture sizes are set in deck.css, so they swap in directly); Sheldon to read slides 6, 7 and 17 aloud for claims.

**Dec 24, accuracy and flower fixes done** (prompts/2026-12-24-accuracy-and-flower-fixes.md is DONE). Slides 6, 8, 17 and 18 no longer claim more than their sources; slide 12 FreeFlow cells now say what its studio page says (support described, no amounts or percentage listed; S15 updated); slide 5 restored to explain the idea (about 90 words); slide 11 has plain "Not" and "What we promise the expert:"; slide 16 roles and payback reworded, no side bar; slide 17 shows $50M, $7.5M, $6.4M; slide 18 has a new side-view flower and a larger closing line; slides 4, 13 and 14 spaced and enlarged. Open: slide 17 closer is kept (it fits above the divider).

**Dec 24, lean look (done, 4d02b96).** Sheldon wants the calm of his Lumen deck: one idea, one picture and a lot of empty space per slide. Target: [deck/mock/lean-look.png](deck/mock/lean-look.png). Prompt: [prompts/2026-12-24-lean-look.md](prompts/2026-12-24-lean-look.md) (not run; running it is Sheldon's approval).

**Dec 24, second pass done** (prompts/2026-12-24-plain-language-pass.md is DONE). One deck now: body text cut to about 50 to 100 words a slide, every cut line saved in [deck/speaker-notes.md](deck/speaker-notes.md). Slide 7 lost the 19% statistic (and Brynjolfsson et al. left the bibliography; S4 stays in sources.md). Slides 16 and 17 carry the payback line and the 80/20 example ($6.4M to your firm on a $50M sale; an example, not a forecast). The branch flowers: bud on 17, open flower on 18, smaller on 19 and 20. Export passes the self-check; all 20 pages viewed. Weakest slides: 12, 15 and 16 (still the densest), 10 (two blocks plus a picture). Open: Advik agrees the 80/20 split; whether to simplify slide 3's descriptions.

**Dec 24, three decisions from Sheldon (all applied):** (1) pictures carry the garden, words stay plain; (2) your firm is paid back first, then profit is split 80% to your firm and 20% to us (agreed by both); (3) the branch along the bottom flowers on slide 18. Also, one deck instead of two, because Jan 11 is expected to be only a submission deadline.

**Dec 24 plain-language pass done** (prompts/2026-12-24-plain-language-pass.md, approved by Sheldon): the words no longer use the garden metaphor; pictures and the names Common Ground, Seed, Sprout and Bloom carry it. Slides 1, 4, 5, 7 to 18 and 20 rewritten; 2, 3, 6 and 19 unchanged. Net words down on every slide the prompt named. Slide 12 uses the new question columns with FreeFlow "Not stated on its site". The first pass left out payback terms and the split; the second pass adds them (see the Dec 24 decisions above). Open: whether to simplify slide 3's descriptions and slide 6's statistics wording (Advik suggested; not in the prompt).

**Dec 24 red removed and weak slides fixed:** no red anywhere in the deck (the --bloom color is gone; the ask and the key numbers are bold forest green; strike is root brown; PDF pixel scan finds no red or pink). Slide 8 has seed, greenhouse and transplant drawings plus a two-roots-one-sprout drawing by the banner; slide 16 has a water tank, watering can and plant-food bag; slide 17's chain is bigger with seed, sprout and harvest icons and the closing line right under it; the root line is thicker and darker. Old strips in web/versions/ still show the red looks on purpose (history).

**Dec 24 design pass done:** the red-and-cream dating look is gone. New look: forest/leaf green, root brown, bloom red only for the ask and one key number, upright serif headlines, logo on the cover and as a corner mark, a root line along the bottom that grows from slide 4 to slide 18, leaf sprigs in corners, seed-packet frames, seed/sprout/bloom icons on slide 14, the ask on a green leaf. Illustrations are the old ones recolored to forest green until Advik's growth-1 to growth-8 arrive. Self-check now also tests contrast (4.5:1, 3:1 from 24 px). Version history: web/versions.html (strips in web/versions/, added on every export; skip with NO_VERSION=1). Weakest slides: 17, 8, 16 (see LOG).

**Dec 24 content pass done:** new name (Common Ground), growth theme, plain words on all 20 slides; mapping approved in deck/scdc-plan.md; NORTH_STAR.md updated (Sheldon cleared it). Export: deck/CommonGround-scdc-deck.pdf, self-check passes. Not changed: design (red and cream until Advik's art), fallback .pptx (district version), title-slide date (now Jan 11, 2027). Next: green restyle after Advik's art, cold reads by Jan 7.

**SCDC prep.** The district round was submitted Dec 6. New direction for state (growth theme, two roots and a flower, one minimal slideshow first, website later): [deck/scdc-plan.md](deck/scdc-plan.md). The district deck stays as-is in web/ and deck/ for reference.

## Advik's tasks

See [ADVIK_NOW.md](ADVIK_NOW.md). In short: (1) the eight growth drawings, by Jan 3; (2) research on whether experts want to start companies; (3) a proposal for how we judge that two people fit.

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
- Advik's first HUB UPDATE (slide audit, FreeFlow S15, MIT S16–S17, slide 10 motivation, video lines) and his role-correction update saved to [outputs/advik/2026-12-05-slide-audit-and-roles.md](outputs/advik/2026-12-05-slide-audit-and-roles.md).
- Advik's first update folded in (Dec 5, evening): FreeFlow (S15) verified and replaces Pioneer Square Labs on slides 8, 11, 12 and in the bibliography; MIT S16 and S17 verified, S16 replaces S39 on slide 13; Daniel's new motivation on slide 10; his video lines in deck/video-beats.md; the three state questions filled in deck/after-districts.md. Not taken: role-play labels on the slide, his old-role slide 4 lines.
- Founder roles swapped (Dec 5): Sheldon, Co-founder: AI Builders; Advik, Co-founder: Research & Experts; both bring investors. Slides 4, 9, 10, the video beats, the fallback .pptx and NORTH_STAR.md updated.
- Red-and-cream restyle (Dec 5): Playfair Display italic headlines (OFL, bundled), original SVG art (hearts, stamps, heart loop, oval, Maya and Daniel figures) in web/art/ from tools/make_art.py. Self-check now also fails on art behind text, red body text and small cream text. PDF exported: 20 pages, 0.6 MB, all checks pass. Fallback .pptx rebuilt with the new text (no overflow).
- Vercel connected, root directory `web`. The first deployments ran before that setting, so they show a 404 until the next deploy.
- Wasserman research: S13 verified (hedged "almost two-thirds" quote); the 65% figure (S14) is unverified and stays off slides.

- Final content pass (Dec 6): Advik's own slide 4 lines; new lines on slides 5, 6, 9 and 18; slide 2 "INNOVATION PLAN" in bold sans; larger type on slides 5, 7, 8, 11, 12 and 16; video beats merged into six 40-second turns (4:00); NORTH_STAR line added (never criticize venture capital). PDF re-exported (20 pages), fallback .pptx synced.

- Visual pass (Dec 6): eight illustrations from Advik's ChatGPT set turned into perforated stamps (web/art/stamp-*.webp, built by tools/make_photos.py; full-size originals are gitignored in tools/art-originals/). Placed large on slides 1, 9, 10, 13, 14 (three stages), 15 and 18. Loud slides got a soft heart band across the top; every content slide got the heart-loop flourish under its headline; calm slides got hearts in empty corners or a bottom band (slides 5, 7, 20). No wording changed. PDF re-exported: 20 pages, 9.0 MB, self-check passes. Fallback .pptx not rebuilt (it has no art).

- Rubric pass (Dec 6): section labels now carry the rubric words; slide 3 lists each section's parts; slide 5 rows are idea, customers, problem, why it's worth pursuing, ask; slide 8 Root cause and Relevance; Maya and Daniel cards use Needs, Behaviors, Challenges plus a "Why we chose this segment" bullet; slide 11 value-proposition statement; slide 12 "Why it matters"; slides 13-15 "Solves / Supports our promise"; slide 16 feasibility; slide 18 evidence bullet. Trimmed: the "How we earn" row on slide 5, the Wants/Has/Lacks rows on both persona cards, and the "Why a matchmaker:" lead-in on slide 8. Slide 18's evidence bullet carries citations (NCSES, 2026; Peng et al., 2023; FAO, 2026b), all already in the bibliography. PDF 6.9 MB, self-check passes, fallback .pptx text synced. deck/video-beats.md untouched (video already recorded).

- Restyle v2 (Dec 6): headlines on slides 5-17 carry the rubric words; small section labels are back to the section name (the table of contents keeps the sub-points). Removed the rule and flourish under headlines, every left accent bar, panels, outlined and dashed boxes, and the pill around "Illustrative example" (now small italic brick text). Added: "Their story" as a display-italic brick aside with a small heart; hairline columns on slides 4, 11, 14, 15, 17; a big "&" on slide 4; hand-drawn strike through "Not" and numbered 1-2-3 on slide 11; red-text, red-rule "our row" on slide 12; stamps joined by a dashed path on slide 14; plain bold text with hand-drawn arrows on slides 16 and 17; the ask inside the red oval on slide 18. Words, numbers, sources, images and tags unchanged. PDF 6.6 MB, self-check passes. Fallback .pptx and deck/backup/ not touched.

## In progress (with owner)

| Task | Owner | By |
|---|---|---|
| Read the new wording on slides 1 to 18; mark every line you wouldn't say | Sheldon | Jan 2 |
| Edit the spoken lines in deck/what-we-say.md so they sound like us | Advik | Jan 3 |
| Turn it into the full script, about 10 minutes, split between us | Sheldon | Jan 4 |
| Test the thread on two people who have never heard of us | Advik | Jan 5 |
| Evidence for 10 pairs, then 6, then 4 | Advik | Jan 7 |
| One adult who doesn't know the idea reads the deck | Sheldon | Jan 7 |
| Ask Mr. Goodman: (1) can we change the deck after Jan 11? (2) do we both need to sign the Statement of Assurances, and where does it go? (3) does anyone score the deck before we present? | Sheldon | Jan 7 |
| Submit | Sheldon | Jan 10 (due Mon Jan 11, 11:59pm) |

## Open decisions

- [x] **Month-18 goals:** 4 pairs at Step 3, at least 2 with paying customers, at least 1 with outside money (Sheldon, Dec 31). On slide 18 as goals.
- [x] **Investor terms:** your firm gets its $2.0M back first, then profit is split 80% to your firm and 20% to us (Sheldon and Advik, Dec 24).
- [x] Garden thread in the words again (now Seed, Support, Sustain), always with the plain meaning beside it (Sheldon, Dec 31). Replaces "plain words, garden pictures" (Dec 24). Advik's reader test on Jan 5 is the check.
- [ ] How we judge that an expert and a builder fit: Advik proposed five checks ([his file](outputs/advik/2026-12-24-scdc-rubric.md)). Sheldon to agree.
- [ ] Why 10 pairs become 6 and then 4.
- [ ] What mentors who don't invest get; what happens when a company fails; how long until Common Ground earns money.

- [x] Final studio name: Common Ground (Sheldon, 2026-12-24). Replaces the ACSSpartners placeholder.

## Proposed north-star changes

- (Claude chat, 2026-12-31) Decided by Sheldon; Advik still to agree; not applied: (1) the pair no longer has to be "labeled illustrative everywhere"; slides 9 and 10 say Maya and Daniel "stand for" a group, and slide 17 keeps "an example, not a forecast"; (2) stage names are Step 1, 2, 3 instead of Seed, Sprout, Bloom; (3) the thread is Seed (pair), Support (fund), Sustain (mentor); (4) the font is Poppins.


- (Claude Code, 2026-12-06) NORTH_STAR says body text is never red. The restyle prompt asked for red bold text on slide 5 (the ask row) and slide 12 (our row), so the self-check now allows red only when bold. Proposal: add "except bold red for the ask and our own row." Not applied.

- (Claude Code, 2026-12-05) Why-now point 2 rests on descriptive, not causal, evidence (S4) and can make builders sound like people who couldn't get jobs. Proposal: reword to "fewer entry-level seats, more reason to build." Not applied.
