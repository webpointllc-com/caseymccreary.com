# caseymccreary.com

Public pages for Casey McCreary: Home, Music, Video and Privacy.

GitHub Pages serves the files in `site/`. The live addresses are:

- Home: https://webpointllc-com.github.io/caseymccreary.com/
- Music: https://webpointllc-com.github.io/caseymccreary.com/music.html
- Video: https://webpointllc-com.github.io/caseymccreary.com/video.html
- Privacy: https://webpointllc-com.github.io/caseymccreary.com/privacy.html

www.caseymccreary.com stays on Wix. Menu links on these pages already point there.

## Folder map

- `site/` — what GitHub Pages publishes (`index.html`, `music.html`, `video.html`, `privacy.html`, `404.html`, `.nojekyll`)
- `wix/wix-code.html` — the one Custom Code snippet Bill pastes into Wix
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

Wix keeps the domain. `wix/wix-code.html` is pasted once into Wix: Settings, Custom Code, All pages, Load once, Body - start, type Essential. On `/`, `/music`, `/video` and `/privacy` it opens the GitHub Pages files full window. Bio, News and Shop join the same way when those files exist here. A later page change is a GitHub push. The Wix code stays the same.
