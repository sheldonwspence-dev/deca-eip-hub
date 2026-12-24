# "How it works": placeholder slide, plus small fixes

Status: DONE (Claude Code, 2026-12-24, slides-only version). Updated Dec 24: **slides only.** Sheldon has paused the website, so do not build, link to or mention a live page. The first version of the page is parked in parked/how/; leave it alone.

## 0. If you already built the older version (website included)

Sheldon chose the slides-only version. In this order:

1. Throw away your local changes to web/how/index.html, tools/test-how.mjs, its hook in tools/export-pdf.mjs, and any color tokens that only the page used. Keep all your slide work, the transparent pictures and tools/make_transparent.mjs.
2. Commit the slide work locally, then pull. The page is now in parked/how/; leave it alone.
3. Slide 13: use the closing line below, with no link and no Enter shortcut.
4. Slide 18: measure the gap between the closing line and the flower. It must be at least 40px.
5. Finish the hub files you had not updated, and save old slide lines to deck/speaker-notes.md.
6. Add the investor terms to NORTH_STAR.md (Sheldon cleared this by running this step): "Your firm gets its $2.0M back first. After that, profit is split 80% to your firm and 20% to Common Ground. Agreed by Sheldon and Advik, 2026-12-24." Then remove it from "Proposed north-star changes" in STATUS.md.

Don't add Advik's new drawings yet. They go in together once all seven are here, so the deck never mixes two styles.

**What it is:** slide 13 becomes one clear "How it works" slide. It holds the place where the website demo will go later, and it must look finished and make sense with no website, because this deck gets submitted.

**Why slide 13:** the deck is at the 20-slide limit. Slide 13 already showed most of these steps, so this replaces it. "Key feature 1" stays in the sentence under the headline.

## 1. Slide 13

Build it as [deck/mock/slide-13-how-it-works.png](../deck/mock/slide-13-how-it-works.png) shows, in the lean pattern:

- Headline: "How it works: *six steps from idea to return.*"
- Sentence: "Key feature 1: a partner tested first. Solves: experts and builders who rarely meet."
- Visual: one root line with five sprouts and the flower at the end. Apply / Maya sends one page. Check / Need, software, rights. Pair / Five tests, then two yeses. Fund / $50K, $75K, $125K. Guide / A mentor for the hard calls. Return / You're paid first.
- Closing line: "One page in. *One company out.*"
- No web address, button or "coming soon" on the slide. In web/content.js, add a comment there: "Website demo goes here later: swap the closing line for the link."
- Save the old slide 13 lines to deck/speaker-notes.md. The handshake picture is no longer used on a slide.

## 2. Small fixes from the review of 4d02b96

- **Pictures:** each one sits on a slightly different cream, so a faint box shows on slides 5, 9, 10, 14 and 15. Make the picture backgrounds transparent.
- **Slide 7:** the closing line wraps. Use "A main barrier for 57% of researchers: *not enough guidelines and training.*" (S7)
- **Slides 9 and 10:** the closing line sits at different heights. Put it at the same height on every slide.
- **Slide 14:** "Our total share at that point" wraps. Use "Our share so far: 2-6%" (then 7-9%, 12-18%), so it still reads as a running total.
- **Slide 17:** the $6.4M is not explained where people look. Under it: "to your firm if one company sells for $50M and we own 15%. You put in $2.0M." Take "Common Ground owns 15%" out of the source line.
- **Slide 18:** move the closing line left or the flower right until there is at least 40px between them.

## Finish

Export, run the self-check, and view every changed slide. Update LOG.md, STATUS.md, deck/scdc-plan.md and ADVIK_NOW.md. Mark this prompt DONE. Pull before pushing; if the remote moved, stop and tell Sheldon. Report anything you did not do.
