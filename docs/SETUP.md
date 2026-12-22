# Setup
1. Fork the repo. To show the widgets on your profile page, name it exactly as your username (public).
2. Settings → Actions → General → Workflow permissions → **Read and write**.
3. Edit `user` in `docs/config.json`.
4. Actions → **Update profile** → Run workflow. Output goes to `README.md` in a profile repo, otherwise `PROFILE.md`.
5. Editor: Settings → Pages → Deploy from a branch → `main` / `docs`.

## Exporting a README from the editor

In **Generate README .md**, choose the repository owner, repository and branch that contain the SVG files. Raw GitHub URLs require a public repository. If README.md and the SVGs are in the same repository, choose **Relative (./assets)**.

Use **Download SVG assets (.zip)** to get the files for the current layout. Extract the ZIP and place its `assets/` folder beside README.md, or in the repository and branch selected for raw URLs. The profile workflow can also generate the SVGs from `docs/config.json`.

## Discord status
1. Join [discord.gg/lanyard](https://discord.gg/lanyard) and stay in the server.
2. Discord → Settings → Advanced → Developer Mode, then right-click yourself → Copy User ID.
3. Put it in `discord` in the config.

Your Discord ID, status and activity become publicly visible. The editor refreshes every 15 seconds. GitHub images only update when the workflow runs (scheduled every 15 minutes, and GitHub may delay it).

## Visitor counter (optional)
Deploy `counter/worker.js` as a Cloudflare Worker with a KV binding named `COUNTER`, then set `counter` to its URL.
