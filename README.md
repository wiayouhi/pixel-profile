# Profile Studio

Looping, animated SVG widgets for your GitHub profile, with a visual editor. No dependencies.

![hero](examples/hero.svg)
![show](examples/show.svg)
![stack](examples/stack.svg)
![board](examples/board.svg)

*Examples use sample data.* [ภาษาไทย](README.th.md)

## Widgets
| Name | Shows | Animation |
|---|---|---|
| `hero` | Name in dot-matrix letters, rotating texts, optional photo | Dots zoom in, text rotates |
| `show` | Intro, then repo table, then language chart | Scenes change every 4 s |
| `discord` | Avatar, status, activity or Spotify song | Pulsing status |
| `numbers` | Repositories, stars, followers | Rolling digits |
| `log` | Latest repos as a git log | Rows zoom in |
| `stack` | Your tools | Tiles zoom in one by one |
| `activity` | Contributions of the last year | Wave of columns |
| `board` | Latest work as a departures board | Flipping letters |
| `languages` | Language share | Growing bars |

## How it works
1. `scripts/build.js` reads your GitHub data (and Discord presence, if set).
2. `docs/render.js` turns it into SVG files in `assets/`. The editor uses the same code.
3. A GitHub Actions workflow commits the result on a schedule (every 15 minutes, GitHub may delay it).

## Quick start
Fork the repository, then follow the [setup guide](docs/SETUP.md). All options are in the [customization guide](docs/CUSTOMIZE.md).

To preview the editor on your computer:

    cd docs && python3 -m http.server 8000

Then open http://localhost:8000.

## Project layout
| Path | Purpose |
|---|---|
| `docs/index.html` | Editor |
| `docs/render.js` | Widgets and themes |
| `docs/config.json` | Your settings |
| `scripts/build.js` | Builds `assets/` and the profile page |
| `.github/workflows/update.yml` | Automatic updates |
| `counter/worker.js` | Optional visitor counter (Cloudflare Worker) |

## Add a widget
Add a function to `widgets` in `render.js` that returns `card(height, theme, title, svgBody)`. It appears in the editor automatically. Add its name to `widgets` in the config.

## Limits
- GitHub images are not live. Only the editor refreshes Discord status (every 15 s).
- Your photo dots, Discord status and activity are public once published.
