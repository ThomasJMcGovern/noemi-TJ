# Noemi + TJ — Christmas Wrapped

A 54-second relationship story built with **Next.js 16, React, TypeScript, Bun, Tailwind CSS 4, and shadcn/ui (Radix)**. The three chapters contain nine automatically advancing beats: a year intro and North Pole dedication, the Anakin screensaver discovery, and the first kiss.

## Development

Use Bun 1.5.0, pinned in `packageManager`.

```sh
bun install --frozen-lockfile
bun run dev
bun test
bun run typecheck
bun run build
```

The production build statically exports to `out/`. No application server, database, Spotify connection, or user login is required by the app itself. Hosting retains the existing private Site audience.

## Experience

`/` and `/wrapped/` show the portrait story player; `/art-review/` retains the complete written relationship story. `?chapter=opening`, `?chapter=anakin`, and `?chapter=kiss` open the corresponding chapter paused.

Play starts the sequence with sound off. Pause/resume, previous/next controls, tapping the left/right sides, horizontal swipe, and keyboard arrows control the story. Space toggles playback when focus is outside an interactive control. The progress segments and options menu jump to chapters. Replay resets the entire timeline. The last frame remains visible after the 54 seconds finish.

The story suspends while the document is hidden or a menu/memory drawer is open. Manual pause is preserved. Audio consists only of optional synthesized transition chimes. Reduced motion replaces the moving year field and transforms with static artwork; the same story remains available. A CSS year field remains visible if WebGL fails.

## Implementation and references

- `components/wrapped-experience.tsx`: accessible player controls, suspension, shared animation clock, memory sheets, keyboard and touch input.
- `components/wrapped-scenes.tsx`: nine DOM scenes driven by elapsed time, image failure fallbacks, and collectible-card reveal.
- `components/year-rings.tsx`: isolated, dynamically loaded p5 renderer; no independent animation loop; pixel density capped at 2.
- `lib/wrapped-state.ts`: typed beats, pure playback transitions, duration-weighted chapter progress, and suspension policy.
- `lib/memories.ts` and `src/journey.js`: interview content. The full written story is unchanged.
- `components/ui/`: installed shadcn components. `components.json` retains the Radix Nova configuration.

The year-ring shader, card composition and pack timing, and counter easing adapt [Butter's Wrap Anything](https://github.com/Butter-Creatives/wrap-anything) 2026 references. Its MIT notice is bundled at `public/wrapped/BUTTER-LICENSE.txt`. The app uses semantic React text and controls rather than exporting a flat video.

Fonts are fetched at build time and self-hosted by Next.js. Existing North Pole and heart-road illustrations, Christmas stickers, and the credited StarWars.com Anakin image are reused. See `public/wrapped/credits.txt`. No fabricated couple photos, additional music, or private interview content was added.

## Validation and publishing

Bun tests cover the complete 54-second timeline, pause/resume, frame overflow, navigation, replay, progress, suspension, asset presence, and existing story content. TypeScript and static export are checked separately.

This redesign requires phone/desktop visual and interaction checks before replacing the current publication. See `design-qa.md` for the observed status; a passing build does not establish visual verification.
