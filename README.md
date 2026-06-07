# できる日本語 — Grammar Mind Map

An interactive mind map of できる日本語 grammar patterns (Lessons 1–12, patterns 1–107),
organized by function rather than lesson order. Built with Vite + React.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (default http://localhost:5173).

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## Deploy to GitHub Pages

This project deploys via the [`gh-pages`](https://www.npmjs.com/package/gh-pages) package,
which publishes the built `dist/` folder to a `gh-pages` branch.

```bash
npm run deploy
```

`predeploy` runs `vite build` automatically before `deploy`.

> **Note:** `base` in `vite.config.js` is set to `/Japanese-mindmap/` (case-sensitive — it
> must match the repo name exactly). If you rename the repository, update `base` to match
> `/<repo-name>/` or assets will 404 on Pages.

The site will be served at `https://agagniare.github.io/Japanese-mindmap/`.
