# THE TESSELLARIUM

An anti-UI experiment: a deliberately absurd, stochastic website where every
conventional principle of usability is inverted on purpose (per `description.md`).

## Running it

No build step, no dependencies. It is plain HTML/CSS/JS.

```bash
python -m http.server 8123
# then open http://localhost:8123
```

Or just open `index.html` directly in a browser.

## What's inside

- `index.html` — the page, plus an invented SVG glyph library of 12 cryptic sigils.
- `styles.css` — four themes distilled from the images in `images/`:
  - **retro** — cream / burnt orange / teal / salmon mid-century mosaic (`i1.jpg`)
  - **acid** — neon psychedelic linework on black (`i2.jpg`)
  - **zellige** — cobalt / seafoam / ochre Moroccan tile (`i3.jpg`)
  - **mono** — black & white interlaced knotwork (`i4.jpg`)
- `app.js` — the stochastic behaviour engine.

## Deliberate anti-patterns (features, not bugs)

- The big styled button is ornament; the real controls are italic footnotes.
- Navigation is unlabeled glyphs with lying tooltips and randomized destinations.
- The theme dial is labeled with random nouns ("humidity", "regret") and
  sometimes refuses to turn.
- Login ("Rite of Return") requires your name typed backwards and a sigil
  passphrase whose touches sometimes land on neighboring sigils.
- Signup ("Rite of Binding") runs its three steps in random order, counts
  progress downward in Roman numerals, and occasionally sends you back a step.
- Choosing a name enrolls you under the adjacent name.
- Cards shuffle, prices flee the cursor, one manifesto column is upside down,
  the preloader tells you not to click, and themes occasionally change on
  their own.
- Complaints are converted to runes in real time.
