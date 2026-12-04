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

The initial catalog was compiled on November 19, 2026. On December 3, 2026, the JAK 12 and ZLR Talonhawk Special challenges were filled in from Activision's weapon guides, bringing the catalog to 37 available weapons and 111 Special objectives. Official requirements take priority over older community counts: Lowtac requires 50 sliding kills, and Peat requires 30 heavy melee finisher kills.

This is a dated snapshot, not an automatically updated database. Some community-reported levels and requirements remain estimated. JAK 12 Special unlock levels are not provided by the official guide; the tracker does not invent them. Talonhawk Military milestones (6, 11, 16, 21, 26, 31, 36, and 41) were added December 3, 2026 from TopFroBots’ expanded weapon checklist and are labeled community-reported. .50 GS Military levels are 7, 10, 13, 16, 20, 24, 28, and 32, sourced from GGRanked on December 3, 2026. They remain labeled community-reported because other trackers disagree. Its max level is corrected to the official 37.

Sources are linked in each weapon's details:

- [Official progression guide](https://www.callofduty.com/blog/2026/10/call-of-duty-modern-warfare-4-ready-for-launch-progression-prestige)
- [Official JAK 12 Special camo requirements](https://www.callofduty.com/guides/modernwarfare4/weapons/shotgun/s1/jak-12)
- [Official ZLR Talonhawk Special camo requirements](https://www.callofduty.com/guides/modernwarfare4/weapons/knife/s1/zlr-talonhawk)
- [Axolwaffles' community tracker](https://docs.google.com/spreadsheets/d/1bTeaSbvtP4tEiKPoqLKznznqnu3AzlhVouOJh1gM53w/edit#gid=1816331770)
- [Talonhawk Military camo levels (expand ZLR Talonhawk)](https://topfrobots.com/camo-tracker)
- [.50 GS Military camo levels (GGRanked)](https://ggranked.com/games/call-of-duty-modern-warfare-4/meta/weapons/50-gs/camos)
- [MetaRadar weapon camo references](https://metaradar.gg/modernwarfare4/camos)

Independent fan project, not affiliated with Activision. Game names and trademarks belong to their respective owners.

## Full catalog audit

See [the December 3 completeness audit](docs/catalog-audit.md) for all 37 weapons. All Military milestones and challenge objectives are populated. Three JAK 12 Special unlock levels remain unpublished and are explicitly labeled in the tracker. Launch weapon caps were corrected against the official roster; community milestones were not shifted or presented as official.
