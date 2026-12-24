# "How it works": slide 13 and the live page

Status: READY, not run. Sheldon asked for this on Dec 24; running the prompt approves the slide swap below.

**What it is:** slide 13 gives the short version of how Common Ground works. Then we switch to a live page that shows the detail. The first version of the page is built: [web/how/index.html](../web/how/index.html) (live at https://deca-eip-hub.vercel.app/how/). The slide mock is [deck/mock/slide-13-how-it-works.png](../deck/mock/slide-13-how-it-works.png).

**Why slide 13:** the deck is at the 20-slide limit and every slide over it costs penalty points. Slide 13 already showed five of the six steps, so this replaces it. "Key feature 1" stays in the sentence under the headline.

## 1. Slide 13

Build it as the mock shows, in the lean pattern:

- Headline: "How it works: *six steps from idea to return.*"
- Sentence: "Key feature 1: a partner tested first. Solves: experts and builders who rarely meet."
- Visual: one root line with five sprouts and the flower at the end. Apply / Maya sends one page. Check / Need, software, rights. Pair / Five tests, then two yeses. Fund / $50K, $75K, $125K. Guide / A mentor for the hard calls. Return / You're paid first.
- Closing line: "Let us show you. *deca-eip-hub.vercel.app/how*". On the website this is a link to how/index.html; in the PDF it is a link to the full address.
- Pressing Enter on slide 13 also opens how/index.html, so nobody has to aim a mouse mid-pitch.
- Save the old slide 13 lines to deck/speaker-notes.md. The handshake picture is no longer used on a slide.

## 2. The live page

Keep its content and look. Then:

- Check it at 1280x720, 1366x768 and 1180x820 (iPad on its side), by mouse, touch and arrow keys. Nothing may overlap or run off the screen.
- It must work opened straight from a folder with no internet. DECA supplies no power and no internet.
- "Back to the slides" must land on slide 14.
- Move its colors to theme.css tokens where they are typed by hand. Do not add libraries.
- Add a small test to tools/ that opens the page offline, steps through all six steps and checks the payout math: $50M at 15% gives $6.4M; $10M at 15% gives $1.5M; $200M at 18% gives $29.2M. Run it as part of the export.
- Do not add claims, numbers or steps.

## 3. Small fixes from the review of 4d02b96

- **Pictures:** each one sits on a slightly different cream, so a faint box shows on slides 5, 9, 10, 14 and 15. Make the picture backgrounds transparent.
- **Slide 7:** the closing line wraps. Use "A main barrier for 57% of researchers: *not enough guidelines and training.*" (S7)
- **Slides 9 and 10:** the closing line sits at different heights. Put it at the same height on every slide.
- **Slide 14:** "Our total share at that point" wraps. Use "Our share so far: 2-6%" (then 7-9%, 12-18%), so it still reads as a running total.
- **Slide 17:** the $6.4M is not explained where people look. Under it: "to your firm if one company sells for $50M and we own 15%. You put in $2.0M." Take "Common Ground owns 15%" out of the source line.
- **Slide 18:** move the closing line left or the flower right until there is at least 40px between them.

## 4. Speaker notes for the hand-off

Add to deck/speaker-notes.md under slide 13, as a suggestion Sheldon and Advik will put in their own words:

> "Six steps take a pair from one page to a return. We'll show you two: how we test a pair, and how you get paid."

Then open the page at Pair (how/index.html#3), then Return (#6). Aim for about two and a half minutes in total. The other four steps are there if the judge asks.

## Finish

Export, run the self-check and the new test, and view every changed slide plus all six steps of the page. Update research/sources.md (S16 is now cited on the page, not on a slide), LOG.md, STATUS.md, deck/scdc-plan.md and ADVIK_NOW.md. Mark this prompt DONE. Pull before pushing; if the remote moved, stop and tell Sheldon. Report anything you did not do.
