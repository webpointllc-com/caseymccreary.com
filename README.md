# caseymccreary.com

Public pages for Casey McCreary: Home, Music, Video and Privacy.

GitHub Pages serves the files in `site/`. The live addresses are:

- Home: https://webpointllc-com.github.io/caseymccreary.com/
- Music: https://webpointllc-com.github.io/caseymccreary.com/music.html
- Video: https://webpointllc-com.github.io/caseymccreary.com/video.html
- Privacy: https://webpointllc-com.github.io/caseymccreary.com/privacy.html

www.caseymccreary.com stays on Wix. Menu links on these pages already point there.

## Folder map

- `site/` — what GitHub Pages publishes (`index.html`, `music.html`, `video.html`, `privacy.html`, `pages.json`, `404.html`, `.nojekyll`, `audio/`, `films/`, `holiday.js`)
- `wix/wix-code.html` — the one snippet for Wix, pasted once
- `tests/site.test.mjs` — `node --test`, no packages
- `.github/workflows/pages.yml` — on every push to `main`: test, then deploy `site/`
- `CHANGELOG.md` — newest release on top

## Release

A release copies the newest page files into `site/`, adds one canonical line after each title, runs the tests, tags `release-YYYY-MM-DD-N`, and waits until the live files match.

```
npm test
```

A local preview of `site/`:

```
npm start
```

## How Wix loads it

Wix keeps the domain. The snippet is pasted once: Settings, Custom Code, All pages, Load once, Body - start, type Essential. `pages.json` says which pages are ready. A page that is not on it keeps its old Wix page. A new page only needs a release. A later page change is a GitHub push. The Wix code stays the same.
