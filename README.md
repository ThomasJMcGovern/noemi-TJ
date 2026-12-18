# Noemi & TJ — A little road back to us

An interactive Christmas village prototype. Scroll or swipe along a red-brick road from winter daylight to nightfall, pause at NoHo Diner, and discover a letter at the workshop.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3000 --strictPort
```

```sh
npm run build
npm run preview -- --host 0.0.0.0 --port 3000 --strictPort
```

## Controls

- Scroll or drag/swipe upward to move forward; reverse to walk back.
- Use the three chapter markers or arrow buttons to move between stops.
- Click the diner marker to read the introduction and the singing-on-the-curb memory. The phone detail reveals a small surprise.
- Click the workshop marker to read the sample letter.
- Escape closes a memory. Arrow keys, Page Up/Down, Home, and End navigate when a control is not focused.
- Gentle mode removes travel smoothing and stops snow animation. It defaults on when the device requests reduced motion.
- Sound is optional, begins only after a click, and uses original synthesized wind and bells.

## Implementation

Vite and Three.js, with original procedural geometry and canvas textures. Static scenery is merged by material, with a capped pixel ratio and a reduced rendering resolution on slower devices. There are no external 3D assets, video downloads, tracking, or backend services. Google Fonts supplies Cormorant Garamond and DM Sans; local serif/sans fallbacks remain available.

- `src/main.js`: scene, route, lighting, controls, memory text, audio.
- `src/style.css`: interface, mobile layout, dialogs.
- `index.html`: accessible interface and chapter structure.

The prototype tests movement, mood, and one detailed memory stop. The surrounding shop names are scenery; only the diner and workshop have interactive memories. The imagery is a stylized first pass. Photographic references, richer production assets, and the remaining relationship chapters can be incorporated after reviewing the experience.

A current browser with WebGL 2 is needed for the village. If 3D initialization fails, chapter buttons still open the written memories. Private story material and original message screenshots are not part of this prototype.

## Cinematic artwork and complete story review

Visit `/art-review/` for the new diner artwork, a bounded camera study, its interactive memory, and a reader containing all 13 chapters. The **Our story** button begins the complete narrative; **Remember this with me** opens the diner. Each chapter contains optional discoveries. The supplied music link is withheld from the interface until its content and embed support are reviewed.

The first scene is the visual approval checkpoint from the agreed plan. The remaining street artwork and continuous journey are deliberately not represented as finished. The earlier movement prototype remains at `/` for comparison.

- `src/journey.js` contains the public chapter manifest, editorial copy, discoveries, and artwork status.
- `src/art-review.js` renders the scenic review and accessible story reader.
- `public/art/noho-christmas-day.png` is original generated concept artwork, not a photograph of an actual snowy diner.

Run `npm test` to check chapter completeness, stable IDs, date uncertainty, and suppression of unreviewed media. The private letter is absent from all public data and is not enabled. Its protected backend and access setup belong to a later implementation stage; a cosmetic password form is not an acceptable substitute.
