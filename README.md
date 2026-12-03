# Desi Cinema Hub

A guide to Bollywood and Indian films. Pick a genre or an artist, read a short synopsis, see which OTT app has the film in India, open the official YouTube trailer, and get another film because of the one you chose.

Built with React, TypeScript, and Vite. Film data lives in `src/data/movies.ts`. Synopses are written for this site. Streaming offers were checked for India in December 2026 and link to each app’s own search, because catalogues move.

## Scripts

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build
npm run preview
npm test
npm run lint
```

## Free hosting

The site is a static `dist/` folder, so either host below is free.

### Cloudflare Workers → desicinemahub

1. Push this project to a GitHub repository.
2. In Cloudflare, create a Worker named **desicinemahub** and connect this repository.
3. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
4. Leave `VITE_BASE` unset (it defaults to `/`).
5. `wrangler.jsonc` serves `index.html` for unknown paths, so film links keep working.

### GitHub Pages → himanshusinghbisen.github.io/desicinemahub

1. Create a public repository named **desicinemahub**.
2. Push this project to its `main` branch.
3. Under Settings → Pages, set the source to **GitHub Actions**.
4. `.github/workflows/pages.yml` builds with `VITE_BASE=/desicinemahub/` and deploys.

A repository named `username.github.io` needs `VITE_BASE=/` instead of the repo name.
