# The deck website

Live site: https://deca-eip-hub.vercel.app

This folder is the DECA district deck. It's plain HTML, CSS and JavaScript, with no framework, no build step and no outside requests, so it runs from a laptop with no internet.

| File | What it holds | Who edits |
|---|---|---|
| `content.js` | Every word on every slide, plus the bibliography | Sheldon / Claude Code |
| `theme.css` | Every color, font and spacing value | Claude Code, from Advik's design notes |
| `deck.css` | Layout for each slide type (uses `theme.css` values only) | Claude Code |
| `deck.js` | Draws the slides, handles arrow keys and clicks, runs an overflow self-check | Claude Code |
| `fonts/` | Poppins (SIL Open Font License, see `fonts/OFL-poppins.txt`) | — |

## Preview locally

1. Double-click `index.html`, or open it in any browser. It works straight from the file, with no server needed.
2. Use the arrow keys, Page Up/Down or a click to move. Clicking the left third goes back. Add `#7` to the address to open slide 7.
3. `index.html?all` shows every slide stacked. `index.html?check` adds an overflow report at the bottom.

## Export the PDF

You need Node.js. In the repo:

1. Run the setup once:
   ```
   cd tools
   npm install
   npx playwright install chromium
   ```
2. Export:
   ```
   npm run export-pdf
   ```

This writes `deck/CommonGround-scdc-deck.pdf`, one slide per page at 13.333 × 7.5 in. The export stops with an error if any text is cut off or any file is requested from the internet. Printing from a browser (Cmd+P) also gives one slide per page.

## Vercel

In the Vercel project settings, set **Root Directory** to `web`. Leave Framework Preset as "Other" and leave the build command empty. There's nothing to build. The `tools/` folder sits outside `web/`, so Vercel never sees its `package.json`.

## Versions page

Every successful `npm run export-pdf` also saves a small contact sheet of all 20 slides to `web/versions/` and adds a line to `web/versions/index.json` (date, latest commit message). `web/versions.html` lists them newest first. It is not linked from the deck and not in the PDF. Set `NO_VERSION=1` to skip it, and `node versions.mjs --seed <git-ref> "label"` (in `tools/`) to add an older state from git.
