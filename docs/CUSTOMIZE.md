# Customize Profile Studio v2

Use the visual editor (`docs/index.html`) to design your profile, shuffle balanced row layouts, click **Generate .md** to copy/paste Markdown, or click **Download config.json** and replace `docs/config.json`.

| Key | Type | Values / Meaning |
|---|---|---|
| `user` | string | Your GitHub username |
| `name` | string | Display name (dot-matrix & headers) |
| `tagline` | string | Short bio line |
| `location` | string | Location / timezone label |
| `texts` | string[] | Up to 3 rotating hero texts |
| `stack` | string | Comma-separated tools & languages (shows SVG logos!) |
| `theme` | string | `mono` *(default)*, `slate`, `ember`, `ocean`, `matrix`, `violet`, `cyber`, `sakura`, `solar`, `nord`, `emerald`, `sunset`, `paper` |
| `accent` | string | Custom hex accent color (`""` uses theme default) |
| `columns` | number | Legacy fallback: `1` or `2` |
| `layout` | string | `mixed` (1•2•1•2), `random` (balanced), `2col`, `1col` |
| `rowPlan` | number[] | Exact widgets per row, e.g. `[1, 2, 1, 2]` (strictly 1 or 2) |
| `anim` | boolean | `false` disables all loop animations |
| `gloss` | boolean | `false` disables glossy sheen sweep |
| `speed` | string | `slow`, `normal`, `fast` |
| `portraitStyle` | string | `morph` (squares ⇄ special chars), `squares`, `chars`, `halftone` |
| `charSet` | string | `symbols`, `blocks`, `braille`, `cyber` |
| `discord` | string | Discord user ID (via Lanyard) |
| `portrait` | string | Encoded 44×52 photo brightness matrix from the editor |
| `counter` | string | Optional visitor counter URL |
| `widgets` | string[] | Active widgets in display order (28 available) |
