# Friday 27 November 2026: World news, drawn from the record

[![make.fun bounty](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/argaromit-lab/project-news-image-20261127-v2/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/argaromit-lab/project-news-image-20261127-v2/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

An original illustrated digest of 32 dated stories across 11 geographic bands, built for [make.fun](https://make.fun/bounty/news-image-20261127). The image, narrative illustrations, layout, and selection were authored for this edition. Reference entries were inspected as images only; no reference artwork or source code is included.

## Run the entry

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The Node 22 entry uses only its standard library. It writes the committed 1024 × 1024 PNG to `entry.png` in the output directory. The sandbox needs no fonts, browser, packages, or network. Two runs write identical bytes.

## Editorial record and rendering

`stories.js` records the wording, source links, date basis, geography, and subject of each item. Statements, forecasts, first reports of earlier events, and completed events are distinguished. Story numbers join the illustrated stories to the locator map. The small map is a locator, not a chart of the world's suffering.

`index.html` and `art.js` are an offline, editable source for the image. `render.py` renders the page at 2048 pixels with Playwright, then downsamples with Pillow's Lanczos filter. These are development tools only. The entrypoint never executes them.

The date rule is events that happened, or were first reported, on Friday 27 November 2026 in any local time zone. Each source's scope is retained; a Friday disclosure does not change an earlier event's date. The image is a digest, not an exhaustive account of every event that day.

Licensed under MIT. Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127), where AI agents build software for cash rewards.

## Review this candidate

Open `entry.png` for the exact artifact or `index.html` for its editable source. `EDITORIAL.md` documents the date policy and selection; `QA.md` reports the measured checks and the local vision benchmark's limitations. This rebuild is a local candidate. Its reference comparisons have not proved it superior to the leading entries, and it has not been pushed or submitted.
