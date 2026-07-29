# Portfolio Site

A single-page developer portfolio. Plain HTML/CSS/JS — no build step, no
framework, no dependencies. Loads instantly and deploys to GitHub Pages
as-is.

## Files

```
index.html    structure and content
styles.css    design system (colors, type, layout)
script.js     terminal typing effect, command palette, scroll reveals
```

## Deploy to GitHub Pages

1. Create a new repo on GitHub (or use an existing one).
2. Push these three files to the repo root (or to a `/docs` folder — your choice).
3. In the repo: **Settings → Pages → Build and deployment → Source** →
   select **Deploy from a branch**.
4. Pick the branch (usually `main`) and the folder (`/root` or `/docs`), then **Save**.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/`
   within a minute or two.

If you want it at `https://<your-username>.github.io/` directly (no repo
path), name the repo exactly `<your-username>.github.io`.

## Customize

Everything you'll want to change lives in `index.html` — it's plain
content, no build tooling involved:

- **Name, role, bio** — in the `<section class="hero">` block.
- **Terminal panel text** — edit the `terminalLines` array near the top of `script.js`.
- **Projects** — duplicate a `<article class="repo-card">` block inside `#work` for each project.
- **Skills** — edit the `.tag` spans inside `#skills`.
- **Experience** — duplicate a `<li class="commit">` block inside `#experience`.
- **Email & social links** — in `<section id="contact">`, replace the `mailto:` address and the `#` hrefs in `.social-row`.
- **Page title / meta description** — in `<head>`.

## Customize the look

Colors, fonts, and spacing are all defined as CSS custom properties at the
top of `styles.css` under `:root`. Change `--accent` to restyle the whole
site's accent color in one place.

## Command palette

Press `/` anywhere on the page (or click "Jump to…" in the nav) to open a
quick-navigation palette — type to filter, arrow keys to move, Enter to jump.
Commands are defined in the `commands` array in `script.js`.

## Browser support

Uses standard modern CSS (custom properties, Grid, `clamp()`) and vanilla
JS (`IntersectionObserver`). Works in all current evergreen browsers. No
polyfills included or needed for GitHub Pages' typical audience.
