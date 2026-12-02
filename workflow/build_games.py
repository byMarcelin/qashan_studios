"""Antigravity Dynamic Workflow. Run from the Qashan Studios workspace."""

import json
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path


class GamePage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.has_canvas = False
        self.modules = []
        self.external = False
        self.in_script = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "canvas":
            self.has_canvas = True
        if tag == "script":
            if "src" in attrs or attrs.get("type") != "module":
                self.external = True
            self.in_script = True
            self.modules.append("")
        if tag in {"base", "iframe", "link", "video", "audio", "source", "object", "embed"}:
            self.external = True
        if tag == "img" and not (attrs.get("src") or "").startswith("data:"):
            self.external = True

    def handle_data(self, data):
        if self.in_script:
            self.modules[-1] += data

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_script = False


def check_draft(path):
    if not path.is_file() or path.is_symlink():
        raise ValueError("No draft.html was produced.")
    page = GamePage()
    page.feed(path.read_text(encoding="utf-8-sig"))
    page.close()
    if not page.has_canvas or page.external or len(page.modules) != 1:
        raise ValueError("Expected one canvas, one inline module and no external assets.")
    module = page.modules[0]
    if not re.search(r"\bfrom\s+['\"]\.\./\.\./base/runtime\.js['\"]", module):
        raise ValueError("The module must import from ../../base/runtime.js.")
    if not re.search(r"\bcreateGame\s*\(", module):
        raise ValueError("The module must boot through createGame.")
    syntax = subprocess.run(
        ["node", "--input-type=module", "--check"],
        input=module, encoding="utf-8", capture_output=True, timeout=20,
    )
    if syntax.returncode:
        raise ValueError(syntax.stderr.strip())


RESULT = {
    "type": "object",
    "properties": {
        "summary": {"type": "string"},
        "checks": {"type": "string"},
    },
    "required": ["summary", "checks"],
}

FIRST_WAVE = ["finish-second", "sieve-tug", "dig-and-drop", "where-the-beams-meet", "brake-tax"]


async def make_one(game, tier):
    game_dir = Path("games") / game["id"]
    draft = game_dir / "draft.html"
    destination = game_dir / "index.html"
    try:
        if destination.is_file():
            return {"game": game["id"], "status": "already complete"}
        result = await agent(
            f"Implement the full playable browser prototype in {draft.as_posix()}. "
            f"Read {game_dir.as_posix()}/SPEC.md and base/HOWTO.md first. "
            "Only write this draft file. Use a single HTML page with inline CSS and inline module JavaScript, "
            "a canvas, and createGame imported from '../../base/runtime.js'. No added assets, packages, "
            "network calls, menus, or build config. The file must work under a GitHub Pages project subpath. "
            "Make the premise legible on frame one and make a meaningful decision possible within five seconds. "
            "Show concise controls and win/loss feedback. Start active gameplay through the runtime. "
            "Aim for a first payoff in ten seconds and a round within 30 seconds; R restarts the round. "
            "Use the shared hitstop, shake and procedural sound helpers on the decisive event. "
            "If this is a two-seat concept, default to a minimal scripted second-seat assistant so one tester "
            "can play it, and let P toggle manual second-player controls. Show the active mode. "
            "Keep the assistant cheap and leave the core challenge to the human. "
            "Check the gameplay paths you can. Report what you observed and any untested cases accurately.",
            schema=RESULT,
            role=game["title"],
            model=tier,
        )
        summary = {"summary": result["summary"], "checks": result["checks"]}
        check_draft(draft)
        if destination.is_file():
            return {"game": game["id"], "status": "already complete"}
        draft.rename(destination)
        return {"game": game["id"], "status": "built", **summary}
    except Exception as error:
        return {"game": game["id"], "status": "needs another pass", "reason": str(error)[:1200]}


async def main():
    manifest = json.loads(Path("games/catalog.json").read_text(encoding="utf-8-sig"))
    games = {game["id"]: game for game in manifest["games"]}
    if any(not re.fullmatch(r"[a-z0-9-]+", game_id) for game_id in games):
        raise ValueError("Game IDs must be lowercase slugs.")
    tier = args.get("model", "flash_lite")
    if tier not in {"flash_lite", "flash"}:
        raise ValueError("Use flash_lite or flash for this build workflow.")
    workers = int(args.get("workers", 5))
    if not 1 <= workers <= 5:
        raise ValueError("workers must be between 1 and 5.")
    requested = args.get("ids", list(dict.fromkeys(FIRST_WAVE + list(games))))
    if not isinstance(requested, list) or any(
        not isinstance(game_id, str) or game_id not in games for game_id in requested
    ):
        raise ValueError("ids must be a list of game IDs from games/catalog.json.")

    pending = [games[game_id] for game_id in dict.fromkeys(requested)
               if not (Path("games") / game_id / "index.html").is_file()]
    if not pending:
        log("All requested prototypes already have an index.html.")
        return
    batches = [pending[index:index + workers] for index in range(0, len(pending), workers)]
    totals = {"built": 0, "already complete": 0, "needs another pass": 0}
    for index, batch in enumerate(batches, start=1):
        phase(f"Build wave {index}/{len(batches)} ({tier})")
        results = await parallel(batch, lambda game: make_one(game, tier))
        for result in results:
            totals[result["status"]] += 1
            log(json.dumps(result, ensure_ascii=False))

    log(json.dumps(totals))
    log("Run node build.mjs (or Playtest.cmd on Windows) to refresh the static site.")


await main()
