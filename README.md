# Profile Studio v2

Looping, glossy animated **SVG widgets for your GitHub profile** — featuring **28 widgets**, **12 designer themes**, **morphing portrait art** (smoothly alternating between special Unicode glyphs and rounded squares), **26+ inline programming language logos**, **balanced randomized row layouts**, **connected FLIP transitions**, and a **built-in `.md` README generator**. Zero external dependencies.

[ภาษาไทย (Thai Guide)](README.th.md) · [Setup Guide](docs/SETUP.md) · [Customization Reference](docs/CUSTOMIZE.md)

<div align="center">

<img src="./examples/hero.svg" width="100%" alt="hero" />

<table width="100%" cellspacing="0" cellpadding="4"><tr>
  <td width="50%" align="center" valign="middle"><img src="./examples/portrait.svg" width="100%" alt="portrait" /></td>
  <td width="50%" align="center" valign="middle"><img src="./examples/langs_grid.svg" width="100%" alt="langs_grid" /></td>
</tr></table>

<table width="100%" cellspacing="0" cellpadding="4"><tr>
  <td width="50%" align="center" valign="middle"><img src="./examples/donut.svg" width="100%" alt="donut" /></td>
  <td width="50%" align="center" valign="middle"><img src="./examples/radar.svg" width="100%" alt="radar" /></td>
</tr></table>

<img src="./examples/repos_cards.svg" width="100%" alt="repos_cards" />
<img src="./examples/stack.svg" width="100%" alt="stack" />
<img src="./examples/footer.svg" width="100%" alt="footer" />

</div>

*Examples use sample data.*

---

## ✨ What's New in v2

- **28 Animated SVG Widgets** across 6 categories (`identity`, `langs`, `code`, `stats`, `social`, `visual`).
- **Glossy Loop Animations**: Every card features a soft diagonal light sheen sweep, traveling accent edge beam, smooth spring-eased motion, and optional speed control (`slow`, `normal`, `fast`).
- **Portrait Morph Studio**: Built-in stylized avatar (or your own uploaded photo) framed with tech corner brackets and scanline sheen. Smoothly alternates back and forth between **Rounded Squares** and **Special Unicode Characters** (`symbols`, `blocks`, `braille`, `cyber`).
- **Programming Language & Tool Logos**: 26+ crisp, inline SVG vector logos with authentic brand colors (`Python`, `JavaScript`, `TypeScript`, `React`, `Vue`, `Next.js`, `Node.js`, `Java`, `C++`, `C#`, `Go`, `Rust`, `Ruby`, `PHP`, `Swift`, `Kotlin`, `HTML`, `CSS`, `Docker`, `Git`, `GitHub`, `Linux`, `SQL`, `MongoDB`, `Tailwind`, `Dart`, `Flutter`, `Shell`, `GraphQL`).
- **Balanced Random Row Layouts**: Mix 1-column full-width rows and 2-column side-by-side rows (`1 • 2 • 1 • 2`) where **every row strictly aligns to 100% width with equal card frames** — no overflowing or jagged edges.
- **Built-in `.md` Generator**: Copy or download ready-to-paste GitHub README Markdown directly from the visual editor (supports Relative `./assets`, Raw GitHub URL, or Custom base URL).
- **Connected Transitions in the Editor**: Switching themes, layouts, presets, or shuffling rows animates elements continuously from their old slot to their new slot (FLIP engine + radial theme iris wave).
- **12 Designer Themes** + **Quick Presets** (`Bento`, `Cyber`, `Minimal`, `All 28`) + **🎲 Surprise Me**.

---

## 🧩 All 28 Widgets

| # | Name | Category | What it shows | Key Animation |
|---|---|---|---|---|
| 1 | `hero` | Identity | Dot-matrix LED name, morphing portrait, rotating texts & logo chips | Morphing portrait, LED zoom, sheen |
| 2 | `portrait` | Identity | Dedicated portrait card with mode & glyph readout | Squares ⇄ Special glyphs morph loop |
| 3 | `banner` | Identity | Wide holographic profile banner | Wave grid, glowing divider beam |
| 4 | `show` | Identity | 3-scene showcase: terminal intro, repo table, language chart | Smooth crossfading scenes |
| 5 | `discord` | Social | Live Discord avatar, status ring, activity or Spotify | Pulsing aura ring, spinning dashed frame |
| 6 | `spotify` | Social | Now Playing card with vinyl disc & progress bar | Spinning vinyl, dancing equalizer |
| 7 | `social` | Social | Connect bar for GitHub, Discord, Location & Portfolio | Staggered tile reveal |
| 8 | `clock` | Social | Timezone radar clock & availability pill | Rotating hand, pulsing status dot |
| 9 | `numbers` | Stats | Repositories, total stars & followers | Rolling odometer digits |
| 10 | `streak` | Stats | Current streak, longest streak & total yearly commits | Circular progress draw |
| 11 | `activity` | Stats | 53-week GitHub contribution heatmap | Diagonal wave fade |
| 12 | `heatmap_3d` | Stats | Isometric 3D prism contribution graph | Rising block wave |
| 13 | `log` | Code | Latest repositories as `$ git log --graph` | Staggered commit node pulse |
| 14 | `board` | Code | Airport split-flap departures board | Flipping letter tiles |
| 15 | `changelog` | Code | Release notes style cards (`FEAT`, `SHIP`, `FIX`, `PERF`) | Slide-in gloss cards |
| 16 | `repos_cards` | Code | 2×2 Bento grid of featured repositories with language logos | Growing accent bars |
| 17 | `stack` | Langs | Tech stack tiles featuring inline SVG logos | Tile pop-in & sheen |
| 18 | `langs_grid` | Langs | Language logo showcase grid with percentage share | Staggered icon cards |
| 19 | `languages` | Langs | Horizontal share bars with inline language logos | Growing color bars |
| 20 | `donut` | Langs | Ring / donut breakdown chart with orbiting dash | Rotating ring & legend |
| 21 | `radar` | Visual | 6-axis hexagonal skills radar & progress bars | Expanding polygon & pulsing nodes |
| 22 | `terminal` | Code | Neofetch-style terminal window | Sequential lines & blinking cursor |
| 23 | `timeline` | Visual | Developer journey milestone rail | Glowing progress line & node pulse |
| 24 | `quotes` | Visual | Crossfading dev quotes ticker | Smooth scene fade & accent bar |
| 25 | `badges` | Visual | Metallic achievement badges strip | Staggered reveal & gloss gleam |
| 26 | `weather` | Visual | Coding vibe energy meters (Focus, Flow, Caffeine, Creativity) | Growing capsule bars |
| 27 | `ascii_card` | Visual | Unicode box-drawing matrix card | Pulsing neon glyph lines |
| 28 | `footer` | Visual | Layered sine-wave sign-off footer | Dual oscillating waves |

---

## 🎨 13 Themes (Dark Monochrome Default)

`mono` *(default dark monochrome)* · `slate` · `ember` · `ocean` · `matrix` · `violet` · `cyber` · `sakura` · `solar` · `nord` · `emerald` · `sunset` · `paper` (light theme)

You can override any theme's main color using the **Accent Override** color picker in the editor or by setting `"accent": "#hex"` in `docs/config.json`.

---

## 🖼️ Portrait Studio Modes

Both `hero` and `portrait` support 4 portrait styles and 4 special-character sets:

- **Styles (`portraitStyle`)**:
  - `morph` *(default)*: Smoothly alternates back and forth between rounded squares and special Unicode characters.
  - `squares`: Glossy rounded square pixel mosaic.
  - `chars`: Artistic special-character glyph portrait.
  - `halftone`: Refined halftone dot pattern.
- **Character Sets (`charSet`)**:
  - `symbols`: `· : + * ◆ ◈ ● ◉ ★`
  - `blocks`: `░ ▒ ▓ █`
  - `braille`: `⋅ ∘ ○ ◎ ● ◉ ▣ ▤ ■`
  - `cyber`: `- = + / \ # % @ ❖`

Upload any photo inside the editor — it converts locally in your browser via `<canvas>` to a compact 44×52 grayscale matrix stored in `config.json`. Nothing is uploaded to any server.

---

## 🚀 How to Use

### 1. Preview & Design in the Visual Editor (Local)

Start a simple local server and open the editor in your browser:

```bash
cd docs
python3 -m http.server 8000
```

Then open **http://localhost:8000**.

Inside the editor you can:
1. Enter your **GitHub username** in **Profile**. Use **Fill profile from GitHub** for public details, or enter your own display name, tagline, location, rotating texts and tech stack.
2. Click a **Theme swatch** or hit **🎲 Surprise Me** to watch connected FLIP transitions & theme color waves.
3. Choose a **Portrait Style** & **Glyph Set** (or upload your own photo).
4. Pick a **Balanced Row Layout** (`Mixed`, `Random Balanced`, `Strict 2 Columns`, or `Single Column`) and click **🔀 Shuffle Rows** until the rhythm looks great.
5. Search, filter by category, toggle, and reorder any of the **28 widgets**.
6. Open **Generate README .md** to see the current profile text and preview its images. **Published project** links to the repository hosting the editor on GitHub Pages. Use **Copy project image link** for a direct SVG URL. To publish settings there, expand **Publish settings to the project**, copy the settings, open `config.json` on GitHub and commit the replacement to `main`. The workflow rebuilds the SVGs.
7. For your own profile, choose **Download configured profile (.zip)** and upload its extracted contents to your public `USERNAME/USERNAME` repository. The ZIP includes the matching SVGs. Leave automatic updates enabled to include the GitHub Actions workflow, then enable read and write workflow permissions in the repository settings.

Copying Markdown alone does not publish newly generated images. See the [setup guide](docs/SETUP.md) for static exports and updates.

### 2. Automated GitHub Profile Setup (GitHub Actions)

1. **Fork this repository**. To display the widgets directly on your GitHub profile page, name the forked repo **exactly the same as your GitHub username** (and keep it public).
2. Go to **Settings → Actions → General → Workflow permissions** and select **Read and write permissions**.
3. Replace `docs/config.json` with the `config.json` you downloaded from the editor (or edit `user` directly).
4. Go to the **Actions** tab → **Update profile** → click **Run workflow**.
   - In a profile repo (`username/username`), output is written to **`README.md`**.
   - In any other repo, output is written to **`PROFILE.md`**.
   - All generated SVG widgets are saved in **`assets/`**.
5. *(Optional)* Host the visual editor with **Settings → Pages → Deploy from a branch → `main` / `/docs`**.

### 3. Live Discord Presence (Optional)

1. Join [discord.gg/lanyard](https://discord.gg/lanyard) and remain in the server.
2. Enable **Discord Settings → Advanced → Developer Mode**, right-click your profile, and click **Copy User ID**.
3. Paste your ID into the `discord` field in `config.json` (or the editor).

### 4. Visitor Counter (Optional)

Deploy `counter/worker.js` as a Cloudflare Worker with a KV namespace bound as `COUNTER`, then paste its URL into `counter` in `docs/config.json`.

---

## 🛠️ Generate Examples Locally (CLI)

You can verify all widgets render cleanly using Node.js (v18+):

```bash
node scripts/build.js
```

*(Requires `GITHUB_TOKEN` environment variable if fetching live GitHub GraphQL contribution data.)*

---

## 📁 Project Structure

| Path | Purpose |
|---|---|
| `docs/index.html` | Visual editor with FLIP transitions, themes, portrait studio & `.md` generator |
| `docs/render.js` | Core engine: 28 widgets, 12 themes, 26+ language logos, layout & markdown generator |
| `docs/config.json` | Your profile configuration |
| `scripts/build.js` | GitHub API fetcher & static SVG / `README.md` builder |
| `docs/profile-build.js` | Shared builder included in standalone profile exports |
| `docs/profile-workflow.yml` | Optional GitHub Actions workflow for standalone exports |
| `.github/workflows/update.yml` | Scheduled GitHub Actions auto-updater (every 15 min) |
| `counter/worker.js` | Optional Cloudflare Worker visitor counter |
| `examples/` | Sample rendered SVG previews |

---

## ➕ Add Your Own Widget

Open `docs/render.js`:
1. Add an entry to `META` with `{ cat, label, desc, h, wide }`.
2. Add a render function to `widgets` returning `card(height, t, title, svgBody, { id, badge })`.
3. It automatically appears in the editor, search, category filter, `.md` generator, and build script!

---

## ⚠️ Notes & Limits

- GitHub README images are cached/static between workflow runs (scheduled every 15 minutes; GitHub Actions may delay cron jobs). Only the web editor polls Discord live every 15 seconds.
- Animations respect `prefers-reduced-motion: reduce` and can be turned off with `"anim": false`.
- Any portrait matrix, Discord status, and activity published to a public repo are publicly visible.
