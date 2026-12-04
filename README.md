# MW4 Camo Tracker

A browser-based multiplayer camo tracker with saved progress, weapon search, class filters, pinned weapons, and JSON backup import/export.

GitHub Pages: https://js-bro-s.github.io/mw4-camo-tracker/

Original hosted tracker: https://mw4-camo-ops-jonni.js-bro-5242.chatgpt.site

## Run locally

Install Node.js 18 or newer, then run:

```sh
npm start
```

Open http://127.0.0.1:4173. No dependencies need installing.

```sh
npm test
```

The test checks the weapon catalog, published Special objectives, legacy progress migration, knife renaming, and repeat-load stability.

## Build and publish

```sh
npm run build
```

The build validates the JavaScript and local asset references, then creates the deployable static website in `site/`. The output is ignored by Git; source files remain in `dist/`.

Every push to `main` runs the tests, builds the website, and publishes the `site/` artifact through GitHub Actions. You can also run **Build and publish GitHub Pages** manually from the Actions tab. Repository Settings → Pages must use **GitHub Actions** as its source.

The published website is public. Personal progress remains in each visitor's browser; this workflow never uploads saved progress.

## Files

- `dist/index.html` and `dist/style.css`: interface and styling.
- `dist/app.js`: original tracker and browser-local persistence.
- `dist/catalog.js`: weapon and multiplayer challenge data.
- `dist/catalog-update.js`: catalog expansion, progress migration, and challenge display.
- `scripts/serve.cjs`: local static server.
- `tests/verify-camo.cjs`: catalog and migration checks.

## Progress and backups

Progress is stored in the browser's local storage, separately for each site address. It is not stored in this repository or automatically synchronized across devices. Export a backup from the tracker and import it at the new address to transfer progress.

## Challenge data and limitations

The catalog was compiled on November 19, 2026: 35 available weapons and two announced event weapons. It is a dated snapshot, not an automatically updated database. Some community-reported levels and requirements are estimated. Unpublished event-weapon Special challenges and conflicting .50 GS military milestones are labeled rather than guessed.

Sources are linked in each weapon's details:

- [Official progression guide](https://www.callofduty.com/blog/2026/10/call-of-duty-modern-warfare-4-ready-for-launch-progression-prestige)
- [Axolwaffles' community tracker](https://docs.google.com/spreadsheets/d/1bTeaSbvtP4tEiKPoqLKznznqnu3AzlhVouOJh1gM53w/edit#gid=1816331770)
- [MetaRadar weapon camo references](https://metaradar.gg/modernwarfare4/camos)

Independent fan project, not affiliated with Activision. Game names and trademarks belong to their respective owners.
