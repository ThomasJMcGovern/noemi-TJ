# Noemi & TJ — A little road to us

An interactive Christmas walk through 13 chapters of TJ and Noemi’s relationship. Both `/` and `/art-review/` open the same complete route.

## Run

Node.js 20.19+ or 22.12+ is required.

```sh
npm ci
npm run dev -- --host 0.0.0.0
npm test
npm run build
```

## Explore

- Scroll or swipe up/down to move along the road.
- **Start walking / Keep walking** travels to the next stop and pauses. **Pause here** stops movement. **Back** returns to the previous stop.
- Arrow keys and Page Up/Down move between stops when a control is not focused. The route slider is keyboard accessible.
- Click the landmark in the scenery, a keepsake beneath it, or **Open this memory** to read. Optional details include the guitar, Anakin screensaver, first texts, birthday memories, adventures, and little everyday moments.
- **Our village** lets you revisit any of the 13 stops. Opened memories and position are saved on this browser, with a restart option on the map.
- At the workshop, **Open your gift** reveals the Christmas letter.
- **Less motion** disables camera travel and snow while preserving navigation and all content. It follows the system reduced-motion preference on first load.
- Escape closes dialogs. Dialogs pause travel.

## Rendering and content

Vite and Three.js render four original illustrated photographic scenes, progressing from daylight through afternoon and twilight to night. An authored depth surface gives the foreground and distant architecture different apparent movement as the camera advances. Snow and subtle pointer parallax add depth. Streets dissolve at their joins. This is an image-based 2.5D journey, not a freely navigable 3D environment or a continuous filmed street. The generated scenery is a Christmas reimagining, not documentary photography.

- `src/journey.js`: 13 public chapters and optional discoveries, based on TJ’s interview.
- `src/walk-route.js`: route, landmarks, street transitions, and depth surface.
- `src/street-renderer.js`: WebGL scenery and landmark projection.
- `src/art-review.js`: travel controls, map, reader, local progress, and snow.
- `public/art/`: four generated street scenes.
- `src/main.js` and `src/style.css`: retained original procedural study, no longer used by the entry pages.

If WebGL is unavailable, the illustrated background, scene changes, route controls, and story reader remain available. No soundtrack autoplays. The supplied music link remains withheld until reviewed. Additional November and December memories can be added to the content manifest. Uncertain dates retain broad labels.

Private story material is excluded from all public assets and source. A protected private chapter is not enabled; it needs real server-side access control. No original message screenshots or residential addresses are bundled.

## Verification

The automated tests cover chapter completeness, uncertain dates, exclusion of unreviewed media, all forward/backward route stops, street transition boundaries, asset presence, and valid depth/landmark data. Production build passes. Fresh visual/browser QA is unverified because the managed preview relay is unavailable in the current workspace.
