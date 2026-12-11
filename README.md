# Furry Fanny's Pet Grooming

Website for Furry Fanny's Pet Grooming, Winkler, Manitoba.

- Live site: served by Vercel from `site-kit/dist/furry-fannys/` (static, no build step on Vercel).
- Edit copy, reviews and colours in `site-kit/site.config.mjs`.
- Page markup, styles and behaviour: `site-kit/templates/grooming.mjs`, `grooming.css`, `grooming.js`.
- Rebuild locally (needs Node, `cwebp`, `ffmpeg`): `cd site-kit && ./build.sh`, then commit `site-kit/dist/` and push. Vercel redeploys on every push to `main`.
