# Setup
1. Fork the repo. To show the widgets on your profile page, name it exactly as your username (public).
2. Settings → Actions → General → Workflow permissions → **Read and write**.
3. Edit `user` in `docs/config.json`.
4. Actions → **Update profile** → Run workflow. Output goes to `README.md` in a profile repo, otherwise `PROFILE.md`.
5. Editor: Settings → Pages → Deploy from a branch → `main` / `docs`.

## Exporting a README from the editor

1. Open **Profile**, enter your GitHub username and optionally choose **Fill profile from GitHub**. You can edit the details afterward.
2. Choose your **Style** and widgets. Open **Generate README .md** to see the current profile text and preview each selected image.
3. **Published project** links to the repository hosting the editor. On GitHub Pages the repository is detected from the site address. The generated URLs show the images already published there. To publish changes to that project, expand **Publish settings to the project**, copy the settings, open `config.json` on GitHub, replace its contents and commit to `main`. The project workflow rebuilds the SVGs. Changes become public in that repository.
4. For a direct image link, select the image in the preview and use **Copy project image link**. The link points to the published SVG. For your own profile, choose **Download configured profile (.zip)** and extract it into your public GitHub profile repository, named `USERNAME/USERNAME`. The ZIP includes `README.md`, matching files in `assets/`, and `docs/config.json`. For raw links to a different repository, choose **Custom GitHub repository** and enter its owner and name.
5. To refresh GitHub statistics automatically, leave **Include GitHub Actions automatic updates** checked. The ZIP then includes the builder and `.github/workflows/pixel-profile.yml`. Enable Actions and allow read and write workflow permissions in the repository settings. Run **Update pixel profile** from the Actions tab if it has not started after upload.

Check existing files before replacing them. The workflow writes `README.md` and `assets/` every six hours and when its settings change. If you only want static images, uncheck automatic updates. The ZIP still includes all images needed by its README.

Copying Markdown alone does not publish the images. Relative paths work when `README.md` and `assets/` are uploaded together. Raw GitHub URLs point to files already published in the selected repository and branch. Upload the newly exported images there when your design changes.

The editor saves changes as a browser draft. Use **Load config** to open a saved config.json or **Restore repo config** to return to the repository settings. To change a published profile, export and upload the new files again, or replace its `docs/config.json` and run its installed workflow.

Uploading a portrait shows a thumbnail and selects Clear Photo Only so the new photo is visible immediately. To publish it, export the configured profile ZIP and upload its assets/ and docs/config.json to the repository. If the repository configuration changes, an older browser draft is kept under **Restore previous browser draft**.

For a separate image repository, choose Raw GitHub URL and select the public repository and branch containing the uploaded SVGs. Raw URLs show the files already published there.

## Discord status
1. Join [discord.gg/lanyard](https://discord.gg/lanyard) and stay in the server.
2. Discord → Settings → Advanced → Developer Mode, then right-click yourself → Copy User ID.
3. Put it in `discord` in the config.

Your Discord ID, status and activity become publicly visible. The editor refreshes every 15 seconds. GitHub images only update when the workflow runs (scheduled every 15 minutes, and GitHub may delay it).

## Visitor counter (optional)
Deploy `counter/worker.js` as a Cloudflare Worker with a KV binding named `COUNTER`, then set `counter` to its URL.

## Live SVG API (ลิงก์ที่เปลี่ยนตามการตั้งค่า)

ทำครั้งเดียว ต้องมีบัญชี Cloudflare รันที่โฟลเดอร์หลักของโปรเจกต์:

```bash
npx wrangler login
npx wrangler deploy
npx wrangler secret put GITHUB_TOKEN   # แนะนำ: เพิ่มโควตา GitHub และเปิดข้อมูล contribution
```

จะได้ URL แบบ `https://pixel-profile.<ชื่อบัญชี>.workers.dev` เปิดแล้วใช้งานเว็บได้ทันที
ถ้ายังใช้หน้าเว็บบน GitHub Pages ให้ใส่ URL นั้นใน `API_URL` ที่ `docs/index.html`

ตัวอย่างลิงก์: `<URL>/w/hero.svg?user=wiayouhi&theme=sakura&corner=square`
