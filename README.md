# The Mystery of the Man in Black

A 3D monster-hunting adventure game written in JavaScript.
**Level 1: The Mountain of Death.**

### ▶ [Play it here](https://elichodroff.github.io/MysteryOfTheManInBlack/)

Climb a dark, snowy mountain, find the diamonds, sneak up on giant bosses and
defeat them. Pick a soldier or make your own, choose four weapons (knife,
handgun, main gun, sniper) and buy army armor.

## How to play

Open `index.html` in Chrome or Safari. It works on a computer, an iPad, or a
phone held sideways.

| Key | What it does |
|---|---|
| W / S or arrow keys | Walk and turn |
| A / D | Step sideways |
| Click or F | Shoot |
| 1, 2, 3, 4 | Knife, handgun, main gun, sniper |
| R | Reload |
| Space | Jump |
| Shift | Dodge roll |
| C | Sneak |
| Z or right-click | Sniper scope |
| M | Mouse aim (Esc gives your mouse back) |
| V | First / third person |
| Esc or P | Pause and settings |

On a phone or iPad, use the arrow pad on the left and the round buttons on the right.

## How it is built

- `work/vr-game.js` – the game code
- `work/vr-shell.html` – the page, menus and buttons
- `work/package-game.py` – packs everything into one file
- `work/three.tgz` – three.js 0.180.0 (3D graphics library)
- `work/soldier-download/Soldier.glb` – the soldier 3D model
- `work/expedition.jpg` – the menu background

To rebuild, run this from the top folder (needs Python 3):

```
python3 work/package-game.py
cp outputs/mountain-of-death.html index.html
```

## Story narrator voice

The story is read by a recorded soldier voice over a radio. It uses the
**Norman** voice from [Piper](https://github.com/rhasspy/piper), a free
open-source text-to-speech program. The Norman voice is public domain. To
record it again (for example after changing the story), run this in Terminal
from this folder (Mac only):

```
python3 work/make-voice.py --piper norman
```

Other free Piper voices: `john`, `bryce`, `joe`, `ryan`. Piper installs itself
into a `.piper/` folder that is not checked in.

To use a natural Apple voice instead:

```
python3 work/make-voice.py
```

If no Premium voice is installed, it opens System Settings and waits while you
download "Nathan (Premium)" or "Evan (Enhanced)". Then it records the lines,
rebuilds the game and checks it in. Without recordings, the browser's own
voice reads the story.

## Credits

- 3D graphics: [three.js](https://threejs.org) (MIT License)
- Soldier model: from the three.js examples
- Game design and story: Eli Chodroff
