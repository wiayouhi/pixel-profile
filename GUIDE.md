# Animated GitHub Profile Studio

Animated, self-made SVG widgets for your GitHub profile. No third-party widget services.

**Widgets:** dot-matrix portrait, rolling numbers, git log, tech stack, activity graph, flip board, languages
**Themes:** ember, mono, ocean, matrix, violet, paper

## Install
1. Create a **public** repository named exactly like your username. Back up any existing `README.md`; it will be overwritten.
2. Upload `docs/`, `scripts/` and `counter/`.
3. Choose **Add file > Create new file**, name it `.github/workflows/update.yml` and paste the content of that file.
4. In `docs/config.json`, set `user` to your username (and change `name`, `tagline`, `location`, `stack`).
5. **Settings > Actions > General > Workflow permissions**: select *Read and write permissions*.
6. **Actions > Update profile > Run workflow**. Your profile now updates every 6 hours.

## Customize
1. **Settings > Pages > Deploy from a branch**: branch `main`, folder `/docs`.
2. Open `https://YOUR-NAME.github.io/YOUR-NAME/`.
3. Pick a theme, upload a picture (it becomes pixel dots), reorder widgets.
4. Click **Download config.json** and upload it over `docs/config.json`. Changes are not saved automatically.

Pictures with a plain or dark background work best. The dots are published in your public repository.

## Visitor counter (optional)
1. In Cloudflare, create a Worker, paste `counter/worker.js` and deploy.
2. Create a KV namespace and bind it to the Worker as `COUNTER`.
3. Put the Worker URL in the `counter` field, then save the config.

It counts image loads, so the number is approximate, not unique visitors.
