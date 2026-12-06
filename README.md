# Qashan Studios Playtest

The game library opens on `1.0.0`, sourced from `action-prototypes/`. Version `0.0.0` comes from `maybe next/next-prototypes/`, and `-1.0.0` collects the playable builds in `archive/solo-prototypes/` and `archive/games/`. The site packages each version into its own static folder. Each card opens a game in a new tab, and the shuffle button starts a rated playtest for that version. Thumbnails capture a game's opening canvas frame as its card comes into view. The build notes below describe the original workflow.

## Build the prototypes in Antigravity

Open this folder as the Antigravity workspace. Run this command in its chat and approve the saved workflow when it appears.

```text
/run-workflow Run workflow/build_games.py from the workspace root using its default arguments.
```

The workflow gives each game its own worker and folder. It starts with the five finalists, then builds the rest in waves of up to five workers using Gemini Flash Lite. Each worker reads its `SPEC.md` and the shared Canvas 2D runtime guide. The workflow checks the draft's runtime import and JavaScript syntax before promoting it to `index.html`. Successful games are skipped on subsequent runs. A syntax check does not verify game feel or balance.

For a smaller run or retry, ask Antigravity to pass `ids` as a list of slugs from `games/catalog.json`. For example, `ids=["finish-second"]` runs only that game. Set `workers` from 1 to 5 to limit concurrency. If Flash Lite is unavailable or needs a second pass, pass `model="flash"` for the selected unfinished games. Node.js is used for draft checks and site packaging. [Antigravity Dynamic Workflows](https://antigravity.google/docs/dynamic-workflows)

## Preview locally

Double-click `Playtest.cmd` on Windows, or run `node build.mjs` followed by `node serve.mjs`. The preview serves the same `dist/` files that GitHub Pages will publish. Rebuild after games finish. The launcher offers completed games only, and displays how many of the 20 are ready.

A session shuffles the ready games and gives each one three minutes. Ten games take 30 minutes of gameplay, with rating and paused time excluded. Two-seat prototypes start with solo assist and use `P` to switch to a second human. During play, `R` restarts the current game without adding time.

After each game, rate fun, hook, controls, clarity and replay desire from 0–5 and add an optional note. Progress stays in the tester's browser. At the end, the tester can rank the games and copy a plain-text report into WhatsApp or Discord, or download JSON and attach it. Testers share the report themselves.

## Publish to GitHub Pages

1. In the repository, set **Settings → Pages → Source** to **GitHub Actions** once.
2. Push the source files and finished `action-prototypes/<id>/index.html` files to `main`.
3. Open the **Publish playtest to GitHub Pages** run under **Actions** and share the URL from the completed deployment.

The workflow packages and publishes `dist/` on each push to `main`. You can also run it manually from **Actions**. The published site uses static HTML, CSS, JavaScript and a JSON game catalog. Its paths work under a GitHub Pages repository URL. Draft files and source specs stay outside the published artifact. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
