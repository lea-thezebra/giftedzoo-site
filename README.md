# Gifted Zoo website

The public website of Gifted Zoo, served at https://www.giftedzoo.club by GitHub Pages from the `docs/` folder of the `main` branch.

## Layout

- `docs/` is the published site and also holds the source assets (pages, styles, quiz scripts, images, fonts). `docs/secondary.js` holds the content of the community pages.
- `make.js` writes the HTML pages (EN at `/`, FR at `/fr/`). `herd.js` holds the homepage icebreakers.
- `redirects.js` writes `docs/_redirects` (old Wix URLs). `gh-redirects.js` turns it into small redirect pages, since GitHub Pages ignores `_redirects`.
- `offline.cjs` writes a single-file preview to `../Gifted-Zoo-Draft.html`; `check.cjs` tests it.
- `brand-exports/` holds logo files for Instagram and Luma.

## Rebuild

```sh
node make.js
node redirects.js
node gh-redirects.js
```

Then commit and push to `main`; GitHub Pages republishes within a minute or two.
