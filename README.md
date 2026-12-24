# caseymccreary.com

Public pages for Casey McCreary: Home, Music, Video and Privacy.

| Page | Live address | File in site/ | Version | Release tag |
|---|---|---|---|---|
| Home | https://www.caseymccreary.com/ | site/index.html | v2.10 | release-2026-12-24-2 |
| Music | https://www.caseymccreary.com/music | site/music.html | v2.8 | release-2026-12-24-2 |
| Video | https://www.caseymccreary.com/video | site/video.html | v2.10 | release-2026-12-24-2 |
| Privacy | https://www.caseymccreary.com/privacy | site/privacy.html | v1.3 | release-2026-12-24-2 |

GitHub Pages also serves the same files at https://webpointllc-com.github.io/caseymccreary.com/. Wix keeps the domain. The live addresses above always use www.

## Folder map

- `site/` — what GitHub Pages publishes (`index.html`, `music.html`, `video.html`, `privacy.html`, `pages.json`, `404.html`, `.nojekyll`, `audio/`, `films/`, `holiday.js`)
- `wix/wix-code.html` — the one snippet for Wix, pasted once
- `tests/site.test.mjs` — `node --test`, no packages
- `.github/workflows/pages.yml` — on every push to `main`: test, then deploy `site/`
- `CHANGELOG.md` — newest release on top

## Release

`kit/release.py "what changed"` copies the newest page files into `site/`, adds one canonical line after each title, runs the tests, commits, tags `release-YYYY-MM-DD-N`, pushes, and waits until the live files match.

```
npm test
```

A local preview of `site/`:

```
npm start
```

## Go back to an older version

Each release is a git tag. To put an older release back on `main`:

```
git checkout release-2026-12-23-7 -- site
```

Then commit and push, or run `kit/release.py` after restoring the matching page files.

## How Wix loads it

Wix keeps the domain. The snippet is pasted once: Settings, Custom Code, All pages, Load once, Body - start, type Essential. `pages.json` says which pages are ready. A page that is not on it keeps its old Wix page. A new page only needs a release. A later page change is a GitHub push. The Wix code stays the same.
