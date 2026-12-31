# SCDC plan (state round)

Started Dec 24, 2026. The district round is done: we submitted our final district PDF on Dec 6 and are now preparing for SCDC (state).

## New direction (Sheldon, Dec 24). Proposed; details still being confirmed

- **Theme pivots to growth.** The deck is about connecting people so something grows, replacing the dating and matchmaker theme. (Whether this changes the business model too, or only the theme, is an open question below.)
- **Symbol: two roots that grow together and sprout one flower.** The roots are the two people (the expert and the builder); the flower is what they grow together; green stands for growth.
- **One slideshow first.** Build the SCDC presentation now.
- **A real website later.** It will show how a match actually happens. For now it is only a placeholder inside the presentation; don't build it yet. (Reminder: DECA provides no internet, so anything shown live must run offline.)
- **Style principles** (from Sheldon's "DECA SCDC IDEAS" notes):
  - **CLEAN:** very minimal, with only a few very large numbers.
  - **DIRT:** soil and hunger lead to a plant-and-growth visual theme.
  - **Toddler method:** explain everything in obvious terms so judges understand instantly.

## Carried over (still valid unless we change them)

- **Open on the AI noise:** judges have heard many AI pitches; what's missing is the connection between people who can build with AI and people who know which problems are worth solving.
- **Make demand clear on both sides:** domain experts and AI builders both need this now.
- **More personal:** lead with Maya's reason (farms losing harvests, families going hungry) before the mechanics.
- **Compete against other programs, never against VCs.** The judge plays a VC; our claim is that we make founders investable. We spend the time working out what each pair needs to get done.
- Interviews, a real pair, Q&A drills and the open business decisions are in [after-districts.md](after-districts.md).

## Parked

- **Romeo and Juliet framing** (Dec 6). Likely replaced by the growth theme; confirm before dropping.
- **Live-website extras** from Dec 6 (match moment, stage click-through, ask calculator, money flow). Revisit when the website is built.

## Decisions (Sheldon, Dec 24)

- **The business idea stays the same.** Only the theme changes.
- **No district feedback** was returned, so there are no judge comments to work from.
- **Deadlines:** final draft due **Mon Jan 11, 2027, 11:59pm**; **SCDC is Feb 26–28, 2027**.
- **Full swap:** every dating and matchmaker element goes (red and cream, hearts, couples therapists, dating stage names, "not an open relationship").
- **Metaphor (updated Dec 24):** the garden lives in the pictures and the names; the words are plain. See the corrected mapping below.
- **Keep Maya, Daniel and Soilgrowth.** Add a line showing the model works in any field, so the deck doesn't read as farming-only.
- **Build on Vercel** (the web deck), and export a PDF for submission.
- **New name: Common Ground** (replaces ACSSpartners).
- **Advik:** same split as before; his ChatGPT still has no write access, so we keep relaying HUB UPDATEs.

## Theme mapping (corrected Dec 24: the pictures carry the garden, the words say the business plainly)

**Plain-words decision, approved by Sheldon on Dec 24:** the words never use planting, tending, scattering, transplanting, greenhouse, trellis, water or nutrients, "when it blooms" or harvest-as-results. The garden stays in the pictures and in the names Common Ground, Seed, Sprout and Bloom. This replaces the earlier gardener mapping.

| Piece | Words in the deck | In the pictures |
|---|---|---|
| ACSSpartners | Common Ground | Logo: two roots growing into one plant |
| Matchmaker | We find the partner, fund the pair and guide them | Two roots into one sprout |
| Expert and builder | Expert and AI builder (Maya, Daniel) | The two roots |
| The startup | The company (Soilgrowth) | The plant |
| Stages 1, 2, 3 | Seed ($50K), Sprout ($75K), Bloom ($125K); "our total share at that point" | Seed, sprout, bloom icons |
| Funding | Three steps of funding | Watering can |
| Your firm (the judge) | Your firm: invests in us, picks first on next rounds | Water tank |
| Partner VCs and angels | Pick second on next rounds | Bag of plant food |
| Coaches | Experienced mentors | n/a |
| Competitors | Self-serve sites, studios that own the idea, group programs | Seeds, plant moved to a pot, greenhouse |
| "We only win when it blooms" | "Patient with the people. Strict with the money." | n/a |

## Logo and palette (locked Dec 24; updated: no red)

- **Logo:** two brown roots that cross and grow into one plant with green leaves and a forest-green bud (no red). Transparent version: [web/art/common-ground-logo.png](../web/art/common-ground-logo.png); small corner version: web/art/logo-mark.png.
- **Palette, sampled from the logo:**
  - Leaf green `#649c40` (growth, highlights)
  - Forest green `#126438` (headlines, main brand color)
  - Root brown `#84522f` (roots, secondary text accents)
  - Background: warm cream or white; body text in a dark warm ink, never in light green. **Red is cut entirely** (Dec 24): green and brown only.

## One deck (Dec 24; replaces the two-deck plan)

- Sheldon expects Jan 11 to be only a submission deadline, not judged on its own. So we build one deck, made to be presented, and hand it in on Jan 11.
- Lines cut from slides go to deck/speaker-notes.md, so we can say them or use them in Q&A.
- **Still to confirm with Mr. Goodman:** do the judges read the Jan 11 file before we present, and can we change it after Jan 11?

## Timeline to Jan 11

| By | What | Who |
|---|---|---|
| Dec 27 | Approve the mapping and taglines; content pass (name, growth language, plain words) | Sheldon, Claude Code |
| Jan 3 | New illustrations in the growth style; design pass (green palette, roots-and-flower motif) | Advik (art), Claude Code (layout) |
| Jan 7 | Cold reads by Advik and one adult who doesn't know the idea (the Toddler test); fixes | Both |
| Jan 9 | Rubric checklist; final PDF | Sheldon |
| Jan 10 | Submit, a day early | Sheldon |

After Jan 11: the website placeholder, interviews, Q&A drills and rehearsals, through Feb 25.

## Content pass done (Dec 24)

Name, growth theme and plain words are in `web/content.js`. Design is unchanged (red and cream, hearts) until Advik's art; the green restyle comes next. The district deck is preserved at git tag `district-final` and in `deck/ACSSpartners-district-deck.pdf`. The new export is `deck/CommonGround-scdc-deck.pdf`. Plain-word swaps: SAFE (explained in five words), MFN ("best-terms promise"), IP ("rights to the idea"), cohort ("group"), equity ("share of the company"), milestones ("goals"). Slide 9 carries the any-field line. The title-slide date now reads January 11, 2027.

## Design pass done (Dec 24)

Growth look applied from the locked palette (theme.css, deck.css, deck.js, tools/make_art.py). Illustrations are recolored placeholders (tools/make_photos.py) until Advik's growth-1.png to growth-8.png arrive; swap them in by pointing NAMES at the new files. Deck history: web/versions.html.

## Red removed, weak slides fixed (Dec 24)

No red in the deck. Slide 8, 16 and 17 got garden drawings and icons (tools/make_art.py). The root line along the bottom is thicker and darker.

## Approved by Sheldon (Dec 24): plain words, garden pictures

From Advik's toddler test. The garden stays in the name, logo, drawings and stage names (Seed, Sprout, Bloom). The words explain the business directly, so trellis, transplanting, greenhouse, scattering seeds, nutrients and "planting" people go. This replaces the theme mapping above wherever the two differ. Applied by [prompts/2026-12-24-plain-language-pass.md](../prompts/2026-12-24-plain-language-pass.md).

## What your firm gets for $2.0M (Sheldon, Dec 24)

- **Paid back first, then we split the profit.** Your firm still owns a share of Common Ground and still gets first pick on next rounds.
- **The split is settled: 80% to your firm, 20% to us** (Sheldon and Advik, Dec 24). It is the common fund split (S59). Math in [after-districts.md](after-districts.md).

## Ending (Sheldon, Dec 24)

The branch along the bottom flowers at the end: a bud on slide 17, open on slide 18, and it stays on 19 and 20.

## Plain-language pass: first pass applied (Dec 24)

Run from prompts/2026-12-24-plain-language-pass.md. Slide 12 now asks who brings the idea, who finds the partner, who gives money and guidance, and what share they take; FreeFlow's share and money are "Not stated on its site" (S15). The first pass left payback and the split off slides 16 and 17; the second pass added them (below). The "about two-thirds of that cropland is below 2%" figure left slide 17 in the first pass and is saved in deck/speaker-notes.md. Kept as written: the value-proposition statement on slide 11 (it still says "coach") and Maya's "expert root" line on slide 9.

## Plain-language pass: second pass applied (Dec 24)

Run from the same prompt after the merge with Sheldon's chat commit (7d28145).

- **One deck, built to be spoken over.** Body text cut to roughly 50 to 100 words a slide (slides 2, 3, 19 and 20 exempt; the heaviest are 12, 15, 16 and 10, which carry a rubric table or two blocks). Every cut line is in [deck/speaker-notes.md](speaker-notes.md) with its citation, including lines the first pass cut (found in git history, commit f113a77). Type went up where the room opened (deck.css, last section).
- **Slide 7:** the 19% statistic (S4) moved to the speaker notes. Brynjolfsson et al. (2026) came off the slide 19 bibliography because no slide cites it now; S4 stays in research/sources.md. Slide 10's "Fewer entry-level jobs" went with it, because that line leaned on the 19% figure with no citation on the slide.
- **Slide 10:** "AI lets one builder do what used to take a team" became "AI helps builders move fast", because the study (S5) shows speed, not team size.
- **Slides 16 and 17:** payback and split added. Slide 16: "Your firm gets its $2.0M back first. Then we split the profit: 80% to your firm, 20% to us." Slide 17: $50M sale x 15% = $7.5M to Common Ground; your firm gets $2.0M back first, then 80% of the other $5.5M ($4.4M), $6.4M in all; "an example, not a forecast, before costs and later investors." The 80/20 split is Sheldon's number for this run (S59 shows it is the common fund split). **Advik still needs to agree.**
- **The branch flowers:** closed bud on slide 17; one open flower, about 110 px tall, on slide 18 (forest and leaf green petals, root brown center, same palette as the logo, no red); it stays on 19 and 20 at about 70 px. Original art in web/deck.js (the `flower` and `roots` functions). The root line is a little shorter on slides 4 to 17 so the bud clears the page number. The self-check tests the flower against the text.
- **Kept as written, on purpose:** slide 11's value-proposition statement still says "coach" (the prompt says keep it); slides 3 and 6 wording unchanged.

## Lean look (Sheldon, Dec 24; running the prompt approves it)

Model: Sheldon's Lumen deck. One idea, one picture and a lot of empty space per slide; two-part headlines; one closing line; one source line. Keep Common Ground's colors, branch and flower. Leave out Lumen's outlined cards, badges and underlines (removed from our deck on Dec 6). Target: [mock/lean-look.png](mock/lean-look.png). Prompt: [2026-12-24-lean-look.md](../prompts/2026-12-24-lean-look.md).

## Lean look applied (Dec 24)

Approved by Sheldon; built from prompts/2026-12-24-lean-look.md and deck/mock/lean-look.png. One idea, one picture, a lot of empty space per slide (slides 4 to 18): two-color headline, one sentence, one visual, one closing line, one source line; about 60 words or fewer a slide (12 and 14 up to 85). Removed from every slide: "Their story" lines, "Solves / Supports our promise" tags (the Solves sentence now sits under the headline on slides 13 to 15), "Why it matters", sprigs (slide 2 keeps one) and packet frames. Slide 6 is 100 sprouts (60 lit; 40 in academia, 44 in 2004, from S1); slide 7 is two bars (55.8% is the cut in completion time, checked in Peng et al., so the AI bar is 44%); slide 17 is two numbers (645M and $6.4M, with the 15% assumption in the source line). Competitor descriptions left slides 8 and 11 (slide 12 carries them). Mentor details, partner VCs, the soil chain, the $50M and $7.5M steps and the MIT note are in deck/speaker-notes.md. Slide 20 role labels are now plain names. Tag `pre-lean-look` is the deck before this pass.

## How it works (Sheldon, Dec 24; slide built, closing line "One page in. One company out.")

- Slide 13 is now "How it works" (built Dec 24): six steps on one branch. It is a placeholder for a website demo later, but it must look finished and make sense without one.
- **The website is paused.** Focus is the slideshow. A first version of the page is parked in [parked/how/](../parked/how/index.html), off the live site.
- When the website starts again: settle the details on that page that we haven't agreed (the application questions, how each check is done), ask Mr. Goodman whether we may show something that isn't in the submitted deck, and read the presentation rules in [after-districts.md](after-districts.md).

## Drawings (Dec 24)

growth-1 and growth-2 are approved and set the style: real skin tones, dark green hair, our greens and browns, clear background. All seven are done and in the deck (slides 5, 9, 10, 14, 15). The handshake was dropped.

- Dec 24 (Claude Code): investor terms (your firm paid back $2.0M first, then 80/20) added to NORTH_STAR.md. Slide 7, 14, 17, 18 small fixes applied; picture backgrounds made transparent.

## The garden thread and new look (Sheldon, Dec 31)

- **Thread:** we are the gardeners. Plant = we pair them. Water = we fund them. Sustain = we mentor them. These are key features 1, 2 and 3. The plain meaning always sits next to the garden word, because Advik's toddler test found that garden words alone hide the business.
- **Where it runs:** 1 tagline, 4 two gardeners, 5 introduces the three parts, 6 the field, 7 the season, 8 the roots, 9 the seed, 10 growing it, 11 three promises, 13 six steps in three parts, 14 water, 15 sustain, 16 your money waters the garden, 17 the harvest, 18 plant the first ten.
- **Stage names:** Step 1, 2, 3 (were Seed, Sprout, Bloom), so there is only one set of garden names.
- **Colons:** only "Customer segment 1:", "Customer segment 2:", "Key feature 2:", "Key feature 3:". Scope, Urgency, Root cause and relevance, Feasibility and The ask are in the label above the headline, so the rubric words are still on the slide.
- **People:** symbols only, no drawings of people anywhere (icon-expert.svg, icon-builder.svg, icon-mentor.svg and water-1 to 3.svg, all from tools/make_art.py). On 5, 8, 9, 10, 14 and 15; none on 4. The names Maya and Daniel appear only on 9 and 10; the Solution says "the expert" and "the AI builder".
- **Font:** Poppins for everything. **Flower:** grows from 18 to 20.
- **Quotes:** Sheldon and Advik are in touch with students at UC Berkeley and UChicago. The best expert quote goes on slide 9 and the best builder quote on slide 10, by the rules in [research/quotes.md](../research/quotes.md).

## Seed, Support, Sustain (Sheldon, Dec 31, later)

- **Replaces plant, water, sustain** above. Seed = we pair them. Support = we fund them. Sustain = we mentor them. The pictures (seed, watering can, sprout) stay.
- **One meaning for "seed":** pairing. The expert brings "the idea," not "the seed," and our money is "support," so nobody confuses it with seed funding.
- **Word count:** slide 11 is the model. No line under the headline. Bottom lines stay only on 4, 8, 9, 10, 13, 16 and 18.
- **Slide 12:** four garden pictures. Scattered seeds (Y Combinator Co-Founder Matching), a plant moved to a pot (Entrepreneur First), a greenhouse (FreeFlow), two roots and one plant (us).
- **Slide 14:** only the money and our share. Slide 14 no longer shows Step 1, 2, 3; the appendix (slide 20) still does.
- **What we say:** [what-we-say.md](what-we-say.md).
- **Slide order (Sheldon, Dec 31, latest):** Seed, Support, Sustain is slide 5, right after our names. Old 5 to 10 are now 6 to 11. Slide numbers above this line are the old ones.
