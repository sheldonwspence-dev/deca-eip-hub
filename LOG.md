# Log

Append-only. Newest entry at the bottom. Never edit or delete past entries.

Format:

```
### YYYY-MM-DD — Who (Sheldon or Advik) — Which AI
- Asked: ...
- Produced: ...
- Files: [link](path)
```

---

### 2026-12-05 — Sheldon — Claude Code
- Asked: Set up a private GitHub repo as the shared hub for the project (prompt 03).
- Produced: Private repo `deca-eip-hub` with README, NORTH_STAR, STATUS, LOG, CLAUDE/AGENTS rules, prompts folder, outputs folders, research/sources.md, deck folder, and ADVIK_START.md. Advik invited as collaborator.
- Files: [README.md](README.md), [STATUS.md](STATUS.md), [ADVIK_START.md](ADVIK_START.md), [prompts/03-hub-setup.md](prompts/03-hub-setup.md)

### 2026-12-05 — Sheldon — Claude Code
- Asked: Prompt 02. Open-decision options, research for Sheldon's sections, full slide-by-slide outline, video beats, rules checklist, after-districts list.
- Produced: Options and PROVISIONAL picks (Fieldbuild Studio; Maya/Daniel soil-science pair; hardware rule wording; $2.0M ask with math). 8 verified sources (S1–S8), 4 unverified (S9–S12, kept off slides). 20-slide outline with Advik's slides 9–16 structured and evidence marked waiting on Advik.
- Files: [prompts/02-outline.md](prompts/02-outline.md), [deck/outline.md](deck/outline.md), [research/sources.md](research/sources.md), [deck/video-beats.md](deck/video-beats.md), [deck/checklist.md](deck/checklist.md), [deck/after-districts.md](deck/after-districts.md)

### 2026-12-05 — Sheldon — ChatGPT (relay to Advik)
- Asked: Sheldon sent Advik the restructure update in ChatGPT: locked decisions and the matchmaker framing, with his slides 9–16 to update.
- Produced: No file from Advik yet; his next HUB UPDATE will be saved to outputs/advik/.
- Files: [NORTH_STAR.md](NORTH_STAR.md), [deck/outline.md](deck/outline.md)

### 2026-12-05 — Sheldon — Claude Code
- Asked: Lock the agreed decisions (one-time NORTH_STAR.md edit approved by both partners), thread the matchmaker framing through the outline and video beats, add couples therapists to Solution, research Wasserman co-founder conflict figure.
- Produced: NORTH_STAR.md locked decisions and framing added. Outline slides 1, 2, 4–17, 19, 20 reworked; couples therapists on slide 15, three roles of money on slide 16, university IP moved to slide 13 + appendix. Video sections 2–5 updated. S13 verified (Wasserman, "almost two-thirds," hedged); S14 (65%) unverified.
- Files: [NORTH_STAR.md](NORTH_STAR.md), [deck/outline.md](deck/outline.md), [deck/video-beats.md](deck/video-beats.md), [research/sources.md](research/sources.md), [STATUS.md](STATUS.md)

### 2026-12-05 — Sheldon — Claude Code
- Asked: Second lock (investor order, equity, stage names, competitive position, role-play rules, team, pipelines, segments; one-time NORTH_STAR.md edit approved by both partners), new 20-slide structure, research alongside the build, build the .pptx, create ADVIK_NOW.md, add CLAUDE.md rule 8, check and report.
- Produced: deck/ACSSpartners-district-deck.pptx (20 slides) from deck/build_deck.py, with deck/render_check.py for overflow checks and previews; outline regenerated; NORTH_STAR.md updated; ADVIK_NOW.md; video beats reordered; state Q&A prep in after-districts.md. outputs/advik/ was empty, so Claude Code researched competitors, equity and university IP (S30–S41) plus soil and hunger (S42–S45). Checklist: all pass except APA italics (partial) and the overflow check being an approximation.
- Files: [deck/ACSSpartners-district-deck.pptx](deck/ACSSpartners-district-deck.pptx), [deck/outline.md](deck/outline.md), [ADVIK_NOW.md](ADVIK_NOW.md), [research/sources.md](research/sources.md), [NORTH_STAR.md](NORTH_STAR.md), [deck/checklist.md](deck/checklist.md)

### 2026-12-05 — Sheldon — Claude Code
- Asked: Fold in Advik's HUB UPDATE, apply text fixes, rebuild the deck as a static website for Vercel with a PDF export, rebuild the fallback .pptx, update NORTH_STAR/CLAUDE/ADVIK_NOW, run the checklist.
- Produced: web/ site (index.html, content.js, theme.css, deck.css, deck.js, bundled Source Sans 3), tools/export-pdf.mjs (Playwright; blocks outside requests, runs overflow self-check), deck/ACSSpartners-district-deck.pdf (20 pages, checklist all pass), rebuilt .pptx, web/README.md. Applied the accepted changes described in the prompt. **Advik's HUB UPDATE was not included in the prompt (placeholder only)**, so nothing was saved to outputs/advik/ and his credential lines, slide 10 motivation, video lines and S15–S17 checks are pending.
- Files: [web/](web/), [deck/ACSSpartners-district-deck.pdf](deck/ACSSpartners-district-deck.pdf), [NORTH_STAR.md](NORTH_STAR.md), [CLAUDE.md](CLAUDE.md), [ADVIK_NOW.md](ADVIK_NOW.md), [deck/checklist.md](deck/checklist.md)

### 2026-12-05 — Advik — ChatGPT (relayed by Sheldon)
- Asked: Additional research on customer demand, complementary founding teams, VC incentives, venture studio economics and Soilgrowth feasibility.
- Produced: HUB UPDATE with sources S46–S58, an operating-budget split and pilot metrics. Claude Code re-checked his five district-deck priorities plus S55–S57: S49, S53 and S55 verified as stated; S48, S51 and S54 verified with narrower wording; S56 and S57 could not be opened. None added to slides yet (wording goes through Sheldon).
- Files: [outputs/advik/2026-12-05-research-demand-coaching-economics.md](outputs/advik/2026-12-05-research-demand-coaching-economics.md), [research/sources.md](research/sources.md)

### 2026-12-05 — Sheldon — Claude Code
- Asked: Add S51 to slide 8 and S54 to slide 15; add S53 to slide 15 only if the deck still passes the overflow check and reads cleanly; skip S48; don't rebuild or export yet.
- Produced: S51 and S54 lines plus their bibliography entries in web/content.js. Bibliography spacing tightened to fit 15 entries (still 14 pt). S53 fit on slide 15, but its bibliography entry overflowed slide 19, so it was removed. No PDF export and no .pptx rebuild.
- Files: [web/content.js](web/content.js), [web/deck.css](web/deck.css), [research/sources.md](research/sources.md)

### 2026-12-05 — Advik — ChatGPT (relayed by Sheldon, saved from Claude chat)
- Asked: Slide audit (8, 10–16), slide 4 lines, competitor categories, video lines; then a role correction.
- Produced: Two HUB UPDATEs: FreeFlow (S15), MIT (S16, S17), First Domino (S18), slide 10 motivation, video lines, and the role swap (Sheldon: AI builders; Advik: PhD experts; both: investors). Not yet applied to the deck; FreeFlow and MIT still need verifying.
- Files: [outputs/advik/2026-12-05-slide-audit-and-roles.md](outputs/advik/2026-12-05-slide-audit-and-roles.md)

### 2026-12-05 — Sheldon — Claude (chat)
- Asked: Put everything Advik should do into STATUS.md.
- Produced: "Advik's tasks" and a Sunday schedule in STATUS.md; replaced the stale Next up lists; ADVIK_NOW.md now points to the STATUS list.
- Files: [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-05 — Advik — ChatGPT (relayed by Sheldon)
- Asked: Audit slides 8 and 10–16, revise slide 4, find a stronger arranged-marriage example, draft video lines; then correct the founder roles.
- Produced: First HUB UPDATE (already saved). Integrated tonight: FreeFlow (S15) and MIT (S16, S17) sources, Daniel's slide 10 motivation, video lines, three state questions. Not taken: role-play labels on the slide; his old-role slide 4 lines.
- Files: [outputs/advik/2026-12-05-slide-audit-and-roles.md](outputs/advik/2026-12-05-slide-audit-and-roles.md)

### 2026-12-05 — Sheldon — Claude Code
- Asked: Fold in Advik's earlier update, swap the founder roles, restyle the site red-and-cream, check and report (NORTH_STAR edit cleared).
- Produced: S15 FreeFlow verified ("We own the initial IP"; recruits an EIR or co-founding team) and replaces Pioneer Square Labs on slides 8, 11, 12 and the bibliography; S16 and S17 MIT verified, S16 replaces S39 on slide 13 ("with some exceptions"); S37/S39 marked replaced; S18 unchecked, unused. New slide 4 roles and lines; slides 9 and 10 recruiting lines; Daniel's new motivation. Restyle: theme.css palette (cream, red, brick, ink), Playfair Display 800/900 italic bundled (OFL), deck.css rewritten, original SVG art generated by tools/make_art.py into web/art/, loud/calm art placement in deck.js, self-check extended (art behind text, red body text, small cream text). PDF: 20 pages, 0.6 MB, all checks pass, all pages viewed. Fallback .pptx text synced and rebuilt (no overflow). video-beats.md rewritten for the new roles; after-districts.md filled; NORTH_STAR.md, README.md, STATUS.md, ADVIK_NOW.md updated with the live URL and new tasks.
- Files: [web/](web/), [tools/make_art.py](tools/make_art.py), [deck/](deck/), [research/sources.md](research/sources.md), [NORTH_STAR.md](NORTH_STAR.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md), [README.md](README.md)

### 2026-12-06 — Advik — ChatGPT (relayed by Sheldon, saved from Claude chat)
- Asked: Complete the tasks in STATUS.md.
- Produced: Proposed slide 4 lines (four bullets), a 12-beat four-minute run-of-show, recording setup. Blocked: couldn't find the submission form (the link is in Canvas) and couldn't open the Vercel site, so no design notes or cold read yet.
- Files: [outputs/advik/2026-12-06-tasks-form-credentials-runofshow.md](outputs/advik/2026-12-06-tasks-form-credentials-runofshow.md)

### 2026-12-06 — Sheldon — Claude (chat)
- Asked: Save Advik's update and check the repo.
- Produced: STATUS.md and ADVIK_NOW.md updated: design notes and cold read now run from the PDF; the form check moved to Sheldon.
- Files: [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-06 — Advik — ChatGPT (relayed by Sheldon)
- Asked: Review STATUS.md, complete the assigned tasks.
- Produced: Slide 4 credentials, 12-beat video run-of-show, recording-location advice. Could not find the submission form or open the live site.
- Files: [outputs/advik/2026-12-06-tasks-form-credentials-runofshow.md](outputs/advik/2026-12-06-tasks-form-credentials-runofshow.md)

### 2026-12-06 — Sheldon — Claude Code
- Asked: Final content pass before submission (NORTH_STAR line cleared).
- Produced: Slide 4 Advik lines (his own edit). New lines on slides 5, 6, 9 and 18. Slide 2 headline in bold sans. Larger type and spacing on slides 5, 7, 8, 11, 12, 16 (no words added). video-beats.md: new opening, slide 18 lines, 12 beats merged into six turns with times. NORTH_STAR.md: one line added. PDF exported and all 20 pages viewed; self-check passes. Fallback .pptx text synced (no overflow). No new sources.
- Files: [web/content.js](web/content.js), [web/deck.css](web/deck.css), [web/deck.js](web/deck.js), [deck/video-beats.md](deck/video-beats.md), [NORTH_STAR.md](NORTH_STAR.md), [deck/](deck/)

### 2026-12-06 — Sheldon — Claude (chat)
- Asked: Record the direction for state and ICDC.
- Produced: "State and ICDC direction" in deck/after-districts.md: AI-noise opening, more personal lead, position against competitors (never VCs), and ideas for using the website live.
- Files: [deck/after-districts.md](deck/after-districts.md)

### 2026-12-06 — Sheldon — Claude Code
- Asked: Visual pass only: use the eight new illustrations, add decorative art, fill the bottom of slides 5 and 7.
- Produced: Looked at all eight images; none has text or looks romantic, so none skipped. The file numbers did not match the order in the prompt (gpt1 is the whiteboard, gpt2 Daniel, gpt3 the farmer, gpt4 the handshake, gpt5 the celebration, gpt6 the pair, gpt7 Maya, gpt8 the mentor), so I matched them by what they show. Resized to 1100 px wide, set in perforated stamps, saved as WebP (about 60-130 KB each). Used large on slides 1, 9, 10, 13, 14, 15, 18 (slide 18 uses the celebration image, as does stage 3 on 14). Slide layouts rearranged to make room; no text shrunk below 19 px. New art: hearts-band.svg (top border on loud slides), heart-underline.svg (flourish under headlines), corner hearts on calm slides, a bottom heart band on 5, 7 and 20. No wording changed. PDF 9.0 MB, 20 pages viewed, self-check passes. Fallback .pptx untouched.
- Files: [web/](web/), [tools/make_photos.py](tools/make_photos.py), [tools/make_art.py](tools/make_art.py), [deck/ACSSpartners-district-deck.pdf](deck/ACSSpartners-district-deck.pdf)

### 2026-12-06 — Sheldon — Claude Code
- Asked: Rubric pass: make every point in the five scored rubric rows visible on the slides, in the rubric's own words; no new sources; don't touch the video beats.
- Produced: Section labels on slides 4-18 changed to the rubric wording. Slide 3 shows each section's parts. Slide 5 rebuilt as five rows. New lines: slide 8 (Root cause, Relevance), slides 9-10 (Needs, Behaviors, Challenges rows; "Why we chose this segment" bullets), slide 11 (value-proposition statement), slide 12 (Why it matters), slides 13-15 (Solves / Supports our promise), slide 16 (Why it's feasible), slide 18 (evidence bullet). Trimmed: the "How we earn" row on slide 5, the Wants/Has/Lacks rows on the persona cards, the "Why a matchmaker:" lead-in on slide 8, and some calm-slide type sizes (still 19 px or more); no number, citation or Illustrative tag dropped. Added citations to slide 18's evidence bullet (all in the bibliography). PDF exported (6.9 MB), 20 pages viewed, self-check passes. Fallback .pptx text synced and rebuilt (no overflow). deck/video-beats.md untouched.
- Files: [web/content.js](web/content.js), [web/deck.js](web/deck.js), [web/deck.css](web/deck.css), [deck/build_deck.py](deck/build_deck.py), [deck/ACSSpartners-district-deck.pdf](deck/ACSSpartners-district-deck.pdf)

### 2026-12-06 — Sheldon — Claude (chat)
- Asked: Prepare for Advik's ChatGPT to write to the repo directly, and protect the submission-ready deck before a design pass.
- Produced: Backup of the submission-ready PDF (rubric pass, 6.9 MB) at deck/backup/. AGENTS.md now has rules for ChatGPT: work on branch `advik`, write only to outputs/advik/ and sources S15–S29, never edit web/ or deck/.
- Files: [deck/backup/ACSSpartners-district-deck-backup-dec6-4pm.pdf](deck/backup/ACSSpartners-district-deck-backup-dec6-4pm.pdf), [AGENTS.md](AGENTS.md)

### 2026-12-06 — Sheldon — Claude Code
- Asked: Rubric words in the headlines, and strip the patterns that make the deck look AI-generated; keep numbers, sources, images, tags, colors, fonts, stamps, hearts and oval; don't touch deck/backup/.
- Produced: New headlines for slides 5-17 and section labels back to the section name. Removed headline rules and flourishes, left accent bars, panels, boxes and the tag pill. New art in web/art/ (mini-heart, strike, arrow-hand, arrow-dash, from tools/make_art.py). Layouts varied per slide as listed in STATUS.md. Self-check updated: red text allowed only when bold (slide 5 ask row, slide 12 our row), cream text allowed at 26 px or more inside the oval on slide 18. PDF exported (6.6 MB), 20 pages viewed, self-check passes, no text on art. Fallback .pptx and deck/backup/ untouched.
- Files: [web/](web/), [tools/make_art.py](tools/make_art.py), [deck/ACSSpartners-district-deck.pdf](deck/ACSSpartners-district-deck.pdf)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Keep the ideas we have and record the SCDC pivot.
- Produced: deck/scdc-plan.md (growth theme, two-roots-and-flower symbol, one slideshow now and a website later, CLEAN/DIRT/Toddler principles, carried-over and parked ideas). STATUS.md and ADVIK_NOW.md point to it.
- Files: [deck/scdc-plan.md](deck/scdc-plan.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Record Sheldon's answers on the SCDC direction.
- Produced: deck/scdc-plan.md now has the decisions (same business, full theme swap to growth, name Common Ground, deadlines Jan 11 and Feb 26–28, keep Maya/Daniel/Soilgrowth, build on Vercel and export a PDF), a proposed theme mapping awaiting approval, the two-deck plan and a timeline. ADVIK_NOW.md has new tasks: logo options and a plain-language test of the district deck.
- Files: [deck/scdc-plan.md](deck/scdc-plan.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-24 — Sheldon — Claude Code
- Asked: SCDC content pass: tag the district deck, rename to Common Ground, remove dating and matchmaker language, apply the growth mapping, plain words on every slide.
- Produced: tag `district-final` pushed. web/content.js rewritten for all 20 slides (same order, rubric words, numbers, citations, bibliography, Maya, Daniel, Soilgrowth and Illustrative labels kept; slide 9 any-field line added). NORTH_STAR.md, README.md, STATUS.md, ADVIK_NOW.md updated; theme mapping marked approved in deck/scdc-plan.md. Export now writes deck/CommonGround-scdc-deck.pdf so the district PDF is not overwritten; cover name set to 58px so it fits one line. Self-check passes; all 20 pages read. Fallback .pptx and design untouched.
- Files: [web/content.js](web/content.js), [NORTH_STAR.md](NORTH_STAR.md), [deck/scdc-plan.md](deck/scdc-plan.md), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf)

### 2026-12-24 — Sheldon — Claude Code
- Asked: Small text fixes, then re-export.
- Produced: slide 2 date January 11, 2027; slide 4 headline; slide 11 needs renamed (Strong roots, Built to last) with slides 13 and 15 matched; slide 12 Entrepreneur First money cell simplified; slide 18 "first working version"; theme.css dating comment replaced. PDF re-exported, self-check passes.
- Files: [web/content.js](web/content.js), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Use the chosen logo's colors as the palette.
- Produced: Transparent logo at web/art/common-ground-logo.png; palette (forest #126438, leaf #649c40, root brown #84522f, bloom red #a91a27) locked in deck/scdc-plan.md; ADVIK_NOW.md asks Advik for the 8 scenes redrawn in the new palette.
- Files: [web/art/common-ground-logo.png](web/art/common-ground-logo.png), [deck/scdc-plan.md](deck/scdc-plan.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-24 — Sheldon — Claude Code
- Asked: Design pass: replace the red-and-cream dating look with the Common Ground growth look; no wording changes; add a versions page.
- Produced: palette in web/theme.css (forest, leaf, root brown, bloom red, warm cream) and upright Playfair headlines (new woff2 files in web/fonts/). Removed hearts, heart band, heart-loop, red oval and perforated stamps. New SVGs from tools/make_art.py: leaf sprigs, mini sprout, seed/sprout/bloom icons, green leaf for the ask, brown arrows and strike. Cover has the logo beside the name; slides 2 to 20 have a small logo mark (web/art/logo-mark.png); a root line grows along the bottom from slide 4 to full width at slide 18; illustrations sit in CSS seed-packet frames (art/pic-*.webp, recolored to green by tools/make_photos.py). Self-check now tests contrast and where bloom red may appear. Versions: tools/versions.mjs, web/versions.html, web/versions/ (seeded with district-final and the pre-restyle deck; each export adds one strip). No text changes. Fallback .pptx untouched.
- Files: [web/theme.css](web/theme.css), [web/deck.css](web/deck.css), [web/deck.js](web/deck.js), [tools/make_art.py](tools/make_art.py), [tools/versions.mjs](tools/versions.mjs), [web/versions.html](web/versions.html), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Cut red entirely; use the final all-green logo; keep every hub file updated.
- Produced: Final logo (forest-green bud, no red) swapped into web/art/common-ground-logo.png and web/art/logo-mark.png. Red removed from the palette in deck/scdc-plan.md and from Advik's art task. CLAUDE.md rule 2 now says to update scdc-plan.md whenever a decision changes. Remaining red in the site's CSS and art is for Claude Code's next pass.
- Files: [web/art/common-ground-logo.png](web/art/common-ground-logo.png), [deck/scdc-plan.md](deck/scdc-plan.md), [ADVIK_NOW.md](ADVIK_NOW.md), [CLAUDE.md](CLAUDE.md)

### 2026-12-24 — Sheldon — Claude Code
- Asked: Remove every trace of red; fix the weakest slides (8, 16, 17); make the root line readable.
- Produced: removed --bloom from theme.css, deck.css and the self-check; the ask row and hero numbers are bold forest green; no red or pink in the SVGs, recolored illustrations, logo files (left as they were) or the PDF (pixel scan, 0 pixels). New SVGs in tools/make_art.py: draw-seeds, draw-greenhouse, draw-transplant, draw-roots-sprout (slide 8), icon-tank, icon-can, icon-food (slide 16), icon-harvest (slide 17). Slide 17 chain enlarged with the closing line under it. Root line stroke 3 to 5.5 px, color #6a4024. No wording changes.
- Files: [web/deck.css](web/deck.css), [web/deck.js](web/deck.js), [tools/make_art.py](tools/make_art.py), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf)

### 2026-12-24 — Advik — ChatGPT (relayed by Sheldon)
- Asked: Toddler test of the Common Ground deck.
- Produced: All 20 slides reviewed: plainer wording, a verdict on each garden metaphor, and 15 questions a new reader would still ask. Highest priority: slides 5, 7, 11, 12, 16, 17. A simulated read, not a real reader. Nothing applied to the deck.
- Files: [outputs/advik/2026-12-24-toddler-test.md](outputs/advik/2026-12-24-toddler-test.md)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Review the no-red deck and Advik's toddler test; keep the hub current.
- Produced: Saved the toddler test. Wrote the plain-language prompt (not run; waiting for Sheldon). Brought STATUS.md deadlines and tasks up to date and rewrote ADVIK_NOW.md with three current tasks. Added the "what does your firm get for $2.0M" math to deck/after-districts.md. No deck changes.
- Files: [prompts/2026-12-24-plain-language-pass.md](prompts/2026-12-24-plain-language-pass.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md), [deck/scdc-plan.md](deck/scdc-plan.md), [deck/after-districts.md](deck/after-districts.md)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Approve plain words; your firm is paid back first, then a split; the branch flowers at the end; Jan 11 is only a submission deadline.
- Produced: Recorded all four. Updated the plain-language prompt (still not run): one leaner deck, cut lines saved to speaker notes, payback line, flower on slide 18. Added S59 (common 80/20 split) and the matching payout math. The split itself still needs Sheldon and Advik.
- Files: [prompts/2026-12-24-plain-language-pass.md](prompts/2026-12-24-plain-language-pass.md), [deck/scdc-plan.md](deck/scdc-plan.md), [deck/after-districts.md](deck/after-districts.md), [research/sources.md](research/sources.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-24 — Sheldon — Claude Code
- Asked: Run prompts/2026-12-24-plain-language-pass.md (approved by Sheldon).
- Produced: web/content.js rewritten for slides 1, 4, 5, 7 to 18 and 20 per the prompt (plain words; garden only in pictures and in the names Common Ground, Seed, Sprout, Bloom; mentors instead of coaches; slide 11 three points; slide 12 new question columns, FreeFlow "Not stated on its site"; slide 13 five plain steps; slide 14 "our total share at that point"; slide 15 opens with the county disagreement; slide 16 three money steps with no payback terms; slide 17 corn, one-sentence soil text, $50M x 15% = $7.5M as Common Ground's share; slide 18 closing order). Small layout changes in deck.css and deck.js (cover, ask order, profit title, packet position fix). Words before > after: 1:27>28, 4:120>110, 5:225>190, 7:144>141, 8:193>182, 9:225>224, 10:197>187, 11:176>134, 12:206>204, 13:171>111, 14:165>172, 15:151>148, 16:181>164, 17:146>140, 18:167>119, 20:152>154. Prompt marked DONE; scdc-plan.md mapping corrected.
- Files: [web/content.js](web/content.js), [deck/scdc-plan.md](deck/scdc-plan.md), [prompts/2026-12-24-plain-language-pass.md](prompts/2026-12-24-plain-language-pass.md), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf)

### 2026-12-24 — Sheldon — Claude Code
- Asked: Merge the remote commit (7d28145, Sheldon's chat decisions) by hand, then do the second pass of the plain-language prompt: cut each slide to about 50 words with cut lines saved first, move the 19% statistic off slide 7, add the payback line and 80/20 example to slides 16 and 17, flower the branch (bud 17, flower 18, stays on 19 and 20).
- Produced: Merge committed (f8e81d0) and pushed: LOG and STATUS keep both sides, scdc-plan keeps the remote decisions plus the corrected mapping and the first-pass record, the prompt is the remote version, web/ and the PDF stayed mine; no real disagreement. Second pass: web/content.js cut slide by slide (words before > after, counted in the slide body as rendered, not the first pass's method: 4:91>56, 5:171>74, 6:117>83, 7:124>68, 8:165>79, 9:199>85, 10:162>88, 11:112>70, 12:165>106, 13:88>61, 14:149>78, 15:130>97, 16:150>95, 17:124>86, 18:107>86; 1, 2, 3, 19 and 20 unchanged apart from slide 19 losing one entry). deck/speaker-notes.md holds every cut line with its citation, including first-pass cuts from git history. Slide 7: the 19% statistic moved to the notes; Brynjolfsson et al. left the bibliography (S4 stays in sources.md); slide 10's uncited "Fewer entry-level jobs" went with it, and "one builder does what used to take a team" became "AI helps builders move fast". Slides 16 and 17: payback line, 80/20, $50M x 15% = $7.5M, $2.0M back first then 80% of $5.5M = $4.4M, $6.4M in all, "an example, not a forecast". Branch: bud on 17, one open flower (about 110 px) on 18, about 70 px on 19 and 20; self-check covers it; root line shortened a little on slides 4 to 17 so the bud clears the page number. Type raised in deck.css where words were cut; slide 16 has a payback block. sources.md "Which slide" updated for S1, S4, S5, S42, S44, S59. Export passes (no outside requests, no overflow, no small text); all 20 pages viewed.
- Files: [web/content.js](web/content.js), [web/deck.js](web/deck.js), [web/deck.css](web/deck.css), [deck/speaker-notes.md](deck/speaker-notes.md), [deck/scdc-plan.md](deck/scdc-plan.md), [research/sources.md](research/sources.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md), [prompts/2026-12-24-plain-language-pass.md](prompts/2026-12-24-plain-language-pass.md), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Check the merge and the second pass through the repo.
- Produced: Merge is clean; all 20 slides viewed, no red. Found claims that lost qualifiers in the cuts (slides 6, 8, 17, 18), a FreeFlow cell broader than its source (12), slide 5 cut too far, a strike on slide 11 that reverses its meaning, a money arrow on slide 16 that breaks the pattern, a closer on slide 17 that reads as ten times the payout, and a flower that doesn't match the logo. Wrote the fixes prompt. No deck changes.
- Files: [prompts/2026-12-24-accuracy-and-flower-fixes.md](prompts/2026-12-24-accuracy-and-flower-fixes.md), [STATUS.md](STATUS.md)

### 2026-12-24 — Sheldon — Claude Code
- Asked: Run prompts/2026-12-24-accuracy-and-flower-fixes.md (approved by Sheldon).
- Produced: All six sections. Claims: slide 8 root cause reworded to the S51 wording; "on average" back on slides 6 and 17; slide 18 evidence now the coding-task and team-diversity lines. FreeFlow: reopened the studio page (read by a fetch helper, not by me): it describes support (operator pods build the V1, tech, legal and ops handled centrally) and "High Equity," but gives no amounts or percentages, so slide 12 now says so and S15 is updated. Slide 5 restored (statement, five rows, about 90 words). Slide 11 plain "Not", lead "What we promise the expert:". Slide 16 roles 1 and 3, payback and last line per prompt, no side bar. Slide 17: three figures with arrows, closer kept above the divider. Slide 18: new side-view flower (about 150 px), larger closing line, same flower smaller on 19 and 20. Slide 14 stage names on two lines, larger pictures and amounts; slides 4 and 13 spaced evenly. Cut lines saved in deck/speaker-notes.md. Export and self-check pass; changed slides viewed.
- Files: [web/content.js](web/content.js), [web/deck.js](web/deck.js), [web/deck.css](web/deck.css), [deck/speaker-notes.md](deck/speaker-notes.md), [research/sources.md](research/sources.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-24 — Advik — ChatGPT (relayed by Sheldon)
- Asked: Continue his tasks.
- Produced: Reports a rubric pass on all 20 pages, tasks 2 and 3 complete, and growth-1.png ready for review. His push was blocked (403), so none of the files are in the repo yet and nothing has been checked.
- Files: [outputs/advik/2026-12-24-rubric-pass-and-growth-1.md](outputs/advik/2026-12-24-rubric-pass-and-growth-1.md)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Match the calm and the small visual touches of the Lumen deck; keep all communication in GitHub.
- Produced: Compared the two decks (similar word counts; Lumen has one visual and far fewer kinds of text per slide). Built an eight-slide mock and wrote the lean-look prompt (not run). Added CLAUDE.md rule 9. Rewrote Advik's tasks: send the two missing files, answer on the split, larger frameless art, one deck only. No deck changes.
- Files: [deck/mock/lean-look.png](deck/mock/lean-look.png), [prompts/2026-12-24-lean-look.md](prompts/2026-12-24-lean-look.md), [ADVIK_NOW.md](ADVIK_NOW.md), [STATUS.md](STATUS.md), [CLAUDE.md](CLAUDE.md), [deck/scdc-plan.md](deck/scdc-plan.md)

### 2026-12-24 — Sheldon — Claude Code
- Asked: Run prompts/2026-12-24-lean-look.md (approved by Sheldon).
- Produced: Tagged and pushed `pre-lean-look`, then rebuilt slides 1 and 4 to 18 to the mock (web/content.js, web/deck.js, web/deck.css; one color token, --tint, in web/theme.css). New slide kinds for team, pair, sprouts, bars, roots, persona, three promises, table, steps, ladder, loop, two numbers and the ask. Slide 7: confirmed in the paper (read by a fetch helper) that 55.8% is a 55.8% reduction in completion time (71.17 vs 160.89 minutes, one task, 35 per group), so the bar is 44%. Slide 12 FreeFlow: "No amounts listed" and "Not listed". Slide 19 bibliography cut to the ten sources a slide cites (Roy, Oldfield, MIT and Creative Destruction Lab left it; all stay in research/sources.md). Slide 20 note cut to two sentences and role labels made plain. Cut lines saved first in deck/speaker-notes.md. Flower kept at the end of the branch (slides 18 to 20), redrawn at 110 px wide to clear the closing line and page number. Lining numerals forced everywhere (the font shorthand was resetting them). Export passes the self-check; all 20 pages viewed.
- Files: [web/content.js](web/content.js), [web/deck.js](web/deck.js), [web/deck.css](web/deck.css), [web/theme.css](web/theme.css), [deck/speaker-notes.md](deck/speaker-notes.md), [research/sources.md](research/sources.md), [deck/scdc-plan.md](deck/scdc-plan.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf)

### 2026-12-24 — Advik — ChatGPT (relayed by Sheldon)
- Asked: Find evidence that experts want to start companies; propose how we judge fit; start the drawings.
- Produced: Founder-interest research (11% and 46%, confirmed against Cornell; the 2025 working paper is not re-checked), five proposed fit checks, and growth-1.png.
- Files: [outputs/advik/2026-12-24-scdc-rubric.md](outputs/advik/2026-12-24-scdc-rubric.md), [outputs/advik/growth-1.png](outputs/advik/growth-1.png)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: A dedicated "How it works" slide that hands off to the website for the detail; review the lean build and Advik's files.
- Produced: First version of the live page (six steps, runs offline, payout calculator tested). Slide 13 mock and prompt (not run), including six small fixes to the lean build. Read the official 2026-27 presentation rules and saved them to deck/after-districts.md. Updated S46 and S47, added S60. New tasks for Advik. No slide changes.
- Files: [web/how/index.html](web/how/index.html), [deck/mock/slide-13-how-it-works.png](deck/mock/slide-13-how-it-works.png), [prompts/2026-12-24-how-it-works.md](prompts/2026-12-24-how-it-works.md), [ADVIK_NOW.md](ADVIK_NOW.md), [STATUS.md](STATUS.md), [deck/after-districts.md](deck/after-districts.md), [deck/scdc-plan.md](deck/scdc-plan.md), [research/sources.md](research/sources.md)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Pause the website; just have a placeholder in the slideshow.
- Produced: Moved the live page from web/how/ to parked/how/, so it is off the live site. Rewrote the slide 13 prompt to be slides only and updated the mock (no web address). Removed the website from Advik's tasks.
- Files: [prompts/2026-12-24-how-it-works.md](prompts/2026-12-24-how-it-works.md), [deck/mock/slide-13-how-it-works.png](deck/mock/slide-13-how-it-works.png), [parked/how/index.html](parked/how/index.html), [deck/scdc-plan.md](deck/scdc-plan.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-24 — Advik — ChatGPT (relayed by Sheldon)
- Asked: Fix growth-1, start the set, answer on the profit split.
- Produced: growth-1.png (fixed) and growth-2.png; yes to 80/20 after the firm gets its $2M back.
- Files: [outputs/advik/2026-12-24-growth-1-and-2.md](outputs/advik/2026-12-24-growth-1-and-2.md), [outputs/advik/growth-1.png](outputs/advik/growth-1.png), [outputs/advik/growth-2.png](outputs/advik/growth-2.png)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Resolve Claude Code's stop on the How it works prompt; review Advik's drawings.
- Produced: Added step 0 to the prompt (slides only, what to keep and discard). Tested both drawings on slides 5 and 9 and approved them. Recorded 80/20 as agreed by both. Gave Advik the last five scenes with where each one goes.
- Files: [prompts/2026-12-24-how-it-works.md](prompts/2026-12-24-how-it-works.md), [ADVIK_NOW.md](ADVIK_NOW.md), [STATUS.md](STATUS.md), [deck/scdc-plan.md](deck/scdc-plan.md)

### 2026-12-24 — Sheldon — Claude Code
- Asked: Run prompts/2026-12-24-how-it-works.md (slides-only version, with step 0; approved by Sheldon, including the NORTH_STAR.md edit).
- Produced: Discarded my earlier website work (page edits, test, export hook, page-only color tokens); kept the slide work. Slide 13 is now "How it works" (root line, five sprouts, flower, six labels; closing line "One page in. One company out."; no link). Old slide 13 lines saved in deck/speaker-notes.md. Picture backgrounds made transparent (new tools/make_transparent.mjs). Slide 7 closing line, same closing-line height on every slide, slide 14 "Our share so far", slide 17 caption and source line, slide 18 closing line moved left (gap measured about 75px). Added the 80/20 investor terms to NORTH_STAR.md and removed them from the proposed changes in STATUS.md. Export passes the self-check; slides 5, 7, 9, 10, 13, 14, 15, 17 and 18 viewed. Not done: Advik's new drawings (wait for all seven); parked/how/ untouched.
- Files: [web/content.js](web/content.js), [web/deck.js](web/deck.js), [web/deck.css](web/deck.css), [web/art/](web/art/), [tools/make_transparent.mjs](tools/make_transparent.mjs), [NORTH_STAR.md](NORTH_STAR.md), [STATUS.md](STATUS.md), [deck/speaker-notes.md](deck/speaker-notes.md), [deck/scdc-plan.md](deck/scdc-plan.md), [ADVIK_NOW.md](ADVIK_NOW.md), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf)

### 2026-12-24 — Advik — ChatGPT (relayed by Sheldon)
- Asked: Draw the last five scenes to match.
- Produced: growth-3, 5, 6, 7 and 8. The set is complete.
- Files: [outputs/advik/2026-12-24-all-seven-drawings.md](outputs/advik/2026-12-24-all-seven-drawings.md)

### 2026-12-24 — Sheldon — Claude (chat)
- Asked: Bring in the finished art; month-18 goals agreed.
- Produced: All seven drawings swapped in (tools/make_growth_art.py). Slides 14 and 15 resized so nothing is cropped or past the margins; "Our share so far" now fits on one line. No wording changed. Export and self-check pass. Tagged pre-new-art first. Recorded the month-18 goals and a conflict with slide 20. New tasks for both: interviews, evidence for 10-6-4, read aloud.
- Files: [tools/make_growth_art.py](tools/make_growth_art.py), [web/deck.css](web/deck.css), [web/deck.js](web/deck.js), [deck/CommonGround-scdc-deck.pdf](deck/CommonGround-scdc-deck.pdf), [ADVIK_NOW.md](ADVIK_NOW.md), [STATUS.md](STATUS.md)
- Correction: the pre-new-art tag could not be pushed. The version before the new art is commit ac25ccc.

### 2026-12-31 — Sheldon — Claude (chat)
- Asked: Fewer colons; drop the "Illustrative example" tags; make the flower end bigger; replace the pictures of Maya and Daniel with two simple icons; new font (chose Poppins); one garden thread (plant, water, sustain) through the whole deck; split the work with Advik.
- Produced: All of it, in the deck. Export and self-check pass; all 20 slides viewed. New wording on slides 1, 4 to 11 and 13 to 18; no new claims, numbers or sources. Tasks split in STATUS.md and ADVIK_NOW.md. North-star changes proposed, not applied.
- Files: [web/content.js](web/content.js), [web/theme.css](web/theme.css), [web/deck.css](web/deck.css), [web/deck.js](web/deck.js), [tools/make_art.py](tools/make_art.py), [deck/scdc-plan.md](deck/scdc-plan.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-31 — Sheldon — Claude (chat)
- Asked: No drawings of Maya and Daniel anywhere, symbols instead; none on slide 4; center the magnifying glass; month-18 goals approved; use quotes from the UC Berkeley and UChicago students they just reached.
- Produced: Slides 14 and 15 now use symbols (a can watering a bigger plant each step; expert, mentor, builder). Slide 4 has no pictures. Lens centered. Goals on slide 18. Solution slides say "the expert" and "the AI builder". New research/quotes.md with questions, rules and a log. Export and self-check pass.
- Files: [web/content.js](web/content.js), [web/deck.js](web/deck.js), [web/deck.css](web/deck.css), [tools/make_art.py](tools/make_art.py), [research/quotes.md](research/quotes.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-31 — Sheldon — Claude (chat)
- Asked: Use two student quotes (UC Berkeley and UChicago).
- Produced: Logged both word for word. UChicago quote on slide 9, second sentence of the UC Berkeley quote on slide 10. Permission, field, and whether they would apply are still to confirm. Export and self-check pass.
- Files: [research/quotes.md](research/quotes.md), [web/content.js](web/content.js), [web/deck.css](web/deck.css), [web/deck.js](web/deck.js), [STATUS.md](STATUS.md)

### 2026-12-31 — Sheldon — Claude (chat)
- Asked: Confirmed both students agreed to be quoted; one is a computer science student, the other a PhD student.
- Produced: Updated both labels on slides 9 and 10 and the quote log. Still open: would they apply or join?
- Files: [web/content.js](web/content.js), [research/quotes.md](research/quotes.md), [STATUS.md](STATUS.md)

### 2026-12-31 — Sheldon — Claude (chat)
- Asked: Recheck the guidelines; if nothing penalizes it, cut words. Use the quotes we have.
- Produced: No rule against short slides. Slides 4 to 18 cut from 997 to 800 words and the remaining text enlarged; no claim made stronger, no numbers changed. Rules saved to deck/after-districts.md, cut lines to deck/speaker-notes.md. Export and self-check pass; all 20 slides viewed.
- Files: [web/content.js](web/content.js), [web/deck.css](web/deck.css), [deck/speaker-notes.md](deck/speaker-notes.md), [deck/after-districts.md](deck/after-districts.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-31 — Sheldon — Claude (chat)
- Asked: Change the three words to Seed, Support, Sustain; cut most slides down to the level of slide 11; pictures instead of the table on slide 12; keep a running list of everything we still want to say.
- Produced: All of it. Slides 4 to 18 went from 776 to 526 words. Slide 12 is four garden pictures. Also changed so "seed" has one meaning: slide 11 "Bring the idea" (was "Bring the seed") and slide 9 "They bring the idea." Also cut, beyond his list: the bottom lines on 6 and 7; shortened on 8, 9 and 10. New deck/what-we-say.md. No new claims, numbers or sources. Export and self-check pass; all 20 slides viewed.
- Files: [web/content.js](web/content.js), [web/deck.js](web/deck.js), [web/deck.css](web/deck.css), [deck/what-we-say.md](deck/what-we-say.md), [deck/speaker-notes.md](deck/speaker-notes.md), [deck/scdc-plan.md](deck/scdc-plan.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)

### 2026-12-31 — Sheldon — Claude (chat)
- Asked: Put Seed, Support, Sustain right after our names instead of on page 11.
- Produced: It is slide 5 now, with the headline "Here's how we garden." and captions that work before the judge has met the expert ("We pair two people," "We fund them in steps," "We give them a mentor"). Slides renumbered, table of contents, spoken lines, source and quote slide numbers updated. Speaking parts follow the slides they were on. Export and self-check pass; changed slides viewed.
- Files: [web/content.js](web/content.js), [deck/what-we-say.md](deck/what-we-say.md), [deck/scdc-plan.md](deck/scdc-plan.md), [deck/speaker-notes.md](deck/speaker-notes.md), [research/sources.md](research/sources.md), [research/quotes.md](research/quotes.md), [STATUS.md](STATUS.md), [ADVIK_NOW.md](ADVIK_NOW.md)
