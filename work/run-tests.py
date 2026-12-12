#!/usr/bin/env python3
"""Run the game's automatic tests in Chrome with no window.

    python3 -I work/run-tests.py            build the game, then run every test
    python3 -I work/run-tests.py --no-build  test the build that is already there

It prints a pass/fail list and ends with exit code 1 if anything failed,
so it can be run before every push to GitHub.
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
BUILD = os.path.join(ROOT, "outputs", "mountain-of-death.html")
TESTS = os.path.join(HERE, "tests", "game-tests.js")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# headless Chrome keeps some of the window for its own (invisible) top bar
BAR = 87

# group -> (width, height, what it is)
GROUPS = [
    ("core", 1280, 800, "Gameplay, shop, codes, tank"),
    ("computer", 1440, 900, "Computer screen"),
    ("phone", 844, 390, "iPhone sideways"),
    ("tablet", 1180, 820, "iPad sideways"),
    ("tabletUpright", 820, 1180, "iPad upright"),
]


def static_checks(html):
    """Quick checks on the built file itself."""
    results = []
    results.append(("PASS", "Build has the game script") if "function play(" in html
                   else ("FAIL", "Build has the game script", "play() missing"))
    return results


def run_group(page, name, width, height, scratch):
    profile = os.path.join(scratch, "profile-" + name)
    shutil.rmtree(profile, ignore_errors=True)
    command = [
        CHROME, "--headless=new", "--user-data-dir=" + profile, "--no-first-run",
        "--no-default-browser-check", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
        "--autoplay-policy=no-user-gesture-required", "--mute-audio",
        "--window-size=%d,%d" % (width, height + BAR), "--virtual-time-budget=180000",
        "--dump-dom", "file://" + page + "#" + name,
    ]
    try:
        out = subprocess.run(command, capture_output=True, text=True, timeout=600).stdout
    except subprocess.TimeoutExpired:
        return [("FAIL", name + " tests", "Chrome took more than 10 minutes")], "?"
    block = re.search(r"TESTS-BEGIN\n(.*?)\nTESTS-END", out, re.S)
    if not block:
        return [("FAIL", name + " tests", "the tests never finished (the game may have crashed)")], "?"
    rows, screen = [], "?"
    for line in block.group(1).splitlines():
        parts = line.split("\t")
        if parts[0] == "SCREEN":
            screen = parts[1]
        elif parts[0] in ("PASS", "FAIL"):
            rows.append(tuple(parts))
    return rows, screen


def main():
    if not os.path.exists(CHROME):
        sys.exit("Google Chrome was not found in /Applications.")
    if "--no-build" not in sys.argv:
        subprocess.run([sys.executable, "-I", os.path.join(HERE, "package-game.py")], cwd=ROOT, check=True,
                       stdout=subprocess.DEVNULL)
    html = open(BUILD, encoding="utf-8").read()
    tests = open(TESTS, encoding="utf-8").read()
    scratch = tempfile.mkdtemp(prefix="game-tests-")
    page = os.path.join(scratch, "test-page.html")
    with open(page, "w", encoding="utf-8") as file:
        file.write(html.replace("</body>", "<script>\n" + tests + "\n</script>\n</body>"))

    failed = 0
    total = 0

    def show(title, rows):
        nonlocal failed, total
        print("\n" + title)
        for row in rows:
            total += 1
            if row[0] == "PASS":
                print("  ✅ " + row[1])
            else:
                failed += 1
                print("  ❌ " + row[1] + (" — " + row[2] if len(row) > 2 else ""))

    show("Build", static_checks(html))
    for name, width, height, label in GROUPS:
        rows, screen = run_group(page, name, width, height, scratch)
        show("%s (%s)" % (label, screen), rows)
    shutil.rmtree(scratch, ignore_errors=True)
    print("\n%d passed, %d failed" % (total - failed, failed))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
