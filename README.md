# Lisa Mabley portfolio

Source for Lisa Mabley's portfolio site. It's a React app that is rendered to static HTML at build time and served from GitHub Pages, with no runtime server.

## Project layout

- `src/App.tsx`: content, links, lists and interactive behavior
- `src/styles.css`: appearance and responsive layout (Tailwind CSS v4)
- `src/main.tsx`: hydrates the pre-rendered page in the browser
- `public/`: portrait, social image, favicon, fonts and licenses, copied into the build as-is
- `site.json`: page title, descriptions and the public URL used for canonical/social links
- `build.mjs`: builds the browser bundle, pre-renders `App` to HTML, and writes everything to `dist/`

## Develop

Requires Node.js 22.13 or newer.

```sh
npm ci
npm run build    # writes the static site to dist/
npm run preview  # serves dist/ locally
```

`dist/` is build output and is not committed.

## Deploy

Every push to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to GitHub Pages.

In **Settings → Pages**, set **Source** to **GitHub Actions**.
