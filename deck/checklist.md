# Deck rules checklist (district)

Run this before submission. Every rule comes from the Deck rules in [NORTH_STAR.md](../NORTH_STAR.md), plus our own two rules at the end.

## Length and structure
- [ ] 20 slides maximum, including the appendix
- [ ] Slide 1 is the cover
- [ ] Slide 2 is the title slide
- [ ] Title slide includes the words INNOVATION PLAN
- [ ] Title slide includes the school name
- [ ] Title slide includes the school address
- [ ] Title slide includes city, state and ZIP
- [ ] Title slide includes participant names
- [ ] Title slide includes the date
- [ ] Slide 3 is the table of contents, and it fits on one slide
- [ ] Body starts on slide 4

## Required order, each section titled
- [ ] I. Overview
- [ ] II. Business Opportunity
- [ ] III. Customer Segments
- [ ] IV. Unique Value Proposition
- [ ] V. Solution
- [ ] VI. Conclusion
- [ ] VII. Bibliography (required)
- [ ] VIII. Appendix (optional; if included, it comes last)

## Numbering
- [ ] Every slide after the cover is numbered, in sequence

## District mode
- [ ] Deck is 100% complete: no placeholders, no brackets, no "TBD"
- [ ] Slides use full sentences, so they read without a presenter

## Our rules
- [ ] Body slides show their section title (e.g., "II. Business Opportunity")
- [ ] Minimum 14-point font, nothing running off a slide
- [ ] Bibliography is APA, alphabetical, and lists only sources cited on slides
- [ ] No slide contains "TBD", "PROVISIONAL" or "waiting on Advik"
- [ ] No unverified numbers: every number appears in research/sources.md with verified = yes
- [ ] The pair is labeled "Illustrative example" on every slide where they appear
- [ ] Table of contents page numbers match the final slides
- [ ] Every source used appears on the Bibliography slide

## Run on 2026-12-05 against deck/ACSSpartners-district-deck.pptx (Claude Code)

Everything passes except two partial items. Checked by script (text scan, slide count, numbers, fonts) plus a PNG preview of every slide from deck/render_check.py.

- PASS: 20 slides; cover; title slide with INNOVATION PLAN, school, address, city/state/ZIP, both names and the date; one-slide TOC; body starts on slide 4; sections I–VIII in order and titled; appendix last; every slide after the cover numbered; TOC page numbers match.
- PASS: no placeholders, brackets, "TBD", "PROVISIONAL", "waiting on Advik" or "Tinder"; full sentences throughout.
- PASS: pair tagged "Illustrative example" on all 10 slides that show Maya, Daniel or Soilgrowth (6, 7, 9, 10, 12–15, 17, 18).
- PASS: every number on a slide is a verified source row or our own stated terms; 13 bibliography entries, alphabetical, exactly the 13 sources cited in-text.
- PASS: Arial only; smallest font 14 pt; no overflow or off-slide boxes in the preview check.
- PARTIAL: APA formatting. Titles aren't italicized (the generator uses one plain style). Italicize report and journal titles when the deck moves to Google Slides.
- PARTIAL: the overflow check is an Arial-metrics approximation, not PowerPoint itself. Open the file once in PowerPoint or Google Slides and look at slide 19 (the tightest slide).

## Run on 2026-12-05 (night) against deck/ACSSpartners-district-deck.pdf, exported from the website (Claude Code)

All items pass. Checked by script (page count, page size, text scan) and by looking at all 20 rendered pages.

- PASS: exactly 20 pages, all 13.333 × 7.5 in (16:9); one slide per page.
- PASS: cover; title slide with INNOVATION PLAN, school, address, city/state/ZIP, both names and the date; one-slide TOC; body from slide 4; sections I–VIII titled and in order; appendix last; every slide after the cover numbered; TOC page numbers match.
- PASS: no "TBD", "PROVISIONAL", "waiting on Advik", "Not described", "the judge's firm" or "Tinder".
- PASS: "Illustrative example" on every page that mentions Maya, Daniel or Soilgrowth, and on no others.
- PASS: the site's overflow self-check found nothing past its slide, nothing clipped and no text under 14 pt. No outside requests (all were blocked during export, and none were attempted).
- PASS: bibliography is APA with italics, alphabetical, 13 entries, exactly the sources cited on slides.
- PASS: every number is a verified row in research/sources.md or our own stated terms.
