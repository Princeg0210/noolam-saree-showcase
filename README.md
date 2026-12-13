# NOOLAM — Kanchipuram Silk

A single-page storefront for a fictional Kanchipuram silk saree house, built as a design study.
Deep maroon, temple gold and ivory; a heritage showroom that behaves like a modern retail site.

## What is in it

- **Hero** with a glass pill nav, a full-bleed showroom image and a fixed scrolling ticker.
- **The NOOLAM Archive** — six mood windows cut into gopuram arch shapes.
- **Try the Look** — a drag/scroll carousel of eight styled looks, each with a six-piece
  panel, per-piece add/save, and a 10% bundle price that recalculates per look.
- **Pick a Silk** — fanned colour cards that tilt toward the cursor and press on click.
- **The Rack** — 25 pieces on a real clothes rail with category chips and live counts,
  hover labels, and a detail view (front/back, sizes, stock note, next/previous).
- **The Muse Film** — a looping 16:9 brand film with a working sound toggle and two
  counter-scrolling photo columns.
- **The Muse Reels** — five vertical reels on a 3D arc; the centre one opens full screen
  with sound and its own progress bar.
- **The Bridal Collection** — a curved arch-card carousel with discount tags and a detail row.
- **The Weave** — a short piece on how a Kanjivaram is made, plus the footer.
- Bag and wishlist drawers with quantities, subtotal, and state kept in `localStorage`.

## Stack

Plain HTML, CSS and JavaScript — no build step, no framework, no runtime dependencies.
Fonts (Inter, Anton) are self-hosted. It deploys to GitHub Pages as-is from the repo root.

```
index.html
assets/css/style.css
assets/js/data.js     catalogue: moods, looks, silks, the rack, reels, bridal
assets/js/main.js     interactions
assets/img            product and lifestyle imagery
assets/video          the brand film and the five reels
assets/fonts          Inter (variable) and Anton, woff2
```

## Imagery

Every photograph on the page was generated for this project, and the product shots were cut
out and composited here. Nothing is licensed from a third party and no catalogue photography
from another store is used. Prices, names and stock notes are invented for the demo.

## Notes

The checkout button is deliberately inert: this is a design study, no payment is taken.
The layout is a rebuild from a set of reference screenshots of a public "saree showcase"
repository; the code, copy, catalogue and imagery here are original.

## Run it locally

```
python3 -m http.server 8000
```
then open http://localhost:8000
