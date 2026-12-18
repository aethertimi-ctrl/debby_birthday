# A Private Exhibition: an interactive birthday gift

A birthday website set out like a five-room gallery: the curtain and invitation, the name, two framed photographs, a letter, a cake you can blow out, and an envelope that opens at the end.

It has no build step and no dependencies. **Double-click `index.html`** to open it.

## Personalise it (2 minutes)

Every word on the site lives in **`js/config.js`**:

| Setting | What it does |
|---|---|
| `name` | Celebrant's name. The headline size adjusts to fit its length |
| `from` | Your name, used in the letter signature and footer |
| `photos.one / photos.two` | `src` (e.g. `"images/portrait.jpg"`), `alt`, `title`, `caption`, `position` (crop focus, e.g. `"50% 30%"`) |
| `letter` | Paragraphs of the letter (replace the `[bracketed]` line with a real memory) |
| `candles` | Number of candles on the cake (1–12) |
| `allowPhotoUpload` | Set to `false` before sending, to hide the "Add / Replace photo" controls |

To change the name without editing the file, add it to the URL: `index.html?name=Alex&from=Sam`

### Adding the two photographs
- **Permanent:** put the files in an `images/` folder and set `photos.one.src` / `photos.two.src`.
- **In the browser:** click "Add photo" under a frame. The original file is shown at full quality (it isn't resized or re-compressed) and is saved on that device only.

Frame I is a 4:5 portrait. Frame II is 3:2 on desktop and 4:3 on mobile. Photos use `object-fit: cover`, so they're cropped to fit and never stretched. Use `position` to keep faces in view.

## Structure
```
index.html        semantic markup for the six sections
css/styles.css    design system, layout, all CSS animation
js/config.js      ← edit me
js/fx.js          confetti + sparkle canvas (runs only while particles exist)
js/photos.js      reusable PhotoFrame component (upload + IndexedDB)
js/main.js        story sequence, scroll reveals, parallax, cake, envelope
```

## Accessibility & performance
- Respects `prefers-reduced-motion`: the story and every interaction still work, but without the movement.
- Keyboard-operable throughout. Candles are real buttons, and screen readers get full text for split-letter headings.
- No frameworks. Fonts load with `display=swap`, and the confetti loop is idle when nothing is falling.
- The microphone option only appears in secure contexts and is entirely optional.

To publish it, upload the folder to any static host (Netlify Drop, GitHub Pages, Vercel).
