# Plain-language pass (from Advik's toddler test)

Status: DONE (first pass and second pass, Dec 24, 2026). Approved by Sheldon Dec 24 (plain words, paid back first, flower ending).

**The approved change:** the pictures carry the garden; the words say the business plainly. This replaces part of the theme mapping in deck/scdc-plan.md.

## Read first

`git pull`, then deck/scdc-plan.md, outputs/advik/2026-12-24-toddler-test.md and web/content.js. Advik's file is a list of suggestions; where it differs from this prompt, this prompt wins.

## Keep

- Common Ground, the logo, two roots growing into one plant, Seed / Sprout / Bloom, all garden drawings.
- "Patient with the people. Strict with the money."
- Each headline's opening rubric words (Overview, Scope, Urgency, Root cause and relevance, Value proposition, Key feature, Feasibility, Why it's worth pursuing, The ask). Change only what follows them.
- Every number, citation and required DECA section name, unless listed below.

## Cut it down: this is the deck we present

Sheldon expects Jan 11 to be only a submission deadline, so there is one deck now, built to be spoken over. Aim for about 50 words or fewer in the body of each slide (12 can go to about 70; 2, 3, 19 and 20 are exempt). One idea and one or two very large numbers per slide.

Before cutting a line, copy it into a new file, deck/speaker-notes.md, under its slide number, with its citation. We will say it out loud or use it in Q&A. Nothing gets lost. Keep every rubric point visible on the slide, even if only as a few words. If a source is no longer cited on any slide, take it off slide 19 but leave it in research/sources.md.

## Remove from the words

Planting people, tending, "two roots ourselves", scattering seeds, transplanting, greenhouse, trellis, water and nutrients, "when it blooms", "Soilgrowth is planted", harvest as a word for results.

## Slide by slide

- **1:** main line "We bring together people with great ideas and people who can build them." Supporting line: "We help them start a company with funding, guidance and the right partner." Use the empty top half: larger logo and name.
- **4:** end on what each of us finds (experts, builders) and that together we bring the investors. Drop the roots line.
- **5:** same rows, plainer words. First line under the headline must explain the whole business in one sentence.
- **7:** "Two can do the work of many" becomes "AI helps developers build faster" (the study shows speed, not team size). Move the 19% statistic to the speaker notes, wording unchanged. "Missing rules and training" becomes "a lack of guidelines and training".
- **8:** remove the three bracketed metaphors; keep the drawings beside the plain names.
- **9, 10:** open with why Maya and Daniel care, then their needs, behaviors and challenges.
- **11:** three points only: Your idea (the expert brings it). Your partner (we find the builder). Our support (funding and guidance as the company grows). Keep the value-proposition statement and one short line on how each of the three competitor types differs.
- **12:** columns become Who brings the idea? / Who finds the partner? / Who gives money and guidance? / What share do they take? Each cell must answer its own column. For FreeFlow's share write "Not stated on its site": source S15 gives no percentage, so "Large share of the company" must go. Keep the Entrepreneur First terms exact.
- **13:** five plain steps: Maya sends her idea; we check that customers need it and software can solve it; we check she has the rights to use the research; we introduce her to builders we have tested; both agree, and they start Soilgrowth.
- **14:** keep Seed, Sprout, Bloom. Say "our total share at that point" so nobody adds the percentages together.
- **15:** open with the three-counties-or-one disagreement, then the mentoring evidence. Coaches are "experienced mentors".
- **16:** three steps: You invest in us. We invest in the pairs. Strong companies raise more, and your firm picks first. Add the payback line: "Your firm gets its $2.0M back first. Then we split the profit." If Sheldon gives a split when he runs this prompt, add it as "80% to your firm, 20% to us" with his numbers. If he does not, leave the percentages off.
- **17:** "corn" for maize. Move the soil-carbon detail to the speaker notes. Show the example as arithmetic: $50M sale x 15% = $7.5M to Common Ground. If a split was given, add the next step: your firm gets $2.0M back first, then its share of the remaining $5.5M (at 80/20 that is $4.4M, so $6.4M in total). Label it: an example, not a forecast, before costs and later investors.
- **18:** headline "The ask: help us launch our first ten pairs". Close: Maya understands the problem. Daniel can build the solution. Common Ground lets them build it together. Then the ask, then "Patient with the people. Strict with the money."
- **20:** plain labels; same amounts; total stays $2,000,000.

## The branch flowers at the end

The brown line along the bottom grows from slide 4. Make it pay off:

- **Slide 17:** the growing tip is a closed bud.
- **Slide 18:** the line reaches the right edge and opens into one full flower, roughly 90 to 120 px tall. It should look like the logo's bud, opened: forest and leaf green petals, root brown center. No red and no new colors.
- **Slides 19 and 20:** the flower stays, smaller if it needs to be.
- It is original art from tools/make_art.py. It must not touch text or the page number; move the page number if needed. The self-check should cover it.

## Rules

- The judge plays a venture capitalist: do not define startup, investor or "your firm".
- Never imply that PhDs leaving academia want to start companies. We have no evidence for that yet.
- No new statistics or sources. No red.
- Do not shrink type to fit. Cut words, and make the space count.

## Finish

Run the export and self-check, look at all 20 pages, and fix anything cramped or empty. Update LOG.md, STATUS.md, ADVIK_NOW.md and deck/scdc-plan.md (record the plain-words decision as approved by Sheldon, and correct the mapping table). Mark this prompt DONE. Commit and push. Report word counts before and after for each slide, anything you did not do, and the three weakest slides.
