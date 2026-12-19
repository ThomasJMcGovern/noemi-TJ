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

## Wrapped samples

`/wrapped/` is a new, separate three-chapter sample inspired by the Christmas fantasy and glittery Y2K references:

1. **Opening:** unwrap a gold-ribbon gift against an original snowy candy-cane village, then enter the story.
2. **Anakin reveal:** tap a holographic phone to reveal the Anakin screensaver, with an optional longer memory.
3. **First kiss:** light three pink LED hearts in order, revealing the January 24 date and first-kiss story. Replay resets all discoveries.

Chapter navigation supports the top progress segments, desktop chapter index, back button, horizontal swipe, and left/right keyboard arrows when a control is not focused. All reveals have regular button alternatives. Optional original sound effects start only after enabling sound. Decorative motion can be paused and respects reduced-motion preferences. No timed auto-advance interrupts reading. Memory dialogs support Escape and return focus to their trigger.

The three samples have their own lightweight JavaScript/CSS entry and load none of the older Three.js scene code. Illustrations total approximately 753 KB in WebP. Artwork credit and the official Anakin source are in `public/wrapped/credits.txt`; the phone recreates the screensaver memory and is not the original screenshot. The private chapter is not included.

Tests additionally check ordered reveals, duplicate-click handling, bounded chapter navigation, progress retention across revisits, complete replay reset, and bundled sample assets.
