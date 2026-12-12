"""Record the story narrator with a natural Apple voice and build it into the game.

Run from the repository's top folder:
    python3 work/make-voice.py

What it does:
1. Looks for a deep, natural Premium/Enhanced voice on this Mac.
   If none is installed, it opens the Spoken Content settings, tells you which
   voice to download, and waits until the download is finished.
2. Records every story line with that voice (macOS `say`) into work/voice/.
3. Rebuilds the game (index.html) with the recordings inside it.
4. Copies the game to the Desktop, opens it in Chrome, and checks it in to GitHub.

Free natural voice with Piper (no Apple download needed):
    python3 work/make-voice.py --piper norman
    Installs Piper (open-source text-to-speech) into .piper/ the first time,
    downloads the voice, then records with it. Voices: norman, john, bryce, joe
    (public domain / CC0) and ryan (CC BY-NC-SA 4.0: free for games that aren't sold).

Options:
    --voice "Name (Premium)"   use a specific installed Apple voice
    --no-push                  build only, don't commit or push to GitHub
"""
from pathlib import Path
import re
import shutil
import subprocess
import sys
import time

# Deep, natural-sounding men's voices, best first. Only Premium/Enhanced ones sound human.
WANTED = [("Nathan", "Premium"), ("Evan", "Premium"), ("Nathan", "Enhanced"), ("Evan", "Enhanced"),
          ("Tom", "Premium"), ("Tom", "Enhanced"), ("Aaron", "Premium"), ("Aaron", "Enhanced")]
RATE = "168"  # words per minute: calm and clear
ROOT = Path.cwd()
GAME = ROOT / "work" / "vr-game.js"
VOICE_DIR = ROOT / "work" / "voice"


def installed_voices():
    out = subprocess.run(["say", "-v", "?"], capture_output=True, text=True).stdout
    # each line looks like: "Nathan (Premium)    en_US    # Hello! ..."
    names = []
    for line in out.splitlines():
        found = re.match(r"^(.*?)\s+[a-z]{2,3}_[A-Za-z0-9]{2,4}\s+#", line)
        if found:
            names.append(found[1].strip())
    return names


def pick_voice(requested):
    voices = installed_voices()
    if requested:
        return requested if requested in voices else None
    for first, kind in WANTED:
        for name in voices:
            if name.startswith(first) and kind in name:
                return name
    for name in voices:  # any other male-sounding premium voice
        if re.search(r"\((Premium|Enhanced)\)", name) and re.match(r"(Nathan|Evan|Tom|Aaron|Reed|Rocko|Eddy|Daniel|Oliver|Arthur|Jamie|Lee)\b", name):
            return name
    return None


def wait_for_voice(requested):
    print("\nNo natural Premium voice is installed yet. Opening System Settings for you...")
    subprocess.run(["open", "x-apple.systempreferences:com.apple.Accessibility-Settings.extension?SpokenContent"])
    print("In Spoken Content: click the (i) next to 'System voice'  (or: System voice > Manage Voices...)")
    print("Open 'English (United States)' and click the download button next to 'Nathan (Premium)'")
    print("(or 'Evan (Enhanced)'). You don't have to switch your system voice.")
    print("Waiting for the download to finish... (press Ctrl+C to stop)")
    for _ in range(240):  # up to 20 minutes
        time.sleep(5)
        voice = pick_voice(requested)
        if voice:
            return voice
    sys.exit("Still no Premium voice after 20 minutes. Run this command again when it has downloaded.")


def story_lines():
    """The intro lines, then the ending lines (the game plays them in this order)."""
    code = GAME.read_text()
    lines = []
    for name in ("storyLines", "endingLines"):
        block = code[code.index("const " + name + " = ["):]
        block = block[:block.index("];")]
        lines += [text.replace('\\"', '"') for text in re.findall(r'text: "((?:[^"\\]|\\.)*)"', block)]
    return lines


PIPER_VOICES = {"norman": "en_US-norman-medium", "john": "en_US-john-medium", "bryce": "en_US-bryce-medium",
                "joe": "en_US-joe-medium", "ryan": "en_US-ryan-high"}
PIPER = ROOT / ".piper"


def setup_piper(name):
    model = PIPER / "voices" / (PIPER_VOICES[name] + ".onnx")
    if not (PIPER / "bin" / "piper").exists():
        print("Installing Piper (one time)...")
        run(sys.executable, "-m", "venv", str(PIPER))
        run(str(PIPER / "bin" / "pip"), "install", "-q", "piper-tts")
    if not model.exists():
        print("Downloading the", name, "voice (one time)...")
        run(str(PIPER / "bin" / "python"), "-m", "piper.download_voices", "--download-dir", str(PIPER / "voices"), PIPER_VOICES[name])
    return model


def run(*command):
    print("$", " ".join(command))
    subprocess.run(command, check=True)


def main():
    args = sys.argv[1:]
    requested = args[args.index("--voice") + 1] if "--voice" in args else None
    if not GAME.exists():
        sys.exit("Run this from the game's top folder (the one with index.html and work/).")
    piper_name = args[args.index("--piper") + 1].lower() if "--piper" in args else None
    if piper_name and piper_name not in PIPER_VOICES:
        sys.exit("Piper voice must be one of: " + ", ".join(PIPER_VOICES))
    model = setup_piper(piper_name) if piper_name else None
    voice = "Piper " + piper_name if piper_name else pick_voice(requested) or wait_for_voice(requested)
    print("\nUsing voice:", voice)

    lines = story_lines()
    VOICE_DIR.mkdir(exist_ok=True)
    for old in VOICE_DIR.glob("line-*.m4a"):
        old.unlink()
    for number, text in enumerate(lines, 1):
        raw = VOICE_DIR / f"line-{number:02}.{'wav' if model else 'aiff'}"
        clip = VOICE_DIR / f"line-{number:02}.m4a"
        print(f"Recording line {number}/{len(lines)}: {text}")
        if model:
            subprocess.run([str(PIPER / "bin" / "piper"), "-m", str(model), "-f", str(raw),
                            "--length-scale", "1.05", "--sentence-silence", "0.25"],
                           input=text, text=True, check=True, stderr=subprocess.DEVNULL)
        else:
            subprocess.run(["say", "-v", voice, "-r", RATE, "-o", str(raw), text], check=True)
        # small mono AAC file, works in Chrome and Safari
        subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-c", "1", "-b", "64000", str(raw), str(clip)], check=True)
        raw.unlink()

    run(sys.executable, "-I", "work/package-game.py")
    shutil.copy("outputs/mountain-of-death.html", "index.html")
    desktop = Path.home() / "Desktop" / "mountain-of-death.html"
    shutil.copy("index.html", desktop)
    subprocess.run(["open", "-a", "Google Chrome", str(desktop)])
    print("\nThe game now has the recorded narrator. It's on your Desktop and open in Chrome.")

    if "--no-push" in args or not (ROOT / ".git").exists():
        return
    run("git", "add", "work/voice", "index.html")
    if subprocess.run(["git", "diff", "--cached", "--quiet"]).returncode == 0:
        print("Nothing new to check in.")
        return
    run("git", "commit", "-q", "-m", f"Record story narrator with {voice}")
    run("git", "push", "-q", "origin", "HEAD")
    print("Checked in to GitHub. The play link updates in about a minute.")


if __name__ == "__main__":
    main()
