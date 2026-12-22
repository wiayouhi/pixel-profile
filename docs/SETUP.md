# Setup
1. Fork the repo. To show the widgets on your profile page, name it exactly as your username (public).
2. Settings → Actions → General → Workflow permissions → **Read and write**.
3. Edit `user` in `docs/config.json`.
4. Actions → **Update profile** → Run workflow. Output goes to `README.md` in a profile repo, otherwise `PROFILE.md`.
5. Editor: Settings → Pages → Deploy from a branch → `main` / `docs`.

## Exporting a README from the editor

In **Generate README .md**, use **Download configured profile (.zip)** to export the current settings. Extract the ZIP into the target repository. It contains README.md, matching SVGs in assets/, and docs/config.json for the workflow. Check any existing README before replacing it.

The editor saves changes as a browser draft. Use **Load config** to open a saved config.json or **Restore repo config** to return to the repository settings. The profile workflow refreshes GitHub statistics and contribution cards from docs/config.json after upload.

Uploading a portrait shows a thumbnail and selects Clear Photo Only so the new photo is visible immediately. To publish it, export the configured profile ZIP and upload its assets/ and docs/config.json to the repository. If the repository configuration changes, an older browser draft is kept under **Restore previous browser draft**.

For a separate image repository, choose Raw GitHub URL and select the public repository and branch containing the uploaded SVGs. Raw URLs show the files already published there.

## Discord status
1. Join [discord.gg/lanyard](https://discord.gg/lanyard) and stay in the server.
2. Discord → Settings → Advanced → Developer Mode, then right-click yourself → Copy User ID.
3. Put it in `discord` in the config.

Your Discord ID, status and activity become publicly visible. The editor refreshes every 15 seconds. GitHub images only update when the workflow runs (scheduled every 15 minutes, and GitHub may delay it).

## Visitor counter (optional)
Deploy `counter/worker.js` as a Cloudflare Worker with a KV binding named `COUNTER`, then set `counter` to its URL.
