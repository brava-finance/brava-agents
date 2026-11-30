# Assets

Brava's logo, made from the brand mark the Brava app uses. No new design: the plated version is the app icon's layout
(the white mark on a black square) redrawn from the current vector mark.

| File | What it is | Used by |
| --- | --- | --- |
| `brava-logo.svg` | 400 x 400, white mark on a black background plate | Source of the PNGs; the xAI form accepts it |
| `brava-logo-512.png` | 512 x 512 PNG of `brava-logo.svg` | Claude Code plugin `icon`, Cursor plugin `logo`, `server.json` `icons`, the xAI and OpenAI forms |
| `brava-logo-400.png` | 400 x 400 PNG of `brava-logo.svg` | Cline's marketplace (asks for 400 x 400) |
| `brava-mark.svg` | The colour mark on a transparent background | Anywhere a directory draws its own background |

The mark fills 62% of the plate, so a directory that crops the logo to a circle keeps all of it.

Once this repository is public, each file is served at
`https://raw.githubusercontent.com/brava-finance/brava-agents/main/assets/<file>`; `server.json` and the xAI form point
there.

To redraw a PNG after changing the SVG, render it at the same size with any SVG renderer (for example
`rsvg-convert -w 512 -h 512 brava-logo.svg -o brava-logo-512.png`), then run `node listing/check.mjs`, which checks
the PNG sizes.
