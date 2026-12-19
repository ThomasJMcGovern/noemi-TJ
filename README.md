# Noemi + TJ — Our year

A relationship gift built with **Next.js 16 App Router, React 19, TypeScript, Bun, Tailwind CSS 4, and shadcn/ui (Radix)**.

## Development

Use Bun 1.5.0 (pinned in `packageManager`).

```sh
bun install --frozen-lockfile
bun run dev
bun test
bun run typecheck
bun run build
```

The production build statically exports to `out/`. Deploy that directory to a static host. This project does not use `next start`; there is no application server or database to run.

## Routes

- `/` and `/wrapped/`: the redesigned three-chapter preview.
- `/art-review/`: the complete written relationship story and optional memories.

## Samples

1. **For you:** a snowy North Pole opening and personal message, followed by the first memory.
2. **The screensaver:** reveal Anakin on the phone and open the longer NoHo Diner memory.
3. **Our first kiss:** light three hearts in order to reveal the January 24 memory, then replay.

Use the chapter tabs, Back, the main action, keyboard arrows outside controls, or horizontal swipe. Opened reveals are retained while revisiting chapters; Start over resets them. Sound effects are opt-in. Reduce motion is available in Story options and follows the system preference. shadcn Sheets provide focus trapping, Escape dismissal, accessible titles, and focus restoration for the longer memories.

The redesign uses one story frame, consistent navigation, restrained typography, and a North Pole scene adapted from the supplied reference. Four regenerated Christmas stickers appear as small stationery accents: a delivery stamp, candy canes, plaid hearts, and cocoa beside the memory sign-off. Decorative stickers do not receive clicks or screen-reader focus. Grain overlays, decorative side columns, sparkle canvas, and the animated gift box remain removed.

## Structure

- `app/`: Next.js routes, metadata, fonts, and global styles.
- `components/wrapped-experience.tsx`: the React story experience.
- `components/ui/`: actual shadcn components installed from the registry with the Radix Nova preset.
- `components.json`: shadcn configuration; run `bunx shadcn add <component>` to extend it.
- `lib/wrapped-state.ts`: typed, independently tested story state transitions.
- `lib/memories.ts`: the sample memory text.
- `src/journey.js`: complete public relationship story, used by the full-story route.
- `legacy/`: archived earlier Vite HTML, rendering code, and configuration; not included in the Next.js build.
- `public/wrapped/credits.txt`: artwork sources.

The Anakin image is credited official StarWars.com imagery. The phone recreates the screensaver memory and is not Noemi’s original screenshot. All generated scenic artwork is illustrative. No user photos have been invented. No private chapter, residential addresses, or unreviewed music is included.

## Validation

Bun tests check the story content and navigation, ordered heart reveals, duplicate-click protection, replay reset, and asset presence. TypeScript and the production static export are checked separately. Browser preview verification depends on the managed Sites preview service; prior attempts in this workspace were blocked by its relay.
