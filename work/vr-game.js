"use strict";

const T = THREE;
const $ = id => document.getElementById(id);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const cell = 3.1;
const levels = [
  { name: "The Mountain Trail", foe: "Golden Wyrm", hp: 60, speed: 1.4, tint: 0x88efdc, theme: "trail", beast: "wyrm",
    map: [
      "#############",
      "#P..#.....#T#",
      "###.#.#.#.#S#",
      "#.....#.#..D#",
      "#.#.#...#####",
      "#.#...M.....#",
      "#.###...###.#",
      "#.....#.....#",
      "#.#.#.#.###.#",
      "#D......#E..#",
      "#############",
    ] },
  { name: "The Crystal Cave", foe: "Crystal Widow", hp: 80, speed: 1.7, tint: 0x9bc3ff, theme: "cave", mood: "crystal", beast: "widow",
    map: [
      "###############",
      "#P......#..D..#",
      "#######.#.###.#",
      "#..D#.....#...#",
      "#.###.#####.#.#",
      "#...........#.#",
      "#.#.#..M..###.#",
      "#...#.......#.#",
      "#.###.#.###.#.#",
      "#.....#.......#",
      "###.###.#####.#",
      "#.......#E....#",
      "###############",
    ] },
  { name: "The Sunken Lake", foe: "Abyss Kraken", hp: 100, speed: 1.3, tint: 0x7fe0ff, theme: "cave", mood: "lake", beast: "kraken",
    map: [
      "#################",
      "#P#.........#...#",
      "#.#.#.####..#.#.#",
      "#.#.........#.#.#",
      "#.#.......#####.#",
      "#.#....M........#",
      "#.###.....#####.#",
      "#...........#...#",
      "######..#.###.###",
      "#D#.......#...#D#",
      "#.#.#.#####.###.#",
      "#...#..........E#",
      "#################",
    ] },
  { name: "The Lava Cavern", foe: "Inferno Drake", hp: 130, speed: 1.6, tint: 0xffb070, theme: "cave", mood: "lava", beast: "drake",
    map: [
      "#################",
      "#P#.............#",
      "#.###.#.#.#####.#",
      "#..............D#",
      "#####.....#...###",
      "#.#....M....#...#",
      "#.#.......#.#.#.#",
      "#.#.#.....#D....#",
      "#.#.#####.#.#.#.#",
      "#.#.#D..#.......#",
      "#.#.#...#########",
      "#..............E#",
      "#################",
    ] },
  { name: "The Moonlit Maze", foe: "Mirror Phantom", hp: 160, speed: 1.9, tint: 0xc6a0ff, theme: "maze", beast: "phantom",
    map: [
      "###########################",
      "#P....#D..................#",
      "#.#...#..###.##.###.#.###.#",
      "#.#.#...........#...#.#D..#",
      "#.#########.#####.###.###.#",
      "#.........#.......#.#...#.#",
      "######.##.#.#######.###.#.#",
      "#.....................#.#.#",
      "#.#####.###.....##..###...#",
      "#...#.....#..M..........#.#",
      "###.###.#.#.....#########.#",
      "#D#.....#.#.....#...#.....#",
      "#.#####.#.###.#.#.#.#.###.#",
      "#.......#.....#...#...#...#",
      "#.#.#.#########.#######..##",
      "#.#.#.#...........#...#...#",
      "#.#.###.#####.###.#.#.#.#.#",
      "#.#........D.............E#",
      "###########################",
    ] },
  { name: "The Summit Fortress", foe: "The Crystal Knight", hp: 220, speed: 1.85, tint: 0x6fb8ff, theme: "summit", beast: "knight",
    map: [
      "#################",
      "#P..#...#.....#E#",
      "###.#.#.#.#.#.#.#",
      "#.#.#...#.#.#.#.#",
      "#.#.#.###.#D#.#.#",
      "#.......#.#.#...#",
      "#.#.#.#...#.#.#.#",
      "#...#.#.M.#...#.#",
      "#.###.#...###.###",
      "#.....#.#.......#",
      "#.#.#.#.#.#.###.#",
      "#.#.....#.....#.#",
      "#D#######.###.#.#",
      "#.........#D....#",
      "#################",
    ] }
];
const characters = {
  amin: { name: "Amin", skin: 0x9c6747, hair: 0x241a17, stature: .97, tint: 0xf0cc8a, about: "Heavy gunner: black gas mask, sand-colored gear, chest rig and a big backpack",
    bones: { LeftArm: [1.35, 1, 1.35], RightArm: [1.35, 1, 1.35], LeftForeArm: [1.12, 1, 1.12], RightForeArm: [1.12, 1, 1.12], LeftUpLeg: [1.25, 1, 1.25], RightUpLeg: [1.25, 1, 1.25], Spine1: [1.2, 1, 1.18], Neck: [1.15, 1, 1.12] } },
  william: { name: "William", skin: 0xcfa183, hair: 0x50342a, stature: 1.1, tint: 0x3e4a60, about: "Scout sniper: dark navy suit, face scarf, cloak and bullet belt",
    bones: { LeftArm: [.8, 1, .8], RightArm: [.8, 1, .8], LeftForeArm: [.85, 1, .85], RightForeArm: [.85, 1, .85], LeftUpLeg: [.85, 1, .85], RightUpLeg: [.85, 1, .85], Spine1: [.86, 1, .86], Neck: [.92, 1, .92] } },
  ethan: { name: "Ethan", skin: 0xb07a58, hair: 0x1a1412, stature: 1.03, tint: 0x303236, about: "Night commando: all-black gear, face mask, red night goggles, headset and a knife on his chest",
    bones: { LeftArm: [1.1, 1, 1.1], RightArm: [1.1, 1, 1.1], LeftUpLeg: [1.05, 1, 1.05], RightUpLeg: [1.05, 1, 1.05], Spine1: [1.05, 1, 1.05] } },
  kai: { name: "Kai", skin: 0xd8b090, hair: 0x2a2018, stature: 1.0, tint: 0xe6ebf0, about: "Arctic ranger: white snow camo, furry parka hood, ski goggles and an ice axe",
    bones: { Spine1: [1.12, 1, 1.12], LeftArm: [1.1, 1, 1.1], RightArm: [1.1, 1, 1.1] } },
  leo: { name: "Leo", skin: 0x8a5a3c, hair: 0x15100c, stature: 1.06, tint: 0x6f7a4a, about: "Jungle radio man: green camo, red beret, big radio backpack with a tall antenna",
    bones: { LeftArm: [1.05, 1, 1.05], RightArm: [1.05, 1, 1.05] } }
};
// Sidekicks: they follow you and shoot at the monsters. Each one has a favorite gun.
const sidekicks = {
  amin: { weapon: "m249", damage: 1, every: 1.1, job: "Heavy gunner. Shoots often." },
  william: { weapon: "sniper", damage: 3, every: 2.6, job: "Sniper. Slow, but hits hard." },
  ethan: { weapon: "mt7", damage: 1, every: .9, job: "Night commando. Very fast shooter." },
  kai: { weapon: "vss", damage: 2, every: 1.7, job: "Arctic ranger. Steady shots." },
  leo: { weapon: "ak", damage: 1, every: 1.2, job: "Radio man. Calls out where the gems are." }
};
// Make your own soldier: every choice here can be mixed and matched.
const designOptions = {
  back: { label: "Back", choices: { none: ["None"], pack: ["Big backpack"], radio: ["Radio pack"], cape: ["Cape"] } },
  chest: { label: "Chest", choices: { none: ["None"], rig: ["Chest rig"], bullets: ["Bullet belt"], knife: ["Chest knife"] } }
};
const customDefault = { name: "", build: "normal", height: "normal", hat: "none", face: "none", eyes: "none", back: "pack", chest: "rig" };
const buildBones = {
  slim: { LeftArm: [.85, 1, .85], RightArm: [.85, 1, .85], LeftForeArm: [.88, 1, .88], RightForeArm: [.88, 1, .88], LeftUpLeg: [.88, 1, .88], RightUpLeg: [.88, 1, .88], Spine1: [.9, 1, .9] },
  normal: {},
  strong: { LeftArm: [1.25, 1, 1.25], RightArm: [1.25, 1, 1.25], LeftForeArm: [1.1, 1, 1.1], RightForeArm: [1.1, 1, 1.1], LeftUpLeg: [1.15, 1, 1.15], RightUpLeg: [1.15, 1, 1.15], Spine1: [1.15, 1, 1.12], Neck: [1.1, 1, 1.1] }
};
characters.custom = { name: "You", skin: 0xb88a66, hair: 0x2a1d16, stature: 1, tint: 0x6f7a4a, about: "", bones: {} };
function applyCustom() {
  const c = prefs.custom, hero = characters.custom;
  hero.name = c.name.trim() || "You";
  hero.tint = 0xe6e1d6; // neutral: the Outfit choice sets the uniform color
  const said = ["back", "chest"].map(k => c[k] !== "none" ? designOptions[k].choices[c[k]][0].toLowerCase() : "").filter(Boolean);
  hero.about = said.length ? "Your own soldier, with a " + said.join(" and a ") + "." : "Your own soldier. Pick your name and gear below.";
}
const outfits = {
  trail: { cloth: 0x667648, trim: 0xa07c4e },
  frost: { cloth: 0x526e86, trim: 0xaab9bf },
  shadow: { cloth: 0x473e4b, trim: 0x845779 }
};
const weapons = {
  knife: { name: "Combat knife", damage: 2, range: 1.9, cooldown: .28, kind: "sword", color: 0x2a2c2e, use: "Fast quiet stabs" },
  iron: { name: "Iron sword", damage: 2, range: 2.3, cooldown: .43, kind: "sword", color: 0x9eabb3, use: "Close combat" },
  netherite: { name: "Netherite sword", damage: 3, range: 2.6, cooldown: .4, kind: "sword", color: 0x423947, use: "Strongest blade" },
  crossbow: { name: "Crossbow", damage: 2, range: 12, cooldown: .75, kind: "bow", color: 0x71644f, use: "Ranged" },
  ak: { name: "AK-47", damage: 2, range: 13, cooldown: .29, kind: "rifle", color: 0x72604f, use: "Rapid rifle" },
  m27: { name: "M27", damage: 2, range: 16, cooldown: .24, kind: "rifle", color: 0x716a5b, use: "Fast rifle" },
  mt7: { name: "MT-7", damage: 2, range: 11, cooldown: .18, kind: "rifle", color: 0x546577, use: "Compact blaster" },
  vss: { name: "VSS", damage: 3, range: 16, cooldown: .5, kind: "rifle", color: 0x465a56, use: "Marksman" },
  sniper: { name: "Sniper rifle", damage: 5, range: 24, cooldown: 1, kind: "sniper", color: 0x4e5761, use: "Long range" },
  minigun: { name: "Minigun", damage: 1, range: 14, cooldown: .13, kind: "minigun", color: 0x63676c, use: "Hold to fire" },
  akm: { name: "AKM", damage: 2, range: 13, cooldown: .27, kind: "rifle", base: "ak", look: { wood: "walnut" }, use: "Classic rifle" },
  ak74: { name: "AK-74", damage: 2, range: 14, cooldown: .25, kind: "rifle", base: "ak", look: { wood: "plum", brake: true }, use: "Steady rifle" },
  ak12: { name: "AK-12", damage: 2, range: 15, cooldown: .22, kind: "rifle", base: "ak", look: { wood: "polymer", dot: true, brake: true }, use: "Modern rifle" },
  rpk: { name: "RPK", damage: 2, range: 15, cooldown: .2, kind: "rifle", base: "ak", look: { wood: "walnut", long: .16, bipod: true, bigMag: true }, use: "Light machine gun" },
  m4: { name: "M4A1", damage: 2, range: 14, cooldown: .2, kind: "rifle", base: "ar", look: { body: "polymer", guard: .38, barrel: .52, stock: -.4, mag: .19, optic: "dot" }, use: "Carbine" },
  m16: { name: "M16A4", damage: 3, range: 18, cooldown: .35, kind: "rifle", base: "ar", look: { body: "polymer", guard: .55, barrel: .82, stock: -.5, mag: .19, optic: "scope" }, use: "Burst rifle" },
  hk416: { name: "HK416", damage: 2, range: 15, cooldown: .2, kind: "rifle", base: "ar", look: { body: "polymer", guard: .46, barrel: .6, stock: -.42, mag: .19, optic: "dot" }, use: "Special forces rifle" },
  scar: { name: "SCAR-H", damage: 3, range: 17, cooldown: .3, kind: "rifle", base: "ar", look: { body: "tan", guard: .46, barrel: .64, stock: -.47, mag: .16, optic: "scope" }, use: "Heavy rifle" },
  m249: { name: "M249", damage: 1, range: 15, cooldown: .1, kind: "rifle", base: "ar", look: { body: "polymer", guard: .5, barrel: .8, stock: -.46, mag: 0, box: true, bipod: true }, use: "Machine gun" },
  mp5: { name: "MP5", damage: 1, range: 10, cooldown: .1, kind: "rifle", base: "smg", look: { type: "mp5" }, use: "Submachine gun" },
  uzi: { name: "Uzi", damage: 1, range: 9, cooldown: .09, kind: "rifle", base: "smg", look: { type: "uzi" }, use: "Spray and move" },
  mp7: { name: "MP7", damage: 1, range: 11, cooldown: .08, kind: "rifle", base: "smg", look: { type: "mp7" }, use: "Tiny and fast" },
  glock: { name: "Glock 17", damage: 1, range: 9, cooldown: .25, kind: "rifle", base: "pistol", look: { type: "glock" }, use: "Handgun" },
  deagle: { name: "Desert Eagle", damage: 3, range: 11, cooldown: .55, kind: "rifle", base: "pistol", look: { type: "deagle" }, use: "Big handgun" },
  revolver: { name: ".357 Revolver", damage: 3, range: 10, cooldown: .6, kind: "rifle", base: "pistol", look: { type: "revolver" }, use: "Six shooter" },
  shotgun: { name: "Pump shotgun", damage: 4, range: 6, cooldown: .8, kind: "rifle", base: "shotgun", look: { wood: true }, use: "Close blast" },
  spas: { name: "Combat shotgun", damage: 3, range: 7, cooldown: .45, kind: "rifle", base: "shotgun", look: { wood: false }, use: "Fast blasts" },
  barrett: { name: "Barrett .50", damage: 7, range: 28, cooldown: 1.4, kind: "sniper", base: "sniper", look: { color: 0x2e3133, big: true }, use: "Huge sniper" },
  awm: { name: "AWM", damage: 6, range: 26, cooldown: 1.1, kind: "sniper", base: "sniper", look: { color: 0x55603f }, use: "Silent sniper" }
};
const weaponGroups = {
  "Knives & swords": ["knife", "iron", "netherite"],
  Pistols: ["glock", "deagle", "revolver"],
  "Submachine guns": ["mp5", "uzi", "mp7", "mt7"],
  "Assault rifles": ["ak", "akm", "ak74", "ak12", "m4", "m16", "hk416", "m27", "scar"],
  Shotguns: ["shotgun", "spas"],
  Snipers: ["vss", "sniper", "awm", "barrett", "crossbow"],
  Heavy: ["rpk", "m249", "minigun"]
};
// Automatic weapons keep firing while you hold the trigger. Snipers, handguns,
// knives and shotguns fire once per click.
const autoGuns = new Set([...weaponGroups.Heavy, ...weaponGroups["Submachine guns"], ...weaponGroups["Assault rifles"]]);
// You carry exactly four weapons of your choice and swap with keys 1-4.
const loadoutSlots = { s1: { label: "Weapon 1", key: "1" }, s2: { label: "Weapon 2", key: "2" }, s3: { label: "Weapon 3", key: "3" }, s4: { label: "Weapon 4", key: "4" } };
const slotNames = Object.keys(loadoutSlots);
const pickedCount = () => slotNames.filter(slot => prefs.loadout[slot]).length;
function readyWeapon() {
  if (!prefs.loadout[prefs.slot]) prefs.slot = slotNames.find(slot => prefs.loadout[slot]) || "s1";
  prefs.weapon = prefs.loadout[prefs.slot] || "knife";
}
const armors = {
  none: { name: "Combat uniform", price: 0, bonus: 0, about: "Just your camo uniform, no armor" },
  leather: { name: "Soft body armor (Level II)", need: 2, price: 20, bonus: 1, about: "Olive green Kevlar armor that stops pistol bullets" },
  chain: { name: "Bulletproof suit (Level IIIA)", need: 3, price: 45, bonus: 2, about: "Black Kevlar vest, arm and shoulder guards" },
  plate: { name: "Heavy plate armor (Level IV)", need: 4, price: 90, bonus: 3, about: "Tan ceramic plates on chest, arms and legs, plus helmet" },
  crystal: { name: "Juggernaut bomb suit", need: 6, price: 180, bonus: 5, about: "Super thick bomb-squad suit with a big neck guard and helmet" }
};
// Extra gear for each body slot. "need" = the level you must reach to unlock it.
const gearSlots = { vest: "Bulletproof vests", helmet: "Helmets", boots: "Boots", socks: "Gloves & pads" };
const gearItems = {
  lightVest: { slot: "vest", name: "Tactical chest rig", need: 1, price: 15, bonus: 1, about: "Army vest with magazine pouches and a radio", color: 0x4b5320 },
  kevlarVest: { slot: "vest", name: "Bulletproof vest", need: 3, price: 45, bonus: 2, about: "Black Kevlar vest that stops bullets", color: 0x1e2124 },
  plateCarrier: { slot: "vest", name: "Plate carrier", need: 5, price: 100, bonus: 3, about: "Steel plates front and back, ammo pouches", color: 0x7a6a4a },
  bumpHelmet: { slot: "helmet", name: "Combat helmet", need: 1, price: 20, bonus: 1, about: "Army helmet with camo cover", color: 0x4b5320 },
  combatHelmet: { slot: "helmet", name: "Night vision helmet", need: 4, price: 70, bonus: 2, about: "Ballistic helmet with night vision goggles", color: 0x2a2d30 },
  hikingBoots: { slot: "boots", name: "Combat boots", need: 1, price: 10, bonus: 1, about: "Black leather army boots", color: 0x1a1a1a },
  snowBoots: { slot: "boots", name: "Desert boots", need: 2, price: 30, bonus: 1, about: "Tan boots for hot sand and rocks", color: 0x9c8460 },
  armoredBoots: { slot: "boots", name: "Armored boots", need: 5, price: 85, bonus: 2, about: "Steel toe caps and shin guards", color: 0x3c4038 },
  tacticalGloves: { slot: "socks", name: "Tactical gloves", need: 1, price: 10, bonus: 1, about: "Hard knuckle guards for a strong grip", color: 0x23251f },
  kneePads: { slot: "socks", name: "Knee & elbow pads", need: 3, price: 25, bonus: 1, about: "Hard pads so you can dive and roll", color: 0x2e3328 }
};
const prefs = { graphics: "auto", custom: { ...customDefault }, character: "custom", sidekick: "amin", outfit: "trail", weapon: "netherite", unlocked: 0, coins: 0, owned: ["none"], armor: "none", gear: {}, loadout: { s1: "knife", s2: "glock", s3: "ak", s4: "sniper" }, slot: "s3", mouseAim: true, tanks: 0, cheats: {}, sound: { master: 80, music: 45, guns: 80, monsters: 85, effects: 70, muted: false } };
try {
  const previous = JSON.parse(localStorage.getItem("mountain-vr-v1")) || {};
  // You always play your own soldier. The others are sidekicks now.
  if (Object.hasOwn(sidekicks, previous.sidekick) || previous.sidekick === "none") prefs.sidekick = previous.sidekick;
  else if (Object.hasOwn(sidekicks, previous.character)) prefs.sidekick = previous.character;
  if (Object.hasOwn(outfits, previous.outfit)) prefs.outfit = previous.outfit;
  if (previous.loadout && typeof previous.loadout === "object") {
    const newStyle = slotNames.some(slot => slot in previous.loadout);
    const old = (newStyle ? slotNames : ["melee", "pistol", "rifle", "sniper"]).map(slot => previous.loadout[slot]);
    const picks = [...new Set(old.filter(key => Object.hasOwn(weapons, key)))];
    slotNames.forEach((slot, i) => { prefs.loadout[slot] = picks[i] ?? null; });
  }
  if (typeof previous.mouseAim === "boolean") prefs.mouseAim = previous.mouseAim;
  if (Number.isInteger(previous.tanks)) prefs.tanks = clamp(previous.tanks, 0, 99);
  if (previous.cheats && typeof previous.cheats === "object") prefs.cheats = { coins: previous.cheats.coins === true, tank: previous.cheats.tank === true, coinsBefore: Number(previous.cheats.coinsBefore) || 0 };
  if (loadoutSlots[previous.slot]) prefs.slot = previous.slot;
  if (previous.sound && typeof previous.sound === "object") {
    for (const key of ["master", "music", "guns", "monsters", "effects"]) if (Number.isFinite(previous.sound[key])) prefs.sound[key] = clamp(previous.sound[key], 0, 100);
    prefs.sound.muted = previous.sound.muted === true;
  }
  prefs.seenStory = previous.seenStory === true;
  if (["auto", "high", "low"].includes(previous.graphics)) prefs.graphics = previous.graphics;
  if (previous.custom && typeof previous.custom === "object") {
    if (typeof previous.custom.name === "string") prefs.custom.name = previous.custom.name.slice(0, 14);
    for (const key of Object.keys(designOptions)) if (Object.hasOwn(designOptions[key].choices, previous.custom[key])) prefs.custom[key] = previous.custom[key];
  }
  if (Number.isInteger(previous.unlocked)) prefs.unlocked = clamp(previous.unlocked, 0, levels.length - 1);
  if (Number.isInteger(previous.coins)) prefs.coins = Math.max(0, previous.coins);
  if (Array.isArray(previous.owned)) prefs.owned = ["none", ...previous.owned.filter(key => key !== "none" && (Object.hasOwn(armors, key) || Object.hasOwn(gearItems, key)))];
  if (previous.gear && typeof previous.gear === "object") {
    for (const [slot, key] of Object.entries(previous.gear)) if (gearSlots[slot] && gearItems[key]?.slot === slot && prefs.owned.includes(key)) prefs.gear[slot] = key;
  }
  if (prefs.owned.includes(previous.armor)) prefs.armor = previous.armor;
} catch {}
readyWeapon();
applyCustom();
function save() {
  try { localStorage.setItem("mountain-vr-v1", JSON.stringify(prefs)); } catch {}
}

const scene = new T.Scene();
const camera = new T.PerspectiveCamera(59, 1, .045, 75);
camera.rotation.order = "YXZ";
const rig = new T.Group();
scene.add(rig);
rig.add(camera);
let renderer;
try {
  renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
} catch {
  $("error").textContent = "This game needs WebGL 2. Try opening the file in a browser with 3D graphics enabled.";
  $("error").hidden = false;
  throw new Error("WebGL 2 unavailable");
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); // the Graphics setting picks the final value
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.23;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType("local-floor");
scene.background = new T.Color(0x12100e);
scene.fog = new T.FogExp2(0x12100e, .052);
$("view").append(renderer.domElement);
function resize() {
  if (renderer.xr.isPresenting) return;
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
// Real glow: bright eyes, fire and crystals bloom like in a movie.
let composer = null;
let bloom = null;
try {
  composer = new EffectComposerModule.EffectComposer(renderer);
  composer.addPass(new RenderPassModule.RenderPass(scene, camera));
  bloom = new BloomModule.UnrealBloomPass(new T.Vector2(innerWidth, innerHeight), .45, .3, 3);
  composer.addPass(bloom);
  composer.addPass(new OutputPassModule.OutputPass());
} catch (error) {
  console.warn("Glow effect unavailable", error);
  composer = null;
}
addEventListener("resize", () => composer?.setSize(innerWidth, innerHeight));
addEventListener("resize", resize);
resize();

const ambient = new T.HemisphereLight(0xc3ccd7, 0x584235, 1.52);
const lantern = new T.PointLight(0xffcf98, 26, 13, 1.65);
const rim = new T.PointLight(0x7dbecf, 22, 12, 1.65);
scene.add(ambient, lantern, rim);
// The explorer's lantern throws real shadows across the rock.
lantern.castShadow = true;
lantern.shadow.mapSize.set(512, 512);
lantern.shadow.bias = -.002;
lantern.shadow.camera.near = .1;

const sphere = new T.SphereGeometry(1, 18, 14);
const box = new T.BoxGeometry(1, 1, 1);
const stone = new T.IcosahedronGeometry(1, 1);
const crystalCore = new T.OctahedronGeometry(.34);
const crystalEdge = new T.OctahedronGeometry(.38);
const flatStone = new T.DodecahedronGeometry(1, 0);
const cylinder = new T.CylinderGeometry(1, 1, 1, 10);
const cone = new T.ConeGeometry(1, 1, 8);
const ring = new T.TorusGeometry(1, .045, 7, 38);
const mat = (color, metalness = 0, roughness = .87) => new T.MeshStandardMaterial({ color, metalness, roughness });
const shine = color => new T.MeshBasicMaterial({ color });
const leather = mat(0x513628);
const boots = mat(0x302a25);
const steel = mat(0x89919d, .6, .34);
const bolts = mat(0xb29869, .58, .38);
const brown = mat(0x70543c);
const gold = mat(0xb78347, .5, .4);
const torchFlame = new T.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .75, blending: T.AdditiveBlending, depthWrite: false });
const flameCore = new T.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false });
const tealFlame = shine(0x8cf3f1);
function seeded(initial) {
  let state = initial;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
function stoneTexture() {
  const surface = document.createElement("canvas");
  surface.width = surface.height = 256;
  const ctx = surface.getContext("2d");
  const random = seeded(405);
  const pixels = ctx.createImageData(256, 256);
  const grids = [8, 32, 96].map(size => ({
    size,
    noise: Float32Array.from({ length: size * size }, () => random() * 2 - 1)
  }));
  function sample(grid, x, y) {
    const sx = x * grid.size / 256;
    const sy = y * grid.size / 256;
    const ix = Math.floor(sx);
    const iy = Math.floor(sy);
    const fx = sx - ix;
    const fy = sy - iy;
    const a = grid.noise[iy * grid.size + ix];
    const b = grid.noise[iy * grid.size + (ix + 1) % grid.size];
    const cy = ((iy + 1) % grid.size) * grid.size;
    const c = grid.noise[cy + ix];
    const d = grid.noise[cy + (ix + 1) % grid.size];
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
  }
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const index = (y * 256 + x) * 4;
      const gray = 146 + 51 * sample(grids[0], x, y) + 35 * sample(grids[1], x, y)
        + 18 * sample(grids[2], x, y) + 19 * (random() - .5);
      pixels.data.set([gray, gray * .94, gray * .86, 255], index);
    }
  }
  ctx.putImageData(pixels, 0, 0);
  // Cracks, mineral streaks and damp patches make the stone read as real rock.
  for (let i = 0; i < 26; i++) {
    let x = random() * 256;
    let y = random() * 256;
    ctx.strokeStyle = "rgba(30,25,20," + (.12 + random() * .18) + ")";
    ctx.lineWidth = .4 + random() * .6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let j = 0; j < 6; j++) {
      x += (random() - .5) * 14;
      y += (random() - .5) * 14;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 14; i++) {
    const x = random() * 256;
    ctx.fillStyle = "rgba(" + (random() < .5 ? "70,60,48" : "150,135,110") + "," + (.06 + random() * .1) + ")";
    ctx.fillRect(x, 0, 2 + random() * 9, 256);
  }
  for (let i = 0; i < 18; i++) {
    const x = random() * 256;
    const y = random() * 256;
    const damp = ctx.createRadialGradient(x, y, 1, x, y, 10 + random() * 30);
    damp.addColorStop(0, "rgba(25,22,20,.28)");
    damp.addColorStop(1, "rgba(25,22,20,0)");
    ctx.fillStyle = damp;
    ctx.fillRect(x - 40, y - 40, 80, 80);
  }
  const texture = new T.CanvasTexture(surface);
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  return texture;
}
const rockTexture = stoneTexture();
function reflectionTexture() {
  const image = document.createElement("canvas");
  image.width = 256;
  image.height = 128;
  const ctx = image.getContext("2d");
  ctx.fillStyle = "#292630";
  ctx.fillRect(0, 0, 256, 128);
  for (const [x, y, width, height, color] of [
    [28, 33, 45, 20, "#bdedff"], [94, 58, 16, 31, "#ae7457"],
    [140, 28, 66, 11, "#fff2c9"], [210, 42, 22, 44, "#ad9fe6"],
    [15, 79, 22, 5, "#88b3af"], [124, 88, 80, 6, "#78667d"]
  ]) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }
  const texture = new T.CanvasTexture(image);
  texture.mapping = T.EquirectangularReflectionMapping;
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
scene.environment = reflectionTexture();
scene.environmentIntensity = .72;
const rock = new T.MeshStandardMaterial({ color: 0x847d73, map: rockTexture, roughness: .98, bumpMap: rockTexture, bumpScale: .14 });
const floor = new T.MeshStandardMaterial({ color: 0x8c8171, map: rockTexture, roughness: .95 });
const darkRock = new T.MeshStandardMaterial({ color: 0x5a524a, map: rockTexture, roughness: .96 });
// Realistic cave pieces: lumpy rock walls, a damp floor, wet dripstone and puddles.
const wallTexture = rockTexture.clone();
wallTexture.repeat.set(3, 2);
wallTexture.needsUpdate = true;
const caveWall = new T.MeshStandardMaterial({ color: 0x7d766c, map: wallTexture, bumpMap: wallTexture, bumpScale: .25, roughness: .93, flatShading: true });
const wetFloor = new T.MeshStandardMaterial({ color: 0x7a7064, map: rockTexture, bumpMap: rockTexture, bumpScale: .12, roughness: .6, metalness: .05 });
const dripstone = new T.MeshStandardMaterial({ color: 0x9a8f80, map: rockTexture, roughness: .45, metalness: .04, flatShading: true });
const puddle = new T.MeshStandardMaterial({ color: 0x1b1a19, roughness: .04, metalness: .35 });
function lumpy(geometry, strength, seed) {
  const points = geometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i);
    const y = points.getY(i);
    const z = points.getZ(i);
    const angle = Math.atan2(z, x);
    const radius = Math.hypot(x, z);
    if (radius < .01) continue;
    const bump = 1 + strength * (Math.sin(angle * 4 + y * 6 + seed) * .6
      + Math.sin(angle * 9 - y * 11 + seed * 2) * .3 + Math.sin(y * 23 + angle * 2) * .2);
    points.setXYZ(i, Math.cos(angle) * radius * bump, y, Math.sin(angle) * radius * bump);
  }
  geometry.computeVertexNormals();
  return geometry;
}
const cliffGeo = lumpy(new T.CylinderGeometry(.97, 1.05, 1, 10, 8), .16, 1.7);
const ceilingGeo = lumpy(new T.IcosahedronGeometry(1, 2), .22, 4.1);
const spikeGeo = lumpy(new T.ConeGeometry(1, 1, 9, 5), .12, 2.3);
const smooth = new T.SphereGeometry(1, 32, 22);
const roundCyl = new T.CylinderGeometry(1, 1, 1, 24);
const dust = (() => {
  const count = 500;
  const spots = new Float32Array(count * 3);
  const random = seeded(733);
  for (let i = 0; i < count; i++) spots.set([(random() - .5) * 14, random() * 3.6, (random() - .5) * 14], i * 3);
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(spots, 3));
  const motes = new T.Points(geometry, new T.PointsMaterial({ color: 0xffd9a8, size: .018, transparent: true, opacity: .55, depthWrite: false }));
  motes.visible = false;
  motes.frustumCulled = false;
  scene.add(motes);
  return motes;
})();
const geoCache = new Map();
function capsuleGeo(radius, length) {
  const key = radius + "/" + length;
  if (!geoCache.has(key)) geoCache.set(key, new T.CapsuleGeometry(radius, length, 6, 16));
  return geoCache.get(key);
}
function fabricTexture() {
  const surface = document.createElement("canvas");
  surface.width = surface.height = 128;
  const ctx = surface.getContext("2d");
  const random = seeded(77);
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 128; i += 2) {
    ctx.fillStyle = "rgba(255,255,255," + (.08 + random() * .1) + ")";
    ctx.fillRect(0, i, 128, 1);
    ctx.fillStyle = "rgba(0,0,0," + (.08 + random() * .1) + ")";
    ctx.fillRect(i, 0, 1, 128);
  }
  const texture = new T.CanvasTexture(surface);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(8, 8);
  return texture;
}
function woodTexture() {
  const surface = document.createElement("canvas");
  surface.width = 64;
  surface.height = 256;
  const ctx = surface.getContext("2d");
  const random = seeded(19);
  ctx.fillStyle = "#7a4a2a";
  ctx.fillRect(0, 0, 64, 256);
  for (let x = 0; x < 64; x++) {
    ctx.fillStyle = "rgba(" + (random() < .5 ? "40,20,8" : "160,100,55") + "," + (.1 + random() * .25) + ")";
    ctx.fillRect(x, 0, 1, 256);
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "rgba(35,18,8,.35)";
    ctx.beginPath();
    ctx.ellipse(random() * 64, random() * 256, 3, 12, 0, 0, 7);
    ctx.fill();
  }
  const texture = new T.CanvasTexture(surface);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
const fabric = fabricTexture();
const clothMat = color => new T.MeshStandardMaterial({ color, roughness: .93, bumpMap: fabric, bumpScale: .8 });
const pants = clothMat(0x35332e);
const eyeWhite = mat(0xeeebe4, 0, .25);
const iris = mat(0x3a2418, 0, .2);
const lips = mat(0x93584c, 0, .55);
const sole = mat(0x161412, 0, .9);
const skin = Object.fromEntries(Object.entries(characters).map(([key, c]) => [key,
  new T.MeshPhysicalMaterial({ color: c.skin, roughness: .5, sheen: .4, sheenColor: new T.Color(0xffd2bd), sheenRoughness: .6 })]));
const hair = Object.fromEntries(Object.entries(characters).map(([key, c]) => [key, mat(c.hair, 0, .62)]));
const garments = Object.fromEntries(Object.entries(outfits).map(([key, outfit]) => [key, [clothMat(outfit.cloth), clothMat(outfit.trim)]]));
const gunmetal = mat(0x57545d, .55, .34);
// Real weapon materials: blued steel, matte black finish, polymer, wood and bright blade steel.
const blued = mat(0x1f2124, .85, .36);
const parkerized = mat(0x2d2e2c, .55, .6);
const polymer = mat(0x1e1e1d, 0, .72);
const tanPolymer = mat(0x8a7a5e, 0, .75);
const walnut = new T.MeshStandardMaterial({ color: 0x4a2c1a, map: woodTexture(), roughness: .45 });
const bladeSteel = new T.MeshStandardMaterial({ color: 0xd8dde2, metalness: 1, roughness: .16 });
const darkSteel = new T.MeshStandardMaterial({ color: 0x3b3539, metalness: .95, roughness: .28 });
const brass = mat(0xb08a45, .9, .3);
const glass = new T.MeshPhysicalMaterial({ color: 0x223344, metalness: .2, roughness: .02, clearcoat: 1 });
const weaponMats = Object.fromEntries(Object.entries(weapons).map(([key, spec]) => [key, mat(spec.color ?? 0x3a3d40, .55, .36)]));

function mesh(parent, geometry, material, x, y, z, sx = 1, sy = sx, sz = sx) {
  const item = new T.Mesh(geometry, material);
  item.position.set(x, y, z);
  item.scale.set(sx, sy, sz);
  parent.add(item);
  return item;
}
function group(parent, x = 0, y = 0, z = 0) {
  const item = new T.Group();
  item.position.set(x, y, z);
  parent.add(item);
  return item;
}
function bar(parent, material, x, y, z, sx, sy, sz, angle = 0) {
  const item = mesh(parent, box, material, x, y, z, sx, sy, sz);
  item.rotation.z = angle;
  return item;
}

// A real longsword blade: slim, tapering to a sharp point, with beveled edges.
const bladeShape = new T.Shape();
bladeShape.moveTo(-.034, 0);
bladeShape.lineTo(-.031, .55);
bladeShape.quadraticCurveTo(-.028, .82, 0, .98);
bladeShape.quadraticCurveTo(.028, .82, .031, .55);
bladeShape.lineTo(.034, 0);
bladeShape.closePath();
const bladeGeo = new T.ExtrudeGeometry(bladeShape, { depth: .004, bevelEnabled: true, bevelSize: .012, bevelThickness: .008, bevelSegments: 3, steps: 1, curveSegments: 10 });
bladeGeo.translate(0, 0, -.002);
const tubeGeo = new T.CylinderGeometry(1, 1, 1, 18);
function tube(parent, material, x, y, z, radius, length) {
  const item = mesh(parent, tubeGeo, material, x, y, z, radius, length, radius);
  item.rotation.x = Math.PI / 2;
  return item;
}
// ---------- Realistic weapons, built from real side outlines with beveled edges ----------
const profileCache = new Map();
function slab(parent, material, outline, width, holes = []) {
  const key = JSON.stringify([outline, width, holes]);
  let geometry = profileCache.get(key);
  if (!geometry) {
    const shape = new T.Shape(outline.map(([x, y]) => new T.Vector2(x, y)));
    for (const hole of holes) shape.holes.push(new T.Path(hole.map(([x, y]) => new T.Vector2(x, y))));
    const edge = Math.min(.005, width * .18);
    geometry = new T.ExtrudeGeometry(shape, { depth: width, bevelEnabled: true, bevelSize: edge, bevelThickness: edge, bevelSegments: 2, curveSegments: 6 });
    geometry.translate(0, 0, -width / 2);
    geometry.rotateY(Math.PI / 2);
    profileCache.set(key, geometry);
  }
  return mesh(parent, geometry, material, 0, 0, 0);
}
// A round part running along the gun, from one point to another (in outline units, forward is +).
function rod(parent, material, from, to, y, radius) {
  return tube(parent, material, 0, y, -(from + to) / 2, radius, to - from);
}
function triggerGroup(item, x, y) {
  slab(item, blued, [[x, y], [x + .075, y], [x + .075, y - .06], [x, y - .06]], .012, [[[x + .012, y - .01], [x + .063, y - .01], [x + .063, y - .048], [x + .012, y - .048]]]);
  slab(item, steel, [[x + .03, y], [x + .04, y], [x + .035, y - .035], [x + .028, y - .035]], .008);
}
function pistolGrip(item, material) {
  slab(item, material, [[-.035, .065], [.025, .065], [.002, -.04], [-.018, -.1], [-.062, -.1], [-.068, -.08], [-.046, .0]], .032);
}
function railTeeth(item, from, to, y) {
  for (let x = from; x < to; x += .022) bar(item, blued, 0, y, -x, .04, .01, .011);
}
function scope(item, from, to, y) {
  rod(item, polymer, from, to, y, .019);
  rod(item, polymer, to - .07, to + .02, y, .028);
  rod(item, polymer, from - .05, from + .03, y, .025);
  tube(item, glass, 0, y, -(to + .021), .024, .003);
  tube(item, glass, 0, y, -(from - .051), .02, .003);
  mesh(item, roundCyl, polymer, 0, y + .03, -(from + to) / 2, .013, .03, .013);
  mesh(item, roundCyl, polymer, .03, y, -(from + to) / 2, .013, .03, .013).rotation.z = Math.PI / 2;
  for (const x of [from + .03, to - .09]) slab(item, blued, [[x, y - .07], [x + .025, y - .07], [x + .025, y + .022], [x, y + .022]], .036);
}
function armalite(item, body, furniture, handguardEnd, barrelEnd, stockEnd, magLength) {
  slab(item, blued, [[-.13, .075], [.2, .075], [.2, .145], [-.13, .145]], .05);
  slab(item, body, [[-.13, .075], [.15, .075], [.15, .0], [.06, .0], [.05, .04], [-.13, .06]], .048);
  slab(item, body, [[.065, .0], [.145, .0], [.15, -magLength * .5], [.16, -magLength], [.08, -magLength - .01], [.07, -magLength * .5]], .03);
  pistolGrip(item, polymer);
  triggerGroup(item, -.005, .06);
  rod(item, blued, stockEnd + .1, -.13, .11, .017);
  slab(item, furniture, [[-.24 - (-.46 - stockEnd), .145], [stockEnd + .02, .145], [stockEnd, .13], [stockEnd, -.01], [stockEnd + .04, -.02], [stockEnd + .12, .07], [-.24 - (-.46 - stockEnd), .08]], .044);
  slab(item, polymer, [[stockEnd - .012, .14], [stockEnd + .003, .14], [stockEnd + .003, -.02], [stockEnd - .012, -.02]], .046);
  slab(item, blued, [[.2, .07], [handguardEnd, .07], [handguardEnd, .15], [.2, .15]], .056);
  for (let x = .23; x < handguardEnd - .02; x += .05) {
    for (const side of [-1, 1]) bar(item, polymer, side * .03, .11, -x, .004, .03, .018);
  }
  railTeeth(item, -.12, handguardEnd - .01, .156);
  rod(item, blued, handguardEnd, barrelEnd, .11, .011);
  rod(item, blued, barrelEnd - .05, barrelEnd + .01, .11, .016);
  slab(item, blued, [[-.155, .125], [-.13, .125], [-.13, .14], [-.155, .14]], .02);
  bar(item, blued, .03, .11, -.02, .006, .012, .02);
}
function redDot(item, x, y) {
  slab(item, polymer, [[x, y], [x + .09, y], [x + .09, y + .055], [x + .07, y + .065], [x, y + .055]], .04);
  bar(item, glass, 0, y + .04, -(x + .089), .03, .026, .002);
  mesh(item, smooth, shine(0xff2020), 0, y + .04, -(x + .02), .004, .004, .002);
}

const plumWood = new T.MeshStandardMaterial({ color: 0x5a2c26, roughness: .55 });
function bipod(item, x, y) {
  for (const side of [-1, 1]) {
    const leg = bar(item, blued, side * .03, y - .12, -x, .012, .24, .012);
    leg.rotation.z = side * .28;
    leg.rotation.x = -.35;
  }
}
// Modern AR-style rifles (M4, M16, HK416, SCAR, M249)
function arRifle(item, o) {
  const body = o.body === "tan" ? tanPolymer : polymer;
  armalite(item, body, body, o.guard, o.barrel, o.stock, o.mag || .02);
  if (o.optic === "dot") redDot(item, -.04, .16);
  if (o.optic === "scope") scope(item, -.1, .16, .2);
  if (o.box) {
    slab(item, mat(0x3f4433, 0, .85), [[.04, .07], [.2, .07], [.2, -.12], [.04, -.12]], .09);
    bar(item, brass, -.03, .07, -.12, .03, .01, .08);
    slab(item, blued, [[.0, .15], [.22, .15], [.22, .19], [.0, .19]], .06);
    bar(item, polymer, 0, .24, -.25, .015, .015, .16);
  }
  if (o.bipod) bipod(item, o.guard - .04, .09);
}
// Submachine guns
function smg(item, type) {
  if (type === "uzi") {
    slab(item, parkerized, [[-.1, .04], [.22, .04], [.22, .13], [-.1, .13]], .05);
    rod(item, blued, .22, .28, .09, .01);
    slab(item, polymer, [[-.02, .04], [.07, .04], [.05, -.13], [-.03, -.13]], .036);
    slab(item, blued, [[-.015, -.13], [.045, -.13], [.04, -.24], [-.01, -.24]], .026);
    triggerGroup(item, .07, .04);
    slab(item, blued, [[-.1, .11], [-.32, .1], [-.32, .07], [-.1, .08]], .02);
    bar(item, blued, 0, .14, -.15, .008, .02, .008);
    return;
  }
  if (type === "mp7") {
    slab(item, polymer, [[-.1, .04], [.18, .04], [.2, .08], [.2, .14], [-.1, .14]], .046);
    rod(item, blued, .2, .27, .1, .01);
    slab(item, polymer, [[-.02, .04], [.06, .04], [.04, -.12], [-.03, -.12]], .036);
    slab(item, blued, [[-.012, -.12], [.035, -.12], [.03, -.2], [-.008, -.2]], .024);
    triggerGroup(item, .07, .04);
    slab(item, polymer, [[.1, .04], [.13, .04], [.13, -.06], [.1, -.06]], .026);
    rod(item, blued, -.3, -.1, .1, .01);
    slab(item, polymer, [[-.33, .13], [-.3, .13], [-.3, .05], [-.33, .05]], .04);
    railTeeth(item, -.08, .18, .145);
    redDot(item, -.05, .148);
    return;
  }
  // MP5: roller-delayed receiver, curved magazine, slim handguard, fixed stock
  slab(item, blued, [[-.13, .07], [.18, .07], [.18, .14], [-.13, .14]], .044);
  rod(item, blued, -.13, .18, .14, .02);
  slab(item, polymer, [[.18, .06], [.36, .06], [.37, .085], [.37, .12], [.18, .12]], .05);
  rod(item, blued, .36, .43, .1, .011);
  slab(item, blued, [[.12, .07], [.17, .07], [.2, -.05], [.24, -.14], [.19, -.16], [.15, -.06], [.115, .0]], .024);
  pistolGrip(item, polymer);
  triggerGroup(item, -.005, .07);
  slab(item, polymer, [[-.13, .13], [-.42, .11], [-.44, .0], [-.41, -.02], [-.32, .06], [-.13, .08]], .036);
  slab(item, blued, [[.32, .14], [.35, .14], [.35, .17], [.32, .17]], .02);
  rod(item, blued, -.12, -.08, .175, .012);
}

// Desert pistol (.50 caliber): brushed steel, long fixed triangular barrel with a top rib,
// a short slide that snaps back when you shoot, squared trigger guard, black rubber grip.
const satin = mat(0x868b92, .95, .3);
const satinDark = mat(0x45484d, .9, .38);
const boreBlack = mat(0x050505, .2, .9);
const gripRubber = mat(0x151515, 0, .95);
function desertPistol(item) {
  // Frame
  slab(item, satinDark, [[-.05, .02], [.18, .02], [.2, .035], [.2, .066], [-.05, .066]], .03);
  // Grip with a slight backward rake and a flared bottom
  slab(item, satinDark, [[-.05, .066], [.035, .066], [.02, -.01], [.005, -.115], [-.07, -.115], [-.075, -.1], [-.055, .0], [-.068, .045]], .032);
  slab(item, gripRubber, [[-.045, .04], [.022, .04], [.012, -.01], [.0, -.1], [-.062, -.1], [-.05, .0]], .038);
  for (let i = 0; i < 7; i++) bar(item, mat(0x0a0a0a, 0, 1), 0, .025 - i * .016, -(-.024 + i * .0028), .04, .003, .05);
  for (const side of [-1, 1]) mesh(item, roundCyl, satin, side * .02, -.01, .03, .006, .004, .006).rotation.z = Math.PI / 2;
  slab(item, satinDark, [[.008, -.115], [-.075, -.115], [-.076, -.128], [.012, -.128]], .036); // magazine base
  // Squared-off trigger guard (made for two hands) with a hooked front
  slab(item, satinDark, [[-.005, .025], [.1, .025], [.105, -.03], [.095, -.045], [.0, -.045], [-.01, -.03]], .014,
    [[[.006, .016], [.09, .016], [.094, -.028], [.088, -.035], [.008, -.035]]]);
  slab(item, satin, [[.045, .022], [.053, .022], [.05, -.005], [.042, -.022], [.035, -.022], [.042, -.004]], .008); // trigger
  // Slide (moves) with rear grip grooves, ejection port, hammer and rear sight
  const slide = group(item);
  slab(slide, satin, [[-.065, .066], [.13, .066], [.13, .102], [.11, .118], [-.06, .118], [-.07, .108]], .034);
  for (let i = 0; i < 9; i++) bar(slide, satinDark, 0, .092, -(-.058 + i * .006), .037, .045, .0025);
  bar(slide, boreBlack, .0175, .1, -.065, .002, .02, .05); // ejection port (right side)
  bar(slide, mat(0xc9a24a, .9, .3), .016, .1, -.065, .001, .012, .03); // brass case showing in the port
  bar(slide, satinDark, 0, .124, .03, .03, .012, .02); // rear sight block
  bar(slide, boreBlack, 0, .128, .03, .006, .008, .022); // sight notch
  for (const side of [-1, 1]) bar(slide, satinDark, side * .019, .1, .045, .006, .008, .018); // safety levers
  item.userData.slide = slide;
  // Hammer (cocked back) on the frame
  const hammer = slab(item, satinDark, [[-.07, .085], [-.06, .085], [-.075, .118], [-.088, .124], [-.09, .116]], .012);
  // Slide stop lever and takedown lever on the left
  bar(item, satinDark, -.017, .06, -.05, .003, .008, .05);
  bar(item, satin, -.016, .05, -.15, .003, .012, .012);
  // Long fixed barrel: tall triangular shape, fluted sides, top rib with a scope rail
  slab(item, satin, [[.13, .055], [.282, .055], [.285, .062], [.285, .108], [.28, .114], [.13, .114]], .03);
  slab(item, satin, [[.13, .114], [.28, .114], [.28, .124], [.13, .124]], .014);
  for (let x = .14; x < .275; x += .009) bar(item, satinDark, 0, .1265, -x, .015, .003, .0035);
  for (const side of [-1, 1]) {
    bar(item, satinDark, side * .0155, .086, -.205, .002, .008, .13); // flute groove
    bar(item, satinDark, side * .0155, .068, -.205, .002, .004, .13);
  }
  bar(item, satinDark, 0, .135, -.275, .005, .012, .012); // front sight
  bar(item, mat(0xd23a2a, .1, .4), 0, .139, -.271, .0052, .004, .003); // red insert
  tube(item, satinDark, 0, .085, -.2865, .011, .004); // muzzle crown
  tube(item, boreBlack, 0, .085, -.288, .0065, .006); // bore
}
// Handguns
function pistol(item, type) {
  if (type === "deagle") { desertPistol(item); return; }
  if (type === "revolver") {
    rod(item, steel, .0, .07, .1, .034);
    rod(item, steel, .07, .27, .115, .012);
    slab(item, steel, [[.07, .1], [.27, .1], [.27, .135], [.07, .135]], .02);
    slab(item, steel, [[-.06, .07], [.0, .07], [.0, .14], [-.05, .14]], .024);
    slab(item, walnut, [[-.06, .07], [-.01, .07], [-.04, -.07], [-.09, -.07], [-.1, -.04]], .03);
    triggerGroup(item, -.01, .07);
    bar(item, steel, 0, .145, .04, .01, .02, .015);
    bar(item, steel, 0, .14, -.26, .004, .015, .01);
    return;
  }
  const big = type === "deagle";
  const finish = big ? steel : blued;
  const k = big ? 1.25 : 1;
  slab(item, finish, [[-.03, .06 * k], [.17 * k, .06 * k], [.17 * k, .1 * k], [-.03, .1 * k]], .028 * k);
  slab(item, polymer, [[-.02, .03], [.16 * k, .03], [.16 * k, .06 * k], [-.02, .06 * k]], .026 * k);
  rod(item, blued, .16 * k, .175 * k, .08 * k, .007 * k);
  slab(item, big ? blued : polymer, [[-.03, .06], [.04, .06], [.01, -.09], [-.055, -.09], [-.06, -.07]], .032 * k);
  triggerGroup(item, .04, .035);
  bar(item, blued, 0, .1 * k + .006, -.16 * k, .004, .01, .008);
  bar(item, blued, 0, .1 * k + .006, .0, .012, .01, .008);
  for (let i = 0; i < 6; i++) bar(item, blued, 0, .08 * k, -(.0 + i * .012), .03 * k, .03 * k, .003);
}
// Shotguns
function shotgun(item, wood) {
  const furniture = wood ? walnut : polymer;
  slab(item, blued, [[-.13, .05], [.12, .05], [.12, .14], [-.13, .14]], .048);
  rod(item, blued, .12, .82, .12, .016);
  rod(item, blued, .12, .72, .075, .014);
  slab(item, furniture, [[.3, .055], [.52, .055], [.52, .1], [.3, .1]], .056);
  for (let x = .32; x < .51; x += .025) bar(item, mat(0x2a1a10, 0, .9), 0, .077, -x, .059, .042, .006);
  bar(item, brass, 0, .14, -.8, .006, .008, .006);
  pistolGrip(item, furniture);
  triggerGroup(item, -.01, .05);
  slab(item, furniture, [[-.13, .135], [-.13, .06], [-.2, .04], [-.52, -.01], [-.55, -.005], [-.55, .12], [-.5, .13]], .042);
  slab(item, polymer, [[-.565, .125], [-.55, .125], [-.55, -.01], [-.565, -.01]], .044);
  if (!wood) {
    slab(item, blued, [[.04, .05], [.12, .05], [.13, -.12], [.05, -.12]], .03);
    railTeeth(item, -.12, .1, .148);
    redDot(item, -.06, .148);
  }
}
function weaponModel(parent, key) {
  const spec = weapons[key];
  const outer = group(parent);
  const item = group(outer);
  if (key === "knife") {
    // black combat knife: short steel blade, guard and rubber grip
    mesh(item, bladeGeo, darkSteel, 0, .1, 0, .75, .42, 1);
    const guard = mesh(item, roundCyl, darkSteel, 0, .1, 0, .012, .09, .016);
    guard.rotation.z = Math.PI / 2;
    mesh(item, roundCyl, mat(0x1b1c1d, 0, .8), 0, .02, 0, .018, .13, .022);
    for (let i = 0; i < 5; i++) mesh(item, ring, mat(0x111111, 0, .9), 0, -.03 + i * .022, 0, .02, .02, .025).rotation.x = Math.PI / 2;
    mesh(item, smooth, darkSteel, 0, -.05, 0, .022, .018, .022);
    return outer;
  }
  if (spec.kind === "sword") {
    item.scale.set(1.15, 1.08, 1.15);
    const blade = key === "netherite" ? darkSteel : bladeSteel;
    mesh(item, bladeGeo, blade, 0, .14, 0, 1.25, 1.12, 1);
    bar(item, key === "netherite" ? mat(0x5a2f6b, .9, .25) : mat(0xa9afb5, 1, .3), 0, .5, 0, .01, .62, .016);
    const guard = mesh(item, roundCyl, key === "netherite" ? darkSteel : steel, 0, .125, 0, .018, .3, .022);
    guard.rotation.z = Math.PI / 2;
    for (const side of [-1, 1]) mesh(item, smooth, key === "netherite" ? darkSteel : steel, side * .15, .135, 0, .022, .026, .022);
    mesh(item, roundCyl, leather, 0, .02, 0, .02, .2, .02);
    for (let i = 0; i < 8; i++) mesh(item, ring, leather, 0, -.065 + i * .024, 0, .021, .021, .03).rotation.x = Math.PI / 2 + .25;
    mesh(item, smooth, key === "netherite" ? darkSteel : brass, 0, -.1, 0, .032, .028, .032);
    return outer;
  }
  if (spec.kind === "bow") {
    slab(item, walnut, [[-.42, .1], [.35, .12], [.36, .15], [-.1, .15], [-.42, .13]], .05);
    slab(item, walnut, [[-.42, .1], [-.42, -.04], [-.36, -.05], [-.1, .1]], .045);
    pistolGrip(item, walnut);
    triggerGroup(item, -.005, .06);
    for (const side of [-1, 1]) {
      const limb = bar(item, blued, side * .2, .14, -.34, .4, .022, .04, 0);
      limb.rotation.y = side * .35;
      mesh(item, smooth, sole, side * .38, .14, -.27, .012, .012, .012);
      const string = bar(item, mat(0xd8d2c0, 0, .8), side * .19, .145, -.13, .38, .004, .004);
      string.rotation.y = -side * .55;
    }
    rod(item, brass, -.05, .32, .165, .006);
    mesh(item, cone, steel, 0, .165, -.34, .014, .045, .014).rotation.x = -Math.PI / 2;
    scope(item, -.2, .05, .22);
    return outer;
  }
  if (spec.kind === "minigun") {
    const spin = group(item, 0, .12, -.55);
    for (let i = 0; i < 6; i++) {
      const angle = i * Math.PI / 3;
      tube(spin, blued, Math.cos(angle) * .045, Math.sin(angle) * .045, 0, .014, .8);
    }
    tube(spin, parkerized, 0, 0, -.25, .075, .03);
    tube(spin, parkerized, 0, 0, .1, .075, .04);
    tube(item, parkerized, 0, .12, -.05, .085, .32);
    bar(item, parkerized, 0, .2, .12, .14, .14, .26);
    pistolGrip(item, polymer);
    bar(item, blued, 0, .3, -.02, .03, .03, .3);
    bar(item, mat(0x4d4a2f, 0, .8), .11, .12, .1, .06, .16, .18);
    return outer;
  }
  const base = spec.base || key;
  const look = spec.look || {};
  if (base === "ar") { arRifle(item, look); return outer; }
  if (base === "smg") { smg(item, look.type); return outer; }
  if (base === "pistol") { pistol(item, look.type); return outer; }
  if (base === "shotgun") { shotgun(item, look.wood); return outer; }
  if (base === "ak" || key === "vss") {
    const wood = { walnut, polymer, plum: plumWood }[look.wood] || walnut;
    const long = look.long || 0;
    // Kalashnikov-pattern rifle: stamped receiver, dust cover, wood furniture, curved magazine.
    slab(item, blued, [[-.13, .055], [.23, .055], [.23, .125], [.2, .14], [-.1, .14], [-.13, .125]], .046);
    rod(item, blued, -.12, .2, .138, .02);
    pistolGrip(item, base === "ak" ? wood : polymer);
    triggerGroup(item, -.005, .055);
    slab(item, blued, [[.2, .14], [.26, .14], [.26, .152], [.2, .148]], .03);
    bar(item, blued, .03, .1, -.05, .006, .012, .1);
    if (base === "ak") {
      slab(item, wood, [[-.13, .125], [-.13, .065], [-.2, .045], [-.5, -.005], [-.53, .0], [-.53, .11], [-.5, .115]], .04);
      const m = look.bigMag ? 1.45 : 1;
      slab(item, blued, [[.07, .055], [.15, .055], [.165 + .015 * m, -.02 * m], [.2 + .03 * m, -.1 * m], [.25 + .06 * (m - 1), -.17 * m], [.18 + .06 * (m - 1), -.2 * m], [.13, -.13 * m], [.095, -.05 * m]], .028);
      slab(item, wood, [[.23, .06], [.46, .06], [.47, .075], [.47, .11], [.23, .115]], .055);
      slab(item, wood, [[.24, .125], [.43, .125], [.43, .15], [.26, .155]], .042);
      rod(item, blued, .43, .52, .14, .011);
      rod(item, blued, .23, .72 + long, .095, .011);
      slab(item, blued, [[.6 + long, .085], [.65 + long, .085], [.643 + long, .155], [.636 + long, .155]], .022);
      rod(item, blued, .7 + long, look.brake ? .79 + long : .76 + long, .095, look.brake ? .019 : .015);
      if (look.dot) { railTeeth(item, -.1, .2, .152); redDot(item, -.06, .155); }
      if (look.bipod) bipod(item, .55 + long, .095);
    } else {
      slab(item, walnut, [[-.13, .125], [-.5, .11], [-.52, .09], [-.52, -.02], [-.48, -.03], [-.13, .06]], .04,
        [[[-.42, .085], [-.2, .1], [-.2, .078], [-.42, .02]]]);
      slab(item, blued, [[.07, .055], [.14, .055], [.15, -.07], [.08, -.075]], .028);
      slab(item, walnut, [[.23, .055], [.38, .055], [.38, .135], [.23, .135]], .07);
      rod(item, parkerized, .23, .64, .095, .03);
      rod(item, blued, .63, .645, .095, .024);
      scope(item, -.08, .16, .2);
    }
    return outer;
  }
  if (base === "sniper") {
    // Bolt-action sniper: one-piece stock, heavy barrel, bolt handle, big scope and bipod.
    const furniture = mat(look.color ?? 0x3d4236, .2, .7);
    if (look.big) {
      // Anti-materiel rifle: thick barrel, box magazine and a big muzzle brake.
      rod(item, blued, .2, 1.05, .13, .021);
      bar(item, blued, 0, .13, -1.07, .055, .04, .09);
      slab(item, blued, [[.02, .06], [.14, .06], [.14, -.09], [.02, -.09]], .04);
      slab(item, blued, [[-.15, .09], [.4, .09], [.4, .17], [-.15, .17]], .062);
    }
    slab(item, furniture, [[-.62, .12], [-.62, -.07], [-.58, -.08], [-.3, .0], [-.12, .0], [-.09, -.09], [-.045, -.1], [-.02, .03], [.05, .045], [.42, .055], [.42, .105], [-.05, .11], [-.25, .115]], .05);
    slab(item, polymer, [[-.635, .12], [-.62, .12], [-.62, -.07], [-.635, -.07]], .052);
    rod(item, blued, -.08, .2, .135, .022);
    rod(item, blued, .2, .88, .13, .013);
    rod(item, blued, .86, .94, .13, .018);
    const handle = bar(item, blued, .045, .13, .03, .05, .01, .01);
    handle.rotation.z = -.5;
    mesh(item, smooth, blued, .07, .115, .03, .014, .014, .014);
    slab(item, blued, [[.0, .055], [.09, .055], [.09, .0], [.0, .0]], .032);
    triggerGroup(item, -.04, .05);
    scope(item, -.1, .2, .21);
    for (const side of [-1, 1]) {
      const leg = bar(item, blued, side * .03, .0, -.36, .01, .22, .01);
      leg.rotation.z = side * .25;
    }
    return outer;
  }
  // AR-pattern rifles: M27 is a full-length rifle, MT-7 a short compact carbine.
  if (key === "m27") {
    armalite(item, tanPolymer, tanPolymer, .52, .75, -.46, .19);
    redDot(item, -.03, .16);
  } else {
    armalite(item, polymer, polymer, .32, .44, -.38, .14);
    redDot(item, -.05, .16);
  }
  return outer;
}

// ---------- A realistic human explorer ----------
const limbCache = new Map();
function limbGeo(top, bottom, length) {
  const key = top + "/" + bottom + "/" + length;
  if (!limbCache.has(key)) limbCache.set(key, new T.CylinderGeometry(top, bottom, length, 20, 1));
  return limbCache.get(key);
}
const lathe = (points, segments = 32) => new T.LatheGeometry(points.map(([x, y]) => new T.Vector2(x, y)), segments);
const torsoGeo = lathe([[.001, 0], [.15, 0], [.165, .08], [.18, .2], [.19, .3], [.2, .36], [.17, .42], [.1, .46], [.05, .47], [.001, .47]]);
const pelvisGeo = lathe([[.001, -.17], [.11, -.165], [.155, -.08], [.155, 0], [.001, .01]]);
const calfGeo = lathe([[.001, -.4], [.042, -.4], [.045, -.3], [.06, -.15], [.064, -.08], [.058, 0], [.001, 0]], 20);
const collarGeo = new T.TorusGeometry(1, .35, 12, 28);
const headGeo = (() => {
  const geometry = new T.SphereGeometry(1, 48, 36);
  const points = geometry.attributes.position;
  const bump = (x, y, cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
  for (let i = 0; i < points.count; i++) {
    let x = points.getX(i);
    const y = points.getY(i);
    let z = points.getZ(i);
    let sx = .8;
    let sz = .92;
    if (y < -.1) {
      sx *= 1 - (-.1 - y) * .45;
      sz *= 1 - (-.1 - y) * .15;
    }
    x *= sx;
    z *= sz;
    if (z < 0) {
      const front = -z;
      z -= .2 * bump(x, y, 0, -.08, .11, .2) * front;
      z -= .06 * bump(x, y, 0, .3, .5, .08) * front;
      z += .09 * (bump(x, y, .3, .13, .14, .09) + bump(x, y, -.3, .13, .14, .09)) * front;
      z -= .05 * bump(x, y, 0, -.62, .25, .12) * front;
      z -= .03 * (bump(x, y, .38, -.1, .15, .15) + bump(x, y, -.38, -.1, .15, .15)) * front;
    }
    points.setXYZ(i, x, y, z);
  }
  geometry.computeVertexNormals();
  return geometry;
})();
const hairCapGeo = new T.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, 1.5);
const hairStrands = paintedTexture(64, 128, (ctx) => {
  const random = seeded(88);
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 64, 128);
  for (let x = 0; x < 64; x++) {
    ctx.fillStyle = "rgba(" + (random() < .5 ? "0,0,0" : "255,255,255") + "," + (.1 + random() * .25) + ")";
    ctx.fillRect(x, 0, 1, 128);
  }
}, 4);
for (const material of Object.values(hair)) {
  material.bumpMap = hairStrands;
  material.bumpScale = 1;
}

// ---------- Realistic human player: a 3D-scanned style soldier made by 3D artists (three.js example model) ----------
let soldierAsset = null;
const heroSize = 1.15; // soldiers stand about 2 meters tall
const soldierTints = { trail: 0xffffff, frost: 0xc9dcff, shadow: 0x6d6b78 };
function soldierAvatar(parent) {
  const person = group(parent);
  const model = SkeletonUtils.clone(soldierAsset.scene);
  person.add(model);
  model.rotation.y = soldierAsset.userData.turn;
  model.scale.setScalar(soldierAsset.userData.fit * heroSize); // everyone is the same big size
  const tint = new T.Color(soldierTints[prefs.outfit] ?? 0xffffff).multiply(new T.Color(characters[prefs.character].tint));
  model.traverse(item => {
    if (!item.isMesh) return;
    item.castShadow = true;
    item.frustumCulled = false;
    item.material = item.material.clone();
    item.material.color.copy(tint);
  });
  person.updateMatrixWorld(true);
  const mixer = new T.AnimationMixer(model);
  const actions = {};
  for (const clip of soldierAsset.animations) actions[clip.name.toLowerCase()] = mixer.clipAction(clip);
  for (const name of ["idle", "walk", "run"]) if (actions[name]) { actions[name].play(); actions[name].setEffectiveWeight(name === "idle" ? 1 : 0); }
  const bone = name => model.getObjectByName("mixamorig" + name);
  const hand = bone("RightHand");
  const holder = group(person);
  const held = weaponModel(holder, prefs.weapon);
  const sword = weapons[prefs.weapon].kind === "sword";
  held.rotation.x = sword ? -1.25 : 0;
  held.position.set(0, sword ? -.05 : -.04, sword ? 0 : -.1);
  dressSoldier(person, bone);
  heroDetails(person, bone);
  const boneScales = []; // same body size for every soldier
  return { boneScales, root: person, legs: [new T.Object3D(), new T.Object3D()], arms: [new T.Object3D(), new T.Object3D()], mixer, actions, hand, holder, soldier: true, walkMix: 0 };
}
const tempVector = new T.Vector3();
function animateSoldier(body, dt, moving, swing = 0) {
  if (!body?.soldier) return;
  body.walkMix += ((moving ? 1 : 0) - body.walkMix) * Math.min(1, dt * 8);
  body.actions.idle?.setEffectiveWeight(1 - body.walkMix);
  (body.actions.run || body.actions.walk)?.setEffectiveWeight(body.walkMix);
  body.mixer.update(dt);
  for (const [b, [x, y, z]] of body.boneScales || []) b.scale.set(x, y, z);
  body.root.updateMatrixWorld(true);
  body.hand.getWorldPosition(tempVector);
  body.root.worldToLocal(tempVector);
  body.holder.position.copy(tempVector);
  body.holder.rotation.set(-swing * 1.3, 0, 0);
}
// Armor pieces follow the soldier's bones.
function boneSegment(person, bone, from, to, top, bottom, material) {
  const a = bone(from), b = bone(to);
  if (!a || !b) return;
  const start = a.getWorldPosition(new T.Vector3()), end = b.getWorldPosition(new T.Vector3());
  const length = start.distanceTo(end);
  // add-ons grow with the soldier (heroSize), so they sit on top of the body, not inside it
  const piece = new T.Mesh(limbGeo(top * heroSize, bottom * heroSize, 1), material);
  piece.castShadow = true;
  person.add(piece);
  piece.position.copy(person.worldToLocal(start.clone().lerp(end, .5)));
  const direction = person.worldToLocal(end.clone()).sub(person.worldToLocal(start.clone())).normalize();
  piece.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), direction);
  piece.scale.y = length / person.getWorldScale(new T.Vector3()).y;
  a.attach(piece);
  return piece;
}
function boneBlob(person, bone, name, geometry, material, sx, sy, sz, dy = 0, dz = 0, dx = 0) {
  const a = bone(name);
  if (!a) return;
  const at = person.worldToLocal(a.getWorldPosition(new T.Vector3()));
  const k = heroSize; // add-ons grow with the soldier, so they sit on top of the body, not inside it
  const piece = mesh(person, geometry, material, at.x + dx * k, at.y + dy * k, at.z + dz * k, sx * k, sy * k, sz * k);
  piece.castShadow = true;
  a.attach(piece);
  return piece;
}
function wearGear(person, bone) {
  const piece = slot => gearItems[prefs.gear[slot]];
  const vest = piece("vest"), helmet = piece("helmet"), boots = piece("boots"), socks = piece("socks");
  if (vest) {
    const cloth = new T.MeshStandardMaterial({ color: vest.color, map: fabricTexture(), roughness: .85 });
    boneSegment(person, bone, "Spine", "Neck", .175, .165, cloth)?.scale.set(1.12, 1, .78);
    for (const x of [-.07, 0, .07]) boneBlob(person, bone, "Spine1", roundBox(), cloth, .028, .05, .022, -.03, -.16, x);
    if (prefs.gear.vest !== "lightVest") {
      // hard armor plates front and back
      boneBlob(person, bone, "Spine2", roundBox(), cloth, .14, .15, .025, -.03, -.13);
      boneBlob(person, bone, "Spine2", roundBox(), cloth, .14, .15, .025, -.03, .12);
    }
  }
  if (helmet) {
    const shell = new T.MeshStandardMaterial({ color: helmet.color, map: fabricTexture(), roughness: .8, metalness: .1 });
    boneBlob(person, bone, "Head", hairCapGeo, shell, .135, .155, .145, .03, .0)?.rotation.set(-.2, 0, 0);
    if (prefs.gear.helmet === "combatHelmet") {
      // night vision goggles flipped up on the front
      const nvg = new T.MeshStandardMaterial({ color: 0x15171a, metalness: .5, roughness: .35 });
      boneBlob(person, bone, "Head", roundBox(), nvg, .04, .02, .03, .13, -.13);
      for (const x of [-.03, .03]) boneBlob(person, bone, "Head", roundCyl, nvg, .018, .05, .018, .13, -.17, x)?.rotation.set(Math.PI / 2, 0, 0);
    }
  }
  for (const side of ["Left", "Right"]) {
    if (boots) {
      const leather2 = new T.MeshStandardMaterial({ color: boots.color, roughness: .7, metalness: prefs.gear.boots === "armoredBoots" ? .7 : 0 });
      boneBlob(person, bone, side + "Foot", smooth, leather2, .065, .07, .1, -.02, -.02);
      boneSegment(person, bone, side + "Leg", side + "Foot", .062, .058, leather2)?.scale.set(1, .35, 1);
    }
    if (socks) {
      const pad = new T.MeshStandardMaterial({ color: socks.color, roughness: .6 });
      if (prefs.gear.socks === "kneePads") {
        boneBlob(person, bone, side + "Leg", smooth, pad, .07, .075, .06, 0, -.05);
        boneBlob(person, bone, side + "ForeArm", smooth, pad, .055, .05, .055, 0, .03);
      } else {
        boneBlob(person, bone, side + "Hand", smooth, pad, .055, .05, .06);
        boneBlob(person, bone, side + "Hand", roundBox(), new T.MeshStandardMaterial({ color: 0x111111, roughness: .4 }), .04, .012, .02, .02, -.03);
      }
    }
  }
}
// Each hero has his own body shape and his own kit.
const torusGeo = () => new T.TorusGeometry(1, .35, 10, 24);
const roundBox = () => new T.BoxGeometry(2, 2, 2, 2, 2, 2);
function customDetails(person, bone) {
  const c = prefs.custom;
  const cloth = color => new T.MeshStandardMaterial({ color, map: fabricTexture(), roughness: .95 });
  const webbing = cloth(0x3b3a2c);
  const blackMetal = new T.MeshStandardMaterial({ color: 0x1b1c1e, metalness: .6, roughness: .45 });
  const brassMat = new T.MeshStandardMaterial({ color: 0xb08a3a, metalness: .9, roughness: .3 });
  const gear = cloth(new T.Color(outfits[prefs.outfit].cloth).multiplyScalar(.75).getHex());
  // Hats
  if (c.hat === "beret") boneBlob(person, bone, "Head", smooth, cloth(0x8a1a1a), .155, .05, .155, .24, .02)?.rotation.set(0, 0, -.22);
  if (c.hat === "cap") {
    const cap = cloth(0x1d1f22);
    boneBlob(person, bone, "Head", hairCapGeo, cap, .155, .12, .16, .15, .01)?.rotation.set(-.1, 0, 0);
    boneBlob(person, bone, "Head", roundCyl, cap, .1, .008, .08, .19, -.18);
  }
  if (c.hat === "jungle") {
    const hat = cloth(0x4a5236);
    boneBlob(person, bone, "Head", roundCyl, hat, .25, .012, .25, .16, 0);
    boneBlob(person, bone, "Head", roundCyl, hat, .155, .1, .155, .21, 0);
  }
  if (c.hat === "beanie") boneBlob(person, bone, "Head", hairCapGeo, new T.MeshStandardMaterial({ color: 0x3a3d40, roughness: 1, bumpMap: hairStrands, bumpScale: 1 }), .165, .16, .17, .11, .01)?.rotation.set(-.12, 0, 0);
  if (c.hat === "hood") {
    boneBlob(person, bone, "Head", torusGeo(), new T.MeshStandardMaterial({ color: 0xd9cdb8, roughness: 1, bumpMap: hairStrands, bumpScale: 2 }), .115, .13, .05, .17, -.15);
    boneBlob(person, bone, "Head", hairCapGeo, gear, .17, .17, .18, .1, .02);
  }
  // Face
  if (c.face === "scarf") boneBlob(person, bone, "Head", smooth, cloth(0x6b5a45), .15, .08, .14, -.01, -.05);
  if (c.face === "mask") boneBlob(person, bone, "Head", smooth, cloth(0x141518), .15, .1, .145, .12, -.04);
  if (c.face === "gasmask") {
    const rubber = new T.MeshStandardMaterial({ color: 0x151515, roughness: .55 });
    boneBlob(person, bone, "Head", smooth, rubber, .11, .1, .08, .13, -.12);
    for (const x of [-.04, .04]) boneBlob(person, bone, "Head", roundCyl, new T.MeshStandardMaterial({ color: 0x2a3a40, metalness: .8, roughness: .1 }), .028, .006, .028, .18, -.195, x)?.rotation.set(Math.PI / 2, 0, 0);
    for (const x of [-1, 1]) boneBlob(person, bone, "Head", roundCyl, rubber, .03, .045, .03, .08, -.18, x * .06)?.rotation.set(Math.PI / 2 - .4, 0, x * .5);
  }
  // Eyes
  if (c.eyes === "night") {
    const red = new T.MeshBasicMaterial({ color: 0xff2a2a, toneMapped: false });
    boneBlob(person, bone, "Head", roundBox(), blackMetal, .075, .02, .03, .19, -.18);
    for (const x of [-.035, .035]) boneBlob(person, bone, "Head", roundCyl, red, .016, .014, .016, .19, -.21, x)?.rotation.set(Math.PI / 2, 0, 0);
  }
  if (c.eyes === "ski") boneBlob(person, bone, "Head", roundBox(), new T.MeshStandardMaterial({ color: 0xff8a20, metalness: .7, roughness: .05, emissive: 0x401800 }), .1, .028, .02, .19, -.185);
  if (c.eyes === "shades") {
    const lens = new T.MeshStandardMaterial({ color: 0x0a0a0c, metalness: .9, roughness: .05 });
    for (const x of [-.045, .045]) boneBlob(person, bone, "Head", roundBox(), lens, .035, .018, .008, .19, -.185, x);
    boneBlob(person, bone, "Head", roundBox(), blackMetal, .13, .005, .005, .2, -.187);
  }
  // Back
  if (c.back === "pack") {
    boneBlob(person, bone, "Spine2", smooth, gear, .13, .17, .075, -.08, .14);
    boneBlob(person, bone, "Spine2", roundCyl, cloth(0x2f4a3a), .045, .26, .045, .11, .15)?.rotation.set(0, 0, Math.PI / 2);
  }
  if (c.back === "radio") {
    boneBlob(person, bone, "Spine2", roundBox(), gear, .12, .15, .07, -.06, .15);
    boneBlob(person, bone, "Spine2", roundBox(), blackMetal, .08, .04, .02, .04, .23);
    boneBlob(person, bone, "Spine2", capsuleGeo(.005, .9), blackMetal, 1, 1, 1, .45, .2, .08);
  }
  if (c.back === "cape") {
    const shoulders = bone("Spine2");
    if (shoulders) {
      const at = person.worldToLocal(shoulders.getWorldPosition(new T.Vector3()));
      const cape = new T.Mesh(new T.CylinderGeometry(.17, .24, .72, 24, 6, true, -Math.PI * .42, Math.PI * .84), new T.MeshStandardMaterial({ color: 0x1e2329, map: fabricTexture(), roughness: .95, side: T.DoubleSide }));
      cape.position.set(at.x, at.y - .3 * heroSize, at.z - .02 * heroSize);
      cape.scale.setScalar(heroSize);
      cape.castShadow = true;
      person.add(cape);
      shoulders.attach(cape);
    }
  }
  // Chest
  if (c.chest === "rig") {
    boneSegment(person, bone, "Spine1", "Neck", .17, .16, webbing)?.scale.set(1.18, .8, .8);
    for (const x of [-.09, -.03, .03, .09]) boneBlob(person, bone, "Spine1", roundCyl, gear, .028, .06, .022, .02, -.15, x);
  }
  if (c.chest === "bullets") {
    const belt = boneSegment(person, bone, "LeftShoulder", "RightUpLeg", .02, .02, webbing);
    if (belt) belt.scale.x = belt.scale.z = 1.3;
    for (let i = 0; i < 7; i++) boneBlob(person, bone, "Spine1", capsuleGeo(.007, .035), brassMat, 1, 1, 1, .12 - i * .045, -.14, -.09 + i * .03);
  }
  if (c.chest === "knife") {
    boneSegment(person, bone, "Spine1", "Neck", .17, .16, cloth(0x141518))?.scale.set(1.16, .8, .8);
    const knife = boneBlob(person, bone, "Spine2", roundBox(), blackMetal, .012, .07, .012, -.02, -.15, -.06);
    if (knife) knife.rotation.z = .5;
  }
}
function heroDetails(person, bone) {
  if (prefs.character === "custom") { customDetails(person, bone); return; }
  const webbing = new T.MeshStandardMaterial({ color: 0x3b3a2c, map: fabricTexture(), roughness: .9 });
  const brassMat = new T.MeshStandardMaterial({ color: 0xb08a3a, metalness: .9, roughness: .3 });
  const blackMetal = new T.MeshStandardMaterial({ color: 0x1b1c1e, metalness: .6, roughness: .45 });
  const spine = bone("Spine2");
  if (prefs.character === "amin") {
    const tan = new T.MeshStandardMaterial({ color: 0x8a7350, map: fabricTexture(), roughness: .95 });
    const scarf = new T.MeshStandardMaterial({ color: 0x6b5a45, map: fabricTexture(), roughness: 1 });
    // chest rig with four magazine pouches
    boneSegment(person, bone, "Spine1", "Neck", .17, .16, webbing)?.scale.set(1.18, .8, .8);
    for (const x of [-.09, -.03, .03, .09]) boneBlob(person, bone, "Spine1", roundCyl, tan, .028, .06, .022, .02, -.15, x);
    // shemagh scarf around the neck
    boneBlob(person, bone, "Neck", torusGeo(), scarf, .09, .09, .07, -.03, 0)?.rotation.set(Math.PI / 2, 0, 0);
    boneBlob(person, bone, "Spine2", smooth, scarf, .06, .09, .03, .1, .1);
    // huge backpack with a rolled sleeping mat on top
    boneBlob(person, bone, "Spine2", smooth, tan, .13, .17, .075, -.08, .14);
    boneBlob(person, bone, "Spine1", smooth, webbing, .1, .06, .05, -.1, .17);
    boneBlob(person, bone, "Spine2", roundCyl, new T.MeshStandardMaterial({ color: 0x2f4a3a, roughness: .8 }), .045, .26, .045, .11, .15)?.rotation.set(0, 0, Math.PI / 2);
        // elbow and knee pads, big gloves, wrist watch
    for (const side of ["Left", "Right"]) {
      boneBlob(person, bone, side + "ForeArm", smooth, blackMetal, .05, .045, .05, 0, .02);
      boneBlob(person, bone, side + "Leg", smooth, blackMetal, .065, .07, .06, 0, -.04);
      boneBlob(person, bone, side + "Hand", smooth, webbing, .05, .045, .055);
    }
    boneBlob(person, bone, "LeftHand", roundCyl, brassMat, .035, .012, .035, .06, 0);
    // black gas mask with two filters and round glass eyes
    const rubber = new T.MeshStandardMaterial({ color: 0x151515, roughness: .55 });
    const glass = new T.MeshStandardMaterial({ color: 0x0b1a14, metalness: .6, roughness: .05, emissive: 0x08261a });
    boneBlob(person, bone, "Head", smooth, rubber, .1, .1, .085, .0, -.05);
    for (const x of [-1, 1]) {
      boneBlob(person, bone, "Head", roundCyl, glass, .03, .012, .03, .04, -.13, x * .04)?.rotation.set(Math.PI / 2, 0, 0);
      boneBlob(person, bone, "Head", roundCyl, rubber, .035, .05, .035, -.06, -.12, x * .065)?.rotation.set(Math.PI / 2 - .4, 0, x * .5);
    }
  } else if (prefs.character === "ethan") {
    const black = new T.MeshStandardMaterial({ color: 0x141518, map: fabricTexture(), roughness: .9 });
    const redLens = new T.MeshBasicMaterial({ color: 0xff2a2a, toneMapped: false });
    // balaclava face mask, headset and red night goggles
    boneBlob(person, bone, "Head", smooth, black, .105, .11, .1, -.02, -.03);
    boneBlob(person, bone, "Head", roundBox(), blackMetal, .06, .016, .03, .05, -.12);
    for (const x of [-.03, .03]) boneBlob(person, bone, "Head", roundCyl, redLens, .016, .012, .016, .05, -.15, x)?.rotation.set(Math.PI / 2, 0, 0);
    for (const x of [-1, 1]) boneBlob(person, bone, "Head", roundCyl, blackMetal, .04, .02, .04, .0, 0, x * .11)?.rotation.set(0, 0, Math.PI / 2);
    boneBlob(person, bone, "Head", capsuleGeo(.004, .07), blackMetal, 1, 1, 1, -.04, -.1, -.08)?.rotation.set(1.3, 0, .4);
    // black plate carrier with a knife on the chest
    boneSegment(person, bone, "Spine1", "Neck", .17, .16, black)?.scale.set(1.16, .8, .8);
    const knife = boneBlob(person, bone, "Spine2", roundBox(), blackMetal, .012, .07, .012, -.02, -.15, -.06);
    if (knife) knife.rotation.z = .5;
    for (const side of ["Left", "Right"]) boneBlob(person, bone, side + "Hand", smooth, black, .052, .046, .058);
  } else if (prefs.character === "kai") {
    const fur = new T.MeshStandardMaterial({ color: 0xd9cdb8, roughness: 1, bumpMap: hairStrands, bumpScale: 2 });
    const snow = new T.MeshStandardMaterial({ color: 0xf2f4f6, map: fabricTexture(), roughness: .95 });
    // puffy parka with a big fur hood
    boneSegment(person, bone, "Hips", "Neck", .2, .19, snow)?.scale.set(1.15, 1, .85);
    boneBlob(person, bone, "Head", torusGeo(), fur, .13, .15, .1, .0, .01);
    boneBlob(person, bone, "Head", hairCapGeo, snow, .15, .17, .16, .0, .05)?.rotation.set(.6, 0, 0);
    // orange ski goggles
    boneBlob(person, bone, "Head", roundBox(), new T.MeshStandardMaterial({ color: 0xff8a20, metalness: .7, roughness: .05, emissive: 0x401800 }), .075, .025, .02, .04, -.13);
    // ice axe on the back
    const axe = boneBlob(person, bone, "Spine2", roundCyl, blackMetal, .012, .3, .012, -.05, .16);
    if (axe) axe.rotation.z = .6;
    for (const side of ["Left", "Right"]) boneBlob(person, bone, side + "Hand", smooth, snow, .06, .055, .065);
  } else if (prefs.character === "leo") {
    const camo = new T.MeshStandardMaterial({ color: 0x4f5a2e, map: fabricTexture(), roughness: .9 });
    // red beret
    boneBlob(person, bone, "Head", smooth, new T.MeshStandardMaterial({ color: 0x8a1a1a, map: fabricTexture(), roughness: 1 }), .13, .045, .13, .14, .01)?.rotation.set(0, 0, -.25);
    // big radio backpack with a tall whip antenna
    boneBlob(person, bone, "Spine2", roundBox(), camo, .12, .15, .07, -.06, .15);
    boneBlob(person, bone, "Spine2", roundBox(), blackMetal, .08, .04, .02, .04, .23);
    boneBlob(person, bone, "Spine2", capsuleGeo(.005, .9), blackMetal, 1, 1, 1, .45, .2, .08);
    // bandolier and binoculars
    const belt = boneSegment(person, bone, "RightShoulder", "LeftUpLeg", .02, .02, webbing);
    if (belt) belt.scale.x = belt.scale.z = 1.3;
    for (const x of [-.025, .025]) boneBlob(person, bone, "Spine1", roundCyl, blackMetal, .018, .04, .018, .05, -.15, x)?.rotation.set(Math.PI / 2, 0, 0);
  } else {
    const cloak = new T.MeshStandardMaterial({ color: 0x1e2329, map: fabricTexture(), roughness: .95, side: T.DoubleSide });
    // hooded cloak hanging down the back
    const shoulders = bone("Spine2");
    if (shoulders) {
      const at = person.worldToLocal(shoulders.getWorldPosition(new T.Vector3()));
      const cape = new T.Mesh(new T.CylinderGeometry(.17, .24, .72, 24, 6, true, -Math.PI * .42, Math.PI * .84), cloak);
      cape.position.set(at.x, at.y - .3 * heroSize, at.z - .02 * heroSize);
      cape.scale.setScalar(heroSize);
      cape.castShadow = true;
      person.add(cape);
      shoulders.attach(cape);
    }
    // face scarf (no hat)
    boneBlob(person, bone, "Head", smooth, new T.MeshStandardMaterial({ color: 0x23282e, map: fabricTexture(), roughness: 1 }), .11, .07, .1, -.07, -.03);
    // goggles on the forehead
    for (const x of [-.04, .04]) boneBlob(person, bone, "Head", roundCyl, new T.MeshStandardMaterial({ color: 0x223040, metalness: .5, roughness: .1, emissive: 0x0a1a28 }), .03, .02, .03, .09, -.1, x)?.rotation.set(Math.PI / 2, 0, 0);
    // bullet belt across the chest
    const belt = boneSegment(person, bone, "LeftShoulder", "RightUpLeg", .02, .02, webbing);
    if (belt) belt.scale.x = belt.scale.z = 1.3;
    for (let i = 0; i < 7; i++) boneBlob(person, bone, "Spine1", capsuleGeo(.007, .035), brassMat, 1, 1, 1, .12 - i * .045, -.14, -.09 + i * .03);
    // thigh holster and a radio with an antenna
    boneBlob(person, bone, "RightUpLeg", roundBox(), blackMetal, .05, .1, .04, -.12, 0, -.08);
    boneBlob(person, bone, "LeftShoulder", roundBox(), blackMetal, .04, .06, .03, -.02, .08);
    boneBlob(person, bone, "LeftShoulder", capsuleGeo(.004, .25), blackMetal, 1, 1, 1, .15, .1);
  }
}
function dressSoldier(person, bone) {
  wearGear(person, bone);
  const key = prefs.armor;
  if (key === "none" || !armorLooks[key]) return;
  const body = armorLooks[key].body;
  const metal = key !== "leather";
  boneSegment(person, bone, "Hips", "Neck", .19, .16, body)?.scale.set(1.1, 1, .7);
  for (const side of ["Left", "Right"]) {
    boneBlob(person, bone, side + "Arm", smooth, body, .1, .075, .1, .02);
    boneSegment(person, bone, side + "ForeArm", side + "Hand", .05, .043, body);
    if (key !== "chain") boneSegment(person, bone, side + "Leg", side + "Foot", .066, .052, body);
    if (key === "plate" || key === "crystal") boneSegment(person, bone, side + "UpLeg", side + "Leg", .09, .07, body);
    if (key === "crystal") {
      boneSegment(person, bone, side + "Arm", side + "ForeArm", .085, .07, body);
      boneBlob(person, bone, side + "Arm", smooth, body, .13, .1, .13, .03);
    }
    if (false) {
      for (let i = 0; i < 3; i++) {
        const shard = boneBlob(person, bone, side + "Arm", cone, crystalGlow, .02, .1 - i * .02, .02, .1 + i * .02, -.03 + i * .04);
        if (shard) shard.rotation.z = (side === "Left" ? 1 : -1) * (.4 + i * .25);
      }
    }
  }
  if (metal) boneBlob(person, bone, "Head", hairCapGeo, body, .125, .15, .135, .02, .0)?.rotation.set(-.25, 0, 0);
  if (key === "crystal") {
    // big bomb-suit neck guard and a clear face shield
    boneBlob(person, bone, "Neck", torusGeo(), body, .13, .13, .1, -.02)?.rotation.set(Math.PI / 2, 0, 0);
    boneBlob(person, bone, "Head", smooth, new T.MeshPhysicalMaterial({ color: 0x9ab0b8, transmission: .6, transparent: true, opacity: .45, roughness: .05 }), .12, .1, .05, .0, -.12);
  }
}
function loadSoldier() {
  try {
    const bytes = Uint8Array.from(atob(SOLDIER_GLB), c => c.charCodeAt(0));
    new GLTFLoaderModule.GLTFLoader().parse(bytes.buffer, "", gltf => {
      const box = new T.Box3().setFromObject(gltf.scene);
      gltf.userData.fit = 1.8 / Math.max(.01, box.max.y - box.min.y);
      gltf.userData.turn = 0;
      soldierAsset = gltf;
      updateGear();
      if (phase !== "lobby" && player) {
        player.root.removeFromParent();
        player = avatar(world);
        buddy?.body.root.removeFromParent();
        buddy?.line.removeFromParent();
        makeBuddy();
        updateCamera();
      }
    }, error => console.warn("Soldier model failed", error));
  } catch (error) {
    console.warn("Soldier model failed", error);
  }
}
function avatar(parent) {
  if (soldierAsset) return soldierAvatar(parent);
  const identity = characters[prefs.character];
  const [jacket, trim] = garments[prefs.outfit];
  const person = group(parent);
  const face = skin[prefs.character];
  const headHair = hair[prefs.character];
  mesh(person, pelvisGeo, pants, 0, .98, 0, 1.12, 1, .82);
  mesh(person, torsoGeo, jacket, 0, .98, 0, 1.15, 1, .74);
  mesh(person, roundCyl, leather, 0, 1.0, 0, .19, .045, .135);
  bar(person, brass, 0, 1.0, -.137, .045, .035, .01);
  bar(person, trim, 0, 1.2, -.136, .01, .4, .008);
  for (const side of [-1, 1]) {
    bar(person, trim, side * .09, 1.1, -.128, .08, .07, .01);
    bar(person, leather, side * .1, 1.26, -.137, .028, .36, .01);
  }
  mesh(person, collarGeo, trim, 0, 1.45, 0, .075, .075, .09).rotation.x = Math.PI / 2;
  mesh(person, capsuleGeo(.1, .2), brown, 0, 1.22, .17, 1.15, 1, .6);
  mesh(person, smooth, leather, 0, 1.37, .17, .11, .05, .07);
  bar(person, leather, 0, 1.18, .232, .12, .1, .01);
  mesh(person, limbGeo(.048, .056, .1), face, 0, 1.51, -.005);
  const head = group(person, 0, 1.655, -.01);
  mesh(head, headGeo, face, 0, 0, 0, .105, .13, .115);
  for (const side of [-1, 1]) {
    mesh(head, smooth, face, side * .086, -.005, .005, .014, .028, .018);
    mesh(head, smooth, eyeWhite, side * .033, .017, -.087, .013, .011, .01);
    mesh(head, smooth, iris, side * .033, .017, -.096, .0065, .0065, .003);
    mesh(head, smooth, face, side * .033, .025, -.088, .015, .007, .011);
    bar(head, headHair, side * .035, .036, -.1, .028, .006, .008, -side * .12);
  }
  mesh(head, smooth, lips, 0, -.047, -.097, .022, .006, .008);
  mesh(head, hairCapGeo, headHair, 0, .005, .004, .112, .138, .123).rotation.x = .45;
  mesh(head, smooth, headHair, 0, -.035, .035, .098, .1, .095);
  const legs = [];
  const arms = [];
  for (const side of [-1, 1]) {
    const hip = group(person, side * .09, .93, 0);
    legs.push(hip);
    mesh(hip, limbGeo(.085, .062, .42), pants, 0, -.21, 0);
    mesh(hip, smooth, pants, 0, -.43, -.005, .063, .06, .065);
    mesh(hip, calfGeo, pants, 0, -.43, .005);
    mesh(hip, smooth, boots, 0, -.84, -.01, .062, .07, .07);
    mesh(hip, smooth, boots, 0, -.885, -.05, .058, .04, .12);
    bar(hip, sole, 0, -.915, -.045, .12, .02, .25);
    for (let i = 0; i < 3; i++) bar(hip, mat(0x9a8a70, 0, .9), 0, -.8 + i * .022, -.066, .05, .004, .004);
    const shoulder = group(person, side * .215, 1.385, 0);
    shoulder.rotation.z = side * .08;
    arms.push(shoulder);
    mesh(shoulder, smooth, jacket, -side * .015, -.02, 0, .066, .06, .068);
    mesh(shoulder, limbGeo(.064, .05, .25), jacket, 0, -.14, 0);
    mesh(shoulder, smooth, jacket, 0, -.27, 0, .05, .05, .05);
    mesh(shoulder, limbGeo(.05, .04, .2), jacket, 0, -.37, -.005);
    mesh(shoulder, roundCyl, trim, 0, -.46, -.005, .043, .03, .043);
    mesh(shoulder, smooth, leather, 0, -.51, -.01, .032, .048, .02);
    for (let f = 0; f < 4; f++) mesh(shoulder, capsuleGeo(.009, .045), leather, -.02 + f * .013, -.565, -.012).rotation.x = .25;
    mesh(shoulder, capsuleGeo(.01, .035), leather, 0, -.5, -.035).rotation.x = -.8;
  }
  const held = weaponModel(arms[1], prefs.weapon);
  held.position.set(0, -.52, -.03);
  held.rotation.x = weapons[prefs.weapon].kind === "sword" ? -1.2 : -.22;
  dressArmor(person, head, legs, arms);
  person.scale.setScalar(identity.stature);
  person.traverse(item => { if (item.isMesh) item.castShadow = true; });
  return { root: person, legs, arms };
}

function sidekickBody(parent, key) {
  const saved = { character: prefs.character, weapon: prefs.weapon, gear: prefs.gear, armor: prefs.armor };
  Object.assign(prefs, { character: key, weapon: sidekicks[key].weapon, gear: {}, armor: "none" });
  try { return avatar(parent); } finally { Object.assign(prefs, saved); }
}
let buddy = null, buddyDisplay = null;
function makeBuddy() {
  buddy = null;
  if (!Object.hasOwn(sidekicks, prefs.sidekick)) return;
  const body = sidekickBody(world, prefs.sidekick);
  // start just behind you, in a spot that isn't inside a wall
  let x = position.x, z = position.z;
  for (const back of [3.5, 3, 2.5, 2, 1.5, 0]) {
    const tx = position.x + Math.sin(yaw) * back, tz = position.z + Math.cos(yaw) * back;
    if (canStand(tx, tz, .3)) { x = tx; z = tz; break; }
  }
  body.root.position.set(x, 0, z);
  const flash = new T.PointLight(0xffb060, 0, 6);
  body.root.add(flash);
  flash.position.set(0, 1.5, -.7);
  const line = new T.Mesh(new T.CylinderGeometry(.012, .012, 1, 5), new T.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: .7 }));
  line.visible = false;
  world.add(line);
  buddy = { key: prefs.sidekick, body, flash, line, reload: 1.5, facing: yaw, shots: 0 };
}
// The sidekick walks behind you and shoots monsters it can see.
function updateBuddy(dt) {
  if (!buddy) return;
  const root = buddy.body.root;
  // stay a few steps back and a little to the side, never right on top of you
  let spot = null;
  for (const [back, side] of [[3.5, 1.6], [3.5, 0], [3.5, -1.6], [2.8, 0], [2.2, 0]]) {
    const x = position.x + Math.sin(yaw) * back + Math.cos(yaw) * side, z = position.z + Math.cos(yaw) * back - Math.sin(yaw) * side;
    if (canStand(x, z, .3) && clearLine(position.x, position.z, x, z)) { spot = { x, z }; break; }
  }
  const fromYou = Math.hypot(root.position.x - position.x, root.position.z - position.z);
  // in a tight tunnel: just hang back where you are, unless you walk away
  if (!spot) {
    const ax = fromYou > .01 ? (root.position.x - position.x) / fromYou : Math.sin(yaw), az = fromYou > .01 ? (root.position.z - position.z) / fromYou : Math.cos(yaw);
    spot = { x: position.x + ax * 2.5, z: position.z + az * 2.5 };
  }
  const dx = spot.x - root.position.x, dz = spot.z - root.position.z, far = Math.hypot(dx, dz);
  let moving = false;
  if (fromYou > 14 || !clearLine(root.position.x, root.position.z, position.x, position.z) && fromYou > 6) {
    // lost behind a wall: catch up
    if (canStand(spot.x, spot.z, .3)) root.position.set(spot.x, 0, spot.z);
    else root.position.set(position.x, 0, position.z);
  } else if (far > .6) {
    const speed = Math.min(far * 3, 6.5) * dt;
    const nx = root.position.x + dx / far * speed, nz = root.position.z + dz / far * speed;
    if (canStand(nx, root.position.z, .26)) root.position.x = nx;
    if (canStand(root.position.x, nz, .26)) root.position.z = nz;
    moving = true;
    buddy.facing = Math.atan2(-dx, -dz);
  }
  // pick a target: a nearby little monster first, then the boss
  const me = root.position;
  let target = null, isMinion = null;
  for (const minion of enemy.minionList || []) {
    if (!minion.alive || !minion.body.visible) continue;
    const p = minion.body.getWorldPosition(tempVector);
    if (Math.hypot(p.x - me.x, p.z - me.z) < 10 && clearLine(me.x, me.z, p.x, p.z)) { target = p.clone(); isMinion = minion; break; }
  }
  const boss = enemy.root.position;
  if (!target && enemy.hp > 0 && !enemy.dormant && Math.hypot(boss.x - me.x, boss.z - me.z) < 15 && clearLine(me.x, me.z, boss.x, boss.z)) target = boss.clone();
  if (target) buddy.facing = Math.atan2(me.x - target.x, me.z - target.z);
  let turn = buddy.facing - root.rotation.y;
  turn = Math.atan2(Math.sin(turn), Math.cos(turn));
  root.rotation.y += turn * Math.min(1, dt * 8);
  buddy.reload -= dt;
  buddy.flash.intensity = Math.max(0, buddy.flash.intensity - dt * 120);
  buddy.lineTime = Math.max(0, (buddy.lineTime || 0) - dt);
  buddy.line.visible = buddy.lineTime > 0;
  animateSoldier(buddy.body, dt, moving);
  if (!target || buddy.reload > 0 || Math.abs(turn) > .5) return;
  // fire!
  const kit = sidekicks[buddy.key];
  buddy.reload = kit.every * (.85 + Math.random() * .3);
  buddy.shots++;
  buddy.flash.intensity = 30;
  const from = new T.Vector3(me.x, 1.45, me.z), to = new T.Vector3(target.x, isMinion ? .5 : 1.6, target.z);
  buddy.line.position.copy(from).lerp(to, .5);
  buddy.line.quaternion.setFromUnitVectors(upAxis, to.clone().sub(from).normalize());
  buddy.line.scale.y = from.distanceTo(to);
  buddy.lineTime = .06;
  gunSound(weapons[kit.weapon]);
  if (isMinion) { killMinion(isMinion); return; }
  if (enemy.hp <= kit.damage) { hurtBoss(kit.damage); return; }
  enemy.hp -= kit.damage;
  updateHud();
}

const world = group(scene);
const stage = group(scene);
const lobbyPhoto = document.body.classList.contains("expedition");
const caveBackground = new T.Color(0x151718);
let display;
let player;
let hands;
let heldWeapon;
let reloadMag;
let map;
let gate;
let treasure;
let enemy;
let crystals = [];
let embers = [];
let phase = "lobby";
let helpClock = 0; // seconds played in this level; the help text hides after 20
let current = 0;
let selected = 0;
let collected = 0;
let health = 5;
const maxHealth = () => 5; // everyone has 5 hearts
// Armor points: armor and gear soak up hits before your hearts do.
const maxArmor = () => armors[prefs.armor].bonus + Object.values(prefs.gear).reduce((sum, key) => sum + (gearItems[key]?.bonus || 0), 0);
let armor = 0;
let openedSecret = false;
let foundTreasure = false;
let yaw = 0;
let pitch = -.02;
let zoom = 2.5;
let wardrobeZoom = 4.1;
let wardrobeAngle = .22;
let lastTime = 0;
let time = 0;
let attackTime = -Infinity;
let snapReady = true;
let attackHeld = false;
let resultNext = 0;
let resultMode = "play";
const input = new Set();
const position = new T.Vector3();
const look = new T.Vector3();
const headForward = new T.Vector3();
const aimOrigin = new T.Vector3();
const aimDirection = new T.Vector3();
const temp = new T.Vector3();
const weaponTint = shine(0xffce86);
const treasureTint = shine(0xefc77d);
const eye = shine(0xff6d40);
const warningEye = shine(0xffcb80);
const monsterSkins = [
  [0x875c4b, 0x605b5c], [0x565c6f, 0x696575],
  [0x5d6575, 0x545080], [0x813d36, 0x624748]
].map(colors => colors.map(color => new T.MeshStandardMaterial({ color, map: rockTexture, roughness: .94 })));
const diamondMats = levels.map(level => [
  new T.MeshPhysicalMaterial({ color: level.tint, metalness: .45, roughness: .12, clearcoat: 1, emissive: level.tint, emissiveIntensity: .42, flatShading: true }),
  new T.MeshBasicMaterial({ color: level.tint, transparent: true, opacity: .33, blending: T.AdditiveBlending, depthWrite: false, wireframe: true }),
  new T.MeshBasicMaterial({ color: 0xd7fff8, transparent: true, opacity: .36, blending: T.AdditiveBlending, depthWrite: false })
]);

function at(x, row) { return [x * cell, row * cell]; }
const explored = new Set();
let lastMapView = "";
const miniMap = $("miniMap");
const mapInk = miniMap.getContext("2d");
function drawMiniMap() {
  const px = position.x / cell;
  const pz = position.z / cell;
  const gateOpen = collected === crystals.length && !enemy.hp;
  const signature = [px.toFixed(1), pz.toFixed(1), yaw.toFixed(1), collected, enemy.hp, openedSecret].join("/");
  if (signature === lastMapView) return;
  lastMapView = signature;
  const size = 10;
  miniMap.width = map[0].length * size;
  miniMap.height = map.length * size;
  mapInk.fillStyle = "#101513";
  mapInk.fillRect(0, 0, miniMap.width, miniMap.height);
  map.forEach((line, z) => line.forEach((tile, x) => {
    const key = z * map[0].length + x;
    if (Math.hypot(px - x, pz - z) <= 2.9 && clearLine(position.x, position.z, x * cell, z * cell)) {
      explored.add(key);
    }
    if (!explored.has(key) || tile === "S") return;
    mapInk.fillStyle = tile === "#" ? "#292f2b" : tile === "E" ? "#aa8756" : "#637267";
    mapInk.fillRect(x * size + 1, z * size + 1, size - 1, size - 1);
  }));
  for (const diamond of crystals) {
    const x = Math.round(diamond.root.position.x / cell);
    const z = Math.round(diamond.root.position.z / cell);
    if (!diamond.taken && explored.has(z * map[0].length + x)) {
      mapInk.fillStyle = "#8ef4ed";
      mapInk.fillRect(x * size + 3, z * size + 3, 4, 4);
    }
  }
  // the exit gate: always shown, red while locked, green once it opens
  map.forEach((line, gz) => line.forEach((tile, gx) => {
    if (tile !== "E") return;
    const left = gx * size + 1, top = gz * size + 1;
    mapInk.fillStyle = gateOpen ? "#5fe07a" : "#e0533f";
    mapInk.fillRect(left, top, size - 1, size - 1);
    mapInk.fillStyle = "#101513";
    mapInk.fillRect(left + 3, top + 3, size - 7, size - 4); // the doorway
  }));
  const x = (px + .5) * size;
  const z = (pz + .5) * size;
  mapInk.fillStyle = "#f3c46e";
  mapInk.fillRect(x - 2.5, z - 2.5, 5, 5);
  for (let i = 3; i < 8; i++) {
    mapInk.fillRect(x - Math.sin(yaw) * i - 1, z - Math.cos(yaw) * i - 1, 2, 2);
  }
}
function tileAt(x, z) { return map[Math.round(z / cell)]?.[Math.round(x / cell)] ?? "#"; }
function solid(x, z) {
  const tile = tileAt(x, z);
  return tile === "#" || tile === "S" || (tile === "E" && (enemy.hp > 0 || collected < crystals.length));
}
function canStand(x, z, radius = .27) {
  return [[1, 1], [1, -1], [-1, 1], [-1, -1]]
    .every(([sx, sz]) => !solid(x + sx * radius, z + sz * radius));
}
function clearLine(ax, az, bx, bz) {
  const steps = Math.ceil(Math.hypot(bx - ax, bz - az) * 6);
  for (let step = 1; step < steps; step++) {
    const part = step / steps;
    if (solid(ax + (bx - ax) * part, az + (bz - az) * part)) return false;
  }
  return true;
}
// ---------- Realistic level scenery: cave, frozen cliffs, moonlit maze and summit fortress ----------
const lobbyEnvironment = scene.environment;
const purpleFlame = new T.MeshBasicMaterial({ color: 0xb04dff, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false });
const purpleCore = new T.MeshBasicMaterial({ color: 0xf2d0ff, transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false });
function torch(parent, x, y, z, light = false, purple = false) {
  const item = group(parent, x, y, z);
  mesh(item, cylinder, walnut, 0, -.22, 0, .04, .5, .04);
  mesh(item, smooth, purple ? purpleFlame : torchFlame, 0, .1, 0, .07, .36, .07).rotation.z = -.08;
  mesh(item, smooth, mat(0x2a1d14, 0, 1), 0, -.03, 0, .05, .07, .05);
  mesh(item, smooth, purple ? purpleCore : flameCore, 0, .04, 0, .035, .13, .035);
  mesh(item, roundCyl, darkSteel, 0, -.1, 0, .06, .05, .06);
  if (light) item.add(new T.PointLight(purple ? 0xa64dff : 0xffa355, purple ? 16 : 18, 10, 1.65));
  return item;
}
// Torches never float: on a tall wall they sit in an iron holder bolted to the stone,
// otherwise they stand on a pole with rocks piled around its foot.
let pendingTorches = [];
function standingTorch(parent, x, z, purple) {
  const item = torch(parent, x, 1.6, z, true, purple);
  mesh(parent, cylinder, walnut, x, .57, z, .045, 1.16, .045).castShadow = true;
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    mesh(parent, smooth, darkRock, x + Math.cos(a) * .12, .05, z + Math.sin(a) * .12, .09, .07, .08).rotation.y = a;
  }
  return item;
}
function placeTorch(x, z, col, row, purple, wallsTooLow, ox = 0, oz = 0) {
  const wall = wallsTooLow ? null : [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dz]) => map[row + dz]?.[col + dx] === "#");
  if (!wall) return standingTorch(world, x + ox, z + oz, purple);
  const [dx, dz] = wall;
  const along = dz ? ox : oz; // slide along the wall, never away from it
  const holder = group(world, x + dx * 1.3 + (dz ? along : 0), 0, z + dz * 1.3 + (dx ? along : 0));
  const item = torch(holder, 0, 1.75, 0, true, purple);
  // iron arm from the wall to the torch, a ring around the handle and a plate on the wall
  const arm = mesh(holder, roundCyl, darkSteel, dx * .13, 1.64, dz * .13, .02, .27, .02);
  arm.rotation.set(dz ? Math.PI / 2 : 0, 0, dx ? Math.PI / 2 : 0);
  mesh(holder, roundCyl, darkSteel, 0, 1.64, 0, .055, .04, .055);
  mesh(holder, roundBox(), darkSteel, dx * .25, 1.64, dz * .25, dx ? .02 : .06, .1, dz ? .02 : .06).castShadow = true;
  pendingTorches.push({ holder, item, dx, dz, purple });
  return item;
}
// After the level is built: slide each wall torch right up to the real rock or brick face.
// If there is no wall surface behind it (a gap between rocks), it stands on a pole instead.
function settleTorches() {
  world.updateMatrixWorld(true);
  const ray = new T.Raycaster();
  ray.camera = camera;
  const skip = new Set(pendingTorches.map(t => t.holder));
  const targets = world.children.filter(child => !skip.has(child) && child !== enemy?.root && !embers.includes(child));
  for (const t of pendingTorches) {
    const p = t.holder.position, dir = new T.Vector3(t.dx, 0, t.dz);
    ray.set(new T.Vector3(p.x - t.dx * .5, 1.64, p.z - t.dz * .5), dir);
    ray.far = 1.6;
    const hit = ray.intersectObjects(targets, true).find(h => h.object.isMesh && !h.object.material?.transparent);
    if (hit) {
      p.x = hit.point.x - t.dx * .25;
      p.z = hit.point.z - t.dz * .25;
    } else {
      // no wall here: swap the holder for a standing torch
      t.holder.removeFromParent();
      const item = standingTorch(world, p.x - t.dx * .3, p.z - t.dz * .3, t.purple);
      embers[embers.indexOf(t.item)] = item;
    }
  }
  pendingTorches = [];
}
function paintedTexture(width, height, paint, repeat = 1) {
  const surface = document.createElement("canvas");
  surface.width = width;
  surface.height = height;
  paint(surface.getContext("2d"), width, height);
  const texture = new T.CanvasTexture(surface);
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  return texture;
}
const brickMap = paintedTexture(512, 512, (ctx, size) => {
  const random = seeded(612);
  ctx.fillStyle = "#2e2b33";
  ctx.fillRect(0, 0, size, size);
  const rows = 8;
  const h = size / rows;
  const w = size / 4;
  for (let r = 0; r < rows; r++) {
    for (let c = -1; c < 5; c++) {
      const x = c * w + (r % 2) * w / 2 + 3;
      const y = r * h + 3;
      const shade = 72 + random() * 42;
      ctx.fillStyle = "rgb(" + Math.round(shade) + "," + Math.round(shade - 4) + "," + Math.round(shade + 10) + ")";
      ctx.fillRect(x, y, w - 6, h - 6);
      for (let k = 0; k < 90; k++) {
        ctx.fillStyle = "rgba(0,0,0," + random() * .2 + ")";
        ctx.fillRect(x + random() * (w - 8), y + random() * (h - 8), 1 + random() * 4, 1 + random() * 4);
      }
      for (let k = 0; k < 25; k++) {
        ctx.fillStyle = "rgba(255,255,255," + random() * .08 + ")";
        ctx.fillRect(x + random() * (w - 8), y + random() * (h - 8), 2 + random() * 5, 1 + random() * 2);
      }
      if (random() < .3) {
        const moss = ctx.createLinearGradient(0, y + h - 26, 0, y + h - 6);
        moss.addColorStop(0, "rgba(60,82,40,0)");
        moss.addColorStop(1, "rgba(60,82,40,.5)");
        ctx.fillStyle = moss;
        ctx.fillRect(x, y + h - 26, w - 6, 20);
      }
      if (random() < .2) {
        ctx.strokeStyle = "rgba(15,12,18,.5)";
        ctx.beginPath();
        ctx.moveTo(x + random() * w * .8, y);
        ctx.lineTo(x + random() * w * .8, y + h - 6);
        ctx.stroke();
      }
    }
  }
});
const cobbleMap = paintedTexture(512, 512, (ctx, size) => {
  const random = seeded(808);
  ctx.fillStyle = "#1d1a21";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 300; i++) {
    const x = random() * size;
    const y = random() * size;
    const r = 13 + random() * 15;
    const shade = 58 + random() * 46;
    ctx.fillStyle = "rgb(" + Math.round(shade) + "," + Math.round(shade - 3) + "," + Math.round(shade + 7) + ")";
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (.7 + random() * .3), random() * 3, 0, 7);
    ctx.fill();
    const shine = ctx.createRadialGradient(x - r * .3, y - r * .3, 1, x, y, r);
    shine.addColorStop(0, "rgba(255,255,255,.14)");
    shine.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = shine;
    ctx.fill();
  }
});
const bannerMap = paintedTexture(128, 256, (ctx) => {
  const random = seeded(4);
  ctx.fillStyle = "#3e1450";
  ctx.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = "rgba(0,0,0," + random() * .15 + ")";
    ctx.fillRect(random() * 128, random() * 256, 1, 4);
  }
  ctx.strokeStyle = "#c79a52";
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, 112, 200);
  ctx.strokeStyle = "#e9a0c8";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(64, 40); ctx.lineTo(100, 100); ctx.lineTo(64, 170); ctx.lineTo(28, 100); ctx.closePath();
  ctx.moveTo(64, 40); ctx.lineTo(64, 170); ctx.moveTo(28, 100); ctx.lineTo(100, 100);
  ctx.stroke();
  ctx.clearRect(0, 216, 128, 40);
  ctx.fillStyle = "#3e1450";
  ctx.beginPath();
  ctx.moveTo(0, 216); ctx.lineTo(128, 216); ctx.lineTo(128, 256); ctx.lineTo(64, 222); ctx.lineTo(0, 256); ctx.closePath();
  ctx.fill();
});
bannerMap.wrapS = bannerMap.wrapT = T.ClampToEdgeWrapping;
const brickWall = new T.MeshStandardMaterial({ color: 0xc4bfd0, map: brickMap, bumpMap: brickMap, bumpScale: 1.2, roughness: .88 });
const capStone = new T.MeshStandardMaterial({ color: 0x77718a, map: rockTexture, bumpMap: rockTexture, bumpScale: .3, roughness: .9 });
const wetCobble = new T.MeshStandardMaterial({ color: 0xa49eb0, map: cobbleMap, bumpMap: cobbleMap, bumpScale: 1, roughness: .3, metalness: .15 });
const snowMat = new T.MeshStandardMaterial({ color: 0xf2f5f9, roughness: .78 });
const snowRock = new T.MeshStandardMaterial({ color: 0xa9a49d, map: rockTexture, bumpMap: rockTexture, bumpScale: .2, roughness: .9, flatShading: true });
const leafMat = new T.MeshStandardMaterial({ color: 0x5f6d2c, roughness: .75, side: T.DoubleSide });
const bannerMat = new T.MeshStandardMaterial({ map: bannerMap, side: T.DoubleSide, roughness: .85, alphaTest: .5, transparent: true });
const leafGeo = (() => {
  const shape = new T.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(.07, .06, 0, .16);
  shape.quadraticCurveTo(-.07, .06, 0, 0);
  return new T.ShapeGeometry(shape);
})();
const bannerGeo = new T.PlaneGeometry(.8, 1.6, 6, 10);
function skyTexture(night) {
  return paintedTexture(1024, 512, (ctx) => {
    const random = seeded(night ? 41 : 42);
    const fade = ctx.createLinearGradient(0, 0, 0, 512);
    for (const [stop, color] of night
      ? [[0, "#04050d"], [.35, "#101431"], [.48, "#2a2b4d"], [.5, "#232441"], [1, "#09090f"]]
      : [[0, "#2d5a91"], [.3, "#6f9ac8"], [.47, "#c3d2df"], [.5, "#cdd6de"], [.55, "#a7adb2"], [1, "#6d7075"]]) fade.addColorStop(stop, color);
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 1024, 512);
    if (night) {
      for (let i = 0; i < 900; i++) {
        ctx.fillStyle = "rgba(255,255,255," + random() * .9 + ")";
        ctx.fillRect(random() * 1024, random() * 245, random() < .1 ? 2 : 1, random() < .1 ? 2 : 1);
      }
      const halo = ctx.createRadialGradient(300, 185, 20, 300, 185, 150);
      halo.addColorStop(0, "rgba(200,210,255,.45)");
      halo.addColorStop(1, "rgba(200,210,255,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(140, 30, 320, 320);
      ctx.fillStyle = "#e8ebf4";
      ctx.beginPath();
      ctx.ellipse(300, 185, 34, 30, 0, 0, 7);
      ctx.fill();
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = "rgba(140,145,170," + (.2 + random() * .25) + ")";
        ctx.beginPath();
        ctx.arc(282 + random() * 36, 168 + random() * 34, 3 + random() * 7, 0, 7);
        ctx.fill();
      }
    } else {
      const sunGlow = ctx.createRadialGradient(700, 150, 4, 700, 150, 140);
      sunGlow.addColorStop(0, "rgba(255,250,235,1)");
      sunGlow.addColorStop(.08, "rgba(255,244,214,.9)");
      sunGlow.addColorStop(1, "rgba(255,240,210,0)");
      ctx.fillStyle = sunGlow;
      ctx.fillRect(540, 0, 320, 320);
    }
    for (let i = 0; i < 90; i++) {
      const x = random() * 1024;
      const y = 120 + random() * 130;
      const w = 40 + random() * 120;
      const puff = ctx.createRadialGradient(x, y, 1, x, y, w);
      puff.addColorStop(0, night ? "rgba(90,95,140," + (.12 + random() * .15) + ")" : "rgba(255,255,255," + (.16 + random() * .2) + ")");
      puff.addColorStop(1, "rgba(255,255,255,0)");
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, .15 + random() * .1);
      ctx.fillStyle = puff;
      ctx.beginPath();
      ctx.arc(0, 0, w, 0, 7);
      ctx.translate(-x, -y);
      ctx.fill();
      ctx.restore();
    }
  });
}
const daySky = skyTexture(false);
const nightSky = skyTexture(true);
daySky.mapping = nightSky.mapping = T.EquirectangularReflectionMapping;
daySky.wrapT = nightSky.wrapT = T.ClampToEdgeWrapping;
// Distant snowy mountains that ring every outdoor level.
const vista = group(scene);
vista.visible = false;
const peakRock = rockTexture.clone();
peakRock.repeat.set(8, 5);
peakRock.needsUpdate = true;
const peakMat = new T.MeshStandardMaterial({ vertexColors: true, map: peakRock, bumpMap: peakRock, bumpScale: 4, roughness: .95, fog: false });
function peakGeometry(random) {
  const geometry = new T.ConeGeometry(1, 1, 72, 40, true);
  const points = geometry.attributes.position;
  const colors = [];
  const rockColor = new T.Color(0x5e5852);
  const snowColor = new T.Color(0xf1f4f7);
  const tint = new T.Color();
  const a = random() * 10;
  const b = random() * 10;
  for (let i = 0; i < points.count; i++) {
    let x = points.getX(i);
    let y = points.getY(i);
    let z = points.getZ(i);
    const h = y + .5;
    const angle = Math.atan2(z, x);
    const n = .22 * Math.sin(angle * 3 + a) + .12 * Math.sin(angle * 7 + b + h * 5) + .07 * Math.sin(angle * 17 + h * 13) + .035 * Math.sin(angle * 31 + h * 23 + a) + .02 * Math.sin(angle * 53 - h * 31);
    const radius = Math.hypot(x, z) * (1 + n * (1 - h * .3));
    x = Math.cos(angle) * radius;
    z = Math.sin(angle) * radius;
    y += .06 * Math.sin(angle * 5 + h * 9);
    points.setXYZ(i, x, y, z);
    const snowy = h + .12 * Math.sin(angle * 9 + a) > .55;
    tint.copy(snowy ? snowColor : rockColor);
    if (!snowy) tint.multiplyScalar(.8 + .4 * h);
    colors.push(tint.r, tint.g, tint.b);
  }
  geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}
function buildVista() {
  const random = seeded(2024);
  for (let i = 0; i < 22; i++) {
    const angle = i / 22 * Math.PI * 2 + random() * .2;
    const distance = 58 + random() * 45;
    const width = 22 + random() * 20;
    const height = 42 + random() * 50;
    const peak = mesh(vista, peakGeometry(random), peakMat, Math.cos(angle) * distance, height / 2 - 3, Math.sin(angle) * distance, width, height, width * (.8 + random() * .4));
    peak.rotation.y = random() * 6;
  }
  const groundMap = rockTexture.clone();
  groundMap.repeat.set(40, 40);
  groundMap.needsUpdate = true;
  const ground = mesh(vista, new T.CircleGeometry(1, 48), new T.MeshStandardMaterial({ color: 0x8f8a86, map: groundMap, roughness: 1 }), 0, -.24, 0, 170, 170, 1);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
}
// Sunlight (or moonlight) that casts shadows outdoors.
const sun = new T.DirectionalLight(0xfff0db, 0);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 1, far: 120 });
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.bias = -.0004;
sun.shadow.normalBias = .04;
scene.add(sun, sun.target);
// Falling snow for the frozen cliffs.
const snowSpots = new Float32Array(1400 * 3);
{
  const random = seeded(55);
  for (let i = 0; i < 1400; i++) snowSpots.set([(random() - .5) * 24, random() * 9, (random() - .5) * 24], i * 3);
}
const snowfallGeo = new T.BufferGeometry();
snowfallGeo.setAttribute("position", new T.BufferAttribute(snowSpots, 3));
const snowfall = new T.Points(snowfallGeo, new T.PointsMaterial({ color: 0xffffff, size: .045, transparent: true, opacity: .85, depthWrite: false }));
snowfall.visible = false;
snowfall.frustumCulled = false;
scene.add(snowfall);
function updateSnow(dt) {
  for (let i = 0; i < snowSpots.length; i += 3) {
    snowSpots[i + 1] -= dt * (.9 + (i % 7) * .08);
    snowSpots[i] += Math.sin(time * .8 + i) * dt * .25;
    if (snowSpots[i + 1] < 0) snowSpots[i + 1] += 9;
    if (snowSpots[i] - position.x > 12) snowSpots[i] -= 24;
    else if (position.x - snowSpots[i] > 12) snowSpots[i] += 24;
    if (snowSpots[i + 2] - position.z > 12) snowSpots[i + 2] -= 24;
    else if (position.z - snowSpots[i + 2] > 12) snowSpots[i + 2] += 24;
  }
  snowfallGeo.attributes.position.needsUpdate = true;
}

// Every level hides a different real gem, cut the way jewelers cut it.
const gems = [
  { name: "Golden topaz", plural: "golden topazes", cut: "brilliant", color: 0xffb21e, glow: 0xff9a00, shine: .35, glint: 0xffe6a0 },
  { name: "Amethyst", cut: "cluster", color: 0x8d3cff, glow: 0x6a1fd0, shine: .4, glint: 0xd9b8ff },
  { name: "Sapphire", cut: "emerald", color: 0x1d4fe0, glow: 0x0f3ab8, shine: .45, glint: 0xa8c8ff },
  { name: "Fire ruby", plural: "fire rubies", cut: "oval", color: 0x9a0012, glow: 0x7a0008, shine: 1, glint: 0xff5030 },
  { name: "Moonstone", cut: "cabochon", color: 0xdfe8ff, glow: 0x8fa8ff, shine: .5, glint: 0xe8f0ff },
  { name: "Diamond", cut: "brilliant", color: 0xf2f8ff, glow: 0x9ccfff, shine: .3, glint: 0xffffff }
];
const gemName = () => (gems[current] || gems[0]).name;
const gemPlural = () => (gems[current] || gems[0]).plural || gemName().toLowerCase() + "s";
const gemMats = gems.map(gem => [
  new T.MeshPhysicalMaterial({ color: gem.color, metalness: gem.cut === "cabochon" ? 0 : .3, roughness: gem.cut === "cabochon" ? .35 : .04,
    clearcoat: 1, clearcoatRoughness: .02, emissive: gem.glow, emissiveIntensity: gem.shine, flatShading: gem.cut !== "cabochon",
    iridescence: gem.cut === "cabochon" ? 1 : .3, iridescenceIOR: 1.6, sheen: gem.cut === "cabochon" ? 1 : 0, sheenColor: new T.Color(0x9fc0ff), envMapIntensity: 2.2 }),
  new T.MeshBasicMaterial({ color: gem.glint, transparent: true, opacity: .55, blending: T.AdditiveBlending, depthWrite: false }),
  new T.MeshStandardMaterial({ color: 0x4a4440, roughness: .95, bumpMap: rockTexture, bumpScale: .03 })
]);
const gemShapes = {
  crown: new T.CylinderGeometry(.19, .34, .13, 16, 1),
  pavilion: new T.ConeGeometry(.34, .4, 16, 1),
  stepTop: new T.CylinderGeometry(.21, .3, .1, 8, 1),
  stepBottom: new T.ConeGeometry(.3, .26, 8, 1),
  prism: new T.CylinderGeometry(.07, .07, .4, 6, 1),
  tip: new T.ConeGeometry(.07, .12, 6, 1),
  oval: new T.IcosahedronGeometry(.27, 1),
  dome: new T.SphereGeometry(.28, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
  rock: lumpy(new T.IcosahedronGeometry(.22, 1), .25, 9)
};
function makeGem(parent, index) {
  const gem = gems[index] || gems[0];
  const [stone, sparkle, rock] = gemMats[index] || gemMats[0];
  const add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => mesh(parent, geo, mat, x, y, z, sx, sy, sz);
  if (gem.cut === "brilliant") {           // round brilliant: flat table on top, pointed bottom
    add(gemShapes.crown, stone, 0, .065, 0);
    add(gemShapes.pavilion, stone, 0, -.2, 0).rotation.x = Math.PI;
  } else if (gem.cut === "emerald") {      // step cut: an eight-sided slab
    add(gemShapes.stepTop, stone, 0, .05, 0, 1.25, 1, .85);
    add(gemShapes.stepBottom, stone, 0, -.13, 0, 1.25, 1, .85).rotation.x = Math.PI;
  } else if (gem.cut === "oval") {         // faceted oval
    add(gemShapes.oval, stone, 0, 0, 0, .95, 1.25, .75);
  } else if (gem.cut === "cabochon") {     // polished dome, glows softly from inside
    add(gemShapes.dome, stone, 0, -.06, 0, 1, 1.15, .8);
    add(gemShapes.dome, stone, 0, -.06, 0, 1, -.5, .8);
  } else {                                 // amethyst: crystal points growing out of a rock
    add(gemShapes.rock, rock, 0, -.2, 0, 1.1, .6, 1.1);
    [[0, 0, 0, 1.2], [.1, .05, .2, .85], [-.1, -.06, -.25, .75], [.08, -.09, .3, .65], [-.07, .1, .35, .7]].forEach(([x, z, lean, size]) => {
      const point = group(parent, x, -.15, z);
      point.rotation.set(lean, 0, -lean * .8);
      mesh(point, gemShapes.prism, stone, 0, .2 * size, 0, size, size, size);
      mesh(point, gemShapes.tip, stone, 0, .46 * size, 0, size, size, size);
    });
  }
  // little sparkles
  for (let i = 0; i < 4; i++) {
    const angle = i * Math.PI / 2 + .4;
    const glint = mesh(parent, cone, sparkle, Math.cos(angle) * .38, .12 * Math.sin(i * 2.3), Math.sin(angle) * .38, .018, .1, .018);
    glint.rotation.z = angle;
  }
  return gem;
}
function makeDiamond(x, z) {
  const there = group(world, x, 1.05, z);
  makeGem(there, current);
  there.scale.setScalar(1.15);
  const marker = mesh(world, ring, gemMats[current]?.[1] || diamondMats[current][2], x, .048, z, .54, .54, .54);
  marker.rotation.x = -Math.PI / 2;
  crystals.push({ root: there, marker, taken: false });
}
function buildGate(x, z, col, row) {
  const item = group(world, x, 0, z);
  const eastWest = map[row][col - 1] !== "#" || map[row][col + 1] !== "#";
  item.rotation.y = eastWest ? Math.PI / 2 : 0;
  for (const side of [-1, 1]) {
    mesh(item, box, darkRock, side * 1.27, 1.27, 0, .43, 2.7, .52);
    bar(item, gold, side * 1.04, 1.28, -.3, .054, 2.49, .049);
  }
  bar(item, darkRock, 0, 2.64, 0, 2.95, .42, .57);
  bar(item, gold, 0, 2.42, -.315, 2.1, .07, .055);
  const bars = group(item, 0, 0, 0);
  for (let i = -4; i <= 4; i++) bar(bars, steel, i * .245, 1.29, 0, .065, 2.54, .065);
  bar(bars, steel, 0, 1.15, 0, 2.14, .09, .076);
  mesh(item, sphere, treasureTint, 0, 2.66, -.303, .14, .06, .06);
  return bars;
}

// ---------- The Crystal Knight's army, from the picture ----------
const crystalHide = new T.MeshStandardMaterial({ color: 0x2b2434, map: rockTexture, bumpMap: rockTexture, bumpScale: .3, metalness: .55, roughness: .45, flatShading: true });
const crystalGlow = new T.MeshPhysicalMaterial({ color: 0xb36bff, emissive: 0x8a2cff, emissiveIntensity: 1.5, roughness: .08, metalness: .1, clearcoat: 1, flatShading: true });
const silverPlate = new T.MeshStandardMaterial({ color: 0xc4bdd6, metalness: .95, roughness: .22 });
const darkArmor = new T.MeshStandardMaterial({ color: 0x2a2236, metalness: .88, roughness: .3 });
const auraMat = new T.MeshBasicMaterial({ color: 0xb45cff, transparent: true, opacity: .28, blending: T.AdditiveBlending, depthWrite: false });
const violetEye = shine(0xf0c8ff);
const violetWarn = shine(0xff3fd2);
const skullBone = new T.MeshStandardMaterial({ color: 0xb8ab90, roughness: .75, bumpMap: rockTexture, bumpScale: .6 });
const ribGeo = new T.TorusGeometry(1, .07, 8, 20, Math.PI);
const capeMat = new T.MeshStandardMaterial({ color: 0x1a0a22, emissive: 0x0a0212, roughness: .82, side: T.DoubleSide, bumpMap: fabric, bumpScale: .8 });
const blueGem = new T.MeshPhysicalMaterial({ color: 0x7cc4ff, emissive: 0x2f6dff, emissiveIntensity: 1.6, roughness: .04, clearcoat: 1, flatShading: true });
const blueAura = new T.MeshBasicMaterial({ color: 0x5aa8ff, transparent: true, opacity: .3, blending: T.AdditiveBlending, depthWrite: false });
const robeMat = new T.MeshStandardMaterial({ color: 0x5b2f88, emissive: 0x2a0a4a, transparent: true, opacity: .72, roughness: .9, side: T.DoubleSide, depthWrite: false });
const voidMat = shine(0x07030c);
const fangMat = mat(0xe8e0f0, .1, .3);
const mouthGlow = shine(0xd86bff);
const robeGeo = (() => {
  const geometry = new T.ConeGeometry(1, 1, 18, 6, true);
  const points = geometry.attributes.position;
  const random = seeded(31);
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i);
    const y = points.getY(i);
    const z = points.getZ(i);
    const wave = 1 + .12 * Math.sin(Math.atan2(z, x) * 5 + y * 6);
    points.setXYZ(i, x * wave, y < -.45 ? y + random() * .35 : y, z * wave);
  }
  geometry.computeVertexNormals();
  return geometry;
})();
const capeGeo = (() => {
  const geometry = new T.PlaneGeometry(.95, 1.75, 10, 14);
  geometry.translate(0, -.875, 0);
  const points = geometry.attributes.position;
  const random = seeded(919);
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i);
    let y = points.getY(i);
    if (y < -1.7) y += random() * .5;
    const spread = 1 + -y * .35;
    points.setXYZ(i, x * spread, y, .05 + x * x * .5 + Math.sin(x * 9) * .03 * -y);
  }
  geometry.computeVertexNormals();
  return geometry;
})();
function ghost(parent, x, y, z, s = 1) {
  const body = group(parent, x, y, z);
  mesh(body, robeGeo, robeMat, 0, .95 * s, 0, .42 * s, 1.5 * s, .42 * s);
  mesh(body, smooth, robeMat, 0, 1.42 * s, 0, .32 * s, .12 * s, .22 * s);
  mesh(body, smooth, robeMat, 0, 1.64 * s, 0, .22 * s, .26 * s, .22 * s);
  mesh(body, smooth, voidMat, 0, 1.62 * s, -.08 * s, .15 * s, .18 * s, .12 * s);
  const eyes = [];
  for (const side of [-1, 1]) eyes.push(mesh(body, smooth, violetEye, side * .05 * s, 1.64 * s, -.2 * s, .03 * s, .014 * s, .01 * s));
  mesh(body, crystalCore, crystalGlow, 0, 1.18 * s, -.2 * s, .25 * s, .35 * s, .12 * s);
  mesh(body, smooth, auraMat, 0, 1.18 * s, -.22 * s, .12 * s, .14 * s, .06 * s);
  const arms = [];
  for (const side of [-1, 1]) {
    const arm = group(body, side * .3 * s, 1.38 * s, 0);
    arm.rotation.z = side * .25;
    arms.push(arm);
    mesh(arm, capsuleGeo(.06, .4), robeMat, 0, -.25 * s, -.05, s);
    for (let f = -1.5; f <= 1.5; f++) {
      const finger = mesh(arm, cone, fangMat, f * .025 * s, -.6 * s, -.1 * s, .012 * s, .16 * s, .012 * s);
      finger.rotation.x = Math.PI + .5;
    }
  }
  return { body, eyes, arms };
}
function enemyResult(monster, torso, arms, eyes, spec, extra = {}) {
  return { root: monster, torso, arms, eyes, hp: spec.hp, strike: 0, recover: 0, eyeMats: [violetEye, violetWarn], ...extra };
}
function buildWolf(x, z, spec, alpha) {
  const monster = group(world, x, 0, z);
  const torso = group(monster, 0, .62, 0);
  const random = seeded(alpha ? 707 : 303);
  mesh(torso, capsuleGeo(.25, .7), crystalHide, 0, .1, .05, 1, 1, .85).rotation.x = Math.PI / 2;
  mesh(torso, smooth, crystalHide, 0, .14, -.35, .3, .3, .3);
  mesh(torso, smooth, crystalHide, 0, .12, .45, .26, .26, .28);
  for (let i = 0; i < 8; i++) {
    const zz = -.5 + i * .15;
    const spike = mesh(torso, cone, crystalGlow, 0, .36 + Math.sin(i) * .03, zz, .05, .2 + random() * .2 * (alpha ? 1.6 : 1), .05);
    spike.rotation.x = .5;
    for (const side of [-1, 1]) {
      const plate = mesh(torso, flatStone, crystalHide, side * .2, .2, zz, .1, .08, .1);
      plate.rotation.set(random(), random(), random());
      if (i % 2) {
        const shard = mesh(torso, cone, alpha ? crystalGlow : crystalHide, side * .22, .28, zz, .035, .16, .035);
        shard.rotation.z = -side * .7;
      }
    }
  }
  const head = group(torso, 0, .32, -.58);
  mesh(head, smooth, crystalHide, 0, 0, 0, .17, .15, .2);
  mesh(head, smooth, crystalHide, 0, -.03, -.2, .09, .08, .17);
  const jaw = group(head, 0, -.08, -.05);
  jaw.rotation.x = .35;
  mesh(jaw, smooth, crystalHide, 0, -.03, -.15, .08, .03, .15);
  mesh(head, smooth, mouthGlow, 0, -.08, -.18, .06, .03, .11);
  for (const side of [-1, 1]) {
    for (const zz of [-.28, -.33]) mesh(head, cone, fangMat, side * .04, -.1, zz, .012, .06, .012).rotation.x = Math.PI;
    const ear = mesh(head, cone, crystalHide, side * .09, .17, .04, .05, .16, .04);
    ear.rotation.z = -side * .3;
    const horn = mesh(head, cone, crystalGlow, side * .06, .12, .1, .03, .18, .03);
    horn.rotation.x = .9;
  }
  const eyes = [];
  for (const side of [-1, 1]) {
    const glow = mesh(head, smooth, violetEye, side * .08, .04, -.15, .03, .015, .02);
    glow.rotation.z = side * .3;
    eyes.push(glow);
  }
  const arms = [];
  const legs = [];
  for (const [lx, lz, front] of [[-.17, -.35, true], [.17, -.35, true], [-.17, .42, false], [.17, .42, false]]) {
    const leg = group(torso, lx, 0, lz);
    mesh(leg, capsuleGeo(.07, .22), crystalHide, 0, -.17, 0);
    mesh(leg, capsuleGeo(.05, .22), crystalHide, 0, -.43, .03);
    mesh(leg, smooth, crystalHide, 0, -.58, -.03, .07, .04, .09);
    for (let c = -1; c <= 1; c++) mesh(leg, cone, fangMat, c * .03, -.59, -.12, .012, .06, .012).rotation.x = -Math.PI / 2;
    (front ? arms : legs).push(leg);
  }
  const tail = group(torso, 0, .2, .62);
  tail.rotation.x = -.7;
  for (let i = 0; i < 4; i++) mesh(tail, smooth, crystalHide, 0, i * .12, i * .03, .07 - i * .012, .09, .07 - i * .012);
  mesh(tail, cone, crystalGlow, 0, .52, .12, .04, .18, .04);
  const glow = new T.PointLight(0xa64dff, alpha ? 6 : 4, 4, 1.8);
  glow.position.set(0, .4, -.6);
  torso.add(glow);
  monster.scale.setScalar(alpha ? 1.4 : 1.1);
  const result = enemyResult(monster, torso, arms, eyes, spec, { baseY: .62 });
  result.animate = (t, walking) => {
    const step = walking ? Math.sin(t * 10) * .5 : 0;
    legs[0].rotation.x = step;
    legs[1].rotation.x = -step;
    if (result.strike === 0) {
      arms[0].rotation.x = -step;
      arms[1].rotation.x = step;
    }
    tail.rotation.z = Math.sin(t * 3) * .25;
    jaw.rotation.x = .3 + Math.max(0, Math.sin(t * 2.3)) * .25;
  };
  result.onDeath = () => { glow.intensity = 0; };
  return result;
}
function buildWraith(x, z, spec) {
  const monster = group(world, x, 0, z);
  const torso = group(monster, 0, .35, 0);
  const shape = ghost(torso, 0, -.95, 0, 1.25);
  shape.body.position.y = -.35;
  const glow = new T.PointLight(0xa64dff, 6, 5, 1.8);
  glow.position.set(0, 1.4, -.5);
  torso.add(glow);
  const result = enemyResult(monster, torso, shape.arms, shape.eyes, spec, { baseY: .35 });
  result.animate = t => { shape.body.rotation.z = Math.sin(t * 1.3) * .06; glow.intensity = 5 + Math.sin(t * 4) * 1.5; };
  result.onDeath = () => { glow.intensity = 0; };
  return result;
}
// The Crystal Knight, built to match Eli's picture.
let knightMats = null;
function knightMaterials() {
  if (knightMats) return knightMats;
  const scales = new T.MeshStandardMaterial({ color: 0x241a36, metalness: .75, roughness: .32, bumpMap: rockTexture, bumpScale: 2 });
  addVeins(scales, 0xb04dff, 1.1);
  knightMats = {
    scales,
    plate: new T.MeshPhysicalMaterial({ color: 0xcfc6ea, metalness: .35, roughness: .12, clearcoat: 1, flatShading: true, emissive: 0x3a1670, emissiveIntensity: .35 }),
    cape: new T.MeshStandardMaterial({ color: 0x4a148a, emissive: 0x3a0a78, emissiveIntensity: .55, roughness: .85, side: T.DoubleSide, transparent: true, opacity: .93, bumpMap: fabric, bumpScale: .8 }),
    flame: new T.MeshBasicMaterial({ color: 0xc27cff, transparent: true, opacity: .38, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })
  };
  return knightMats;
}
function shard(parent, material, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
  const piece = mesh(parent, crystalCore, material, x, y, z, w, h, d);
  piece.rotation.set(rx, ry, rz);
  piece.castShadow = true;
  return piece;
}
function buildKnight(x, z, spec) {
  const { scales, plate, cape: capeCloth, flame: flameMat } = knightMaterials();
  const monster = group(world, x, 0, z);
  // legs: dark scale armor with spiky crystal knee and shin plates
  for (const side of [-1, 1]) {
    limbBetween(monster, scales, [side * .15, .95, 0], [side * .16, .5, -.02], .11, .085);
    limbBetween(monster, scales, [side * .16, .5, -.02], [side * .16, .08, 0], .085, .065);
    shard(monster, plate, side * .16, .58, -.12, .3, .55, .14, -.15);
    shard(monster, plate, side * .16, .3, -.1, .24, .5, .12, -.1);
    shard(monster, plate, side * .2, .2, -.08, .12, .35, .08, 0, 0, -side * .4);
    mesh(monster, smooth, scales, side * .16, .06, -.06, .09, .06, .17);
    mesh(monster, cone, plate, side * .16, .05, -.25, .05, .14, .04).rotation.x = -Math.PI / 2;
  }
  const torso = group(monster, 0, .95, 0);
  mesh(torso, roundCyl, scales, 0, .1, 0, .19, .22, .14);
  mesh(torso, smooth, scales, 0, .48, 0, .3, .36, .2).castShadow = true;
  // pointed crystal plates hanging over the hips
  for (let i = -2; i <= 2; i++) shard(torso, plate, i * .1, -.08, -.12 + Math.abs(i) * .04, .13, .4, .07, .15, 0, i * .12);
  // chest: crystal plates and the glowing purple heart gem
  for (const side of [-1, 1]) shard(torso, plate, side * .13, .5, -.16, .2, .38, .08, .1, 0, side * .5);
  mesh(torso, crystalCore, crystalGlow, 0, .45, -.21, .2, .32, .12);
  mesh(torso, smooth, auraMat, 0, .45, -.22, .12, .16, .05);
  mesh(torso, roundCyl, scales, 0, .88, 0, .11, .1, .1);
  // huge layered crystal shoulder spikes
  for (const side of [-1, 1]) {
    mesh(torso, smooth, scales, side * .36, .78, 0, .19, .15, .19);
    for (let i = 0; i < 4; i++) shard(torso, plate, side * (.36 + i * .05), .84 + i * .04, -.04 + i * .03, .16 - i * .02, .5 - i * .06, .07, 0, 0, -side * (.5 + i * .3));
    shard(torso, plate, side * .3, .78, -.17, .14, .32, .06, -.3, 0, -side * .3);
  }
  // helmet: tall dark mask, glowing slit eyes, crescent horns, purple flame
  const helm = group(torso, 0, 1.08, 0);
  mesh(helm, smooth, scales, 0, 0, 0, .14, .18, .15);
  mesh(helm, cone, scales, 0, -.17, -.06, .1, .2, .08).rotation.x = Math.PI + .25;
  mesh(helm, cone, plate, 0, .03, -.14, .13, .05, .03).rotation.z = Math.PI;
  shard(helm, plate, 0, .25, 0, .08, .45, .05);
  const eyes = [];
  for (const side of [-1, 1]) {
    const glow = mesh(helm, smooth, violetEye, side * .05, .0, -.145, .035, .012, .01);
    glow.rotation.z = side * .35;
    eyes.push(glow);
    const horn = mesh(helm, crescentGeo, plate, side * .1, .08, 0, side * .55, .65, .5);
    horn.rotation.set(0, side > 0 ? 0 : Math.PI, -side * .15);
    shard(helm, plate, side * .15, .02, .02, .07, .22, .04, 0, 0, -side * 1.1);
  }
  const flames = [];
  for (let i = 0; i < 6; i++) {
    const flame = mesh(helm, cone, flameMat, (i - 2.5) * .05, .35 + (i % 2) * .1, .18 + i * .015, .09, .7 + (i % 3) * .2, .06);
    flame.rotation.set(.75 + i * .05, 0, (i - 2.5) * .12);
    flames.push(flame);
  }
  // big tattered glowing cape, two layers
  const cape = mesh(torso, capeGeo, capeCloth, 0, .85, .2, 1.6, 1.05, 1.2);
  cape.rotation.x = .1;
  mesh(cape, capeGeo, capeCloth, 0, -.05, .04, 1.2, .9, 1);
  const arms = [];
  for (const side of [-1, 1]) {
    const arm = group(torso, side * .38, .7, 0);
    arms.push(arm);
    // left arm is raised up holding the diamond, right arm holds the sword
    const pose = group(arm);
    if (side < 0) pose.rotation.set(-.55, 0, -2.25);
    else pose.rotation.z = .12;
    limbBetween(pose, scales, [0, 0, 0], [0, -.3, 0], .085, .075);
    limbBetween(pose, scales, [0, -.3, 0], [0, -.62, -.04], .075, .06);
    for (let i = 0; i < 3; i++) shard(pose, plate, side * .06, -.38 - i * .08, -.02, .09, .25, .05, 0, 0, side * .5);
    mesh(pose, smooth, scales, 0, -.68, -.03, .07, .08, .07);
    for (let f = -1.5; f <= 1.5; f++) mesh(pose, cone, plate, f * .03, -.78, -.05, .014, .12, .014).rotation.x = Math.PI + .3;
    arm.userData.pose = pose;
  }
  const sword = group(arms[1].userData.pose, 0, -.7, -.06);
  sword.rotation.x = -1.35;
  mesh(sword, bladeGeo, crystalGlow, 0, .12, -.02, 4.2, 2.1, 3.5);
  mesh(sword, bladeGeo, auraMat, 0, .1, -.04, 5.6, 2.2, 6);
  shard(sword, plate, 0, .08, 0, .3, .12, .1, 0, 0, Math.PI / 2);
  bar(sword, scales, 0, -.06, 0, .06, .26, .06);
  const gem = group(arms[0].userData.pose, 0, -.9, -.06);
  mesh(gem, crystalCore, blueGem, 0, 0, 0, .55, .7, .55);
  mesh(gem, smooth, blueAura, 0, 0, 0, .17, .17, .17);
  const gemLight = new T.PointLight(0x4d8dff, 9, 7, 1.6);
  gem.add(gemLight);
  const glow = new T.PointLight(0xa44dff, 12, 8, 1.6);
  glow.position.set(0, .6, -.5);
  torso.add(glow);
  const guards = [ghost(monster, -1.25, 0, .9, .9), ghost(monster, 1.25, 0, .9, .9), ghost(monster, 0, 0, 1.6, 1.05)];
  monster.scale.setScalar(1.15);
  const result = enemyResult(monster, torso, arms, eyes, spec, { head: helm });
  result.animate = t => {
    helm.rotation.z = Math.sin(t * .8) * .12;
    helm.rotation.x = Math.sin(t * .5) * .06;
    flames.forEach((flame, i) => { flame.scale.y = .7 + .2 * Math.sin(t * 8 + i * 2); flame.rotation.z = (i - 2.5) * .12 + Math.sin(t * 5 + i) * .15; });
    cape.rotation.x = .1 + .06 * Math.sin(t * 1.7);
    gem.rotation.y = t * 1.4;
    guards.forEach((guard, i) => {
      guard.body.position.y = .25 + .15 * Math.sin(t * 1.6 + i * 2);
      guard.body.rotation.y = Math.sin(t * .7 + i) * .4;
    });
    glow.intensity = 10 + 3 * Math.sin(t * 3);
  };
  result.onDeath = () => {
    guards.forEach(guard => { guard.body.visible = false; });
    flames.forEach(flame => { flame.visible = false; });
    glow.intensity = gemLight.intensity = 0;
  };
  return result;
}
// ---------- Five big bosses (one per level), each with little minions ----------
const goldPlate = new T.MeshStandardMaterial({ color: 0x8a6420, metalness: .85, roughness: .42, bumpMap: rockTexture, bumpScale: .6 });
const obsidian = new T.MeshStandardMaterial({ color: 0x221d26, map: rockTexture, bumpMap: rockTexture, bumpScale: 1.2, metalness: .35, roughness: .55 });
const redGlow = new T.MeshStandardMaterial({ color: 0x4a0006, emissive: 0xff1a2a, emissiveIntensity: 2.2, roughness: .4 });
const redEye = shine(0xff3030);
const redWarn = shine(0xffe0a0);
const blueEye = shine(0x7fd0ff);
const blueWarn = shine(0xff4060);
const orbGlass = new T.MeshPhysicalMaterial({ color: 0x3b6dff, emissive: 0x1a3bff, emissiveIntensity: .4, roughness: .05, transmission: .4, thickness: .5, clearcoat: 1, transparent: true, opacity: .85 });
const squidSkin = new T.MeshPhysicalMaterial({ color: 0x5a1f78, emissive: 0x4a0d6a, emissiveIntensity: .35, map: rockTexture, bumpMap: rockTexture, bumpScale: .8, roughness: .35, clearcoat: .8 });
const petalMat = new T.MeshPhysicalMaterial({ color: 0x9a2fb5, emissive: 0xd2207a, emissiveIntensity: .45, bumpMap: rockTexture, bumpScale: .5, roughness: .3, clearcoat: 1, side: T.DoubleSide });
const dragonHide = new T.MeshStandardMaterial({ color: 0x2b1519, map: rockTexture, bumpMap: rockTexture, bumpScale: 1.4, roughness: .6, metalness: .2 });
const lavaGlow = new T.MeshStandardMaterial({ color: 0x5a1a00, emissive: 0xff6a10, emissiveIntensity: 2.4, roughness: .5 });
const pinkCrystal = new T.MeshPhysicalMaterial({ color: 0xffb0e0, emissive: 0xff3fa0, emissiveIntensity: 1.1, roughness: .08, clearcoat: 1, flatShading: true, transparent: true, opacity: .92 });
const wingMat = new T.MeshStandardMaterial({ color: 0x3a0a1a, emissive: 0xff4a1a, emissiveIntensity: .35, map: rockTexture, roughness: .6, side: T.DoubleSide, transparent: true, opacity: .93 });
const paleMat = new T.MeshPhysicalMaterial({ color: 0xd8d2e8, roughness: .45, sheen: .6, sheenColor: new T.Color(0xb090ff), clearcoat: .3 });
const crimson = new T.MeshStandardMaterial({ color: 0x8a0d1c, emissive: 0x3a0008, roughness: .55, bumpMap: rockTexture, bumpScale: .4 });
const shadowCloak = new T.MeshStandardMaterial({ color: 0x2a1546, emissive: 0x3d1a7a, emissiveIntensity: .5, roughness: .7, side: T.DoubleSide });
const mirrorGlass = new T.MeshPhysicalMaterial({ color: 0x9c8cff, metalness: 1, roughness: .04, clearcoat: 1, transparent: true, opacity: .55 });
const crescentGeo = (() => {
  const shape = new T.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(.62, .42, .22, 1);
  shape.quadraticCurveTo(.3, .45, -.16, .03);
  shape.lineTo(0, 0);
  const geometry = new T.ExtrudeGeometry(shape, { depth: .1, bevelEnabled: true, bevelSize: .025, bevelThickness: .03, bevelSegments: 2, curveSegments: 12 });
  geometry.translate(0, 0, -.05);
  return geometry;
})();
const wingGeo = (() => {
  const shape = new T.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(.25, .55);
  shape.lineTo(1, 1);
  shape.quadraticCurveTo(.9, .7, 1.05, .45);
  shape.quadraticCurveTo(.82, .38, .8, .12);
  shape.quadraticCurveTo(.6, .15, .5, -.12);
  shape.quadraticCurveTo(.35, .0, .25, -.2);
  shape.lineTo(0, 0);
  return new T.ShapeGeometry(shape, 12);
})();
const hexRing = new T.TorusGeometry(1, .07, 6, 6);
const hexGlass = new T.CircleGeometry(.95, 6);
const bossUp = new T.Vector3(0, 1, 0);
// A tapered limb stretched between two points.
function limbBetween(parent, material, from, to, top, bottom) {
  const a = new T.Vector3(...from), b = new T.Vector3(...to);
  const piece = new T.Mesh(limbGeo(top, bottom, 1), material);
  piece.position.copy(a).lerp(b, .5);
  piece.quaternion.setFromUnitVectors(bossUp, b.clone().sub(a).normalize());
  piece.scale.y = a.distanceTo(b);
  piece.castShadow = true;
  parent.add(piece);
  return piece;
}
function blade(parent, material, x, y, z, size, rz = 0, ry = 0, rx = 0) {
  const piece = mesh(parent, crescentGeo, material, x, y, z, size, size, size);
  piece.rotation.set(rx, ry, rz);
  piece.castShadow = true;
  return piece;
}
function bossLight(parent, color, power, x, y, z, reach = 6) {
  const light = new T.PointLight(color, power, reach, 1.6);
  light.position.set(x, y, z);
  parent.add(light);
  return light;
}
// A bendy chain of segments: tentacles, tails and necks.
function chain(parent, material, count, length, radius, taper, bend, bands) {
  const joints = [];
  let holder = parent;
  for (let i = 0; i < count; i++) {
    const joint = group(holder, 0, i ? length : 0, 0);
    joint.rotation.x = bend;
    const r = radius * (1 - taper * i / count);
    mesh(joint, capsuleGeo(r, length * .7), material, 0, length / 2, 0).castShadow = true;
    if (bands && i % 3 === 1) mesh(joint, ring, goldPlate, 0, length / 2, 0, r * 1.15, r * 1.15, r * .6).rotation.x = Math.PI / 2;
    joints.push(joint);
    holder = joint;
  }
  return joints;
}

// 1. Golden Wyrm: a giant armored centipede-dragon with golden claws.
const tarnishedGold = new T.MeshStandardMaterial({ color: 0x4a3812, metalness: .9, roughness: .5, bumpMap: rockTexture, bumpScale: 1.4 });
const boneSpike = new T.MeshStandardMaterial({ color: 0x3a3226, roughness: .6, bumpMap: rockTexture, bumpScale: .8 });
function spike(parent, material, x, y, z, length, width, tiltBack = .7, tiltSide = 0) {
  const piece = mesh(parent, cone, material, x, y, z, width, length, width);
  piece.rotation.set(tiltBack, 0, tiltSide);
  piece.castShadow = true;
  return piece;
}
function buildWyrm(x, z, spec) {
  const monster = group(world, x, 0, z);
  const segments = [];
  const legs = [];
  for (let i = 0; i < 7; i++) {
    const r = .42 - i * .03;
    const seg = group(monster, 0, .74 - i * .045, .45 + i * .44);
    segments.push(seg);
    // dark wet flesh under heavy tarnished armor plates
    mesh(seg, flesh, obsidian, 0, 0, 0, r * 1.15, r * .9, .3).castShadow = true;
    mesh(seg, flesh, tarnishedGold, 0, r * .4, .02, r * 1.08, r * .55, .27).castShadow = true;
    spike(seg, boneSpike, 0, r * .85, .05, .32 - i * .02, .05, .9);
    for (const side of [-1, 1]) {
      spike(seg, boneSpike, side * r * .7, r * .6, .05, .2, .035, .9, -side * .7);
      // long thin centipede legs with a sharp tip
      const leg = group(seg, side * r * .9, -.05, 0);
      legs.push([leg, side, i]);
      const knee = [side * .5, .32, -.04], ankle = [side * .72, -(.74 - i * .045) + .3, -.1], tip = [side * .78, -(.74 - i * .045) + .02, -.14];
      limbBetween(leg, obsidian, [0, 0, 0], knee, .06, .045);
      limbBetween(leg, obsidian, knee, ankle, .045, .03);
      limbBetween(leg, tarnishedGold, ankle, tip, .03, .004);
    }
  }
  const torso = group(monster, 0, 1.15, 0);
  mesh(torso, capsuleGeo(.4, .7), obsidian, 0, .05, 0).castShadow = true;
  // ribbed belly armor
  for (let i = 0; i < 6; i++) mesh(torso, flesh, tarnishedGold, 0, -.42 + i * .17, -.08, .44 - Math.abs(i - 2.5) * .03, .085, .4).castShadow = true;
  for (let i = 0; i < 5; i++) spike(torso, boneSpike, 0, -.3 + i * .22, .38, .4, .06, 1.25);
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) spike(torso, boneSpike, side * .32, .5 - i * .3, .25, .35, .05, 1.1, -side * .6);
  // long armored insect-dragon skull, held low and forward
  const head = group(torso, 0, .78, -.35);
  head.rotation.x = .25;
  mesh(head, flesh, obsidian, 0, 0, -.12, .25, .19, .44).castShadow = true;
  mesh(head, flesh, tarnishedGold, 0, .09, -.16, .23, .1, .4).castShadow = true;
  const mandibles = [];
  const antennae = [];
  for (const side of [-1, 1]) {
    // overhanging brow ridges
    spike(head, tarnishedGold, side * .12, .13, -.36, .2, .05, -1.35, -side * .35);
    // horns sweeping back
    spike(head, boneSpike, side * .13, .15, .02, .6, .06, 1.2, -side * .35);
    spike(head, boneSpike, side * .17, .05, .08, .4, .045, 1.35, -side * .7);
    // huge pincer jaws that open and snap
    const jaw = group(head, side * .13, -.1, -.38);
    mandibles.push([jaw, side]);
    limbBetween(jaw, tarnishedGold, [0, 0, 0], [side * .14, -.03, -.25], .055, .04);
    limbBetween(jaw, tarnishedGold, [side * .14, -.03, -.25], [side * .02, -.05, -.45], .04, .005);
    for (let t = 0; t < 3; t++) spike(jaw, boneSpike, side * (.12 - t * .04), -.03, -.2 - t * .07, .07, .015, -Math.PI / 2, side * 1.2);
    // whip feelers
    const feeler = group(head, side * .07, .13, -.5);
    antennae.push([feeler, side]);
    limbBetween(feeler, obsidian, [0, 0, 0], [side * .3, .35, -.3], .02, .012);
    limbBetween(feeler, obsidian, [side * .3, .35, -.3], [side * .65, .5, -.15], .012, .003);
    // extra little spider eyes
    mesh(head, smooth, redEye, side * .07, .1, -.5, .018, .014, .014);
    mesh(head, smooth, redEye, side * .16, .07, -.42, .016, .012, .012);
  }
  const eyes = [mesh(head, smooth, redEye, .12, .05, -.46, .045, .03, .03), mesh(head, smooth, redEye, -.12, .05, -.46, .045, .03, .03)];
  const arms = [];
  for (const side of [-1, 1]) {
    const arm = group(torso, side * .45, .3, -.2);
    arms.push(arm);
    limbBetween(arm, obsidian, [0, 0, 0], [side * .1, -.42, -.1], .1, .08);
    limbBetween(arm, obsidian, [side * .1, -.42, -.1], [0, -.78, -.38], .08, .065);
    spike(arm, boneSpike, side * .1, -.42, -.05, .25, .04, 1.6);
    for (let f = -1; f <= 1; f++) {
      const claw = mesh(arm, cone, tarnishedGold, f * .06, -.95, -.45, .035, .32, .035);
      claw.rotation.x = Math.PI + .7;
    }
  }
  const menace = bossLight(torso, 0xff2030, 3, 0, .8, -.8, 5);
  const result = enemyResult(monster, torso, arms, eyes, spec, { baseY: 1.15, eyeMats: [redEye, redWarn], head });
  result.animate = (t, walking) => {
    segments.forEach((seg, i) => {
      seg.position.x = Math.sin(t * (walking ? 6 : 1.5) - i * .8) * .08;
      seg.rotation.y = Math.sin(t * (walking ? 6 : 1.5) - i * .8) * .12;
    });
    head.rotation.y = Math.sin(t * .9) * .18;
    head.rotation.z = Math.sin(t * .6) * .08;
    for (const [jaw, side] of mandibles) jaw.rotation.y = side * (Math.max(0, Math.sin(t * 2.3)) * .45 + (result.strike > 0 ? .6 : 0));
    for (const [feeler, side] of antennae) { feeler.rotation.z = side * Math.sin(t * 4 + side) * .25; feeler.rotation.x = Math.sin(t * 3.1 + side) * .2; }
    for (const [leg, side, i] of legs) leg.rotation.x = Math.sin(t * (walking ? 12 : 2) + i * 1.1 + (side > 0 ? Math.PI : 0)) * (walking ? .35 : .06);
  };
  result.onDeath = () => { menace.intensity = 0; };
  return result;
}
function miniCrawler(parent) {
  const bug = group(parent);
  for (let i = 0; i < 3; i++) {
    mesh(bug, flesh, obsidian, 0, .18, i * .22, .17, .14, .14);
    blade(bug, goldPlate, 0, .26, i * .22, .3, 0, Math.PI / 2);
    for (const side of [-1, 1]) limbBetween(bug, obsidian, [side * .12, .16, i * .22], [side * .3, 0, i * .22 - .05], .025, .02);
  }
  for (const side of [-1, 1]) mesh(bug, smooth, redEye, side * .06, .22, -.13, .025, .02, .02);
  return { root: bug, animate: t => { bug.position.y = Math.abs(Math.sin(t * 8)) * .03; } };
}

// 2. Crystal Widow: a giant armored spider with a glowing crystal orb on its back.
function buildWidow(x, z, spec) {
  const monster = group(world, x, 0, z);
  const torso = group(monster, 0, 1.05, 0);
  mesh(torso, flesh, obsidian, 0, .1, .55, .62, .5, .7).castShadow = true;
  for (let i = 0; i < 4; i++) blade(torso, silverPlate, 0, .45 - i * .05, .2 + i * .25, .5, 0, Math.PI / 2, -.4);
  mesh(torso, smooth, orbGlass, 0, .85, .45, .48, .48, .48);
  const core = mesh(torso, crystalCore, crystalGlow, 0, .85, .45, .2, .26, .2);
  mesh(torso, flesh, darkArmor, 0, .05, -.15, .42, .36, .45).castShadow = true;
  mesh(torso, crystalCore, blueGem, 0, .05, -.55, .1, .14, .06);
  const head = group(torso, 0, .25, -.55);
  mesh(head, flesh, darkArmor, 0, 0, 0, .26, .24, .26);
  mesh(head, cone, silverPlate, 0, .12, -.08, .22, .3, .2).rotation.x = -.3;
  for (const side of [-1, 1]) blade(head, silverPlate, side * .18, .1, .05, .6, -side * .5, side * 1.2);
  const eyes = [];
  for (const [ex, ey, s] of [[-.09, .02, .045], [.09, .02, .045], [-.05, .09, .025], [.05, .09, .025]]) eyes.push(mesh(head, smooth, redEye, ex, ey, -.24, s, s * .7, .02));
  for (let i = -3; i <= 3; i++) {
    const fang = mesh(head, cone, fangMat, i * .035, -.15, -.2, .016, .09, .016);
    fang.rotation.x = Math.PI;
  }
  mesh(head, smooth, mouthGlow, 0, -.11, -.2, .1, .03, .03);
  const legs = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const leg = group(monster, side * .45, 1.1, -.2 + i * .3);
      legs.push(leg);
      const spread = -.5 + i * .35;
      const knee = [side * 1.05, .65, spread * .7];
      const foot = [side * 1.65, -1.05, spread * 1.6];
      limbBetween(leg, darkArmor, [0, 0, 0], knee, .07, .06);
      limbBetween(leg, darkArmor, knee, foot, .06, .03);
      blade(leg, silverPlate, knee[0], knee[1] + .05, knee[2], .35, -side * .6, side * Math.PI / 2);
    }
  }
  const arms = [];
  for (const side of [-1, 1]) {
    const arm = group(torso, side * .32, .1, -.45);
    arms.push(arm);
    limbBetween(arm, darkArmor, [0, 0, 0], [side * .2, -.4, -.25], .07, .06);
    blade(arm, silverPlate, side * .2, -.45, -.25, .8, Math.PI + side * .3, side * Math.PI / 2);
  }
  const glow = bossLight(torso, 0x5a6dff, 3, 0, .9, .3, 6);
  const result = enemyResult(monster, torso, arms, eyes, spec, { baseY: 1.05, eyeMats: [redEye, redWarn], head });
  result.animate = (t, walking) => {
    legs.forEach((leg, i) => { leg.rotation.x = walking ? Math.sin(t * 9 + i * 1.7) * .22 : Math.sin(t * 1.2 + i) * .03; });
    core.rotation.y = t;
    glow.intensity = 2.5 + Math.sin(t * 2.5) * 1;
  };
  result.onDeath = () => { glow.intensity = 0; };
  return result;
}
function miniSpider(parent) {
  const spider = group(parent);
  mesh(spider, flesh, obsidian, 0, .22, .1, .17, .14, .2);
  mesh(spider, flesh, darkArmor, 0, .2, -.1, .11, .1, .12);
  blade(spider, silverPlate, 0, .32, .05, .22, 0, Math.PI / 2, -.4);
  for (const side of [-1, 1]) {
    mesh(spider, smooth, redEye, side * .04, .23, -.21, .02, .018, .01);
    for (let i = 0; i < 4; i++) {
      limbBetween(spider, darkArmor, [side * .08, .22, -.05 + i * .07], [side * .26, .34, -.1 + i * .1], .018, .016);
      limbBetween(spider, darkArmor, [side * .26, .34, -.1 + i * .1], [side * .38, 0, -.15 + i * .14], .016, .01);
    }
  }
  return { root: spider, animate: t => { spider.position.y = Math.abs(Math.sin(t * 10)) * .025; } };
}

// 3. Abyss Kraken: a floating crowned kraken with gold-banded tentacles.
function buildKraken(x, z, spec) {
  const monster = group(world, x, 0, z);
  const torso = group(monster, 0, 1.55, 0);
  mesh(torso, flesh, squidSkin, 0, .2, .05, .55, .62, .55).castShadow = true;
  for (let i = 0; i < 5; i++) {
    const angle = (i - 2) * .42;
    const petal = mesh(torso, smooth, petalMat, Math.sin(angle) * .3, .75 + Math.cos(angle) * .1, .05, .16, .55, .07);
    petal.rotation.z = -angle;
    petal.rotation.x = .25;
  }
  mesh(torso, ring, goldPlate, 0, .48, -.5, .2, .2, .25);
  mesh(torso, new T.CircleGeometry(1, 32), voidMat, 0, .48, -.53, .15, .15, 1).rotation.y = Math.PI;
  const eyes = [mesh(torso, smooth, redEye, -.2, .15, -.5, .08, .035, .03), mesh(torso, smooth, redEye, .2, .15, -.5, .08, .035, .03)];
  eyes[0].rotation.z = -.4;
  eyes[1].rotation.z = .4;
  for (const side of [-1, 1]) bar(torso, squidSkin, side * .2, .22, -.5, .2, .05, .05, side * .45);
  mesh(torso, cone, petalMat, 0, -.12, -.48, .14, .25, .08).rotation.x = Math.PI + .3;
  const tentacles = [];
  for (let i = 0; i < 8; i++) {
    const angle = i / 8 * Math.PI * 2;
    const base = group(torso, Math.sin(angle) * .38, -.3, Math.cos(angle) * .38);
    base.rotation.y = angle;
    const joints = chain(base, squidSkin, 12, .22, .13, .8, -.12, true);
    joints[0].rotation.x = 1.75;
    tentacles.push(joints);
  }
  const arms = [tentacles[4][0], tentacles[3][0]];
  const glow = bossLight(torso, 0xd040ff, 6, 0, .2, -1, 6);
  const result = enemyResult(monster, torso, arms, eyes, spec, { baseY: 1.55, eyeMats: [redEye, redWarn] });
  result.animate = t => {
    tentacles.forEach((joints, k) => joints.forEach((joint, i) => {
      if (i) joint.rotation.x = -.1 - i * .012 + Math.sin(t * 2 + k * .9 + i * .55) * .22;
      joint.rotation.z = Math.sin(t * 1.4 + k + i * .4) * .08;
    }));
    glow.intensity = 5 + Math.sin(t * 2) * 1.5;
  };
  result.onDeath = () => { glow.intensity = 0; };
  return result;
}
function miniKraken(parent) {
  const squid = group(parent, 0, .9, 0);
  mesh(squid, flesh, squidSkin, 0, 0, 0, .2, .17, .2);
  mesh(squid, ring, goldPlate, 0, .12, 0, .13, .13, .06).rotation.x = Math.PI / 2;
  for (const side of [-1, 1]) mesh(squid, smooth, redEye, side * .07, 0, -.17, .03, .02, .01);
  const legs = [];
  for (let i = 0; i < 6; i++) {
    const angle = i / 6 * Math.PI * 2;
    const base = group(squid, Math.sin(angle) * .12, -.1, Math.cos(angle) * .12);
    base.rotation.y = angle;
    const joints = chain(base, squidSkin, 5, .07, .035, .7, .3, false);
    joints[0].rotation.x = 2.6;
    legs.push(joints);
  }
  return { root: squid, animate: t => {
    squid.position.y = .9 + Math.sin(t * 2) * .12;
    legs.forEach((joints, k) => joints.forEach((joint, i) => { if (i) joint.rotation.x = .3 + Math.sin(t * 3 + k + i) * .25; }));
  } };
}

// 4. Inferno Drake: a fire dragon with glowing crystal plates and burning wings.
function buildDrake(x, z, spec, size = 1) {
  const monster = group(world, x, 0, z);
  const torso = group(monster, 0, 1.3, 0);
  mesh(torso, capsuleGeo(.48, .7), dragonHide, 0, 0, .15, 1, 1, 1).rotation.x = .5;
  for (let i = 0; i < 5; i++) mesh(torso, crystalCore, pinkCrystal, 0, .4 - i * .2, -.42 + i * .03, .42 - Math.abs(i - 2) * .06, .17, .12);
  for (let i = 0; i < 6; i++) mesh(torso, cone, dragonHide, 0, .5 - i * .05, .2 + i * .16, .05, .2, .05).rotation.x = -.6;
  const neck = chain(group(torso, 0, .45, -.2), dragonHide, 4, .2, .17, .4, -.28, false);
  const head = group(neck[3], 0, .25, 0);
  head.rotation.x = 1.1;
  mesh(head, flesh, dragonHide, 0, 0, 0, .2, .22, .3);
  mesh(head, flesh, dragonHide, 0, -.1, -.28, .13, .07, .2);
  mesh(head, smooth, lavaGlow, 0, -.16, -.3, .1, .03, .17);
  for (let i = -2; i <= 2; i++) mesh(head, cone, fangMat, i * .04, -.12, -.42, .014, .06, .014).rotation.x = Math.PI;
  for (const side of [-1, 1]) {
    const horn = mesh(head, cone, pinkCrystal, side * .12, .2, .12, .04, .3, .04);
    horn.rotation.x = .9;
    horn.rotation.z = -side * .3;
  }
  const eyes = [mesh(head, smooth, shine(0xffc040), .12, .07, -.2, .04, .025, .02), mesh(head, smooth, shine(0xffc040), -.12, .07, -.2, .04, .025, .02)];
  const wings = [];
  for (const side of [-1, 1]) {
    const wing = group(torso, side * .3, .45, .2);
    wings.push(wing);
    limbBetween(wing, dragonHide, [0, 0, 0], [side * 1.1, .9, .2], .06, .04);
    const membrane = mesh(wing, wingGeo, wingMat, 0, 0, .1, side * 1.9, 1.5, 1);
    membrane.rotation.y = .15 * side;
    blade(wing, pinkCrystal, side * 1.1, .9, .2, .35, -side * .4);
  }
  const tail = chain(group(torso, 0, -.25, .6), dragonHide, 9, .22, .16, .85, 1.35, false);
  tail.slice(1).forEach(joint => { joint.rotation.x = .12; });
  const flame = mesh(tail[8], smooth, lavaGlow, 0, .3, 0, .12, .2, .12);
  for (const side of [-1, 1]) {
    limbBetween(monster, dragonHide, [side * .35, 1.15, .35], [side * .45, .55, .55], .17, .12);
    limbBetween(monster, dragonHide, [side * .45, .55, .55], [side * .45, .05, .3], .12, .09);
    for (let f = -1; f <= 1; f++) {
      const claw = mesh(monster, cone, pinkCrystal, side * .45 + f * .07, .05, .12, .035, .18, .035);
      claw.rotation.x = -Math.PI / 2;
    }
  }
  const arms = [];
  for (const side of [-1, 1]) {
    const arm = group(torso, side * .4, .2, -.3);
    arms.push(arm);
    limbBetween(arm, dragonHide, [0, 0, 0], [side * .1, -.35, -.15], .09, .07);
    for (let f = -1; f <= 1; f++) {
      const claw = mesh(arm, cone, pinkCrystal, side * .1 + f * .04, -.42, -.22, .025, .13, .025);
      claw.rotation.x = Math.PI + .4;
    }
  }
  const fire = bossLight(torso, 0xff6a20, 7, 0, .3, -1, 7);
  monster.scale.setScalar(size);
  const result = enemyResult(monster, torso, arms, eyes, spec, { baseY: 1.3, eyeMats: [eyes[0].material, redWarn], head });
  result.animate = (t, walking) => {
    wings.forEach((wing, i) => { wing.rotation.z = (i ? -1 : 1) * (.2 + Math.sin(t * (walking ? 5 : 1.6)) * .25); });
    tail.forEach((joint, i) => { joint.rotation.z = Math.sin(t * 1.6 - i * .5) * .1; });
    flame.scale.setScalar(.12 + Math.sin(t * 13) * .03);
    fire.intensity = 6 + Math.sin(t * 9) * 1.5;
  };
  result.onDeath = () => { fire.intensity = 0; };
  return result;
}
function miniDrake(parent) {
  const baby = buildDrake(0, 0, levels[0], .32);
  baby.root.traverse(item => { if (item.isLight) item.intensity = 0; });
  baby.root.removeFromParent();
  parent.add(baby.root);
  baby.root.position.set(0, 0, 0);
  return { root: baby.root, animate: t => baby.animate(t, true) };
}

// 5. Mirror Phantom: a pale, cloaked phantom that hides in floating mirrors.
function buildPhantom(x, z, spec) {
  const monster = group(world, x, 0, z);
  const torso = group(monster, 0, 1.25, 0);
  const head = group(torso, 0, .75, 0);
  mesh(head, flesh, paleMat, 0, 0, 0, .26, .3, .3);
  mesh(head, flesh, paleMat, 0, .1, .18, .22, .24, .3);
  // A long pale hood that sweeps back and curls like smoke.
  const hood = chain(group(head, 0, .18, .25), paleMat, 6, .17, .17, .85, .55, false);
  hood.slice(1).forEach((joint, i) => { joint.rotation.x = .3 + i * .08; });
  mesh(head, smooth, voidMat, 0, -.02, -.22, .17, .14, .08);
  const eyes = [mesh(head, smooth, blueEye, .1, .02, -.24, .05, .025, .02), mesh(head, smooth, blueEye, -.1, .02, -.24, .05, .025, .02)];
  mesh(torso, collarGeo, crimson, 0, .45, 0, .32, .32, .28).rotation.x = Math.PI / 2;
  mesh(torso, collarGeo, crimson, 0, .35, 0, .28, .28, .25).rotation.x = Math.PI / 2;
  mesh(torso, flesh, shadowCloak, 0, .05, 0, .36, .55, .3);
  const tatters = [];
  for (let ring2 = 0; ring2 < 2; ring2++) {
    for (let i = 0; i < 14; i++) {
      const angle = i / 14 * Math.PI * 2 + ring2 * .22;
      const strip = blade(torso, (i + ring2) % 4 ? shadowCloak : crimson, Math.sin(angle) * (.3 + ring2 * .1), .25 - ring2 * .35, Math.cos(angle) * (.3 + ring2 * .1), 1.05 - ring2 * .2, Math.PI + .25, angle + Math.PI / 2);
      tatters.push(strip);
    }
  }
  const arms = [];
  for (const side of [-1, 1]) {
    const arm = group(torso, side * .42, .3, -.05);
    arms.push(arm);
    limbBetween(arm, shadowCloak, [0, 0, 0], [side * .25, -.45, -.25], .09, .06);
    limbBetween(arm, shadowCloak, [side * .25, -.45, -.25], [side * .2, -.75, -.55], .06, .04);
    for (let f = -2; f <= 2; f++) {
      const claw = mesh(arm, cone, paleMat, side * .2 + f * .035, -.82, -.62, .015, .16, .015);
      claw.rotation.x = Math.PI + .7;
    }
  }
  const aura = bossLight(torso, 0x8a4dff, 7, 0, .5, -.8, 7);
  const result = enemyResult(monster, torso, arms, eyes, spec, { baseY: 1.25, eyeMats: [blueEye, blueWarn], head });
  result.animate = t => {
    tatters.forEach((strip, i) => { strip.rotation.x = Math.sin(t * 3 + i) * .18; });
    hood.forEach((joint, i) => { if (i) joint.rotation.z = Math.sin(t * 1.8 - i * .6) * .12; });
    head.rotation.z = Math.sin(t * .9) * .08;
    aura.intensity = 6 + Math.sin(t * 2.2) * 2;
  };
  result.onDeath = () => { aura.intensity = 0; };
  return result;
}
function mirrorMinion(parent) {
  const frame = group(parent, 0, 1.5, 0);
  mesh(frame, hexRing, goldPlate, 0, 0, 0, .45, .6, .45);
  mesh(frame, hexGlass, mirrorGlass, 0, 0, 0, .45, .6, 1);
  const face = group(frame, 0, -.05, .05);
  mesh(face, flesh, paleMat, 0, 0, 0, .1, .13, .06);
  mesh(face, ring, crimson, 0, -.14, 0, .1, .1, .05).rotation.x = Math.PI / 2;
  for (const side of [-1, 1]) mesh(face, smooth, blueEye, side * .04, 0, -.05, .02, .01, .01);
  return { root: frame, animate: t => {
    frame.position.y = 1.5 + Math.sin(t * 1.5 + frame.id) * .15;
    frame.rotation.y = Math.sin(t * .7 + frame.id) * .5;
  } };
}

// Minions travel with their boss.
const minionMakers = {
  wyrm: [miniCrawler, [[-1.2, .3], [1.2, .3], [0, -1.1], [-.9, 2.8], [.9, 2.8]], 1],
  widow: [miniSpider, [[-1.5, -1], [1.5, -1], [-.7, -1.5], [.7, -1.5], [0, -1.9]], 1],
  kraken: [miniKraken, [[-1.6, -.6], [1.6, -.6], [-1, -1.6], [1, -1.6], [0, 1.5]], 1],
  drake: [miniDrake, [[-1.3, -.9], [1.3, -.9], [0, -1.7]], 1],
  phantom: [mirrorMinion, [[-1.4, .2], [1.4, .2], [0, 1.3]], 1]
};

// ---------- Making the bosses scary: glowing veins, lumpy muscle, jaws of teeth, smoke ----------
// Branching veins painted on a canvas, used to make veins glow under the skin.
const veinTexture = paintedTexture(512, 512, (ctx) => {
  const random = seeded(4242);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 512, 512);
  const branch = (x, y, angle, width, life) => {
    ctx.lineCap = "round";
    while (life-- > 0 && width > .3) {
      const nx = x + Math.cos(angle) * 6, ny = y + Math.sin(angle) * 6;
      ctx.strokeStyle = "rgba(255,255,255," + Math.min(1, width / 3) + ")";
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      x = (nx + 512) % 512;
      y = (ny + 512) % 512;
      angle += (random() - .5) * .7;
      width *= .985;
      if (random() < .06) branch(x, y, angle + (random() < .5 ? -1 : 1) * (.5 + random() * .6), width * .7, life * .6);
    }
  };
  for (let i = 0; i < 16; i++) branch(random() * 512, random() * 512, random() * 6.28, 2.5 + random() * 2.5, 90);
}, 2);
veinTexture.colorSpace = T.NoColorSpace;
const veinedMaterials = [];
function addVeins(material, color, power) {
  material.emissive = new T.Color(color);
  material.emissiveMap = veinTexture;
  material.emissiveIntensity = power;
  material.userData.veinPower = power;
  material.needsUpdate = true;
  veinedMaterials.push(material);
}
addVeins(obsidian, 0xff1424, .9);
addVeins(squidSkin, 0xff2adf, .85);
addVeins(dragonHide, 0xff5a0a, 1.2);
addVeins(paleMat, 0x9a50ff, .5);
wingMat.emissiveMap = veinTexture;
wingMat.emissiveIntensity = .9;
// Wet, slimy shine on the skin.
for (const material of [squidSkin, paleMat]) material.clearcoat = 1;
// Lumpy, muscly skin instead of perfectly smooth balls.
const flesh = (() => {
  const geometry = new T.SphereGeometry(1, 72, 54);
  const points = geometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i), y = points.getY(i), z = points.getZ(i);
    const lumps = .06 * Math.sin(x * 5.1 + y * 2.3) * Math.sin(z * 4.7 - y * 3.1)
      + .035 * Math.sin(x * 11 + z * 9.3) * Math.sin(y * 10.2)
      + .015 * Math.sin(x * 23 + y * 19) * Math.sin(z * 21);
    const k = 1 + lumps;
    points.setXYZ(i, x * k, y * k, z * k);
  }
  geometry.computeVertexNormals();
  return geometry;
})();
const gumMat = new T.MeshPhysicalMaterial({ color: 0x3a0610, roughness: .3, clearcoat: 1, emissive: 0x200004 });
const throatGlow = new T.MeshStandardMaterial({ color: 0x300000, emissive: 0xff2a10, emissiveIntensity: 2.6 });
const toothMat = new T.MeshPhysicalMaterial({ color: 0xe9e2cf, roughness: .35, clearcoat: .8 });
const droolMat = new T.MeshPhysicalMaterial({ color: 0xcfe8ff, roughness: .05, transmission: .6, transparent: true, opacity: .55 });
// A jaw full of jagged teeth that opens and snaps.
function maw(parent, x, y, z, size, glow = throatGlow) {
  const random = seeded(Math.round((x + 3) * 97 + (y + 3) * 31 + size * 1000));
  const head = group(parent, x, y, z);
  head.scale.setScalar(size);
  mesh(head, flesh, gumMat, 0, .02, 0, .5, .12, .45);
  mesh(head, smooth, glow, 0, 0, .12, .3, .1, .2);
  const teethRow = (holder, up) => {
    for (let i = 0; i < 15; i++) {
      const angle = (i / 14 - .5) * Math.PI * 1.15;
      const big = i === 2 || i === 12 ? 1.9 : 1;
      const length = (.09 + random() * .1) * big;
      const tooth = mesh(holder, cone, toothMat, Math.sin(angle) * .43, up ? -length / 2 : length / 2, -Math.cos(angle) * .38, .022 * big, length, .022 * big);
      tooth.rotation.set((up ? Math.PI : 0) + (random() - .5) * .3, 0, (random() - .5) * .35);
    }
  };
  const upper = group(head, 0, .06, 0);
  mesh(upper, flesh, gumMat, 0, .02, -.05, .48, .07, .42);
  teethRow(upper, true);
  const jaw = group(head, 0, -.02, .25);
  const lower = group(jaw, 0, 0, -.25);
  mesh(lower, flesh, gumMat, 0, -.03, -.05, .46, .07, .4);
  teethRow(lower, false);
  for (let i = 0; i < 3; i++) {
    const strand = mesh(head, limbGeo(.008, .004, 1), droolMat, -.2 + i * .2 + random() * .05, -.08, -.3 + random() * .1, 1, .14 + random() * .1, 1);
    strand.userData.base = strand.scale.y;
  }
  return jaw;
}
// Dark smoke that swirls around a boss.
const smokeSprite = paintedTexture(64, 64, (ctx) => {
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,.9)");
  g.addColorStop(.5, "rgba(255,255,255,.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
});
function smokeAura(parent, color, count = 160, radius = 2, embers = false) {
  const random = seeded(count * 7 + radius * 13);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = random() * 6.28, r = .5 + random() * radius;
    positions.set([Math.cos(a) * r, random() * (embers ? 2.6 : 1.4), Math.sin(a) * r], i * 3);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
  const material = new T.PointsMaterial({ color, size: embers ? .03 : .8, map: smokeSprite, transparent: true, opacity: embers ? .9 : .28, depthWrite: false, blending: embers ? T.AdditiveBlending : T.NormalBlending });
  const cloud = new T.Points(geometry, material);
  parent.add(cloud);
  return cloud;
}
const bossLooks = {
  wyrm: { smoke: 0x1a0505, embers: 0xff3020, jaws: head => [maw(head, 0, -.12, -.5, .3)] },
  widow: { smoke: 0x0c0a22, embers: 0x6a7dff, eyes: [[-.07, .03, -.2], [.07, .03, -.2], [-.13, .08, -.15], [.13, .08, -.15], [-.04, .1, -.19], [.04, .1, -.19]], jaws: head => [maw(head, 0, -.15, -.16, .32, mouthGlow)] },
  kraken: { smoke: 0x14051f, embers: 0xff40d0, eyes: [[-.22, .08, -.42], [.22, .08, -.42]], jaws: head => [maw(head, 0, -.18, -.42, .5, mouthGlow)] },
  drake: { smoke: 0x220800, embers: 0xff8a20, eyes: [[-.1, .05, -.27], [.1, .05, -.27]], jaws: head => [maw(head, 0, -.11, -.32, .3)] },
  phantom: { smoke: 0x0d0618, embers: 0xa070ff, eyes: [[-.07, .06, -.2], [.07, .06, -.2]], jaws: head => [maw(head, 0, -.12, -.2, .3, mouthGlow)] },
  knight: { smoke: 0x1a0a33, embers: 0xb36bff, keepColors: true, eyeMat: "violet", jaws: () => [] }
};
const darkened = new WeakSet();
const hellEye = new T.MeshBasicMaterial({ color: 0xff2a14, toneMapped: false });
const violetHellEye = new T.MeshBasicMaterial({ color: 0xd28cff, toneMapped: false });
const pupilSlit = new T.MeshBasicMaterial({ color: 0x000000 });
// Scary sounds made by the computer: a deep roar and a heartbeat.
// ---------- Sound: every sound is made by the computer, no files needed ----------
let audio = null;
const bus = {};
function sound() {
  if (!audio) {
    try { audio = new AudioContext(); } catch { return null; }
    bus.master = audio.createGain();
    const limiter = audio.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.ratio.value = 8;
    bus.master.connect(limiter).connect(audio.destination);
    for (const name of ["music", "guns", "monsters", "effects"]) {
      bus[name] = audio.createGain();
      bus[name].connect(bus.master);
    }
    // a little cave echo for gunshots
    bus.echo = audio.createDelay(1);
    bus.echo.delayTime.value = .19;
    const feedback = audio.createGain();
    feedback.gain.value = .28;
    const echoLevel = audio.createGain();
    echoLevel.gain.value = .35;
    bus.echo.connect(feedback).connect(bus.echo);
    bus.echo.connect(echoLevel).connect(bus.guns);
    // real cave reverb for gunshots: a short burst of echoes off rock walls
    bus.room = audio.createConvolver();
    bus.room.buffer = caveImpulse(audio);
    const roomLevel = audio.createGain();
    roomLevel.gain.value = .55;
    bus.room.connect(roomLevel).connect(bus.guns);
    applyVolumes();
  }
  if (audio.state === "suspended") audio.resume();
  return audio;
}
function applyVolumes() {
  if (!audio) return;
  const v = prefs.sound;
  bus.master.gain.value = v.muted ? 0 : (v.master / 100) ** 2;
  for (const name of ["music", "guns", "monsters", "effects"]) bus[name].gain.value = (v[name] / 100) ** 2 * 1.2;
}
let noiseBuffer = null;
function noise(a) {
  if (!noiseBuffer) {
    noiseBuffer = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const source = a.createBufferSource();
  source.buffer = noiseBuffer;
  return source;
}
function envelope(a, peak, attack, length, start = a.currentTime) {
  const gain = a.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  return gain;
}
function burst(channel, { freq = 1200, q = .7, type = "lowpass", peak = .6, length = .2, sweepTo = 0, delay = 0, echo = false }) {
  const a = sound();
  if (!a) return;
  const start = a.currentTime + delay;
  const source = noise(a);
  const filter = a.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, start);
  if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, start + length);
  filter.Q.value = q;
  const gain = envelope(a, peak, .004, length, start);
  source.connect(filter).connect(gain).connect(bus[channel]);
  if (echo) gain.connect(bus.echo);
  source.start(start, Math.random());
  source.stop(start + length + .05);
}
function tone(channel, { freq = 440, to = 0, wave = "sine", peak = .3, length = .3, attack = .005, delay = 0 }) {
  const a = sound();
  if (!a) return;
  const start = a.currentTime + delay;
  const osc = a.createOscillator();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, start);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, start + length);
  const gain = envelope(a, peak, attack, length, start);
  osc.connect(gain).connect(bus[channel]);
  osc.start(start);
  osc.stop(start + length + .05);
}
// ---------- Gunshots ----------
// A real shot is not a drum: it is a sharp CRACK, a gritty BLAST of air that dies fast,
// a short low PUNCH (noise, not a tone), the gun's metal parts clicking, and the cave echoing.
function caveImpulse(a) {
  const length = Math.floor(a.sampleRate * 1.7);
  const buffer = a.createBuffer(2, length, a.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i++) {
      const t = i / a.sampleRate;
      // early slap-backs off nearby rock, then a dense fading tail
      const early = [.023, .041, .067, .093].some(d => Math.abs(t - d - channel * .004) < .0015) ? .6 : 0;
      data[i] = ((Math.random() * 2 - 1) * Math.exp(-t * 3.6) * (t < .012 ? t / .012 : 1) + early * (Math.random() - .3)) * .5;
    }
  }
  return buffer;
}
let gunDrive = null;
function gunshot({ crack = .9, crackHz = 2000, crackLen = .014, blast = 1, blastHz = 3500, blastLen = .13, punch = .6, punchHz = 150, punchLen = .08, mech = [], room = .6, drive = 3 }) {
  const a = sound();
  if (!a) return;
  const now = a.currentTime + .002;
  const vary = () => .9 + Math.random() * .2; // every shot a little different
  if (!gunDrive) {
    gunDrive = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; gunDrive[i] = Math.tanh(x * 3) / Math.tanh(3); }
  }
  const out = a.createGain();
  out.gain.value = .75;
  const shaper = a.createWaveShaper();
  shaper.curve = gunDrive;
  const pre = a.createGain();
  pre.gain.value = drive / 3;
  pre.connect(shaper).connect(out);
  out.connect(bus.guns);
  const send = a.createGain();
  send.gain.value = room;
  out.connect(send).connect(bus.room);
  const layer = (type, hz, q, peak, attack, length, sweepTo, into) => {
    const source = noise(a);
    const filter = a.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(hz * vary(), now);
    if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, now + length);
    filter.Q.value = q;
    const gain = a.createGain();
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak * vary(), now + attack);
    gain.gain.exponentialRampToValueAtTime(.0001, now + length * vary());
    source.connect(filter).connect(gain).connect(into);
    source.start(now, Math.random() * 1.5);
    source.stop(now + length + .1);
  };
  layer("highpass", crackHz, .5, crack, .0006, crackLen, 0, pre);            // crack
  layer("lowpass", blastHz, .4, blast, .0012, blastLen, blastHz * .22, pre); // blast
  layer("lowpass", punchHz, .9, punch, .004, punchLen, punchHz * .6, out);   // punch of air
  for (const [delay, hz, level] of mech) {                                    // slide / bolt clicks
    const source = noise(a);
    const filter = a.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = hz * vary();
    filter.Q.value = 9;
    const gain = a.createGain();
    const t = now + delay;
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.exponentialRampToValueAtTime(level, t + .001);
    gain.gain.exponentialRampToValueAtTime(.0001, t + .035);
    source.connect(filter).connect(gain).connect(bus.effects);
    source.start(t, Math.random());
    source.stop(t + .06);
  }
}
// Each gun shot is drawn sample by sample, like a real recording:
// 1. supersonic CRACK of the bullet (rifles), 2. the muzzle BANG (a sharp pressure wave),
// 3. the BARK of hot gas, 4. a deep BOOM that drops in pitch, 5. a low RUMBLE rolling away.
// Every gun type keeps 4 slightly different shots so fast firing never sounds like a loop.
const shotBank = {};
function renderShot(a, p) {
  const sr = a.sampleRate, n = Math.floor(sr * p.len);
  const buffer = a.createBuffer(1, n, sr), d = buffer.getChannelData(0);
  const v = () => .88 + Math.random() * .24;
  const bang = p.bang * v(), boomHz = p.boomHz * v(), boomTau = p.boomTau * v(), barkTau = p.barkTau * v();
  const start = p.crack ? .0016 : 0; // muzzle bang comes just after the bullet's crack
  let lp = 0, lp2 = 0, rum = 0, phase = 0, hpIn = 0, hpOut = 0, peak = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    let x = 0;
    // 1. bullet crack: a tiny, very sharp N-shaped wave
    if (p.crack && t < .0005) x += .85 * (t < .00002 ? t / .00002 : 1 - 2 * (t / .0005));
    // 2. muzzle bang: jumps up, then sucks down below zero, then settles
    const m = t - start;
    if (m >= 0) {
      if (m < .00008) x += m / .00008;
      else if (m < bang) x += 1 - 1.7 * (m / bang);
      else if (m < bang * 1.8) x += -.7 * (1 - (m - bang) / (bang * .8));
      const white = Math.random() * 2 - 1;
      // 3. bark: bright gas noise that gets darker as it fades
      const cut = Math.min(.95, (p.barkHz * Math.exp(-m / .025) + 500) * 2 * Math.PI / sr);
      lp += (white - lp) * cut;
      lp2 += (lp - lp2) * cut;
      x += .95 * lp2 * Math.exp(-m / barkTau) * Math.min(1, m / .0004) * 2.2;
      // 4. boom: a low thump that drops in pitch
      phase += 2 * Math.PI * boomHz * (.45 + .55 * Math.exp(-m / .035)) / sr;
      x += p.boom * Math.sin(phase) * Math.exp(-m / boomTau) * Math.min(1, m / .0015);
      // 5. rumble: very low noise rolling away
      rum += (white - rum) * (230 * 2 * Math.PI / sr);
      x += p.rumble * 3 * rum * Math.exp(-m / (p.len * .28)) * Math.min(1, m / .01);
    }
    // loud like a real recording: squash the peaks
    x = Math.tanh(x * p.drive) / Math.tanh(p.drive);
    // take out any slow drift (a 25 Hz high-pass)
    const y = x - hpIn + .9967 * hpOut;
    hpIn = x; hpOut = y;
    d[i] = y;
    peak = Math.max(peak, Math.abs(y));
  }
  for (let i = 0; i < n; i++) d[i] *= .95 / peak;
  return buffer;
}
const shotTypes = {
  pistol: { bang: .0011, boomHz: 150, boomTau: .045, barkHz: 5200, barkTau: .022, boom: .55, rumble: .25, len: .55, drive: 2.2, room: .5, mech: [[.028, 4200, .2], [.05, 2600, .14]] },
  bigPistol: { bang: .0017, boomHz: 115, boomTau: .075, barkHz: 4200, barkTau: .035, boom: .8, rumble: .35, len: .8, drive: 2.6, room: .7, mech: [[.04, 3600, .25], [.07, 2200, .18]] },
  smg: { bang: .0009, boomHz: 165, boomTau: .03, barkHz: 5600, barkTau: .016, boom: .45, rumble: .18, len: .4, drive: 2.2, room: .35, mech: [[.018, 5200, .1]] },
  ar: { bang: .0012, crack: true, boomHz: 125, boomTau: .055, barkHz: 4800, barkTau: .026, boom: .65, rumble: .3, len: .75, drive: 2.5, room: .55, mech: [[.035, 3800, .12]] },
  ak: { bang: .0015, crack: true, boomHz: 105, boomTau: .07, barkHz: 3900, barkTau: .035, boom: .8, rumble: .35, len: .85, drive: 2.8, room: .6, mech: [[.04, 3100, .14]] },
  heavy: { bang: .0014, crack: true, boomHz: 100, boomTau: .06, barkHz: 4200, barkTau: .028, boom: .75, rumble: .32, len: .7, drive: 2.8, room: .5, mech: [[.025, 2900, .1]] },
  shotgun: { bang: .0026, boomHz: 78, boomTau: .12, barkHz: 3000, barkTau: .055, boom: 1, rumble: .5, len: 1.2, drive: 3, room: .9 },
  sniper: { bang: .0021, crack: true, boomHz: 68, boomTau: .15, barkHz: 3600, barkTau: .065, boom: 1, rumble: .55, len: 1.5, drive: 3.2, room: 1 }
};
function playShot(type) {
  const a = sound();
  if (!a) return;
  const p = shotTypes[type];
  if (!shotBank[type]) shotBank[type] = Array.from({ length: 4 }, () => renderShot(a, p));
  const source = a.createBufferSource();
  source.buffer = shotBank[type][Math.floor(Math.random() * 4)];
  source.playbackRate.value = .97 + Math.random() * .06;
  const out = a.createGain();
  out.gain.value = .85;
  source.connect(out).connect(bus.guns);
  const send = a.createGain();
  send.gain.value = p.room;
  out.connect(send).connect(bus.room);
  source.start(a.currentTime + .002);
  for (const [delay, hz, level] of p.mech || []) burst("effects", { freq: hz, type: "bandpass", q: 9, peak: level, length: .035, delay });
}
const gunSounds = {
  pistol: () => playShot("pistol"),
  bigPistol: () => playShot("bigPistol"),
  smg: () => playShot("smg"),
  ar: () => playShot("ar"),
  ak: () => playShot("ak"),
  heavy: () => playShot("heavy"),
  shotgun: () => {
    playShot("shotgun");
    // pump: shell out, slide back in
    burst("effects", { freq: 1100, type: "bandpass", q: 5, peak: .3, length: .07, delay: .38 });
    burst("effects", { freq: 2400, type: "bandpass", q: 7, peak: .32, length: .05, delay: .52 });
  },
  sniper: () => {
    playShot("sniper");
    // bolt: up, back, forward, down
    [[.5, 1900], [.6, 1300], [.74, 1500], [.83, 2300]].forEach(([delay, freq]) => burst("effects", { freq, type: "bandpass", q: 6, peak: .26, length: .045, delay }));
  },
  bow: () => { tone("guns", { freq: 210, to: 150, wave: "triangle", peak: .4, length: .22 }); burst("guns", { freq: 900, type: "bandpass", q: 1.2, peak: .35, length: .25, sweepTo: 3000 }); },
  sword: () => burst("guns", { freq: 600, type: "bandpass", q: 2, peak: .5, length: .28, sweepTo: 2800 })
};
function gunSound(spec) {
  let base = spec.kind === "sword" ? "sword" : spec.kind === "bow" ? "bow" : spec.kind === "minigun" ? "heavy" : spec.base || (spec.kind === "sniper" ? "sniper" : "ar");
  if (base === "pistol" && ["deagle", "revolver"].includes(spec.look?.type)) base = "bigPistol";
  if (["rpk", "m249"].includes(Object.keys(weapons).find(key => weapons[key] === spec))) base = "heavy";
  (gunSounds[base] || gunSounds.ar)();
}
const sfx = {
  empty: () => burst("effects", { freq: 2500, type: "bandpass", q: 6, peak: .35, length: .04 }),
  reload: () => {
    burst("effects", { freq: 1800, type: "bandpass", q: 5, peak: .4, length: .05 });
    burst("effects", { freq: 900, type: "bandpass", q: 3, peak: .3, length: .12, delay: .1 });
    burst("effects", { freq: 2200, type: "bandpass", q: 6, peak: .5, length: .05, delay: .55 });
    burst("effects", { freq: 1300, type: "bandpass", q: 5, peak: .55, length: .06, delay: .8 });
  },
  hit: () => tone("effects", { freq: 1900, peak: .18, length: .06, wave: "triangle" }),
  headshot: () => { tone("effects", { freq: 1320, peak: .35, length: .35, wave: "triangle" }); tone("effects", { freq: 1980, peak: .2, length: .45, wave: "sine", delay: .03 }); },
  streak: () => [523, 659, 784, 1046].forEach((f, i) => tone("effects", { freq: f, peak: .22, length: .3, wave: "square", delay: i * .07 })),
  ace: () => [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone("effects", { freq: f, peak: .25, length: .5, wave: "sawtooth", delay: i * .08 })),
  minionDie: () => { tone("monsters", { freq: 700, to: 90, wave: "sawtooth", peak: .3, length: .45 }); burst("monsters", { freq: 800, peak: .3, length: .3, sweepTo: 150 }); },
  swipe: () => { burst("monsters", { freq: 400, type: "bandpass", q: 1.5, peak: .6, length: .35, sweepTo: 2000 }); roarSound(.45); },
  // metal "clank" when armor stops a blow
  armorHit: () => { burst("effects", { freq: 3200, q: 6, type: "bandpass", peak: .5, length: .18 }); tone("effects", { freq: 1450, to: 1300, wave: "triangle", peak: .18, length: .35 }); tone("effects", { freq: 2380, wave: "sine", peak: .08, length: .3 }); },
  hurt: () => { tone("monsters", { freq: 110, to: 45, peak: .9, length: .3 }); burst("monsters", { freq: 500, peak: .6, length: .25, sweepTo: 100 }); tone("effects", { freq: 220, to: 150, wave: "sawtooth", peak: .15, length: .25, delay: .05 }); },
  bossDie: () => { roarSound(1.4); tone("monsters", { freq: 80, to: 25, wave: "sawtooth", peak: .6, length: 2.2 }); },
  diamond: () => [1046, 1318, 1568, 2093].forEach((f, i) => tone("effects", { freq: f, peak: .18, length: .5, wave: "sine", delay: i * .06 })),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone("effects", { freq: f, peak: .25, length: 1.2, wave: "triangle", delay: i * .15 })),
  lose: () => [392, 349, 311, 262].forEach((f, i) => tone("effects", { freq: f, peak: .25, length: .9, wave: "sawtooth", delay: i * .3 })),
  click: () => tone("effects", { freq: 900, peak: .08, length: .05, wave: "triangle" }),
  // picking up a gem: two glassy "tinks" (a crystal rings at odd, bell-like pitches) and a sparkle
  gemPickup: () => {
    for (const [delay, base] of [[0, 2093], [.075, 2794]]) {
      for (const [ratio, level] of [[1, .22], [2.76, .09], [5.4, .04]]) {
        tone("effects", { freq: base * ratio, peak: level, length: .55 - ratio * .05, wave: "sine", attack: .002, delay });
      }
    }
    burst("effects", { freq: 7000, type: "highpass", q: .5, peak: .12, length: .35, delay: .02 });
  },
  // the exit gate: heavy stone grinding, a rattling chain, then a clank when it locks open
  gateOpen: () => {
    burst("effects", { freq: 160, type: "lowpass", q: 1.5, peak: .7, length: 1.1, sweepTo: 260 });
    burst("effects", { freq: 520, type: "bandpass", q: 2, peak: .25, length: 1, sweepTo: 380 });
    tone("effects", { freq: 52, to: 44, wave: "sawtooth", peak: .18, length: 1 });
    for (let i = 0; i < 11; i++) burst("effects", { freq: 2300 + Math.random() * 1400, type: "bandpass", q: 8, peak: .16 + Math.random() * .1, length: .035, delay: .04 + i * .07 });
    burst("effects", { freq: 2600, type: "bandpass", q: 6, peak: .5, length: .22, delay: .82 });
    tone("effects", { freq: 1150, to: 1050, wave: "triangle", peak: .14, length: .5, delay: .82 });
    tone("effects", { freq: 70, to: 40, peak: .7, length: .35, delay: .82 });
  }
};
// ---------- Music: a different song for the menu and for every level ----------
// Notes: 1-7 = scale steps, a-g = the same steps one octave higher, "." = rest.
const scales = { minor: [0, 2, 3, 5, 7, 8, 10], harmonic: [0, 2, 3, 5, 7, 8, 11], phrygian: [0, 1, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10] };
const songs = {
  menu: { title: "Edge of the Mountain", bpm: 72, root: 50, scale: "minor", chords: [1, 6, 3, 7], lead: "bell",
    melody: "5.......4...3.....1.....2...3.......5.......6...5.......7...6...",
    bass: "1.......1.......", drums: { kick: "x...............", snare: "................", hat: "................" } },
  trail: { title: "March to the Peak", bpm: 112, root: 52, scale: "minor", chords: [1, 6, 7, 1], lead: "brass",
    melody: "1...1.3.5...5...6...5.4.3.......4...4.6.7...7...a...7.6.5.......",
    bass: "1.1.1.1.1.1.5.5.", drums: { kick: "x.......x.......", snare: "....x.x.....x.xx", hat: "x.x.x.x.x.x.x.x." } },
  cave: { title: "Crystal Echoes", bpm: 84, root: 57, scale: "phrygian", chords: [1, 2, 1, 7], lead: "bell",
    melody: "1.3.5.a.5.3.....2.4.6.b.6.4.....1.3.5.a.c.a.5...7.5.3.2.1.......",
    bass: "1.......1...5...", drums: { kick: "x.......x.......", snare: "................", hat: "..x...x...x...x." } },
  lake: { title: "Deep Water", bpm: 62, root: 42, scale: "dorian", chords: [1, 4, 1, 5], lead: "flute",
    melody: "5...........6...5...3...........2...........3...1...............",
    bass: "1...............", drums: { kick: "................", snare: "................", hat: "................", tom: "x.......x...x..." } },
  lava: { title: "Inferno", bpm: 146, root: 48, scale: "harmonic", chords: [1, 1, 6, 5], lead: "saw",
    melody: "1.1.3.1.5.4.3.2.1.1.3.1.6.5.4.3.1.1.3.1.6.6.5.5.7.7.6.5.4.3.2.7.",
    bass: "1111111111115555", drums: { kick: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", hat: "xxxxxxxxxxxxxxxx" } },
  maze: { title: "Mirror Maze", bpm: 96, root: 59, scale: "harmonic", chords: [1, 4, 5, 1], lead: "musicbox",
    melody: "a...7...6...7...a...e...d...c...b...a...7...6...5...7...a.......",
    bass: "1.......5.......", drums: { kick: "x...........x...", snare: "................", hat: "....x.......x..." } },
  summit: { title: "The Crystal Knight", bpm: 128, root: 50, scale: "minor", chords: [1, 6, 3, 7], lead: "brass",
    melody: "1...5...a...7.6.5.......3.4.5...6...5...4...3...2...5.......7...",
    bass: "1.1.1.11.1.1.1.1", drums: { kick: "x..x..x.x..x..x.", snare: "....x.......x...", hat: "x.x.x.x.x.x.x.x.", tom: "............xxxx" } }
};
const levelSongs = ["trail", "cave", "lake", "lava", "maze", "summit"];
const midi = n => 440 * 2 ** ((n - 69) / 12);
const noteOf = (song, step) => {
  const scale = scales[song.scale];
  return song.root + scale[(step - 1) % 7] + 12 * Math.floor((step - 1) / 7);
};
function stepFromChar(char) {
  if (char >= "1" && char <= "7") return Number(char);
  if (char >= "a" && char <= "g") return char.charCodeAt(0) - 96 + 7;
  return 0;
}
function musicNote(freq, when, length, voice, peak) {
  const a = audio;
  const start = a.currentTime + when;
  const out = a.createGain();
  out.gain.setValueAtTime(.0001, start);
  const filter = a.createBiquadFilter();
  filter.type = "lowpass";
  const oscs = [];
  const add = (type, f, detune = 0, level = 1) => {
    const o = a.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.detune.value = detune;
    const g = a.createGain();
    g.gain.value = level;
    o.connect(g).connect(filter);
    oscs.push(o);
  };
  if (voice === "pad") {
    add("sawtooth", freq, -9, .5); add("sawtooth", freq, 9, .5);
    filter.frequency.value = 900;
    out.gain.exponentialRampToValueAtTime(peak, start + length * .35);
    out.gain.exponentialRampToValueAtTime(.0001, start + length);
  } else if (voice === "bass") {
    add("sawtooth", freq, 0, .6); add("sine", freq / 2, 0, .8);
    filter.frequency.setValueAtTime(700, start);
    filter.frequency.exponentialRampToValueAtTime(160, start + length);
    out.gain.exponentialRampToValueAtTime(peak, start + .01);
    out.gain.exponentialRampToValueAtTime(.0001, start + length);
  } else if (voice === "brass") {
    add("sawtooth", freq, -5, .6); add("sawtooth", freq, 5, .6);
    filter.frequency.setValueAtTime(400, start);
    filter.frequency.exponentialRampToValueAtTime(2600, start + .08);
    filter.frequency.exponentialRampToValueAtTime(900, start + length);
    out.gain.exponentialRampToValueAtTime(peak, start + .05);
    out.gain.exponentialRampToValueAtTime(.0001, start + length);
  } else if (voice === "bell" || voice === "musicbox") {
    add("sine", freq, 0, 1); add("sine", freq * (voice === "bell" ? 2.76 : 4), 0, .25);
    filter.frequency.value = 6000;
    out.gain.exponentialRampToValueAtTime(peak, start + .005);
    out.gain.exponentialRampToValueAtTime(.0001, start + length * (voice === "bell" ? 2.5 : 1.2));
  } else if (voice === "flute") {
    add("sine", freq, 0, 1); add("triangle", freq * 2, 0, .1);
    filter.frequency.value = 3000;
    out.gain.exponentialRampToValueAtTime(peak, start + .12);
    out.gain.exponentialRampToValueAtTime(.0001, start + length * 1.6);
  } else {
    add("sawtooth", freq, -7, .5); add("square", freq, 7, .3);
    filter.frequency.setValueAtTime(3500, start);
    filter.frequency.exponentialRampToValueAtTime(600, start + length);
    out.gain.exponentialRampToValueAtTime(peak, start + .01);
    out.gain.exponentialRampToValueAtTime(.0001, start + length);
  }
  filter.connect(out).connect(bus.music);
  if (voice === "bell" || voice === "musicbox" || voice === "flute") out.connect(bus.echo);
  for (const o of oscs) { o.start(start); o.stop(start + length * 2.6 + .1); }
}
function drum(kind, when) {
  if (kind === "kick") tone("music", { freq: 120, to: 38, peak: .75, length: .25, delay: when });
  if (kind === "tom") tone("music", { freq: 150, to: 70, peak: .5, length: .3, delay: when });
  if (kind === "snare") { burst("music", { freq: 2200, type: "bandpass", q: .8, peak: .35, length: .16, delay: when }); tone("music", { freq: 190, to: 140, peak: .2, length: .08, delay: when }); }
  if (kind === "hat") burst("music", { freq: 8000, type: "highpass", peak: .09, length: .04, delay: when });
}
let musicTimer = 0, songStep = 0, nextNote = 0, playingSong = "";
function currentSong() { return phase === "story" ? "summit" : phase === "lobby" ? "menu" : levelSongs[current] || "trail"; }
function musicTick() {
  const a = audio;
  if (!a || a.state !== "running") return;
  const wanted = currentSong();
  if (wanted !== playingSong) {
    playingSong = wanted;
    songStep = 0;
    nextNote = a.currentTime + .15;
  }
  const song = songs[playingSong];
  const sixteenth = 60 / song.bpm / 4;
  if (nextNote < a.currentTime) nextNote = a.currentTime + .05;
  while (nextNote < a.currentTime + .25) {
    const step = songStep % 64, inBar = step % 16, bar = Math.floor(step / 16);
    const when = nextNote - a.currentTime;
    if (inBar === 0) {
      const chord = song.chords[bar];
      for (const offset of [0, 2, 4]) musicNote(midi(noteOf(song, chord + offset)), when, sixteenth * 16, "pad", .06);
    }
    const bassChar = song.bass[inBar];
    if (bassChar !== ".") {
      const root = noteOf(song, song.chords[bar] + (bassChar === "5" ? 4 : 0)) - 24;
      musicNote(midi(root), when, sixteenth * (song.bpm > 120 ? 1.6 : 3.5), "bass", .32);
    }
    const leadStep = stepFromChar(song.melody[step]);
    if (leadStep) musicNote(midi(noteOf(song, leadStep) + (song.lead === "musicbox" ? 12 : 0)), when, sixteenth * 3, song.lead, song.lead === "saw" ? .12 : .17);
    for (const kind of ["kick", "snare", "hat", "tom"]) if (song.drums[kind]?.[inBar] === "x") drum(kind, when);
    songStep++;
    nextNote += sixteenth;
  }
}
function startMusic() {
  if (!sound() || musicTimer) return;
  musicTimer = setInterval(musicTick, 60);
}
for (const type of ["pointerdown", "keydown"]) addEventListener(type, () => startMusic(), { passive: true });
function roarSound(power = 1) {
  const a = sound();
  if (!a) return;
  const now = a.currentTime, length = 1.6 * power;
  const noise = a.createBufferSource();
  const buffer = a.createBuffer(1, a.sampleRate * length, a.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  noise.buffer = buffer;
  const low = a.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.setValueAtTime(900, now);
  low.frequency.exponentialRampToValueAtTime(120, now + length);
  const growl = a.createOscillator();
  growl.type = "sawtooth";
  growl.frequency.setValueAtTime(95, now);
  growl.frequency.exponentialRampToValueAtTime(38, now + length);
  const wobble = a.createOscillator();
  const wobbleGain = a.createGain();
  wobble.frequency.value = 23;
  wobbleGain.gain.value = 18;
  wobble.connect(wobbleGain).connect(growl.frequency);
  const volume = a.createGain();
  volume.gain.setValueAtTime(0, now);
  volume.gain.linearRampToValueAtTime(.55 * power, now + .12);
  volume.gain.exponentialRampToValueAtTime(.001, now + length);
  noise.connect(low);
  growl.connect(low);
  low.connect(volume).connect(bus.monsters);
  for (const node of [noise, growl, wobble]) { node.start(now); node.stop(now + length); }
}
function heartbeat(strength) {
  const a = sound();
  if (!a) return;
  for (const [delay, pitch] of [[0, 62], [.22, 52]]) {
    const now = a.currentTime + delay;
    const beat = a.createOscillator();
    beat.frequency.setValueAtTime(pitch, now);
    beat.frequency.exponentialRampToValueAtTime(30, now + .15);
    const gain = a.createGain();
    gain.gain.setValueAtTime(.5 * strength, now);
    gain.gain.exponentialRampToValueAtTime(.001, now + .2);
    beat.connect(gain).connect(bus.monsters);
    beat.start(now);
    beat.stop(now + .22);
  }
}
let nextBeat = 0;
// Red fear at the edges of the screen when a boss is close.
function updateFear(dt) {
  const fear = $("fear");
  let level = 0;
  if (phase === "playing" && enemy?.hp > 0 && !enemy.dormant) {
    const d = Math.hypot(enemy.root.position.x - position.x, enemy.root.position.z - position.z);
    level = clamp(1 - (d - 2.5) / 7, 0, 1);
  }
  const beat = Math.pow(Math.max(0, Math.sin(time * (3 + level * 3))), 10);
  fear.style.opacity = (level * (.45 + beat * .35)).toFixed(3);
  if (level > .15 && time > nextBeat) {
    heartbeat(.3 + level * .7);
    nextBeat = time + 1.15 - level * .55;
  }
}
function makeScary(boss, spec) {
  const look = bossLooks[spec.beast];
  if (!look) return;
  const jaws = look.jaws(boss.head || boss.torso);
  const inverse = 1 / boss.root.scale.x;
  // Darker, dirtier, wetter skin: no more toy colors.
  boss.root.traverse(item => {
    if (look.keepColors || !item.isMesh || darkened.has(item.material) || item.material.transparent) return;
    darkened.add(item.material);
    if (item.material === hellEye || veinedMaterials.includes(item.material)) return;
    item.material.color?.multiplyScalar(.55);
    if (item.material.emissive?.getHex()) item.material.emissiveIntensity *= .45;
    if (item.material.roughness !== undefined) item.material.roughness = Math.max(.25, item.material.roughness * .7);
  });
  // Burning blood-red eyes that stare at you.
  // Burning slit-pupil eyes, placed right on the monster's real eyes.
  const stare = [];
  for (const eye of boss.eyes || []) {
    if (!eye?.isMesh) continue;
    const holder = group(eye.parent, eye.position.x, eye.position.y, eye.position.z);
    holder.scale.copy(eye.scale).multiplyScalar(1.25);
    holder.rotation.copy(eye.rotation);
    mesh(holder, eye.geometry, look.eyeMat === "violet" ? violetHellEye : hellEye, 0, 0, 0, 1, .7, 1);
    mesh(holder, smooth, pupilSlit, 0, 0, -.9, .14, .62, .12);
    eye.visible = false;
    stare.push(holder);
  }
  const eyeLight = new T.PointLight(look.eyeMat === "violet" ? 0xb050ff : 0xff1010, 2.5, 3.5, 2);
  (boss.head || boss.torso).add(eyeLight);
  boss.eyeMats = look.eyeMat === "violet" ? [violetHellEye, violetHellEye] : [hellEye, hellEye];
  eyeLight.position.set(0, .05, -.5);
  const smoke = smokeAura(boss.root, look.smoke, 90, 2.2 * inverse, false);
  smoke.scale.setScalar(1);
  const embers = smokeAura(boss.root, look.embers, 60, 2 * inverse, true);
  const before = boss.animate;
  boss.animate = (t, walking) => {
    before?.(t, walking);
    const snap = boss.strike > 0 ? .75 : 0;
    for (const jaw of jaws) jaw.rotation.x = .18 + Math.max(0, Math.sin(t * 1.9)) * .3 + snap;
    const blink = (t * .37) % 4 < .08 ? .1 : 1;
    for (const eye of stare) eye.children.forEach(part => { part.scale.y = (part.material === pupilSlit ? .62 : .7) * blink; });
    eyeLight.intensity = 2 + Math.sin(t * 9) * .6 + snap * 4;
    smoke.rotation.y = t * .25;
    embers.rotation.y = -t * .4;
    embers.position.y = (t * .3) % 1 - .5;
  };
  const died = boss.onDeath;
  boss.onDeath = () => { died?.(); smoke.visible = embers.visible = false; };
}
// Round, soft dust and snowflakes instead of little squares.
for (const cloud of [dust, snowfall]) {
  cloud.material.map = smokeSprite;
  cloud.material.transparent = true;
  cloud.material.depthWrite = false;
  cloud.material.needsUpdate = true;
}
// Heartbeat: the glowing veins pulse.
function pulseVeins(t) {
  const beat = Math.pow(Math.max(0, Math.sin(t * 5)), 8) + .6 * Math.pow(Math.max(0, Math.sin(t * 5 - .7)), 8);
  for (const material of veinedMaterials) material.emissiveIntensity = material.userData.veinPower * (.55 + beat * .9);
}
// Screen shake when bosses roar or hit you.
let shake = 0;
const roared = new WeakSet();
const bossBuilders = { wyrm: buildWyrm, widow: buildWidow, kraken: buildKraken, drake: buildDrake, phantom: buildPhantom };
function buildBoss(x, z, spec) {
  if (bossBuilders[spec.beast]) return bossBuilders[spec.beast](x, z, spec);
  if (spec.beast === "knight") return buildKnight(x, z, spec);
  if (spec.beast === "wraith") return buildWraith(x, z, spec);
  return buildWolf(x, z, spec, spec.beast === "alpha");
}
// Every big monster comes with a pack of little minions that follow it around.
function minionWolf(boss, x, z, size) {
  const pup = buildWolf(0, 0, levels[0], false);
  pup.root.traverse(item => { if (item.isLight) item.intensity = 0; });
  const inverse = 1 / boss.root.scale.x;
  const holder = group(boss.root, x * inverse, 0, z * inverse);
  holder.scale.setScalar(inverse);
  holder.add(pup.root);
  pup.root.position.set(0, 0, 0);
  pup.root.scale.setScalar(size);
  return pup;
}
function buildEnemy(x, z, spec) {
  const boss = buildBoss(x, z, spec);
  if (["wolf", "alpha", "wraith"].includes(spec.beast)) boss.root.scale.multiplyScalar(1.3);
  // The Crystal Knight is the giant final boss.
  if (spec.beast === "knight") boss.root.scale.multiplyScalar(1.7);
  // The Golden Wyrm towers over you.
  if (spec.beast === "wyrm") boss.root.scale.multiplyScalar(1.5);
  const pups = [];
  const maker = minionMakers[spec.beast];
  if (maker) {
    const inverse = 1 / boss.root.scale.x;
    for (const [mx, mz] of maker[1]) {
      const holder = group(boss.root, mx * inverse, 0, mz * inverse);
      holder.scale.setScalar(inverse);
      const minion = maker[0](holder);
      pups.push(minion);
    }
  }
  const spots = {
    wolf: [[-.95, .75, .5], [.95, .75, .5], [0, 1.35, .45]],
    alpha: [[-1, .8, .55], [1, .8, .55], [-.6, 1.5, .5], [.6, 1.5, .5]],
    knight: [[-1.2, -.6, .75], [1.2, -.6, .75], [-1.5, .5, .7], [1.5, .5, .7]]
  }[spec.beast] || [];
  for (const [mx, mz, size] of spots) pups.push(minionWolf(boss, mx, mz, size));
  if (spec.beast === "wraith") {
    for (const [mx, mz, size] of [[-1.1, .7, .55], [1.1, .7, .55], [0, 1.4, .5]]) {
      const imp = ghost(boss.root, mx / 1.25, 0, mz / 1.25, size);
      pups.push({ root: imp.body, animate: t => { imp.body.position.y = .15 + Math.sin(t * 2 + mx) * .08; } });
    }
  }
  const bossAnimate = boss.animate;
  boss.animate = (t, walking) => {
    bossAnimate?.(t, walking);
    pups.forEach((pup, index) => pup.animate?.(t + index * .7, walking));
  };
  boss.minions = pups.length;
  boss.minionList = pups.map(pup => ({ body: pup.root, alive: true }));
  makeScary(boss, spec);
  return boss;
}

var caveRoof = [];
var smashLook = null;
function buildCave(spec) {
  caveRoof = [];
  world.traverse(item => { if (item.isInstancedMesh) item.dispose(); });
  world.clear();
  crystals = [];
  embers = [];
  treasure = null;
  const random = seeded(57 + current * 113);
  const theme = spec.theme;
  const outdoor = theme !== "cave";
  const brick = theme === "maze" || theme === "summit";
  let spawn;
  let foe;
  const cliffs = [];
  const wallRock = [];
  const floorRock = [];
  const scatter = [];
  const roof = [];
  const hanging = [];
  const rising = [];
  const puddles = [];
  const caps = [];
  const blocks = [];
  const tops = [];
  const leaves = [];
  const snowPatches = [];
  const banners = [];
  let wallTorches = 0;
  map.forEach((line, row) => line.forEach((value, col) => {
    const [x, z] = at(col, row);
    if (value === "#" && !line.slice(Math.max(col - 1, 0), col + 2).some(tile => tile !== "#")
      && (map[row - 1]?.[col] ?? "#") === "#" && (map[row + 1]?.[col] ?? "#") === "#") return;
    if (value === "S") {
      const slab = group(world, x, 0, z);
      for (let i = 0; i < 6; i++) mesh(slab, flatStone, darkRock, 0, .45 + .45 * i, (i % 2 - .5) * .3, 1.46, .66, 1.4);
      secretSlab = slab;
      floorRock.push([x, -.115, z, cell, .22, cell, 0, .8]);
      if (brick) tops.push([x, 3.45, z, cell + .18, .5, cell + .18, 0, .8]);
      return;
    }
    if (value === "#") {
      if (brick) {
        // Stone-brick maze walls with a cap, climbing ivy and hanging banners, like the picture.
        blocks.push([x, 1.7, z, cell + .02, 3.6, cell + .02, 0, .75 + .25 * random()]);
        tops.push([x, 3.55, z, cell + .18, .22, cell + .18, 0, .8 + .2 * random()]);
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const next = map[row + dz]?.[col + dx];
          if (!next || next === "#") continue;
          if (random() < .45) {
            const along = (random() - .5) * 2.4;
            const length = 1 + random() * 2.4;
            for (let k = 0; k < length * 14; k++) {
              const y = 3.4 - k * .07 - random() * .05;
              if (y < .2) break;
              const drift = along + Math.sin(k * .5) * .08 + (random() - .5) * .25;
              leaves.push([x + dx * 1.565 + (dz ? drift : 0), y, z + dz * 1.565 + (dx ? drift : 0),
                1 + random() * .7, 1 + random() * .7, 1, random() * 6.28, .55 + random() * .55]);
            }
          }
          if (random() < .12) banners.push([x + dx * 1.6, z + dz * 1.6, dx, dz]);
        }
      } else {
        const tall = theme === "trail" ? 1.5 + random() * 1.4 : theme === "cliffs" ? 5.5 + random() * 3 : 4.2;
        cliffs.push([x, tall / 2 - .2, z, 1.55, tall, 1.55, random() * 6.28, .62 + .38 * random()]);
        for (let i = 0; i < 4; i++) {
          const edge = i * Math.PI / 2;
          wallRock.push([x + 1.44 * Math.cos(edge), .46 + random() * (tall - 1.9), z + 1.44 * Math.sin(edge),
            .44 + random() * .35, .68 + random() * .77, .55 + random() * .4, random() * 3, .55 + random() * .4]);
        }
        if ((theme === "cliffs" || theme === "trail") && random() < .9) {
          caps.push([x, tall - .35, z, 1.5 + random() * .35, .25 + random() * .3, 1.5 + random() * .35, random() * 6.28, .95]);
        }
      }
      return;
    }
    floorRock.push([x, -.115, z, cell + .03, .22, cell + .03, 0, .52 + .48 * random()]);
    if (!outdoor) roof.push([x, 3.95 + random() * .15, z, 1.95, .5 + random() * .25, 1.95, random() * 6.28, .45 + .4 * random()]);
    if (random() < (brick ? .2 : .45)) {
      scatter.push([x + (random() - .5) * 2.6, .053, z + (random() - .5) * 2.6, .21, .14, .3, random() * 8, .6]);
    }
    if (!outdoor && random() < .4) {
      const count = 1 + Math.floor(random() * 3);
      const cx = x + (random() - .5) * 1.8;
      const cz = z + (random() - .5) * 1.8;
      for (let i = 0; i < count; i++) {
        const length = .35 + random() * .9;
        hanging.push([cx + (random() - .5) * .5, 3.75 - length / 2, cz + (random() - .5) * .5, .06 + random() * .1, length, .06 + random() * .1, random() * 6, .7 + random() * .3]);
      }
    }
    if (!outdoor && random() < .22 && value === ".") {
      const side = random() < .5 ? -1 : 1;
      const height = .25 + random() * .6;
      const alongX = random() < .5;
      rising.push([x + (alongX ? side * 1.25 : (random() - .5) * 1.6), height / 2 - .02, z + (alongX ? (random() - .5) * 1.6 : side * 1.25),
        .08 + random() * .1, height, .08 + random() * .1, random() * 6, .7 + random() * .3]);
    }
    if (theme !== "cliffs" && random() < (brick ? .22 : .14) && value === ".") {
      puddles.push([x + (random() - .5) * 1.4, .006, z + (random() - .5) * 1.4, .35 + random() * .5, .01, .25 + random() * .4, random() * 6, 1]);
    }
    if ((theme === "cliffs" || theme === "trail") && random() < .5) {
      snowPatches.push([x + (random() - .5) * 2, .0, z + (random() - .5) * 2, .5 + random() * .8, .05, .4 + random() * .7, random() * 6, 1]);
    }
    if (value === "." && theme !== "cliffs" && wallTorches < (brick ? 4 : 3) && random() < (brick ? .12 : .07)) {
      const wall = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dz]) => map[row + dz]?.[col + dx] === "#");
      if (wall) {
        embers.push(placeTorch(x, z, col, row, brick, theme === "trail"));
        wallTorches++;
      }
    }
    if (value === "P") {
      spawn = [x, z, map[row][col + 1] !== "#" ? -Math.PI / 2 : Math.PI];
      embers.push(placeTorch(x, z, col, row, brick, theme === "trail", .98, -1.08));
    }
    if (value === "D") makeDiamond(x, z);
    if (value === "E") gate = buildGate(x, z, col, row);
    if (value === "M") foe = [x, z];
    if (value === "T") {
      treasure = group(world, x, 0, z);
      for (let i = 0; i < 4; i++) bar(treasure, brown, 0, .15 + i * .083, 0, .65, .075, .41);
      bar(treasure, gold, 0, .43, 0, .72, .097, .48);
      bar(treasure, treasureTint, 0, .35, -.223, .12, .085, .028);
    }
  }));
  function batch(geometry, material, transforms, flip = false) {
    if (!transforms.length) return;
    const instance = new T.InstancedMesh(geometry, material, transforms.length);
    instance.castShadow = true;
    instance.receiveShadow = true;
    const pose = new T.Object3D();
    const tint = new T.Color();
    transforms.forEach(([x, y, z, sx, sy, sz, angle, lt], index) => {
      pose.position.set(x, y, z);
      pose.scale.set(sx, sy, sz);
      pose.rotation.set(flip ? Math.PI : 0, angle, 0);
      pose.updateMatrix();
      instance.setMatrixAt(index, pose.matrix);
      instance.setColorAt(index, tint.setRGB(lt, lt, lt));
    });
    world.add(instance);
    return instance;
  }
  smashLook = {
    floor: brick ? wetCobble : (theme === "cliffs" || theme === "trail") ? snowRock : wetFloor,
    wall: brick ? brickWall : (theme === "cliffs" || theme === "trail") ? snowRock : caveWall,
    roof: outdoor ? null : darkRock
  };
  if (brick) {
    batch(box, brickWall, blocks);
    batch(box, capStone, tops);
    batch(leafGeo, leafMat, leaves);
    batch(box, wetCobble, floorRock);
  } else {
    batch(cliffGeo, (theme === "cliffs" || theme === "trail") ? snowRock : caveWall, cliffs);
    batch(flatStone, (theme === "cliffs" || theme === "trail") ? snowRock : rock, wallRock);
    batch(box, (theme === "cliffs" || theme === "trail") ? snowRock : wetFloor, floorRock);
  }
  if (!outdoor) {
    caveRoof = [batch(ceilingGeo, darkRock, roof), batch(spikeGeo, dripstone, hanging, true)].filter(Boolean);
    batch(spikeGeo, dripstone, rising);
  }
  batch(flatStone, rock, scatter);
  batch(smooth, puddle, puddles);
  batch(ceilingGeo, snowMat, caps);
  batch(smooth, snowMat, snowPatches);
  for (const [bx, bz, dx, dz] of banners) {
    const hang = group(world, bx, 2.35, bz);
    hang.rotation.y = Math.atan2(dx, dz);
    const cloth = mesh(hang, bannerGeo, bannerMat, 0, -.2, .02);
    cloth.castShadow = true;
    const pole = mesh(hang, roundCyl, darkSteel, 0, .62, .04, .02, 1, .02);
    pole.rotation.z = Math.PI / 2;
  }
  enemy = buildEnemy(...foe, spec);
  enemy.root.traverse(item => { if (item.isMesh && !item.material.transparent) item.castShadow = true; });
  if (spec.beast === "knight") {
    enemy.dormant = true;
    enemy.root.visible = false;
  }
  const foeCol = Math.round((foe[0] - at(0, 0)[0]) / cell), foeRow = Math.round((foe[1] - at(0, 0)[1]) / cell);
  embers.push(placeTorch(foe[0], foe[1], foeCol, foeRow, brick, spec.theme === "trail", .75, 1.2));
  settleTorches();
  return spawn;
}
// Each cave level gets its own color: crystal purple, deep-lake blue or glowing lava.
function applyMood(spec) {
  puddle.color.setHex(0x1b1a19);
  puddle.emissive.setHex(0);
  const looks = {
    crystal: [0x160d2a, .045, 0xa08aff, 1.15, 0x2a0a55, .6],
    lake: [0x06232a, .05, 0x7fd0e0, 1.05, 0x0a4a58, .8],
    lava: [0x2a0c03, .04, 0xffa060, 1.25, 0xff4a08, 1.8]
  };
  const look = looks[spec.mood];
  if (!look) return;
  scene.fog.color.setHex(look[0]);
  scene.fog.density = look[1];
  ambient.color.setHex(look[2]);
  ambient.intensity = look[3];
  puddle.emissive.setHex(look[4]);
  puddle.emissiveIntensity = look[5];
  if (spec.mood === "lava") puddle.color.setHex(0x4a1500);
}
function setScene(theme) {
  const cx = (map[0].length - 1) * cell / 2;
  const cz = (map.length - 1) * cell / 2;
  const outdoor = theme !== "cave";
  const night = theme === "maze" || theme === "summit";
  if (!vista.children.length) buildVista();
  vista.visible = outdoor;
  vista.position.set(cx, 0, cz);
  peakMat.color.setHex(night ? 0x4c5270 : 0xffffff);
  snowfall.visible = (theme === "cliffs" || theme === "trail");
  dust.visible = !snowfall.visible;
  dust.material.color.setHex(night ? 0xc89bff : 0xffd9a8);
  scene.background = theme === "cave" ? caveBackground : night ? nightSky : daySky;
  scene.environment = night ? nightSky : (theme === "cliffs" || theme === "trail") ? daySky : lobbyEnvironment;
  scene.fog.color.setHex(theme === "cave" ? 0x151718 : night ? 0x1b1830 : 0xc4ced8);
  scene.fog.density = theme === "cave" ? .05 : night ? .03 : .014;
  ambient.color.setHex(night ? 0x7a78c0 : (theme === "cliffs" || theme === "trail") ? 0xbfd4ec : 0xc3ccd7);
  ambient.groundColor.setHex(night ? 0x241a30 : 0x584235);
  ambient.intensity = theme === "cave" ? 1.05 : night ? .75 : 1.1;
  sun.color.setHex(night ? 0x9fb2ff : 0xfff0db);
  sun.intensity = theme === "cave" ? 0 : night ? 1.2 : 2.6;
  sun.position.set(cx + (night ? -20 : 24), 38, cz + 14);
  sun.target.position.set(cx, 0, cz);
  camera.far = outdoor ? 240 : 75;
  camera.updateProjectionMatrix();
}

const muzzle = new T.PointLight(0xffb668, 0, 4);
const boltGeo = new T.CylinderGeometry(.028, .028, 1, 5);
const tracer = mesh(scene, boltGeo, weaponTint, 0, 0, 0, 1, 1, 1);
const upAxis = new T.Vector3(0, 1, 0);
tracer.visible = false;
scene.add(muzzle);

// ---------- Real gun effects: flash, smoke, brass shells, kick, scope ----------
const flashTex = paintedTexture(128, 128, (ctx) => {
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,250,220,1)"); g.addColorStop(.18, "rgba(255,200,90,.95)");
  g.addColorStop(.45, "rgba(255,120,20,.45)"); g.addColorStop(1, "rgba(255,80,0,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 5; i++) {
    ctx.save(); ctx.translate(64, 64); ctx.rotate(i / 5 * Math.PI * 2 + .3);
    const spike = ctx.createLinearGradient(0, 0, 60, 0);
    spike.addColorStop(0, "rgba(255,230,150,.9)"); spike.addColorStop(1, "rgba(255,120,0,0)");
    ctx.fillStyle = spike; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(60, 0); ctx.lineTo(0, 5); ctx.fill(); ctx.restore();
  }
});
const smokeTex = paintedTexture(64, 64, (ctx) => {
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(200,200,200,.55)"); g.addColorStop(1, "rgba(200,200,200,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
});
const flash = new T.Sprite(new T.SpriteMaterial({ map: flashTex, blending: T.AdditiveBlending, depthWrite: false, transparent: true }));
flash.visible = false;
scene.add(flash);
const smokes = Array.from({ length: 10 }, () => {
  const sprite = new T.Sprite(new T.SpriteMaterial({ map: smokeTex, depthWrite: false, transparent: true, opacity: 0 }));
  sprite.visible = false; sprite.userData.life = 0; scene.add(sprite); return sprite;
});
const casingGeo = new T.CylinderGeometry(1, 1, 1, 10);
const shotgunShell = mat(0x9b1d18, 0, .6);
const casings = Array.from({ length: 18 }, () => {
  const m = new T.Mesh(casingGeo, brass);
  m.visible = false; m.userData = { vel: new T.Vector3(), spin: new T.Vector3(), life: 0, bounced: 0 };
  scene.add(m); return m;
});
let casingIndex = 0, smokeIndex = 0, flashLife = 0, gunKick = 0, kickPitch = 0;
const tipCache = new WeakMap();
const tempBox = new T.Box3();
// Find the end of the barrel on a gun model (forward is -z in the model).
function barrelTip(model) {
  if (tipCache.has(model)) return tipCache.get(model);
  model.updateMatrixWorld(true);
  const inverse = new T.Matrix4().copy(model.matrixWorld).invert();
  let tip = new T.Vector3(0, .1, -.4), best = Infinity;
  model.traverse(part => {
    if (!part.isMesh || !part.geometry) return;
    part.geometry.computeBoundingBox();
    tempBox.copy(part.geometry.boundingBox).applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, part.matrixWorld));
    if (tempBox.min.z < best) { best = tempBox.min.z; tip = new T.Vector3((tempBox.min.x + tempBox.max.x) / 2, (tempBox.min.y + tempBox.max.y) / 2, tempBox.min.z); }
  });
  tipCache.set(model, tip);
  return tip;
}
const recoilFor = spec => spec.kind === "sniper" ? .075 : spec.base === "shotgun" ? .06 : spec.base === "pistol" ? (spec.look?.type === "deagle" ? .05 : .028) : spec.kind === "minigun" ? .006 : spec.kind === "bow" ? .01 : .018;
function gunEffects(spec) {
  const model = hands.visible ? heldWeapon : player?.holder?.children[0];
  const right = new T.Vector3(1, 0, 0);
  if (model) {
    model.localToWorld(flash.position.copy(barrelTip(model)));
    right.set(1, 0, 0).applyQuaternion(model.getWorldQuaternion(new T.Quaternion()));
  } else flash.position.copy(muzzle.position);
  muzzle.position.copy(flash.position);
  const big = spec.kind === "sniper" || spec.base === "shotgun";
  if (spec.kind !== "bow") {
    flash.visible = !scoped;
    flash.scale.setScalar((big ? .55 : spec.base === "pistol" ? .3 : .4) * (hands.visible ? 1 : 1.5));
    flash.material.rotation = Math.random() * Math.PI;
    flashLife = .05;
    const puff = smokes[smokeIndex++ % smokes.length];
    puff.position.copy(flash.position);
    puff.visible = !scoped; puff.userData.life = 1; puff.userData.size = big ? .5 : .3;
    puff.userData.drift = new T.Vector3(aimDirection.x * .4, .35, aimDirection.z * .4);
    // Brass shell flies out to the right of the gun.
    if (spec.kind !== "minigun" || Math.random() < .5) {
      const shell = casings[casingIndex++ % casings.length];
      const sniper = spec.kind === "sniper", shot = spec.base === "shotgun";
      shell.material = shot ? shotgunShell : brass;
      shell.scale.set(shot ? .011 : sniper ? .007 : .0055, shot ? .06 : sniper ? .07 : spec.base === "pistol" ? .02 : .045, shot ? .011 : sniper ? .007 : .0055);
      shell.position.copy(flash.position).addScaledVector(aimDirection, -.35).addScaledVector(right, .04);
      shell.userData.vel.copy(right).multiplyScalar(1.6 + Math.random()).add(new T.Vector3(0, 1.8 + Math.random() * .8, 0)).addScaledVector(aimDirection, -.3);
      shell.userData.spin.set(Math.random() * 20, Math.random() * 20, Math.random() * 20);
      shell.userData.life = 4; shell.userData.bounced = 0; shell.visible = true;
    }
  }
  const kick = recoilFor(spec);
  gunKick = Math.min(.12, gunKick + kick);
  kickPitch = Math.min(.18, kickPitch + kick * (scoped ? 1.4 : 1));
  pitch = clamp(pitch + kick * .25, -.85, .62); // the gun climbs a little, like a real one
}
function updateGunEffects(dt) {
  flashLife -= dt;
  if (flash.visible && flashLife <= 0) flash.visible = false;
  gunKick = Math.max(0, gunKick - dt * gunKick * 14 - dt * .02);
  kickPitch = Math.max(0, kickPitch - dt * kickPitch * 9 - dt * .01);
  for (const puff of smokes) {
    if (!puff.visible) continue;
    puff.userData.life -= dt * .9;
    if (puff.userData.life <= 0) { puff.visible = false; continue; }
    const age = 1 - puff.userData.life;
    puff.position.addScaledVector(puff.userData.drift, dt);
    puff.scale.setScalar(puff.userData.size * (1 + age * 3));
    puff.material.opacity = .45 * puff.userData.life;
  }
  for (const shell of casings) {
    if (!shell.visible) continue;
    const d = shell.userData;
    d.life -= dt;
    if (d.life <= 0) { shell.visible = false; continue; }
    if (d.bounced < 3) {
      d.vel.y -= 9.8 * dt;
      shell.position.addScaledVector(d.vel, dt);
      shell.rotation.x += d.spin.x * dt; shell.rotation.y += d.spin.y * dt; shell.rotation.z += d.spin.z * dt;
      if (shell.position.y < .01 && d.vel.y < 0) {
        shell.position.y = .01;
        d.vel.multiplyScalar(.35); d.vel.y = -d.vel.y; d.spin.multiplyScalar(.5);
        d.bounced++;
        if (d.bounced === 1) tone("effects", { freq: 2600 + Math.random() * 900, peak: .05, length: .06 });
        if (d.bounced === 3) { shell.rotation.x = Math.PI / 2; shell.position.y = .006; }
      }
    }
  }
}
// Sniper scope: Z key or right-click looks through the scope.
let scoped = false;
const baseFov = camera.fov;
function setScope(on) {
  on = Boolean(on) && phase === "playing" && weapons[prefs.weapon]?.kind === "sniper" && !renderer.xr.isPresenting;
  if (on === scoped) return;
  scoped = on;
  $("scopeView").hidden = !on;
  camera.fov = on ? 14 : baseFov;
  camera.updateProjectionMatrix();
  if (on) burst("effects", { freq: 900, type: "bandpass", q: 3, peak: .12, length: .06 });
}
let secretSlab;
function makeStage() {
  if (lobbyPhoto) return [];
  mesh(stage, cylinder, darkRock, 0, -.18, 0, 2.3, .36, 2.3);
  mesh(stage, cylinder, floor, 0, -.065, 0, 1.32, .13, 1.32);
  const trim = mesh(stage, ring, gold, 0, .017, 0, 1.27, 1.27, 1.27);
  trim.rotation.x = -Math.PI / 2;
  const random = seeded(871);
  for (let i = 0; i < 30; i++) {
    const x = (random() - .5) * 16;
    const z = random() * 7 + 2.1;
    const prop = mesh(stage, flatStone, rock, x, random() * 2.7 - .3, z, .57 + random() * 1.6, .8 + random() * 2.7, .6 + random());
    prop.rotation.set(random() * .45, random() * 5, random() * .68);
  }
  mesh(stage, box, floor, 0, -.43, 2.1, 25, .22, 20);
  torch(stage, -1.7, 1.46, .9, true);
  torch(stage, 1.85, 1.57, 1.45, true);
  const glimmers = [];
  for (let i = 0; i < 34; i++) {
    const point = mesh(stage, sphere, i % 3 === 0 ? tealFlame : torchFlame, (random() - .5) * 7, random() * 3.4, random() * 4 - .2, .012, .012, .012);
    glimmers.push([point, point.position.y]);
  }
  return glimmers;
}
const stageGlimmers = makeStage();

// ---------- Armor you can buy with coins ----------
const chainTexture = paintedTexture(64, 64, (ctx) => {
  ctx.fillStyle = "#3a3a3a";
  ctx.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) {
    ctx.strokeStyle = "#d8d8d8";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x * 8 + (y % 2) * 4, y * 8 + 4, 3.4, 0, Math.PI * 2);
    ctx.stroke();
  }
}, 14);
const armorLooks = {
  leather: { body: new T.MeshStandardMaterial({ color: 0x4b5320, map: fabricTexture(), roughness: .85 }) },
  chain: { body: new T.MeshStandardMaterial({ color: 0x1c1e21, map: fabricTexture(), roughness: .75 }) },
  plate: { body: new T.MeshStandardMaterial({ color: 0x8b7652, map: fabricTexture(), roughness: .7, metalness: .05 }) },
  crystal: { body: new T.MeshStandardMaterial({ color: 0x2f3a2a, map: fabricTexture(), roughness: .8 }) }
};
function dressArmor(person, head, legs, arms) {
  const key = prefs.armor;
  if (key === "none" || !armorLooks[key]) return;
  const body = armorLooks[key].body;
  const strap = key === "leather" ? leather : key === "crystal" ? silverPlate : leather;
  // Chest and back piece
  mesh(person, torsoGeo, body, 0, 1.0, 0, 1.22, key === "chain" ? 1.0 : .93, .82);
  if (key !== "leather") mesh(person, pelvisGeo, body, 0, 1.0, 0, 1.2, key === "chain" ? 1.2 : .9, .9);
  mesh(person, roundCyl, strap, 0, 1.03, 0, .205, .05, .15);
  bar(person, brass, 0, 1.03, -.152, .05, .04, .01);
  if (key === "plate" || key === "crystal") {
    // Ridge down the middle of the breastplate and a neck guard
    bar(person, body, 0, 1.27, -.15, .02, .3, .02);
    mesh(person, collarGeo, body, 0, 1.46, 0, .085, .085, .07).rotation.x = Math.PI / 2;
  }
  if (key === "leather") {
    for (let i = 0; i < 4; i++) bar(person, leather, 0, 1.12 + i * .08, -.15, .2, .012, .01);
  }
  for (const [index, shoulder] of arms.entries()) {
    const side = index ? 1 : -1;
    // Shoulder pads (layered plates for metal armor)
    const layers = key === "leather" ? 1 : 3;
    for (let i = 0; i < layers; i++) {
      mesh(shoulder, smooth, body, side * .01, .01 - i * .045, 0, .092 - i * .006, .055, .092 - i * .006);
    }
    // Arm guards on the forearms
    mesh(shoulder, limbGeo(.058, .048, .17), body, 0, -.38, -.005);
    if (key === "crystal") {
      for (let i = 0; i < 3; i++) {
        const shard = mesh(shoulder, cone, crystalGlow, side * (.03 + i * .02), .07 + i * .01, -.02 + i * .03, .018, .09 - i * .015, .018);
        shard.rotation.z = -side * (.5 + i * .25);
      }
    }
  }
  for (const hip of legs) {
    if (key === "plate" || key === "crystal") {
      mesh(hip, limbGeo(.094, .074, .36), body, 0, -.2, 0);
      mesh(hip, smooth, body, 0, -.43, -.03, .07, .065, .05);
    }
    if (key !== "chain") mesh(hip, calfGeo, body, 0, -.45, .0, 1.15, .82, 1.15);
  }
  if (key === "plate" || key === "crystal") {
    // Open-face helmet with a nose guard, so you can still see the face
    mesh(head, hairCapGeo, body, 0, .012, .004, .124, .15, .134).rotation.x = .3;
    bar(head, body, 0, .02, -.122, .014, .07, .01);
    mesh(head, ring, body, 0, .045, .0, .12, .12, .14).rotation.x = Math.PI / 2;
  }
  if (key === "crystal") {
    mesh(person, smooth, crystalGlow, 0, 1.3, -.165, .035, .05, .02);
    const glow = new T.PointLight(0xa45cff, .6, 1.2);
    glow.position.set(0, 1.3, -.3);
    person.add(glow);
    for (const side of [-1, 1]) {
      const horn = mesh(head, cone, crystalGlow, side * .07, .14, .02, .016, .09, .016);
      horn.rotation.z = -side * .45;
    }
  }
}
function shopCard(key, item, wearing, onWear, onTakeOff) {
  const row = document.createElement("div");
  row.className = "shop-row";
  const text = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = item.name;
  const info = document.createElement("small");
  info.textContent = item.about + (item.bonus ? " · +" + item.bonus + " armor" : "");
  text.append(title, info);
  const button = document.createElement("button");
  const owned = !item.price || prefs.owned.includes(key);
  const reached = prefs.unlocked + 1;
  if (item.need && reached < item.need) {
    row.classList.add("locked");
    button.textContent = "🔒 Reach level " + item.need;
    button.disabled = true;
  } else if (wearing) {
    button.textContent = onTakeOff ? "Wearing · Take off" : "Wearing";
    button.disabled = !onTakeOff;
    if (onTakeOff) button.addEventListener("click", onTakeOff);
  } else if (owned) {
    button.textContent = "Wear";
    button.addEventListener("click", onWear);
  } else {
    button.textContent = "Buy · " + item.price + " coins";
    button.className = "launch";
    button.disabled = prefs.coins < item.price;
    button.addEventListener("click", () => {
      if (prefs.coins < item.price) return;
      prefs.coins -= item.price;
      prefs.owned.push(key);
      onWear();
    });
  }
  row.append(text, button);
  return row;
}
function updateShop() {
  $("coinTop").textContent = prefs.coins;
  $("shopCoins").textContent = "You have " + prefs.coins + " coins, " + maxHealth() + " hearts and " + maxArmor() + " armor. Beat monsters to earn coins. Reach new levels to unlock more gear.";
  const section = (label, cards) => {
    const block = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = label;
    const grid = document.createElement("div");
    grid.className = "shop-grid";
    grid.append(...cards);
    block.append(title, grid);
    return block;
  };
  const blocks = [section("Armor suits", Object.entries(armors).map(([key, item]) =>
    shopCard(key, item, prefs.armor === key, () => { prefs.armor = key; updateGear(); })))];
  for (const [slot, label] of Object.entries(gearSlots)) {
    blocks.push(section(label, Object.entries(gearItems).filter(([, item]) => item.slot === slot).map(([key, item]) =>
      shopCard(key, item, prefs.gear[slot] === key,
        () => { prefs.gear[slot] = key; updateGear(); },
        () => { delete prefs.gear[slot]; updateGear(); }))));
  }
  if (prefs.cheats.tank) blocks.unshift(tankShopBlock());
  $("shopList").replaceChildren(...blocks);
}
function tankShopBlock() {
  const block = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = "Vehicles";
  const row = document.createElement("div");
  row.className = "shop-row tank-row";
  const text = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = "🪖 Battle tank · one use";
  const info = document.createElement("small");
  info.textContent = "Call it in with T during a level. Smashes right through walls. Huge cannon (30 damage, blasts everything near where it hits), thick armor that takes 10 hits for you, lasts 60 seconds. Each tank works once. You have " + prefs.tanks + ".";
  text.append(name, info);
  const button = document.createElement("button");
  button.className = "launch";
  button.textContent = "Buy · " + TANK_PRICE + " coins";
  button.disabled = prefs.coins < TANK_PRICE;
  button.addEventListener("click", () => {
    if (prefs.coins < TANK_PRICE) return;
    prefs.coins -= TANK_PRICE;
    prefs.tanks++;
    save();
    sfx.diamond();
    updateGear();
  });
  row.append(text, button);
  block.append(title, row);
  return block;
}
function updateArmory() {
  const count = pickedCount();
  $("armoryCoins").textContent = armoryWarning || armoryNote || (count === slotNames.length
    ? "Ready! Keys 1-4 switch between these in the game. Tap one to swap it out."
    : "Pick 4 weapons. You have " + count + " of 4. Tap a weapon to add it, tap it again to take it out.");
  $("armoryCoins").classList.toggle("warn", Boolean(armoryWarning));
  const mine = document.createElement("div");
  mine.className = "my-loadout";
  for (const slot of slotNames) {
    const key = prefs.loadout[slot];
    const chip = document.createElement(key ? "button" : "span");
    chip.className = "loadout-chip" + (key ? "" : " empty");
    const number = document.createElement("b");
    number.textContent = loadoutSlots[slot].key;
    chip.append(number, key ? weapons[key].name : "Empty");
    if (key) chip.addEventListener("click", () => { chooseWeapon(key); updateArmory(); });
    mine.append(chip);
  }
  $("armoryList").replaceChildren(mine, ...Object.entries(weaponGroups).map(([label, keys]) => {
    const block = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = label;
    const grid = document.createElement("div");
    grid.className = "armory-grid";
    for (const key of keys) {
      const spec = weapons[key];
      const button = document.createElement("button");
      button.className = "gun-card";
      button.setAttribute("aria-pressed", Object.values(prefs.loadout).includes(key));
      const name = document.createElement("strong");
      name.textContent = spec.name;
      const info = document.createElement("small");
      info.textContent = spec.use + (autoGuns.has(key) ? " · Auto fire" : "") + " · " + spec.damage + " damage" + (magazines[key] ? " · " + magazines[key] + " bullets" : "");
      button.append(name, info);
      button.addEventListener("click", () => { chooseWeapon(key); updateArmory(); if (armoryWarning) $("armoryCoins").scrollIntoView({ block: "nearest" }); });
      grid.append(button);
    }
    block.append(title, grid);
    return block;
  }));
}
function showScreen(name) {
  document.body.dataset.screen = name;
  $("closePage").hidden = name === "home";
  for (const button of document.querySelectorAll("#tabs button")) button.setAttribute("aria-current", button.dataset.screen === name);
  $("shop").hidden = name !== "shop";
  $("armory").hidden = name !== "armory";
  if (name === "shop") updateShop();
  if (name === "armory") updateArmory();
}
for (const button of document.querySelectorAll("#tabs button")) button.addEventListener("click", () => showScreen(button.dataset.screen));
$("closePage").addEventListener("click", () => showScreen("home"));
let settingsOpenedAt = 0;
function openSettings(open) {
  if (open && document.pointerLockElement) { leavingLock = true; document.exitPointerLock(); }
  if (open && $("settings").hidden) settingsOpenedAt = performance.now();
  $("settings").hidden = !open;
  if (open) for (const input of document.querySelectorAll("#settings input[type=range]")) {
    input.value = prefs.sound[input.dataset.volume];
    input.nextElementSibling.textContent = input.value;
  }
  $("muteAll").checked = prefs.sound.muted;
  const playing = phase === "playing";
  if (!open && playing && prefs.mouseAim && matchMedia("(pointer: fine)").matches && !mouseLocked()) lockMouse();
  $("settingsTitle").textContent = playing ? "Paused" : "Settings";
  $("pauseButtons").hidden = !playing;
  $("nowPlaying").textContent = "Now playing: " + songs[currentSong()].title;
  input.clear();
  attackHeld = false;
}
for (const id of ["settingsBtn", "settingsGame"]) $(id).addEventListener("click", () => { sound(); startMusic(); openSettings(true); });
$("settingsClose").addEventListener("click", () => openSettings(false));
for (const input of document.querySelectorAll("#settings input[type=range]")) {
  input.addEventListener("input", () => {
    prefs.sound[input.dataset.volume] = Number(input.value);
    input.nextElementSibling.textContent = input.value;
    applyVolumes();
    save();
  });
  input.addEventListener("change", () => {
    const test = { guns: () => gunSound(weapons[prefs.weapon]), monsters: () => roarSound(.6), effects: sfx.headshot }[input.dataset.volume];
    test?.();
  });
}
$("muteAll").addEventListener("change", event => { prefs.sound.muted = event.target.checked; applyVolumes(); save(); });
for (const button of document.querySelectorAll("[data-graphics]")) button.addEventListener("click", () => { prefs.graphics = button.dataset.graphics; applyGraphics(); save(); });
addEventListener("keydown", event => {
  if ((event.key === "Escape" || event.key.toLowerCase() === "p") && !$("settings").hidden) {
    event.stopImmediatePropagation();
    // With mouse aim on, the same Esc press both frees the mouse (which opens this menu)
    // and arrives as a key press a moment later: don't let it close the menu again.
    if (event.repeat || performance.now() - settingsOpenedAt < 500) return;
    openSettings(false);
  }
});
$("resumeGame").addEventListener("click", () => openSettings(false));
$("quitGame").addEventListener("click", () => { pausedLevel = null; openSettings(false); lobby(); });
// Pause -> Home menu: change character, weapons or armor, then Resume the same level.
let pausedLevel = null;
$("homeFromPause").addEventListener("click", () => {
  ammoBank[prefs.weapon] = ammo; // remember bullets left in the gun you were holding
  pausedLevel = { armorMax: maxArmor(), position: position.clone(), yaw, pitch };
  $("settings").hidden = true;
  lobby();
  showScreen("home");
});
function resumeLevel() {
  if (!pausedLevel || needWeapons()) return;
  const saved = pausedLevel;
  pausedLevel = null;
  if (prefs.mouseAim && matchMedia("(pointer: fine)").matches) lockMouse();
  phase = "playing";
  $("lobby").hidden = true;
  $("gameUI").hidden = false;
  $("result").hidden = true;
  document.body.classList.add("gaming");
  stage.visible = false;
  world.visible = true;
  setScene(levels[current].theme);
  applyMood(levels[current]);
  position.copy(saved.position);
  yaw = saved.yaw;
  pitch = saved.pitch;
  // new armor counts right away; damage you already took stays
  const most = maxArmor();
  armor = clamp(armor + most - saved.armorMax, 0, most);
  player?.root.removeFromParent();
  player = avatar(world);
  equipHands();
  ammo = ammoBank[prefs.weapon] ?? magazines[prefs.weapon] ?? 0;
  reloadUntil = 0;
  attackHeld = false;
  input.clear();
  qualityHoldUntil = performance.now() + 2000;
  updateAmmo();
  updateWeaponBar();
  updateHud();
  updateCamera();
  tell("Back in the fight!");
}
$("resumeLevel").addEventListener("click", resumeLevel);
addEventListener("keydown", event => {
  if (event.key === "Escape" && phase === "lobby" && document.body.dataset.screen !== "home") showScreen("home");
});
$("bigPlay").addEventListener("click", () => {
  if (needWeapons()) return;
  const level = Math.min(selected ?? prefs.unlocked, prefs.unlocked);
  if (!prefs.seenStory) startStory(level); else play(level);
});
$("watchStory").addEventListener("click", () => startStory(null));

// ---------- The story movie (plays before your first game) ----------
const storyLines = [
  { at: .5, text: "Long ago, a giant blue diamond called the Heart of the Mountain kept the Mountain of Death peaceful." },
  { at: 8.5, text: "Then the Crystal Knight climbed to the summit... and stole it." },
  { at: 17.5, text: "The diamond's dark power woke up terrible monsters on every level of the mountain." },
  { at: 21.5, text: "Soldiers were sent to stop them. None of them came back." },
  { at: 25, text: "Now it's your turn, soldier. Find the diamonds. Defeat the bosses. Take back the Heart of the Mountain." }
];
const storyShots = [
  { at: 0, level: 0, kind: "mountains" },
  { at: 8, level: 5, kind: "knight" },
  { at: 17, level: 3, kind: "monster" },
  { at: 24.5, level: 0, kind: "hero" }
];
const storyEnd = 36;
// The ending, after you beat the Crystal Knight.
const endingLines = [
  { at: .5, text: "You did it, soldier. The Crystal Knight has fallen." },
  { at: 8.5, text: "The Heart of the Mountain is back where it belongs, and its light is shining again." },
  { at: 17, text: "One by one, the monsters fade away. The mountain is quiet at last." },
  { at: 24, text: "The Mountain of Death is safe. But somewhere out there, the Man in Black is still watching." }
];
const endingShots = [
  { at: 0, level: 5, kind: "fallen" },
  { at: 8, level: 5, kind: "heart" },
  { at: 16.5, level: 0, kind: "mountains" },
  { at: 23.5, level: 0, kind: "hero" }
];
const intro = { lines: storyLines, shots: storyShots, end: storyEnd, titleAt: 31, voice: 0,
  title: "The Mystery of the Man in Black<small>Level 1 · The Mountain of Death</small>" };
const ending = { lines: endingLines, shots: endingShots, end: 34, titleAt: 29, voice: storyLines.length, ending: true,
  title: "Mission complete<small>Thanks for playing, soldier!</small>" };
let story = null;
function viewSpot(distance) {
  const e = enemy.root.position;
  let best = null;
  for (let a = 0; a < 24; a++) {
    const angle = a / 24 * Math.PI * 2;
    for (let r = distance; r > 2; r -= .5) {
      const x = e.x + Math.sin(angle) * r, z = e.z + Math.cos(angle) * r;
      if (canStand(x, z, .75) && clearLine(x, z, e.x, e.z)) { if (!best || r > best.r) best = { x, z, r, angle }; break; }
    }
  }
  return best || { x: e.x + 4, z: e.z, r: 4, angle: Math.PI / 2 };
}
// ---------- Story narrator: a recorded soldier voice ----------
// The recordings (STORY_VOICE) are made on a Mac with work/make-voice.py. Without them,
// the browser's own voice reads the lines instead.
const narratorBuffers = [];
let narratorLoading = null, narratorEnd = 0, narratorSources = [];
function loadNarrator() {
  if (narratorLoading) return narratorLoading;
  const voices = typeof STORY_VOICE === "undefined" ? [] : STORY_VOICE;
  if (!voices.length || !sound()) return null;
  narratorLoading = Promise.all(voices.map((clip, index) => {
    const bytes = Uint8Array.from(atob(clip), c => c.charCodeAt(0));
    return audio.decodeAudioData(bytes.buffer).then(buffer => { narratorBuffers[index] = buffer; }).catch(() => {});
  }));
  return narratorLoading;
}
// The narrator's voice, clean and clear (no walkie-talkie effect).
let voiceIn = null;
function voiceBus() {
  if (voiceIn) return voiceIn;
  voiceIn = audio.createGain();
  const warm = audio.createBiquadFilter(); warm.type = "highpass"; warm.frequency.value = 70;
  const even = audio.createDynamicsCompressor(); even.threshold.value = -20; even.ratio.value = 2.5;
  const level = audio.createGain(); level.gain.value = 1.3;
  voiceIn.connect(warm).connect(even).connect(level).connect(bus.effects);
  return voiceIn;
}
function duckMusic(until) {
  if (!bus.music) return;
  const g = bus.music.gain, now = audio.currentTime, normal = (prefs.sound.music / 100) ** 2 * 1.2;
  g.cancelScheduledValues(now);
  g.setValueAtTime(g.value, now);
  g.linearRampToValueAtTime(normal * .35, now + .25);
  g.setValueAtTime(normal * .35, Math.max(now + .3, until));
  g.linearRampToValueAtTime(normal, Math.max(now + .3, until) + .6);
}
function stopNarration() {
  for (const source of narratorSources) { try { source.stop(); } catch {} }
  narratorSources = [];
  narratorEnd = 0;
  try { window.speechSynthesis?.cancel(); } catch {}
  if (audio && bus.music) { bus.music.gain.cancelScheduledValues(audio.currentTime); applyVolumes(); }
}
function speak(text, index) {
  if (prefs.sound.muted || !sound()) return;
  const clip = narratorBuffers[index];
  if (clip) {
    // Each line waits for the one before to finish, so lines never cut each other off.
    const delay = Math.max(.05, narratorEnd - audio.currentTime + .35);
    const start = audio.currentTime + delay;
    const source = audio.createBufferSource();
    source.buffer = clip;
    source.connect(voiceBus());
    source.start(start + .12);
    narratorSources.push(source);
    narratorEnd = start + .12 + clip.duration;
    duckMusic(narratorEnd);
    return;
  }
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const line = new SpeechSynthesisUtterance(text);
    const voices = synth.getVoices().filter(v => /^en/i.test(v.lang));
    // Best first: Apple's downloadable Premium/Enhanced voices, then the better built-in ones.
    line.voice = voices.find(v => /(Nathan|Evan|Tom|Aaron|Reed).*(Premium|Enhanced)/i.test(v.name))
      || voices.find(v => /Premium|Enhanced/i.test(v.name) && !/Zoe|Ava|Allison|Samantha|Susan|Serena|Kate|Karen|Moira|Tessa|Fiona|Veena/i.test(v.name))
      || voices.find(v => /Google UK English Male|Daniel/i.test(v.name)) || null;
    line.rate = .95;
    line.pitch = .85;
    line.volume = (prefs.sound.master / 100) * (prefs.sound.effects / 100);
    synth.speak(line);
  } catch {}
}
function startStory(level, script = intro) {
  sound();
  startMusic();
  loadNarrator();
  stopNarration();
  $("result").hidden = true;
  $("storyTitle").innerHTML = script.title;
  story = { time: 0, began: performance.now(), shot: -1, line: -1, after: level, script };
  $("story").hidden = false;
  $("storyTitle").classList.remove("show");
  $("storyText").textContent = "";
  $("storyFade").style.opacity = 1;
}
function setStoryShot(index) {
  const shot = story.script.shots[index];
  story.shot = index;
  play(shot.level);
  phase = "story";
  $("gameUI").hidden = true;
  if (hands) hands.visible = false;
  enemy.root.visible = true;
  if (story.script.ending) {
    // the monsters are gone; only the fallen Knight is left
    enemy.root.visible = shot.kind === "fallen" || shot.kind === "heart";
    if (enemy.root.visible) {
      enemy.hp = 0; enemy.dormant = false; enemy.root.rotation.z = -1.4; enemy.root.position.y = .34;
      enemy.root.updateMatrixWorld(true);
      story.center = new T.Box3().setFromObject(enemy.root).getCenter(new T.Vector3());
    }
    for (const minion of enemy.minionList || []) { minion.alive = false; minion.body.visible = false; }
    gate.position.y = 2.65;
  }
  const spot = viewSpot(shot.kind === "knight" || shot.kind === "heart" ? 9 : 7);
  story.spot = spot;
  story.shotStart = story.time;
  story.start = position.clone();
  if (shot.kind === "knight") { setTimeout(() => { if (story) { roarSound(1.2); shake = 1; } }, 3500); }
  if (shot.kind === "monster") setTimeout(() => { if (story) roarSound(.9); }, 1200);
  if (shot.kind === "heart") {
    story.heart = makeHeart(story.center.x, story.center.z);
    setTimeout(() => { if (story) sfx.gemPickup(); }, 2500);
  }
  $("storyFade").style.opacity = 0;
}
function storyTick(dt) {
  if (!story) return;
  story.time = (performance.now() - story.began) / 1000;
  const t = story.time;
  const { shots: storyShots, lines: storyLines, end: storyEnd } = story.script;
  if (story.shot + 1 < storyShots.length && t >= storyShots[story.shot + 1].at) setStoryShot(story.shot + 1);
  const upcoming = storyShots[story.shot + 1];
  if (upcoming && t >= upcoming.at - .5) $("storyFade").style.opacity = 1;
  const lineIndex = storyLines.findLastIndex(line => t >= line.at);
  if (lineIndex !== story.line && lineIndex >= 0) {
    story.line = lineIndex;
    const text = $("storyText");
    text.classList.remove("show");
    void text.offsetWidth;
    text.textContent = storyLines[lineIndex].text;
    text.classList.add("show");
    speak(storyLines[lineIndex].text, story.script.voice + lineIndex);
  }
  if (t > story.script.titleAt) $("storyTitle").classList.add("show");
  if (t > storyEnd - .6) $("storyFade").style.opacity = 1;
  if (t > storyEnd && !(audio && audio.currentTime < narratorEnd)) { finishStory(); return; }
  if (story.shot < 0) return;
  const shot = storyShots[story.shot];
  const local = t - story.shotStart;
  const e = enemy.root.position;
  const focus = new T.Vector3();
  enemy.animate?.(time, false);
  shake = Math.max(0, shake - dt);
  if (shot.kind === "mountains") {
    // slow flight up and around the mountain trail
    const a = local * .09;
    camera.position.set(story.start.x + Math.sin(a) * 3, 2.2 + local * .55, story.start.z + Math.cos(a) * 3);
    focus.set(e.x, 4 + local * .4, e.z);
  } else if (shot.kind === "knight") {
    // push in slowly on the Crystal Knight holding the diamond
    const k = Math.min(1, local / 8);
    const r = story.spot.r * (1 - k * .45);
    camera.position.set(e.x + Math.sin(story.spot.angle) * r, 1.1 + k * .5, e.z + Math.cos(story.spot.angle) * r);
    enemy.root.rotation.y = Math.atan2(camera.position.x - e.x, camera.position.z - e.z) + Math.PI;
    focus.set(e.x, 2.8 + k * .8, e.z);
  } else if (shot.kind === "fallen") {
    // high, slow circle looking down on the defeated Crystal Knight
    const c = story.center;
    const a = story.spot.angle + local * .06;
    camera.position.set(c.x + Math.sin(a) * 6, 9 - local * .3, c.z + Math.cos(a) * 6);
    focus.set(c.x, .5, c.z);
  } else if (shot.kind === "heart") {
    // the Heart of the Mountain rises out of the Knight and lights up the summit
    const heart = story.heart;
    const c = story.center;
    const k = Math.min(1, local / 6);
    heart.position.y = 1.5 + k * 5;
    heart.rotation.y = local * .6;
    heart.userData.light.intensity = 4 + k * 80;
    heart.userData.glow.material.opacity = .15 + k * .45;
    const a = story.spot.angle + .9 + local * .03;
    camera.position.set(c.x + Math.sin(a) * 6.5, 5.2, c.z + Math.cos(a) * 6.5);
    focus.set(c.x, heart.position.y - .6, c.z);
  } else if (shot.kind === "monster") {
    const a = story.spot.angle + local * .12;
    const r = Math.min(story.spot.r, 5.5);
    const x = e.x + Math.sin(a) * r, z = e.z + Math.cos(a) * r;
    camera.position.set(canStand(x, z, .2) ? x : e.x + Math.sin(story.spot.angle) * r, 1.4, canStand(x, z, .2) ? z : e.z + Math.cos(story.spot.angle) * r);
    enemy.root.rotation.y = Math.atan2(camera.position.x - e.x, camera.position.z - e.z) + Math.PI;
    focus.set(e.x, 1.6, e.z);
  } else {
    // behind the hero, looking up the mountain
    player.root.visible = true;
    player.root.position.copy(position);
    player.root.rotation.y = yaw;
    animateSoldier(player, dt, false);
    let back = 3.2 - Math.min(1.2, local * .12);
    while (back > .8 && !canStand(position.x + Math.sin(yaw) * back, position.z + Math.cos(yaw) * back, .35)) back -= .1;
    camera.position.set(position.x + Math.sin(yaw) * back, 1.9 + local * .08, position.z + Math.cos(yaw) * back);
    focus.set(position.x - Math.sin(yaw) * 10, 2.2, position.z - Math.cos(yaw) * 10);
  }
  camera.lookAt(focus);
  if (shake > 0) camera.position.y += (Math.random() - .5) * shake * .08;
}
function finishStory() {
  const level = story?.after;
  const wasEnding = story?.script?.ending;
  story = null;
  stopNarration();
  prefs.seenStory = true;
  save();
  $("story").hidden = true;
  $("storyTitle").classList.remove("show");
  $("storyFade").style.opacity = 0;
  if (wasEnding) { lobby(); showVictory(); }
  else if (level === null || level === undefined) lobby(); else play(level);
}
// The Heart of the Mountain: a big blue diamond that glows.
function makeHeart(x, z) {
  const heart = group(world, x, 1, z);
  const blue = new T.MeshPhysicalMaterial({ color: 0x2f7dff, emissive: 0x1a55ff, emissiveIntensity: .9, metalness: .2, roughness: .03,
    clearcoat: 1, flatShading: true, envMapIntensity: 2.5 });
  mesh(heart, gemShapes.crown, blue, 0, .065, 0);
  mesh(heart, gemShapes.pavilion, blue, 0, -.2, 0).rotation.x = Math.PI;
  heart.scale.setScalar(2.4);
  // soft glow that fades out at the edges
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  const paint = glowCanvas.getContext("2d");
  const fade = paint.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, "rgba(170,210,255,1)");
  fade.addColorStop(.25, "rgba(90,150,255,.55)");
  fade.addColorStop(.6, "rgba(40,90,255,.15)");
  fade.addColorStop(1, "rgba(20,60,255,0)");
  paint.fillStyle = fade;
  paint.fillRect(0, 0, 128, 128);
  const glow = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(glowCanvas), transparent: true, opacity: .15, blending: T.AdditiveBlending, depthWrite: false }));
  glow.scale.setScalar(1.6);
  heart.add(glow);
  const light = new T.PointLight(0x6fb2ff, 4, 30);
  heart.add(light);
  heart.userData = { glow, light };
  return heart;
}
// After the last level: say congratulations (no Character button here).
function showVictory() {
  resultMode = "home";
  $("result").hidden = false;
  $("result").classList.add("victory");
  $("resultTitle").textContent = "Congratulations, soldier!";
  $("resultCopy").textContent = "You beat all " + levels.length + " levels, defeated the Crystal Knight, and took back the Heart of the Mountain!";
  $("resultAction").textContent = "Home";
  $("returnGear").textContent = "▶ Watch the ending again";
  $("resultAction").focus();
}
$("storySkip").addEventListener("click", finishStory);
addEventListener("keydown", event => {
  if (!story) return;
  if (["Escape", "Enter", " "].includes(event.key)) { event.preventDefault(); event.stopImmediatePropagation(); finishStory(); }
}, true);
showScreen("home");
function updateGear() {
  applyCustom();
  prefs.character = "custom";
  $("heroAbout").textContent = characters.custom.about;
  $("designer").hidden = false;
  $("sidekickAbout").textContent = prefs.sidekick === "none" ? "No sidekick. You go alone!"
    : characters[prefs.sidekick].name + ": " + sidekicks[prefs.sidekick].job + " " + characters[prefs.sidekick].about + ".";
  for (const chip of document.querySelectorAll("[data-design]")) chip.setAttribute("aria-pressed", prefs.custom[chip.dataset.design] === chip.dataset.value);
  for (const button of document.querySelectorAll("[data-sidekick], [data-outfit]")) {
    const key = button.dataset.sidekick ? "sidekick" : "outfit";
    button.setAttribute("aria-pressed", button.dataset[key] === prefs[key]);
  }
  $("weapons").value = prefs.weapon;
  const spec = weapons[prefs.weapon];
  $("weaponInfo").textContent = spec.use + " · " + spec.damage + " damage per hit";
  display?.root.removeFromParent();
  display = avatar(stage);
  buddyDisplay?.root.removeFromParent();
  buddyDisplay = Object.hasOwn(sidekicks, prefs.sidekick) ? sidekickBody(stage, prefs.sidekick) : null;
  updateShop();
  save();
}
for (const [label, keys] of Object.entries(weaponGroups)) {
  const section = document.createElement("optgroup");
  section.label = label;
  for (const key of keys) section.append(new Option(weapons[key].name, key));
  $("weapons").append(section);
}
// Tap a weapon to add it to your four, tap it again to take it out.
let armoryWarning = "", armoryNote = "";
function chooseWeapon(key) {
  armoryWarning = armoryNote = "";
  const have = slotNames.find(slot => prefs.loadout[slot] === key);
  if (have) {
    prefs.loadout[have] = null;
    armoryNote = "Took out the " + weapons[key].name + ". Pick another weapon for the empty slot.";
  }
  else {
    const free = slotNames.find(slot => !prefs.loadout[slot]);
    if (!free) { armoryWarning = "You already have 4 weapons. Tap one of yours to take it out first."; return; }
    prefs.loadout[free] = key;
    prefs.slot = free;
  }
  readyWeapon();
  updateGear();
}
// You can't start a level until you have picked all four weapons.
function needWeapons() {
  if (pickedCount() === slotNames.length) return false;
  if (phase !== "lobby") lobby();
  armoryWarning = "Pick 4 weapons before you start the level.";
  showScreen("armory");
  return true;
}
$("weapons").addEventListener("change", event => chooseWeapon(event.target.value));
// Build the "Make your own" designer: a name box and rows of choices.
$("heroName").value = prefs.custom.name;
$("heroName").addEventListener("input", event => {
  prefs.custom.name = event.target.value.replace(/[<>]/g, "").slice(0, 14);
  applyCustom();
  $("heroAbout").textContent = characters.custom.about;
  save();
});
$("heroName").addEventListener("keydown", event => event.stopPropagation());
for (const [key, option] of Object.entries(designOptions)) {
  const row = document.createElement("div");
  row.className = "design-row";
  const label = document.createElement("span");
  label.textContent = option.label;
  const chips = document.createElement("div");
  chips.className = "choices";
  for (const [value, [name, color]] of Object.entries(option.choices)) {
    const chip = document.createElement("button");
    chip.dataset.design = key;
    chip.dataset.value = value;
    if (key === "uniform") {
      const dot = document.createElement("i");
      dot.style.background = "#" + color.toString(16).padStart(6, "0");
      chip.append(dot);
    }
    chip.append(name);
    chip.addEventListener("click", () => { prefs.custom[key] = value; updateGear(); });
    chips.append(chip);
  }
  row.append(label, chips);
  $("designParts").append(row);
}
for (const button of document.querySelectorAll("[data-sidekick], [data-outfit]")) {
  button.addEventListener("click", () => {
    const key = button.dataset.sidekick ? "sidekick" : "outfit";
    prefs[key] = button.dataset[key];
    updateGear();
  });
}
const levelButtons = levels.map((level, index) => {
  const button = document.createElement("button");
  button.className = "mission";
  const title = document.createElement("strong");
  title.textContent = "0" + (index + 1) + " · " + level.name;
  const description = document.createElement("small");
  button.append(title, description);
  button.addEventListener("click", () => { selected = index; updateLevels(); play(index); });
  $("levels").append(button);
  return { button, description };
});
function updateLevels() {
  levelButtons.forEach(({ button, description }, index) => {
    button.disabled = index > prefs.unlocked;
    button.setAttribute("aria-pressed", selected === index);
    description.textContent = button.disabled ? "Locked" : levels[index].beast === "knight" ? "Final boss: Crystal Knight" : "Fight the " + levels[index].foe;
  });
}

function tell(message) { $("status").textContent = message; }
function updateHud() {
  $("playerLabel").textContent = characters[prefs.character].name;
  $("levelLabel").textContent = levels[current].name;
  $("diamonds").textContent = collected + " / " + crystals.length;
  $("diamonds").title = "Diamonds found";
  $("health").textContent = prefs.coins;
  updateTankUi();
  $("health").title = "Coins";
  drawVitals();
  $("monsterHealth").textContent = enemy.dormant ? "Monster hidden" : enemy.hp ? levels[current].foe + " " + enemy.hp + "/" + levels[current].hp : "Monster defeated";
  $("playerWeapon").textContent = weapons[prefs.weapon].name;
}
function updateCameraButton() {
  $("cameraMode").replaceChildren(zoom < .3 ? "Third person" : "First person", Object.assign(document.createElement("kbd"), { textContent: "V" }));
}
function play(index) {
  if (needWeapons()) return;
  pausedLevel = null;
  removeTank();
  // mouse aim is on by default (needs a click, so it works right after Play is pressed)
  if (prefs.mouseAim && matchMedia("(pointer: fine)").matches && !renderer.xr.isPresenting) lockMouse();
  helpClock = 0;
  document.body.classList.remove("help-done");
  qualityHoldUntil = performance.now() + 4000; // loading a level is slow for a moment: don't count it
  current = index;
  selected = index;
  phase = "playing";
  $("lobby").hidden = true;
  $("gameUI").hidden = false;
  $("result").hidden = true;
  document.body.classList.add("gaming");
  stage.visible = false;
  world.visible = true;
  collected = 0;
  health = maxHealth();
  armor = maxArmor();
  resetAmmo();
  updateWeaponBar();
  foundTreasure = false;
  openedSecret = false;
  secretSlab = null;
  attackTime = -Infinity;
  playerY = jumpSpeed = dodgeTime = dodgeSafe = dodgeReady = 0;
  sneaking = false;
  $("sneakButton")?.setAttribute("aria-pressed", false);
  waveRing.visible = false;
  activeTrigger = null;
  attackHeld = false;
  tracer.visible = false;
  muzzle.intensity = 0;
  input.clear();
  map = levels[current].map.map(line => [...line]);
  explored.clear();
  lastMapView = "";
  const [x, z, angle] = buildCave(levels[current]);
  setScene(levels[current].theme);
  applyMood(levels[current]);
  position.set(x, 0, z);
  yaw = angle;
  pitch = -.025;
  zoom = 2.5;
  updateCameraButton();
  player = avatar(world);
  makeBuddy();
  ammoBank = {};
  equipHands();
  tell(enemy.dormant ? "Find all " + crystals.length + " " + gemPlural() + ". Then the Crystal Knight will awaken."
    : "Find " + crystals.length + " " + gemPlural() + " and defeat the " + levels[current].foe + ".");
  updateHud();
  updateCamera();
}
function equipHands() {
  hands?.removeFromParent();
  hands = group(camera, .23, -.29, -.57);
  mesh(hands, capsuleGeo(.055, .26), garments[prefs.outfit][0], .05, -.1, .16).rotation.x = 1.25;
  mesh(hands, roundCyl, garments[prefs.outfit][1], .02, -.04, .03, .06, .04, .06).rotation.x = 1.25;
  mesh(hands, smooth, leather, 0, -.015, -.02, .05, .045, .065);
  for (let f = 0; f < 4; f++) mesh(hands, capsuleGeo(.012, .045), leather, -.03 + f * .02, -.045, -.05).rotation.x = .6;
  mesh(hands, capsuleGeo(.013, .04), leather, .045, 0, -.03).rotation.z = 1;
  readyWeapon();
  makeHeldWeapon();
  // A spare magazine used for the reload animation.
  reloadMag = group(hands);
  slab(reloadMag, blued, [[-.03, 0], [.03, 0], [.045, -.16], [-.015, -.17]], .03);
  bar(reloadMag, brass, 0, .008, 0, .018, .012, .04);
  reloadMag.visible = false;
}
function lobby() {
  if (document.pointerLockElement) { leavingLock = true; document.exitPointerLock(); }
  phase = "lobby";
  $("lobby").hidden = false;
  $("gameUI").hidden = true;
  $("result").hidden = true;
  document.body.classList.remove("gaming");
  world.visible = false;
  stage.visible = true;
  if (hands) hands.visible = false;
  tracer.visible = false;
  muzzle.intensity = 0;
  $("hit").style.opacity = 0;
  rig.position.set(0, 0, 0);
  rig.rotation.set(0, 0, 0);
  scene.background = lobbyPhoto ? null : new T.Color(0x140f10);
  scene.fog.color.setHex(0x191b20);
  scene.fog.density = .067;
  ambient.intensity = 1.52;
  ambient.color.setHex(0xc3ccd7);
  ambient.groundColor.setHex(0x584235);
  dust.visible = snowfall.visible = vista.visible = false;
  sun.intensity = 0;
  scene.environment = lobbyEnvironment;
  camera.far = 75;
  camera.updateProjectionMatrix();
  lantern.position.set(-2.1, 2.6, -2.4);
  rim.position.set(1.55, 2.2, .5);
  attackHeld = false;
  input.clear();
  updateGear();
  updateLevels();
  if (tank) tank.engine.gain.value = 0;
  $("resumeLevel").hidden = !pausedLevel;
  if (pausedLevel) $("resumeLevel").textContent = "▶ Resume " + levels[current].name;
}
// Revenge: if a monster beat you, beating it on your next try shows REVENGE! and KARMA!
let lostTo = null;
function revenge() {
  callout("REVENGE!", "revenge");
  setTimeout(() => callout("KARMA!", "karma"), 900);
  [196, 247, 294, 392].forEach((f, i) => tone("effects", { freq: f, wave: "sawtooth", peak: .2, length: .6, delay: i * .09 }));
  roarSound(.5);
}
function end(won) {
  lostTo = won ? null : current;
  removeTank();
  if (document.pointerLockElement) { leavingLock = true; document.exitPointerLock(); }
  phase = won ? "cleared" : "defeated";
  input.clear();
  attackHeld = false;
  $("hit").style.opacity = 0;
  $("result").hidden = false;
  (won ? sfx.win : sfx.lose)();
  const last = current === levels.length - 1;
  if (won) {
    prefs.unlocked = Math.max(prefs.unlocked, Math.min(current + 1, levels.length - 1));
    save();
    resultNext = last ? 0 : current + 1;
  } else {
    resultNext = current;
  }
  resultMode = "play";
  $("result").classList.remove("victory");
  $("returnGear").textContent = "Character";
  if (won && last) {
    // the whole mountain is beaten: show the ending video, then say congratulations
    $("result").hidden = true;
    setTimeout(() => { if (phase === "cleared") startStory(null, ending); }, 2500);
    return;
  }
  const foe = levels[current].foe.replace(/^The /, "the ");
  $("resultTitle").textContent = !won ? "The " + foe.replace(/^the /, "") + " won this round" : "Level cleared!";
  $("resultCopy").textContent = !won ? "Try another weapon, or back away when the monster raises its arms."
    : "You found all the " + gemPlural() + " and defeated the " + foe.replace(/^the /, "") + "." + (foundTreasure ? " You even found the secret treasure!" : "");
  $("resultAction").textContent = !won ? "Try again" : "Next level";
  if (renderer.xr.isPresenting) {
    drawXRText(true);
  } else {
    $("resultAction").focus();
  }
}

function updateCamera() {
  look.set(-Math.sin(yaw), 0, -Math.cos(yaw));
  if (renderer.xr.isPresenting) {
    rig.position.copy(position);
    rig.rotation.y = yaw;
    camera.position.set(0, 0, 0);
    camera.rotation.set(0, 0, 0);
    player.root.visible = false;
    hands.visible = false;
  } else {
    rig.position.set(0, 0, 0);
    rig.rotation.y = 0;
    const eyeHeight = tank ? 2.55 : ((sneaking ? 1.12 : 1.64) - (dodgeTime > 0 ? .45 : 0)) * heroSize + playerY;
    const retreat = tank ? 5.4 : zoom < .3 || scoped ? 0 : zoom;
    let distance = 0;
    for (let d = .07; d <= retreat; d += .07) {
      if (!canStand(position.x - look.x * d, position.z - look.z * d, .13)) break;
      distance = d;
    }
    camera.position.set(position.x - look.x * distance, eyeHeight + distance * .32, position.z - look.z * distance);
    camera.rotation.set(pitch - distance * (tank ? .075 : .057) + kickPitch, yaw, 0);
    if (shake > 0) {
      const power = Math.min(1, shake) * .06;
      camera.position.x += (Math.random() - .5) * power;
      camera.position.y += (Math.random() - .5) * power;
      camera.rotation.z = (Math.random() - .5) * power * .6;
    }
    if (dodgeTime > 0) camera.rotation.z += Math.sin((1 - dodgeTime / .32) * Math.PI) * .25 * (dodgeMove.sideways || 1);
    player.root.visible = distance > .68 && !tank;
    hands.visible = !player.root.visible && !tank;
  }
  player.root.position.copy(position);
  player.root.position.y = playerY;
  player.root.scale.y = sneaking || dodgeTime > 0 ? .72 : 1;
  player.root.rotation.y = yaw;
  lantern.position.set(position.x + .32, 1.93, position.z);
  rim.position.set(position.x + look.x * 3.2, 2.3, position.z + look.z * 3.2);
}

// ---------- Moves: jump, dodge roll and sneak ----------
let playerY = 0, jumpSpeed = 0, dodgeTime = 0, dodgeSafe = 0, dodgeReady = 0, sneaking = false;
const dodgeMove = { forward: 0, sideways: 0 };
const onGround = () => playerY <= .001;
const safeFromHits = () => dodgeSafe > 0;
function jump() {
  if (tank || phase !== "playing" || !onGround() || renderer.xr.isPresenting) return;
  jumpSpeed = 5.2;
  if (sneaking) setSneak(false);
  burst("effects", { freq: 500, peak: .2, length: .12, sweepTo: 1200 });
}
function dodge() {
  if (tank || phase !== "playing" || time < dodgeReady || renderer.xr.isPresenting) return;
  let forward = Number(input.has("w")) - Number(input.has("s"));
  let sideways = Number(input.has("d")) - Number(input.has("a"));
  if (!forward && !sideways) forward = -1;
  dodgeMove.forward = forward;
  dodgeMove.sideways = sideways;
  dodgeTime = .32;
  dodgeSafe = .45;
  dodgeReady = time + .75;
  burst("effects", { freq: 300, type: "bandpass", q: 1.2, peak: .45, length: .3, sweepTo: 1600 });
}
function setSneak(on) {
  sneaking = on;
  $("sneakButton")?.setAttribute("aria-pressed", on);
  if (phase === "playing") tell(on ? "Sneaking. Monsters can only spot you up close. Hit a monster before it sees you for a SNEAK ATTACK!" : "Standing up.");
}
const moveSpeedScale = () => dodgeTime > 0 ? 4.3 : sneaking ? .45 : 1;
function updateMoves(dt) {
  if (!onGround() || jumpSpeed > 0) {
    jumpSpeed -= 14 * dt;
    playerY = Math.max(0, playerY + jumpSpeed * dt);
    if (playerY === 0) {
      jumpSpeed = 0;
      burst("effects", { freq: 250, peak: .25, length: .1 });
    }
  }
  dodgeSafe = Math.max(0, dodgeSafe - dt);
  if (dodgeTime > 0) {
    dodgeTime = Math.max(0, dodgeTime - dt);
    move(dt, dodgeMove.forward, dodgeMove.sideways, yaw);
  }
}
function dodged() {
  callout("DODGED!", "kill");
  sfx.hit();
}
// Boss shockwave rings you must jump over.
const waveMat = new T.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
const waveRing = new T.Mesh(new T.RingGeometry(.86, 1, 64), waveMat);
waveRing.rotation.x = -Math.PI / 2;
waveRing.visible = false;
function drawVitals() {
  const hearts = $("hearts");
  if (hearts.children.length !== maxHealth()) hearts.innerHTML = '<span class="heart"><i></i></span>'.repeat(maxHealth());
  [...hearts.children].forEach((heart, i) => heart.firstChild.style.width = Math.max(0, Math.min(1, health - i)) * 100 + "%");
  const most = maxArmor();
  $("armorBar").hidden = !most;
  $("armorFill").style.width = (most ? armor / most * 100 : 0) + "%";
  $("armorText").textContent = armor ? "Armor " + armor + "/" + most : "Armor broken!";
  $("armorBar").classList.toggle("broken", !armor);
}
const bossBarPoint = new T.Vector3();
function updateBossBar() {
  const bar = $("bossBar");
  const near = enemy && phase === "playing" && enemy.hp > 0 && !enemy.dormant && enemy.root.visible !== false &&
    Math.hypot(enemy.root.position.x - position.x, enemy.root.position.z - position.z) < 26 &&
    clearLine(position.x, position.z, enemy.root.position.x, enemy.root.position.z); // not through walls
  if (near) {
    const top = enemy.head || enemy.eyes?.[0] || enemy.root;
    top.getWorldPosition(bossBarPoint);
    bossBarPoint.y += .9 * Math.max(1, enemy.root.scale.y);
    bossBarPoint.project(camera);
  }
  const show = near && bossBarPoint.z < 1 && Math.abs(bossBarPoint.x) < 1.1 && Math.abs(bossBarPoint.y) < 1.1;
  bar.hidden = !show;
  if (!show) return;
  bar.style.left = (bossBarPoint.x * .5 + .5) * innerWidth + "px";
  bar.style.top = Math.max(innerHeight < 540 ? 95 : 160, (-bossBarPoint.y * .5 + .5) * innerHeight) + "px"; // stay below the weapon bar
  const left = enemy.hp / levels[current].hp;
  $("bossName").textContent = levels[current].foe;
  $("bossFill").style.width = left * 100 + "%";
  $("bossFill").style.background = left > .5 ? "linear-gradient(#e0473a,#9e1f17)" : left > .25 ? "linear-gradient(#f39a2b,#b55d0d)" : "linear-gradient(#ffdd44,#c9a300)";
  $("bossNumbers").textContent = enemy.hp + " / " + levels[current].hp;
}
function damagePlayer() {
  if (tank) { hitTank(); return; }
  // Armor takes the hit first. The more armor you wear, the less of a heart you lose.
  // With no armor left, every hit costs a whole heart.
  if (armor > 0) {
    armor--;
    health -= Math.max(.25, Math.round(4 / (1 + maxArmor() * .4)) / 4);
    sfx.armorHit?.();
  } else health--;
  health = Math.max(0, Math.round(health * 4) / 4);
  $("vitals").classList.remove("ouch"); void $("vitals").offsetWidth; $("vitals").classList.add("ouch");
  sfx.hurt();
  shake = Math.max(shake, .4);
  $("hit").style.opacity = 1;
  setTimeout(() => { $("hit").style.opacity = 0; }, 140);
  tell(armor > 0 ? "Your armor took most of that hit! Back away." : maxArmor() ? "Your armor is broken! Each hit now costs a whole heart." : "You were hit. Back away before the next strike.");
  updateHud();
  if (health <= 0) end(false);
}
// How much the monster is facing you: 1 = looking right at you, -1 = you are behind it.
function playerInFront() {
  const root = enemy.root;
  const dx = position.x - root.position.x, dz = position.z - root.position.z;
  const d = Math.hypot(dx, dz) || 1;
  return (dx * -Math.sin(root.rotation.y) + dz * -Math.cos(root.rotation.y)) / d;
}
// When it can't see you, the monster prowls around its lair.
function wander(dt) {
  const root = enemy.root;
  enemy.home ??= root.position.clone();
  if (time < (enemy.restUntil || 0)) return false;
  if (!enemy.wanderTo || time > enemy.wanderGiveUp) {
    enemy.wanderTo = null;
    for (let i = 0; i < 12 && !enemy.wanderTo; i++) {
      const a = Math.random() * Math.PI * 2, r = 1.5 + Math.random() * 4;
      const x = enemy.home.x + Math.sin(a) * r, z = enemy.home.z + Math.cos(a) * r;
      if (canStand(x, z, .5) && clearLine(root.position.x, root.position.z, x, z)) enemy.wanderTo = { x, z };
    }
    enemy.wanderGiveUp = time + 7;
    if (!enemy.wanderTo) { enemy.restUntil = time + 1; return false; }
  }
  const wx = enemy.wanderTo.x - root.position.x, wz = enemy.wanderTo.z - root.position.z;
  const d = Math.hypot(wx, wz);
  if (d < .3) {
    enemy.wanderTo = null;
    enemy.restUntil = time + 1.5 + Math.random() * 2.5;
    return false;
  }
  // turn smoothly toward where it is walking
  const want = Math.atan2(-wx, -wz);
  let turn = want - root.rotation.y;
  turn = Math.atan2(Math.sin(turn), Math.cos(turn));
  root.rotation.y += Math.sign(turn) * Math.min(Math.abs(turn), dt * 2.2);
  if (Math.abs(turn) > .6) return true;
  const step = levels[current].speed * .4 * dt;
  const x = root.position.x + wx / d * step, z = root.position.z + wz / d * step;
  if (canStand(x, z, .44)) root.position.set(x, root.position.y, z); else enemy.wanderTo = null;
  return true;
}
function tickMonster(dt) {
  if (enemy.hp <= 0 || enemy.dormant) return;
  const { root, torso, arms, eyes } = enemy;
  const dx = position.x - root.position.x;
  const dz = position.z - root.position.z;
  const distance = Math.hypot(dx, dz);
  // Monsters only see what is in front of them. Up close they can hear you (unless you sneak).
  const front = playerInFront();
  const alerted = roared.has(enemy);
  const spots = enemy.heardShot || alerted ? distance < (sneaking ? 6 : 11)
    : (distance < (sneaking ? 5 : 9) && front > .3) || distance < (sneaking ? 1.3 : 3);
  const sees = (spots || enemy.charge || enemy.slam) && clearLine(root.position.x, root.position.z, position.x, position.z);
  if (sees) root.rotation.y = Math.atan2(-dx, -dz);
  let wandering = false;
  if (enemy.nextSpecial === undefined) enemy.nextSpecial = time + 3;
  if (sees && !roared.has(enemy)) {
    roared.add(enemy);
    shake = 1;
    roarSound(1);
    tell("The " + levels[current].foe + " ROARS at you!");
  }
  enemy.recover = Math.max(0, enemy.recover - dt);
  if (enemy.charge) {
    // CHARGE: winds up, then rushes straight ahead. Dodge sideways or jump!
    const charge = enemy.charge;
    charge.time += dt;
    if (charge.time < .75) {
      shake = Math.max(shake, .15);
      root.rotation.y = Math.atan2(-charge.x, -charge.z);
    } else {
      const step = 10 * dt;
      const x = root.position.x + charge.x * step, z = root.position.z + charge.z * step;
      const blocked = !canStand(x, z, .44);
      if (!blocked) root.position.set(x, root.position.y, z);
      const near = Math.hypot(position.x - root.position.x, position.z - root.position.z) < 1.25;
      if (near && !charge.done) {
        charge.done = true;
        if (safeFromHits() || playerY > .55) dodged(); else { damagePlayer(); shake = 1; }
      }
      if (blocked || charge.time > 1.45) {
        if (blocked) { shake = Math.max(shake, .6); tell("It crashed into the wall! Shoot it now!"); }
        enemy.charge = null;
        enemy.recover = blocked ? 2 : 1;
      }
    }
  } else if (enemy.slam) {
    // SLAM: smashes the ground and sends a ring of fire. Jump over it!
    const slam = enemy.slam;
    slam.time += dt;
    if (slam.time < .6) {
      torso.position.y = (enemy.baseY ?? .95) + slam.time * .6;
    } else {
      if (!slam.hit) {
        slam.hit = true;
        shake = Math.max(shake, .8);
        roarSound(.5);
        tone("monsters", { freq: 60, to: 25, peak: 1, length: .6 });
        waveRing.parent || world.add(waveRing);
        waveRing.visible = true;
        waveRing.position.set(root.position.x, .08, root.position.z);
      }
      const radius = (slam.time - .6) * 6.5;
      waveRing.scale.setScalar(Math.max(.1, radius));
      waveMat.opacity = .85 * (1 - radius / 7);
      const away = Math.hypot(position.x - waveRing.position.x, position.z - waveRing.position.z);
      if (!slam.done && Math.abs(radius - away) < .4) {
        slam.done = true;
        if (playerY > .3 || safeFromHits()) dodged(); else damagePlayer();
      }
      if (radius > 7) {
        waveRing.visible = false;
        enemy.slam = null;
        enemy.recover = 1;
      }
    }
  } else if (enemy.strike > 0) {
    enemy.strike = Math.max(0, enemy.strike - dt);
    if (enemy.strike === 0) {
      enemy.recover = 1.08;
      if (distance < 1.92 && sees) {
        if (safeFromHits()) dodged(); else damagePlayer();
      }
    }
  } else if (sees && enemy.recover === 0 && distance > 2.4 && distance < 7 && time > (enemy.nextSpecial ?? time + 2.5)) {
    enemy.nextSpecial = time + 3.5 + Math.random() * 3;
    if (Math.random() < .5) {
      enemy.charge = { time: 0, x: dx / distance, z: dz / distance };
      sfx.swipe();
      tell(levels[current].foe + " is CHARGING! Dodge sideways (Shift) or jump (Space)!");
      callout("DODGE!", "headshot");
    } else {
      enemy.slam = { time: 0 };
      tell(levels[current].foe + " is going to SLAM the ground! JUMP (Space)!");
      callout("JUMP!", "headshot");
    }
  } else if (sees && distance <= 1.65 && enemy.recover === 0) {
    enemy.strike = .72;
    sfx.swipe();
    tell(levels[current].foe + " is about to strike!");
  } else if (sees && distance > 1.46 && enemy.recover === 0) {
    const step = levels[current].speed * dt;
    const x = root.position.x + dx / distance * step;
    const z = root.position.z + dz / distance * step;
    if (canStand(x, root.position.z, .44)) root.position.x = x;
    if (canStand(root.position.x, z, .44)) root.position.z = z;
  } else if (!sees) {
    wandering = wander(dt);
  }
  if (!enemy.slam || enemy.slam.time >= .6) torso.position.y = (enemy.baseY ?? .95) + Math.sin(time * (sees ? 7 : 2)) * .045;
  for (const arm of arms) arm.rotation.x = enemy.strike > 0 ? -.95 - (1 - enemy.strike / .72) * 1.18 : -.14;
  const [calm, warn] = enemy.eyeMats || [eye, warningEye];
  for (const item of eyes) item.material = enemy.strike > 0 || enemy.charge || enemy.slam ? warn : calm;
  enemy.animate?.(time, wandering || (sees && distance > 1.46 && enemy.strike === 0));
}

// ---------- Bullets and reloading ----------
const magazines = { crossbow: 1, ak: 30, m27: 30, mt7: 25, vss: 20, sniper: 5, minigun: 150,
  akm: 30, ak74: 30, ak12: 30, rpk: 75, m4: 30, m16: 30, hk416: 30, scar: 20, m249: 100,
  mp5: 30, uzi: 32, mp7: 40, glock: 17, deagle: 7, revolver: 6, shotgun: 6, spas: 8, barrett: 10, awm: 5 };
const reloadTimes = { crossbow: 1.2, ak: 2, m27: 2, mt7: 1.7, vss: 2, sniper: 2.6, minigun: 3.5,
  akm: 2, ak74: 2, ak12: 1.9, rpk: 3, m4: 1.8, m16: 2, hk416: 1.8, scar: 2.1, m249: 4,
  mp5: 1.6, uzi: 1.5, mp7: 1.4, glock: 1.2, deagle: 1.5, revolver: 2.4, shotgun: 3, spas: 2.4, barrett: 3.2, awm: 2.8 };
let ammo = 0;
let reloadUntil = 0;
let ammoBank = {};
function makeHeldWeapon() {
  heldWeapon?.removeFromParent();
  heldWeapon = weaponModel(hands, prefs.weapon);
  const blade = weapons[prefs.weapon].kind === "sword";
  heldWeapon.scale.setScalar(prefs.weapon === "knife" ? .9 : blade ? .62 : .8);
  heldWeapon.rotation.z = -.18;
  heldWeapon.rotation.x = blade ? -.29 : -.05;
}
function switchWeapon(slot) {
  if (tank || phase !== "playing" || !loadoutSlots[slot] || slot === prefs.slot) return;
  ammoBank[prefs.weapon] = ammo;
  setScope(false);
  prefs.slot = slot;
  prefs.weapon = prefs.loadout[slot];
  makeHeldWeapon();
  player.root.removeFromParent();
  player = avatar(world);
  ammo = ammoBank[prefs.weapon] ?? magazines[prefs.weapon] ?? 0;
  reloadUntil = 0;
  attackTime = time - .2;
  updateAmmo();
  updateHud();
  updateWeaponBar();
  burst("effects", { freq: 1400, type: "bandpass", q: 4, peak: .35, length: .08 });
  tell(loadoutSlots[slot].label + ": " + weapons[prefs.weapon].name);
  save();
}
function updateWeaponBar() {
  const scopeButton = $("scopeButton");
  if (scopeButton) scopeButton.hidden = weapons[prefs.weapon]?.kind !== "sniper";
  $("weaponBar").replaceChildren(...Object.entries(loadoutSlots).map(([slot, info]) => {
    const button = document.createElement("button");
    button.className = "slot";
    button.setAttribute("aria-pressed", slot === prefs.slot);
    const number = document.createElement("b");
    number.textContent = info.key;
    const name = document.createElement("span");
    name.textContent = weapons[prefs.loadout[slot]].name;
    button.append(number, name);
    button.addEventListener("click", () => switchWeapon(slot));
    return button;
  }));
}
function resetAmmo() {
  ammo = magazines[prefs.weapon] ?? 0;
  reloadUntil = 0;
  updateAmmo();
}
function updateAmmo() {
  const panel = $("ammo");
  panel.classList.toggle("cannon", Boolean(tank));
  if (tank) {
    const ready = time - tank.lastShot >= 1.5;
    panel.hidden = false;
    $("ammoCount").textContent = ready ? "1" : "…";
    $("ammoMax").textContent = "cannon";
    $("ammoHint").textContent = ready ? "Cannon ready! Click or F" : "Loading shell…";
    panel.classList.remove("empty", "low");
    $("ammoBullets").replaceChildren();
    return;
  }
  const size = magazines[prefs.weapon];
  panel.hidden = !size;
  $("reload").hidden = !size;
  if (!size) return;
  const reloading = time < reloadUntil;
  $("ammoCount").textContent = reloading ? "…" : ammo;
  $("ammoMax").textContent = "/ " + size;
  $("ammoHint").textContent = reloading ? "Reloading…" : ammo ? "Press R to reload" : "Empty! Press R to reload";
  panel.classList.toggle("empty", !ammo && !reloading);
  panel.classList.toggle("low", ammo > 0 && ammo <= Math.ceil(size / 5));
  const bullets = $("ammoBullets");
  const shown = Math.min(size, 30);
  if (bullets.childElementCount !== shown) bullets.replaceChildren(...Array.from({ length: shown }, () => document.createElement("i")));
  const full = reloading ? 0 : Math.ceil(ammo / size * shown);
  [...bullets.children].forEach((bullet, index) => bullet.classList.toggle("spent", index >= full));
}
function reload() {
  if (tank) return;
  const size = magazines[prefs.weapon];
  if (!size || phase !== "playing" || time < reloadUntil || ammo === size) return;
  reloadUntil = time + reloadTimes[prefs.weapon];
  setScope(false);
  tell("Reloading…");
  sfx.reload();
  updateAmmo();
  setTimeout(() => {
    if (time + .05 < reloadUntil) return;
    ammo = size;
    updateAmmo();
    if (phase === "playing") tell("Reloaded. " + size + " rounds ready.");
  }, reloadTimes[prefs.weapon] * 1000 + 30);
}
// ---------- Minion kills, headshots and kill streaks ----------
const headPoint = new T.Vector3();
const headLine = new T.Vector3();
const minionBox = new T.Box3();
const minionCenter = new T.Vector3();
const minionLine = new T.Vector3();
const minionSize = new T.Vector3();
let killStreak = 0;
let lastKill = -9;
// Did the shot touch the boss's real body (head, body, legs)? Walls still block it.
const bossRay = new T.Raycaster();
const partSphere = new T.Sphere();
const shown = object => { for (let o = object; o; o = o.parent) if (!o.visible) return false; return true; };
function rayHitsBoss(maxDistance) {
  bossRay.set(aimOrigin, aimDirection);
  bossRay.far = maxDistance;
  let best = bossRay.intersectObject(enemy.root, true).find(h => h.object.isMesh && shown(h.object))?.distance ?? Infinity;
  // a little forgiving: a shot that passes within a hand's width of any part also counts
  if (best === Infinity) {
    enemy.root.traverse(part => {
      if (!part.isMesh || !shown(part)) return;
      if (!part.geometry.boundingSphere) part.geometry.computeBoundingSphere();
      partSphere.copy(part.geometry.boundingSphere).applyMatrix4(part.matrixWorld);
      const along = temp.copy(partSphere.center).sub(aimOrigin).dot(aimDirection);
      if (along <= 0 || along > maxDistance || along >= best) return;
      const reach = partSphere.radius + .22;
      if (bossRay.ray.distanceSqToPoint(partSphere.center) < reach * reach) best = along;
    });
  }
  if (best === Infinity) return null;
  const point = temp.copy(aimOrigin).addScaledVector(aimDirection, best);
  return clearLine(position.x, position.z, point.x, point.z) ? best : null;
}
function findMinionHit(spec, closerThan) {
  if (enemy.dormant) return null;
  let best = null;
  for (const minion of enemy.minionList || []) {
    if (!minion.alive) continue;
    minionBox.setFromObject(minion.body);
    minionBox.getCenter(minionCenter);
    if (!clearLine(position.x, position.z, minionCenter.x, minionCenter.z)) continue;
    let dist;
    if (spec.kind === "sword") {
      const mx = minionCenter.x - position.x, mz = minionCenter.z - position.z;
      dist = Math.hypot(mx, mz);
      const facing = dist > .01 ? (mx * -Math.sin(yaw) + mz * -Math.cos(yaw)) / dist : 1;
      if (dist > spec.range || facing < .5) continue;
    } else {
      const line = minionLine.copy(minionCenter).sub(aimOrigin);
      dist = line.dot(aimDirection);
      if (dist <= 0 || dist > spec.range) continue;
      const size = minionBox.getSize(minionSize).length() * .32 + .12;
      if (line.addScaledVector(aimDirection, -dist).length() > size) continue;
    }
    if (dist < closerThan && (!best || dist < best.dist)) best = { minion, dist };
  }
  return best;
}
function killMinion(minion) {
  minion.alive = false;
  minion.body.rotation.z = 1.5;
  minion.body.position.y -= .1;
  setTimeout(() => { minion.body.visible = false; }, 450);
  prefs.coins += 3;
  save();
  hitMarker();
  registerKill(false);
  sfx.minionDie();
  tell("Minion down! +3 coins");
  updateHud();
}
function registerKill(isBoss) {
  killStreak = time - lastKill < 4.5 ? killStreak + 1 : 1;
  lastKill = time;
  const minions = enemy.minionList || [];
  const names = ["", "", "DOUBLE KILL", "TRIPLE KILL", "QUADRA KILL", "PENTA KILL"];
  if (isBoss && minions.length && minions.every(minion => !minion.alive)) { callout("ACE", "ace"); sfx.ace(); }
  else if (killStreak >= 6) { callout("UNSTOPPABLE", "streak"); sfx.streak(); }
  else if (names[killStreak]) { callout(names[killStreak], "streak"); sfx.streak(); }
  else callout(isBoss ? "BOSS ELIMINATED" : "ELIMINATED", "kill");
}
function callout(text, style) {
  const item = document.createElement("div");
  item.className = "callout " + style;
  item.textContent = text;
  $("callouts").append(item);
  setTimeout(() => item.remove(), /revenge|karma/.test(style) ? 2400 : 1700);
}
function hitMarker() {
  const cross = document.querySelector(".crosshair");
  cross.classList.remove("hit");
  void cross.offsetWidth;
  cross.classList.add("hit");
}
function attack(controller = null) {
  if (phase !== "playing") return;
  if (tank) { fireCannon(); return; }
  const spec = weapons[prefs.weapon];
  if (time - attackTime < spec.cooldown) return;
  if (magazines[prefs.weapon]) {
    if (time < reloadUntil) return;
    if (ammo <= 0) {
      attackTime = time;
      tell("Click! Out of bullets. Press R to reload.");
      sfx.empty();
      updateAmmo();
      return;
    }
    ammo--;
    updateAmmo();
  }
  attackTime = time;
  gunSound(spec);
  if (spec.kind !== "sword") gunEffects(spec);
  if (spec.kind !== "sword" && enemy && !enemy.dormant && enemy.hp > 0 && !roared.has(enemy)) {
    const loud = Math.hypot(enemy.root.position.x - position.x, enemy.root.position.z - position.z) < (spec.kind === "sniper" ? 6 : 10);
    if (loud) enemy.heardShot = true;
  }
  if (controller) {
    controller.updateWorldMatrix(true, false);
    controller.getWorldPosition(aimOrigin);
    controller.getWorldDirection(aimDirection).negate();
  } else {
    camera.updateWorldMatrix(true, false);
    camera.getWorldPosition(aimOrigin);
    camera.getWorldDirection(aimDirection);
  }
  const target = enemy.root.position;
  const dx = target.x - position.x;
  const dz = target.z - position.z;
  const distance = Math.hypot(dx, dz);
  const angle = distance > .01 ? (dx * aimDirection.x + dz * aimDirection.z)
    / (distance * Math.max(.01, Math.hypot(aimDirection.x, aimDirection.z))) : 1;
  let hits = enemy.hp > 0 && !enemy.dormant && distance <= spec.range && angle > (spec.kind === "sword" ? .5 : .82)
    && clearLine(position.x, position.z, target.x, target.z);
  let bossReach = distance;
  let minionHit = null;
  // Giant monsters are wide: up close (where it can bite you) and in front of you, you can't miss.
  const alive = enemy.hp > 0 && !enemy.dormant;
  const bodySize = .6 * Math.max(1, enemy.root.scale.x);
  const pointBlank = alive && distance < 1.9 + bodySize && angle > .35 && clearLine(position.x, position.z, target.x, target.z);
  if (spec.kind !== "sword") {
    // Give the visible monster a forgiving hitbox while keeping walls solid.
    const targetLine = temp.set(target.x - aimOrigin.x, 1.37 - aimOrigin.y, target.z - aimOrigin.z);
    const projection = targetLine.dot(aimDirection);
    const margin = .69 + projection * .047;
    hits = hits && projection > 0 && targetLine.addScaledVector(aimDirection, -projection).length() < margin;
    bossReach = projection;
    // A bullet that passes through the monster's real body always counts.
    const cameraBack = Math.hypot(aimOrigin.x - position.x, aimOrigin.z - position.z);
    const bodyHit = alive ? rayHitsBoss(spec.range + cameraBack + 1) : null;
    if (bodyHit !== null) { hits = true; bossReach = bodyHit; }
    if (!hits && pointBlank) { hits = true; bossReach = Math.max(.1, distance - bodySize); }
    minionHit = findMinionHit(spec, hits ? bossReach : Infinity);
    if (minionHit) hits = false;
    const start = new T.Vector3().copy(aimOrigin).addScaledVector(aimDirection, .48);
    const reach = minionHit ? minionHit.dist : hits ? Math.hypot(target.x - start.x, target.z - start.z) : spec.range;
    let visibleLength = .12;
    while (visibleLength < reach && !solid(start.x + aimDirection.x * visibleLength, start.z + aimDirection.z * visibleLength)) {
      visibleLength += .1;
    }
    if (!hits && !minionHit && visibleLength < reach) {
      const pellets = spec.base === "shotgun" ? 5 : 1;
      for (let i = 0; i < pellets; i++) bulletHole(start, aimDirection, visibleLength, pellets > 1 ? .06 : 0, spec);
    }
    tracer.position.copy(start).addScaledVector(aimDirection, visibleLength * .5);
    tracer.quaternion.setFromUnitVectors(upAxis, aimDirection);
    tracer.scale.y = visibleLength;
    tracer.visible = true;
    muzzle.intensity = 14;
  }
  if (spec.kind === "sword") {
    // blades reach a big monster's body, not just its middle
    if (!hits && alive && distance <= spec.range + bodySize && angle > .5 && clearLine(position.x, position.z, target.x, target.z)) hits = true;
    minionHit = findMinionHit(spec, hits ? bossReach : Infinity);
    if (minionHit) hits = false;
  }
  if (minionHit) {
    killMinion(minionHit.minion);
    return;
  }
  if (!hits) {
    if (enemy.hp > 0) tell(spec.kind === "sword" ? "Face the monster and move within sword range." : "Line up the monster with the center of your view.");
    return;
  }
  // Headshot: the shot passes close to the monster's head.
  let damage = spec.damage;
  if (!roared.has(enemy)) {
    const type = spec.kind === "sword" ? "blade" : spec.kind === "sniper" || spec.kind === "bow" ? "sniper" : spec.base === "pistol" ? "pistol" : "gun";
    const reach = { blade: 2.4, pistol: 5, gun: 9, sniper: 40 }[type];
    if (playerInFront() < -.35 && distance <= reach) {
      damage *= 3;
      callout("SNEAK ATTACK x3", "ace");
    } else {
      tell(playerInFront() >= -.35 ? "No sneak attack: you must be BEHIND the monster." : "No sneak attack: get closer! " + ({ blade: "Knives need you right next to it.", pistol: "Handguns need about 5 steps.", gun: "Guns need about 9 steps.", sniper: "" }[type]));
    }
    roared.add(enemy);
    shake = 1;
    roarSound(1);
  }
  const headPart = enemy.head || enemy.eyes?.[0];
  if (spec.kind !== "sword" && headPart) {
    headPart.getWorldPosition(headPoint);
    const toHead = headLine.copy(headPoint).sub(aimOrigin);
    const along = toHead.dot(aimDirection);
    const miss = toHead.addScaledVector(aimDirection, -along).length();
    if (along > 0 && miss < .34 * Math.max(1, enemy.root.scale.x * .75)) {
      damage *= 2;
      callout("HEADSHOT", "headshot");
      sfx.headshot();
    }
  }
  hurtBoss(damage);
}

// ---------- The battle tank ----------
const TANK_PRICE = 100;
let tank = null;
const tankPaint = new T.MeshStandardMaterial({ color: 0x4a5130, roughness: .78, metalness: .35, bumpMap: rockTexture, bumpScale: .025 });
const tankDark = new T.MeshStandardMaterial({ color: 0x2c3020, roughness: .8, metalness: .35 });
const trackSteel = new T.MeshStandardMaterial({ color: 0x252525, roughness: .9, metalness: .55, bumpMap: rockTexture, bumpScale: .04 });
const wheelRubber = new T.MeshStandardMaterial({ color: 0x1a1a1a, roughness: .95 });
const tankGlass = new T.MeshStandardMaterial({ color: 0x0b1418, roughness: .1, metalness: .8 });
function buildTank() {
  const root = group(world);
  const hull = group(root);
  // lower hull, deck over the tracks, sloped front and back plates
  mesh(hull, roundBox(), tankPaint, 0, .62, 0, .86, .3, 1.95);
  mesh(hull, roundBox(), tankPaint, 0, .95, .05, 1.16, .07, 1.92);
  mesh(hull, roundBox(), tankPaint, 0, .78, -2.08, .86, .05, .42).rotation.x = -.95;
  mesh(hull, roundBox(), tankPaint, 0, .78, 2.02, .86, .05, .25).rotation.x = .7;
  // tracks: steel links, road wheels, drive sprocket and idler
  const wheels = [];
  for (const side of [-1, 1]) {
    mesh(hull, roundBox(), trackSteel, side * .98, .56, 0, .2, .07, 2.02);   // top run
    mesh(hull, roundBox(), trackSteel, side * .98, .1, 0, .2, .07, 1.75);    // ground run
    for (let i = 0; i < 26; i++) mesh(hull, roundBox(), tankDark, side * .98, .64, -1.95 + i * .156, .21, .015, .03);
    for (let i = 0; i < 6; i++) {
      const wheel = mesh(hull, roundCyl, wheelRubber, side * .98, .3, -1.45 + i * .58, .27, .2, .27);
      wheel.rotation.z = Math.PI / 2;
      mesh(wheel, roundCyl, tankPaint, 0, side * .52, 0, .55, .05, .55);
      wheels.push(wheel);
    }
    for (const z of [-1.9, 1.9]) {
      const end = mesh(hull, roundCyl, tankDark, side * .98, .38, z, .3, .22, .3);
      end.rotation.z = Math.PI / 2;
      wheels.push(end);
    }
    // armored side skirts and tool boxes
    mesh(hull, roundBox(), tankPaint, side * 1.18, .72, -.1, .025, .2, 1.85);
    mesh(hull, roundBox(), tankDark, side * 1.0, 1.08, 1.3, .12, .08, .35);
  }
  // headlights, tow hooks, exhaust grille
  for (const side of [-1, 1]) {
    mesh(hull, roundCyl, tankGlass, side * .62, .98, -1.98, .07, .05, .07).rotation.x = Math.PI / 2;
    mesh(hull, torusGeo(), tankDark, side * .5, .42, -2.02, .07, .07, .1).rotation.y = Math.PI / 2;
  }
  for (let i = 0; i < 6; i++) mesh(hull, roundBox(), tankDark, -.5 + i * .2, 1.03, 1.65, .07, .015, .22);
  // turret: angular armor, gun mantlet, long main gun with a muzzle brake
  const turret = group(root, 0, 1.02, .15);
  mesh(turret, roundBox(), tankPaint, 0, .26, .1, .78, .25, .95);
  mesh(turret, roundBox(), tankPaint, 0, .22, -.95, .62, .19, .22).rotation.x = .35;
  mesh(turret, roundBox(), tankPaint, 0, .26, 1.08, .7, .2, .2);
  mesh(turret, roundBox(), tankDark, 0, .24, -1.17, .2, .14, .12);
  const barrel = group(turret, 0, .24, -1.25);
  mesh(barrel, roundCyl, tankPaint, 0, 0, -1.55, .075, 3.1, .075).rotation.x = Math.PI / 2;
  mesh(barrel, roundCyl, tankPaint, 0, 0, -1.2, .11, .5, .11).rotation.x = Math.PI / 2;   // fume extractor
  mesh(barrel, roundCyl, tankDark, 0, 0, -3.05, .12, .26, .12).rotation.x = Math.PI / 2;  // muzzle brake
  const tip = group(barrel, 0, 0, -3.2);
  // commander's hatch with a machine gun, sights, smoke launchers, antenna, stowage
  mesh(turret, roundCyl, tankDark, .32, .54, .35, .26, .08, .26);
  mesh(turret, roundCyl, tankPaint, .32, .6, .35, .22, .04, .22);
  mesh(turret, roundCyl, tankDark, .32, .7, .05, .022, .6, .022).rotation.x = Math.PI / 2;
  mesh(turret, roundBox(), tankGlass, -.38, .56, -.55, .1, .07, .08);
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    mesh(turret, roundCyl, tankDark, side * .82, .4, -.55 + i * .11, .045, .18, .045).rotation.x = -1.1;
  }
  mesh(turret, roundCyl, tankDark, -.55, 1.25, .95, .008, 1.5, .008);
  mesh(turret, roundBox(), tankDark, .45, .3, 1.32, .26, .12, .1);
  root.traverse(part => { if (part.isMesh) { part.castShadow = true; part.receiveShadow = true; } });
  // engine: a low diesel rumble
  const a = sound();
  const engine = a ? a.createGain() : { gain: { value: 0 } };
  if (a) {
    const source = noise(a);
    source.loop = true;
    const filter = a.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 110;
    filter.Q.value = 3;
    const throb = a.createOscillator();
    throb.frequency.value = 9;
    const throbDepth = a.createGain();
    throbDepth.gain.value = .25;
    engine.gain.value = 0;
    source.connect(filter).connect(engine).connect(bus.effects);
    throb.connect(throbDepth).connect(engine.gain);
    source.start();
    throb.start();
    engine.stopAll = () => { try { source.stop(); throb.stop(); } catch {} };
  }
  return { root, hull, turret, barrel, tip, wheels, engine, hp: 10, maxHp: 10, left: 60, lastShot: -9, kick: 0, last: position.clone(), heading: yaw };
}
function toggleTank() {
  if (phase !== "playing") return;
  if (tank) { leaveTank("You climbed out of the tank."); return; }
  if (!prefs.cheats.tank) return;
  if (prefs.tanks < 1) { tell("No tank. Buy one in the Armor shop for " + TANK_PRICE + " coins."); return; }
  prefs.tanks--;
  save();
  setScope(false);
  if (sneaking) setSneak(false);
  tank = buildTank();
  tank.root.position.copy(position);
  tank.hull.rotation.y = yaw;
  callout("TANK DEPLOYED", "streak");
  gunshot({ crack: .2, blast: .5, blastHz: 600, blastLen: .6, punch: .9, punchHz: 60, punchLen: .5, room: .6 });
  tell("Tank ready! Drive right through the walls! Click or F to fire the cannon. Press T to climb out.");
  updateHud();
}
function leaveTank(message) {
  if (!tank) return;
  removeTank();
  if (message) tell(message);
  updateHud();
}
function removeTank() {
  if (!tank) return;
  tank.engine.stopAll?.();
  tank.root.removeFromParent();
  tank = null;
  updateTankUi();
  updateAmmo();
}
function hitTank() {
  tank.hp--;
  sfx.armorHit();
  shake = Math.max(shake, .5);
  if (tank.hp <= 0) {
    explode(tank.root.position.clone().setY(1.2), 1.4);
    callout("TANK DESTROYED", "headshot");
    leaveTank("Your tank was destroyed! You jumped out just in time.");
  } else {
    tell("The tank's armor took the hit! " + tank.hp + " hits left.");
    updateTankUi();
  }
}
function updateTank(dt) {
  tank.left -= dt;
  if (tank.left <= 0) { leaveTank("The tank ran out of fuel. Back on foot, soldier!"); return; }
  const moved = Math.hypot(position.x - tank.last.x, position.z - tank.last.z);
  if (moved > .002) {
    // the hull turns to face where it drives (it can back up too)
    const heading = Math.atan2(-(position.x - tank.last.x), -(position.z - tank.last.z));
    let turn = heading - tank.hull.rotation.y;
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    if (Math.abs(turn) > Math.PI / 2) turn = Math.atan2(Math.sin(turn + Math.PI), Math.cos(turn + Math.PI));
    tank.hull.rotation.y += turn * Math.min(1, dt * 4);
    for (const wheel of tank.wheels) wheel.rotation.x += moved / .27 * (Math.abs(turn) > Math.PI / 2 ? -1 : 1);
  }
  tank.last.copy(position);
  tank.root.position.set(position.x, Math.sin(time * 30) * .004, position.z);
  tank.turret.rotation.y = yaw - tank.hull.rotation.y;
  tank.turret.position.set(Math.sin(tank.hull.rotation.y) * -.15, 1.02, Math.cos(tank.hull.rotation.y) * .15);
  tank.turret.rotation.order = "YXZ";
  tank.kick = Math.max(0, tank.kick - dt * 3);
  tank.barrel.position.z = -1.25 + tank.kick * .35;
  tank.barrel.rotation.x = clamp(pitch, -.12, .3);
  updateAmmo();
  if (tank.engine.gain.value !== undefined) tank.engine.gain.value = (moved > .002 ? .55 : .3) * (phase === "playing" ? 1 : 0);
  updateTankUi();
}
function updateTankUi() {
  const bar = $("tankBar"), button = $("tankButton");
  if (!bar) return;
  bar.hidden = !tank;
  if (tank) {
    $("tankFill").style.width = tank.hp / tank.maxHp * 100 + "%";
    $("tankText").textContent = "Tank " + tank.hp + "/" + tank.maxHp + " · " + Math.ceil(tank.left) + "s";
  }
  button.hidden = !tank && (prefs.tanks < 1 || !prefs.cheats.tank);
  button.firstChild.textContent = tank ? "Exit tank" : "Tank ×" + prefs.tanks;
}
// Explosions: a fireball, a flash and smoke.
const blasts = [];
const fireballMat = new T.MeshBasicMaterial({ color: 0xffa040, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false });
const blastSmokeMat = new T.MeshStandardMaterial({ color: 0x2b2722, transparent: true, depthWrite: false, roughness: 1 });
function explode(at, size = 1) {
  const light = new T.PointLight(0xff9a40, 60 * size, 14 * size);
  light.position.copy(at);
  world.add(light);
  const ball = mesh(world, smooth, fireballMat.clone(), at.x, at.y, at.z, .3, .3, .3);
  const smoke = [];
  for (let i = 0; i < 6; i++) {
    const puff = mesh(world, smooth, blastSmokeMat.clone(), at.x + (Math.random() - .5) * size, at.y + Math.random() * .4, at.z + (Math.random() - .5) * size, .3, .3, .3);
    puff.userData.rise = .4 + Math.random() * .6;
    smoke.push(puff);
  }
  blasts.push({ light, ball, smoke, size, age: 0 });
  shake = Math.max(shake, .9);
}
function updateBlasts(dt) {
  for (let i = blasts.length - 1; i >= 0; i--) {
    const b = blasts[i];
    b.age += dt;
    const t = b.age;
    b.light.intensity = Math.max(0, 60 * b.size * (1 - t / .35));
    b.ball.scale.setScalar(b.size * (.3 + t * 5));
    b.ball.material.opacity = Math.max(0, 1 - t / .45);
    for (const puff of b.smoke) {
      puff.position.y += puff.userData.rise * dt;
      puff.scale.setScalar(b.size * (.4 + t * 1.3));
      puff.material.opacity = Math.max(0, .75 * (1 - t / 2.4));
    }
    if (t > 2.4) {
      for (const thing of [b.light, b.ball, ...b.smoke]) thing.removeFromParent();
      blasts.splice(i, 1);
    }
  }
}
function fireCannon() {
  if (time - tank.lastShot < 1.5) return;
  tank.lastShot = time;
  tank.kick = 1;
  camera.updateWorldMatrix(true, false);
  camera.getWorldPosition(aimOrigin);
  camera.getWorldDirection(aimDirection);
  // big boom, muzzle flash and smoke at the end of the gun
  gunshot({ crack: 1.4, crackHz: 1100, crackLen: .03, blast: 1.6, blastHz: 1700, blastLen: .7, punch: 1.5, punchHz: 55, punchLen: .45, room: 1.5, drive: 5.5 });
  burst("effects", { freq: 1300, type: "bandpass", q: 6, peak: .4, length: .08, delay: 1.1 }); // next shell loaded
  tank.tip.getWorldPosition(flash.position);
  muzzle.position.copy(flash.position);
  muzzle.intensity = 40;
  flash.visible = true;
  flash.scale.setScalar(2.2);
  flashLife = .08;
  const puff = smokes[smokeIndex++ % smokes.length];
  puff.position.copy(flash.position);
  puff.visible = true; puff.userData.life = 1; puff.userData.size = 1.4;
  puff.userData.drift = new T.Vector3(aimDirection.x * .6, .4, aimDirection.z * .6);
  shake = Math.max(shake, 1);
  // where does the shell land? the boss, a wall, or far away
  const alive = enemy.hp > 0 && !enemy.dormant;
  const target = enemy.root.position;
  const distance = Math.hypot(target.x - position.x, target.z - position.z);
  const angle = distance > .01 ? ((target.x - position.x) * aimDirection.x + (target.z - position.z) * aimDirection.z) / (distance * Math.max(.01, Math.hypot(aimDirection.x, aimDirection.z))) : 1;
  let reach = alive ? rayHitsBoss(40) : null;
  if (reach === null && alive && distance < 4.5 && angle > .4 && clearLine(position.x, position.z, target.x, target.z)) reach = Math.hypot(target.x - aimOrigin.x, target.z - aimOrigin.z);
  const hitBoss = reach !== null;
  if (!hitBoss) {
    reach = 2;
    while (reach < 40 && !solid(aimOrigin.x + aimDirection.x * reach, aimOrigin.z + aimDirection.z * reach) && aimOrigin.y + aimDirection.y * reach > 0) reach += .2;
  }
  const impact = aimOrigin.clone().addScaledVector(aimDirection, reach);
  impact.y = Math.max(.3, impact.y);
  const start = flash.position.clone();
  tracer.position.copy(start).lerp(impact, .5);
  tracer.quaternion.setFromUnitVectors(upAxis, temp.copy(impact).sub(start).normalize());
  tracer.scale.set(3, start.distanceTo(impact), 3);
  tracer.visible = true;
  setTimeout(() => { tracer.scale.set(1, 1, 1); }, 120);
  explode(impact, 1.1);
  // the blast also takes out minions near where it lands
  for (const minion of enemy.minionList || []) {
    if (!minion.alive) continue;
    minionBox.setFromObject(minion.body);
    minionBox.getCenter(minionCenter);
    if (minionCenter.distanceTo(impact) < 3) killMinion(minion);
  }
  // a close miss still catches the boss in the blast
  if (!hitBoss && alive && Math.hypot(target.x - impact.x, target.z - impact.z) < 2.5 + .6 * enemy.root.scale.x) { hurtBoss(15); callout("SPLASH", "kill"); return; }
  if (!hitBoss) { if (alive) tell("Missed! Aim the cannon at the monster."); return; }
  if (!roared.has(enemy)) { roared.add(enemy); roarSound(1); }
  callout("DIRECT HIT", "headshot");
  hurtBoss(30);
}


// ---------- Bullet holes: a little chipped dent where a shot hits rock ----------
const holeTexture = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  // chipped, lighter rock around the edge
  g.fillStyle = "rgba(150,140,128,.55)";
  g.beginPath();
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2, r = 19 + Math.random() * 11;
    g.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r);
  }
  g.fill();
  const hole = g.createRadialGradient(32, 32, 2, 32, 32, 15);
  hole.addColorStop(0, "rgba(5,4,4,1)");
  hole.addColorStop(.55, "rgba(25,22,20,.95)");
  hole.addColorStop(1, "rgba(60,55,50,0)");
  g.fillStyle = hole;
  g.beginPath(); g.arc(32, 32, 15, 0, Math.PI * 2); g.fill();
  // tiny cracks
  g.strokeStyle = "rgba(10,8,8,.6)";
  g.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    const a = Math.random() * Math.PI * 2;
    g.beginPath(); g.moveTo(32 + Math.cos(a) * 9, 32 + Math.sin(a) * 9); g.lineTo(32 + Math.cos(a) * (20 + Math.random() * 9), 32 + Math.sin(a) * (20 + Math.random() * 9)); g.stroke();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
})();
const holeMat = new T.MeshStandardMaterial({ map: holeTexture, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 });
const holeGeo = new T.PlaneGeometry(.1, .1);
const holes = [];
const holeRay = new T.Raycaster();
const holeMatrix = new T.Matrix4();
const holeNormal = new T.Vector3();
const holeDir = new T.Vector3();
function bulletHole(origin, direction, distance, spread, spec) {
  holeDir.copy(direction);
  if (spread) holeDir.x += (Math.random() - .5) * spread, holeDir.y += (Math.random() - .5) * spread, holeDir.z += (Math.random() - .5) * spread;
  holeDir.normalize();
  holeRay.set(origin, holeDir);
  holeRay.far = distance + .8;
  const hit = holeRay.intersectObjects(world.children.filter(o => o.isInstancedMesh && o.visible), false)[0];
  if (!hit?.face) return;
  holeNormal.copy(hit.face.normal);
  if (hit.instanceId !== undefined) { hit.object.getMatrixAt(hit.instanceId, holeMatrix); holeNormal.transformDirection(holeMatrix); }
  holeNormal.transformDirection(hit.object.matrixWorld);
  if (holeNormal.dot(holeDir) > 0) holeNormal.negate();
  const mark = new T.Mesh(holeGeo, holeMat);
  mark.position.copy(hit.point).addScaledVector(holeNormal, .012);
  mark.lookAt(temp.copy(mark.position).add(holeNormal));
  mark.rotateZ(Math.random() * Math.PI * 2);
  const big = spec.kind === "sniper" ? 1.6 : spec.base === "pistol" ? .8 : 1;
  mark.scale.setScalar(big * (.8 + Math.random() * .45));
  world.add(mark);
  holes.push(mark);
  if (holes.length > 120) holes.shift().removeFromParent();
  // a little puff of rock dust
  const puff = smokes[smokeIndex++ % smokes.length];
  puff.position.copy(mark.position);
  puff.visible = true; puff.userData.life = .7; puff.userData.size = .14;
  puff.userData.drift = holeNormal.clone().multiplyScalar(.5);
  burst("effects", { freq: 3800, type: "bandpass", q: 3, peak: .12, length: .03, delay: Math.min(.15, distance / 340) });
}

// ---------- The tank smashes through walls ----------
// (the outside edge of the maze stays, so you can't drive off the map)
const smashMatrix = new T.Matrix4();
const smashPoint = new T.Vector3();
function crushWalls(x, z, radius) {
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const col = Math.round((x + sx * radius) / cell), row = Math.round((z + sz * radius) / cell);
    if (row <= 0 || col <= 0 || row >= map.length - 1 || col >= map[0].length - 1) continue;
    if (map[row][col] === "#") smashWall(col, row);
  }
}
function smashWall(col, row) {
  map[row][col] = ".";
  lastMapView = "";
  const [cx, cz] = at(col, row);
  const half = cell / 2 + .05;
  const inside = (px, pz) => Math.abs(px - cx) < half && Math.abs(pz - cz) < half;
  // hide this square's rocks or bricks
  for (const part of world.children) {
    if (part.isInstancedMesh) {
      let changed = false;
      for (let i = 0; i < part.count; i++) {
        part.getMatrixAt(i, smashMatrix);
        smashPoint.setFromMatrixPosition(smashMatrix);
        if (smashPoint.y > .02 && inside(smashPoint.x, smashPoint.z) && smashMatrix.elements[0] !== 0) {
          part.setMatrixAt(i, smashMatrix.makeScale(0, 0, 0));
          changed = true;
        }
      }
      if (changed) { part.instanceMatrix.needsUpdate = true; part.computeBoundingSphere?.(); }
    }
  }
  // torches, banners and bullet holes that were on this wall fall away
  for (const part of [...world.children]) {
    if (part.isInstancedMesh || part === tank?.root || part === player?.root || part === enemy?.root) continue;
    const p = part.position;
    const onWall = part.geometry === holeGeo ? inside(p.x, p.z) : p.y > 1.2 && p.y < 3.7 && Math.abs(p.x - cx) < half + .45 && Math.abs(p.z - cz) < half + .45 && !part.isLight;
    if (onWall) part.removeFromParent();
  }
  // new floor, a roof piece in caves, and broken rubble you can drive over
  mesh(world, box, smashLook.floor, cx, -.115, cz, cell + .03, .22, cell + .03).receiveShadow = true;
  if (smashLook.roof) mesh(world, ceilingGeo, smashLook.roof, cx, 4, cz, 1.95, .6, 1.95);
  for (let i = 0; i < 9; i++) {
    const size = .15 + Math.random() * .35;
    const chunk = mesh(world, ceilingGeo, smashLook.wall, cx + (Math.random() - .5) * 2.6, size * .3, cz + (Math.random() - .5) * 2.6, size, size * .55, size);
    chunk.rotation.y = Math.random() * 6;
    chunk.castShadow = chunk.receiveShadow = true;
  }
  dustCloud(new T.Vector3(cx, .4, cz), 2.4);
  dustCloud(new T.Vector3(cx, 1.8, cz), 1.8);
  shake = Math.max(shake, .8);
  gunshot({ crack: .5, crackHz: 900, blast: 1.1, blastHz: 900, blastLen: .5, punch: 1.1, punchHz: 70, punchLen: .4, room: .7, drive: 4 });
  burst("effects", { freq: 600, type: "bandpass", q: .8, peak: .5, length: .9, sweepTo: 150, delay: .05 });
  if (!tank.smashed) { tank.smashed = true; callout("CRUSH!", "streak"); }
}
// Dust from crushed walls.
function dustCloud(at, size = 1) {
  const smoke = [];
  for (let i = 0; i < 5; i++) {
    const puff = mesh(world, smooth, blastSmokeMat.clone(), at.x + (Math.random() - .5) * size, at.y + .2, at.z + (Math.random() - .5) * size, .3, .3, .3);
    puff.material.color.setHex(0x5a5048);
    puff.userData.rise = .2 + Math.random() * .4;
    smoke.push(puff);
  }
  blasts.push({ light: new T.Object3D(), ball: new T.Mesh(), smoke, size, age: .4 });
}
function hurtBoss(damage) {
  hitMarker();
  sfx.hit();
  enemy.hp = Math.max(0, enemy.hp - damage);
  if (!enemy.hp) {
    sfx.bossDie();
    enemy.root.rotation.z = -1.4;
    enemy.onDeath?.();
    registerKill(true);
    if (lostTo === current) { lostTo = null; setTimeout(revenge, 1300); }
    for (const minion of enemy.minionList || []) if (minion.alive) { minion.alive = false; minion.body.visible = false; }
    enemy.root.position.y = .34;
    const reward = [15, 25, 35, 50, 70, 150][current] ?? 20;
    prefs.coins += reward;
    save();
    tell("+" + reward + " coins! " + (collected === crystals.length ? "Monster defeated. The gate is open." : "Monster defeated. Find the remaining diamonds."));
  } else {
    enemy.recover = Math.max(enemy.recover, .14);
    tell(damage + " damage to " + levels[current].foe + ".");
  }
  updateHud();
}

function move(dt, forward, strafe, heading) {
  const length = Math.max(1, Math.hypot(forward, strafe));
  const speed = (renderer.xr.isPresenting ? 2.35 : 3.15) * (tank ? 1.25 : moveSpeedScale()) * dt / length;
  const body = tank ? .95 : .27; // the tank is about 2.3 m wide
  const dx = (-Math.sin(heading) * forward + Math.cos(heading) * strafe) * speed;
  const dz = (-Math.cos(heading) * forward - Math.sin(heading) * strafe) * speed;
  const x = position.x + dx;
  const z = position.z + dz;
  const nearEnemy = (px, pz) => enemy.hp > 0 && !enemy.dormant && Math.hypot(px - enemy.root.position.x, pz - enemy.root.position.z) < (tank ? 1.5 : .72);
  if (tank) { if (!canStand(x, position.z, body)) crushWalls(x, position.z, body); if (!canStand(position.x, z, body)) crushWalls(position.x, z, body); }
  if (canStand(x, position.z, body) && !nearEnemy(x, position.z)) position.x = x;
  if (canStand(position.x, z, body) && !nearEnemy(position.x, z)) position.z = z;
  if (!openedSecret && (tileAt(position.x + dx * 7, position.z) === "S" || tileAt(position.x, position.z + dz * 7) === "S")) {
    const row = map.findIndex(line => line.includes("S"));
    map[row][map[row].indexOf("S")] = ".";
    openedSecret = true;
    tell("A loose wall slides aside. You found a secret passage.");
  }
  for (const diamond of crystals) {
    if (!diamond.taken && Math.hypot(diamond.root.position.x - position.x, diamond.root.position.z - position.z) < .77) {
      diamond.taken = true;
      diamond.root.visible = diamond.marker.visible = false;
      collected++;
      sfx.gemPickup();
      updateHud();
      tell(collected === crystals.length && enemy.hp === 0 ? "All gems found. The gate is open." : gemName() + " found! " + (crystals.length - collected ? (crystals.length - collected) + " more to go." : ""));
      if (enemy.dormant && collected === crystals.length) {
        enemy.dormant = false;
        enemy.root.visible = true;
        tell("The Crystal Knight has awoken! Defeat it to escape the summit.");
      }
    }
  }
  if (treasure?.visible && Math.hypot(treasure.position.x - position.x, treasure.position.z - position.z) < .7) {
    foundTreasure = true;
    treasure.visible = false;
    tell("Hidden treasure recovered.");
  }
  if (tileAt(position.x, position.z) === "E") end(true);
}

const controllers = [renderer.xr.getController(0), renderer.xr.getController(1)];
const xrGrips = [renderer.xr.getControllerGrip(0), renderer.xr.getControllerGrip(1)];
let activeTrigger = null;
controllers.forEach((controller, index) => {
  rig.add(controller, xrGrips[index]);
  controller.addEventListener("selectstart", () => {
    if (phase === "playing") {
      activeTrigger = controller;
      attack(controller);
    } else if (phase !== "lobby") play(resultNext);
  });
  controller.addEventListener("selectend", () => { if (activeTrigger === controller) activeTrigger = null; });
});
const xrCanvas = document.createElement("canvas");
xrCanvas.width = 800;
xrCanvas.height = 205;
const xrCtx = xrCanvas.getContext("2d");
const xrTexture = new T.CanvasTexture(xrCanvas);
xrTexture.colorSpace = T.SRGBColorSpace;
const xrLabel = new T.Sprite(new T.SpriteMaterial({ map: xrTexture, depthTest: false, depthWrite: false, transparent: true, toneMapped: false }));
xrLabel.scale.set(.93, .238, 1);
xrLabel.renderOrder = 10;
xrLabel.visible = false;
scene.add(xrLabel);
let xrLabelCopy = "";
function drawXRText(result = false) {
  const first = result ? $("resultTitle").textContent : levels[current].name + "   ·   Diamonds " + $("diamonds").textContent;
  const second = result ? "Trigger · " + $("resultAction").textContent : "Coins " + $("health").textContent + "   ·   " + $("monsterHealth").textContent;
  const combined = first + second;
  if (combined === xrLabelCopy) return;
  xrLabelCopy = combined;
  xrCtx.clearRect(0, 0, 800, 205);
  xrCtx.fillStyle = "#151416de";
  xrCtx.roundRect(0, 0, 800, 205, 24);
  xrCtx.fill();
  xrCtx.textAlign = "center";
  xrCtx.fillStyle = "#f5ce92";
  xrCtx.font = "bold 41px sans-serif";
  xrCtx.fillText(first, 400, 84, 758);
  xrCtx.fillStyle = "#f4eee3";
  xrCtx.font = "33px sans-serif";
  xrCtx.fillText(second, 400, 145, 758);
  xrTexture.needsUpdate = true;
}
function updateVR(dt) {
  const headset = renderer.xr.getCamera();
  headset.getWorldDirection(headForward);
  const heading = Math.atan2(-headForward.x, -headForward.z);
  let forward = 0;
  let strafe = 0;
  let turn = 0;
  const sources = renderer.xr.getSession().inputSources;
  for (const source of sources) {
    const axes = source.gamepad?.axes;
    if (!axes || axes.length < 2) continue;
    const [x, y] = axes.slice(-2);
    if (source.handedness === "right") turn = x;
    else {
      strafe = Math.abs(x) > .16 ? x : 0;
      forward = Math.abs(y) > .16 ? -y : 0;
    }
  }
  if (phase === "playing") {
    if (Math.abs(turn) > .68 && snapReady) {
      yaw -= Math.sign(turn) * Math.PI / 6;
      snapReady = false;
    } else if (Math.abs(turn) < .3) snapReady = true;
    if (forward || strafe) move(dt, forward, strafe, heading);
    if (activeTrigger) attack(activeTrigger);
  }
  // Project a small heads-up panel below the center of the headset view.
  drawXRText(phase !== "playing");
  headset.getWorldPosition(xrLabel.position);
  xrLabel.position.addScaledVector(headForward, 1.65);
  xrLabel.position.y -= .34;
  xrLabel.visible = true;
}

async function startXR() {
  let session;
  try {
    session = await navigator.xr.requestSession("immersive-vr", { requiredFeatures: ["local-floor"] });
    for (const grip of xrGrips) grip.clear();
    const held = xrGrips.map(grip => weaponModel(grip, prefs.weapon));
    for (const item of held) item.visible = false;
    for (const grip of xrGrips) {
      grip.addEventListener("connected", event => {
        const mainHand = event.data.handedness === "right";
        const model = grip.children[0];
        if (model) model.visible = mainHand;
      }, { once: true });
      const gloved = mesh(grip, sphere, leather, 0, 0, 0, .064, .072, .09);
      gloved.rotation.x = -.2;
    }
    play(selected);
    await renderer.xr.setSession(session);
    updateCamera();
  } catch (error) {
    if (session) await session.end().catch(() => {});
    lobby();
    $("vr-status").hidden = false;
    $("vr-status").textContent = "The headset couldn’t start VR. You can still enter with desktop controls.";
  }
}
renderer.xr.addEventListener("sessionend", () => {
  xrLabel.visible = false;
  activeTrigger = null;
  resize();
});
navigator.xr?.isSessionSupported("immersive-vr").then(supported => {
  $("xrStart").hidden = $("xrNote").hidden = !supported;
}).catch(() => {});

function toggleCamera() {
  zoom = zoom < .3 ? 2.5 : 0;
  updateCameraButton();
}
$("start").addEventListener("click", () => play(selected));
$("xrStart").addEventListener("click", startXR);
$("cameraMode").addEventListener("click", toggleCamera);
$("returnGear").addEventListener("click", () => {
  if (resultMode === "home") { startStory(null, ending); return; }
  lobby();
  showScreen("gear");
});
$("reload").addEventListener("click", reload);
$("resultAction").addEventListener("click", () => {
  if (resultMode === "home") { $("result").hidden = true; $("result").classList.remove("victory"); resultMode = "play"; if (phase !== "lobby") lobby(); showScreen("home"); return; }
  play(resultNext);
});
$("jumpButton").addEventListener("pointerdown", event => { event.preventDefault(); jump(); });
$("dodgeButton").addEventListener("pointerdown", event => { event.preventDefault(); dodge(); });
$("sneakButton").addEventListener("click", () => setSneak(!sneaking));
$("attack").addEventListener("click", () => attack());
$("tankButton").addEventListener("click", toggleTank);
// ---------- Secret cheat codes ----------
// Tap the big title on the home screen 5 times fast, then type a code.
//   MANINBLACK: unlimited coins + every level unlocked
//   BIGTANK:    the battle tank shows up in the Armor shop
// Type a code again to turn it off.
const UNLIMITED = 999999;
let titleTaps = [];
function cheatTap() {
  const now = performance.now();
  titleTaps = titleTaps.filter(t => now - t < 2000);
  titleTaps.push(now);
  if (titleTaps.length < 5) return;
  titleTaps = [];
  const box = $("cheatBox");
  box.hidden = false;
  $("cheatMessage").textContent = "";
  $("cheatInput").value = "";
  $("cheatInput").focus();
  sfx.click();
}
function useCheat(event) {
  event.preventDefault();
  const code = $("cheatInput").value.toUpperCase().replace(/[^A-Z]/g, "");
  const say = (text, good) => {
    const note = $("cheatMessage");
    note.textContent = text;
    note.className = good ? "good" : "bad";
    if (!good) { $("cheatBox").classList.remove("shake"); void $("cheatBox").offsetWidth; $("cheatBox").classList.add("shake"); }
  };
  if (code === "MANINBLACK") {
    prefs.cheats.coins = !prefs.cheats.coins;
    if (prefs.cheats.coins) {
      prefs.cheats.coinsBefore = prefs.coins;
      prefs.coins = UNLIMITED;
      prefs.unlocked = levels.length - 1;
      say("✓ Code accepted! Unlimited coins and every level unlocked.", true);
      sfx.diamond();
    } else {
      prefs.coins = prefs.cheats.coinsBefore || 0;
      say("Cheat off. Your coins are back to " + prefs.coins + ".", true);
    }
  } else if (code === "BIGTANK") {
    prefs.cheats.tank = !prefs.cheats.tank;
    say(prefs.cheats.tank ? "✓ Code accepted! The battle tank is in the Armor shop." : "Cheat off. No more tanks.", true);
    if (prefs.cheats.tank) sfx.diamond();
  } else {
    say("Wrong code.", false);
    sfx.empty();
    return;
  }
  $("cheatInput").value = "";
  save();
  updateLevels();
  updateGear();
  $("coinTop").textContent = prefs.coins;
}
// unlimited coins: spend all you want, they fill right back up
setInterval(() => {
  if (!prefs.cheats?.coins || prefs.coins >= UNLIMITED) return;
  prefs.coins = UNLIMITED;
  save();
  $("coinTop").textContent = prefs.coins;
  if (phase === "playing") updateHud(); else updateShop();
}, 400);
$("homeTitle").addEventListener("click", cheatTap);
$("cheatForm").addEventListener("submit", useCheat);
$("cheatClose").addEventListener("click", () => { $("cheatBox").hidden = true; });

$("attack").addEventListener("pointerdown", event => {
  event.currentTarget.setPointerCapture(event.pointerId);
  attackHeld = true;
});
for (const button of document.querySelectorAll("[data-key]")) {
  const key = button.dataset.key;
  button.addEventListener("pointerdown", event => {
    event.currentTarget.setPointerCapture(event.pointerId);
    input.add(key);
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    button.addEventListener(type, () => input.delete(key));
  }
}
const screen = renderer.domElement;
let drag = null;
// Mouse look: click the game once, then just move the mouse or trackpad to turn.
const mouseLocked = () => document.pointerLockElement === screen;
let leavingLock = false;
// Mouse aim is only turned on when you ask for it (M key or the button), so your mouse never gets stuck.
function lockMouse() {
  try { renderer.domElement.requestPointerLock?.()?.catch?.(() => {}); } catch {}
}
function toggleMouseAim() {
  if (phase !== "playing" || renderer.xr.isPresenting) return;
  prefs.mouseAim = !mouseLocked();
  save();
  if (mouseLocked()) { leavingLock = true; document.exitPointerLock(); return; }
  lockMouse();
}
addEventListener("mousemove", event => {
  if (!mouseLocked() || phase !== "playing") return;
  const slow = scoped ? .3 : 1;
  yaw -= event.movementX * .0026 * slow;
  pitch = clamp(pitch - event.movementY * .0022 * slow, -.85, .62);
});
document.addEventListener("pointerlockchange", () => {
  // Pressing Esc while aiming with the mouse opens the pause menu, like real games.
  if (!mouseLocked() && phase === "playing" && $("settings").hidden && !leavingLock) openSettings(true);
  leavingLock = false;
  $("mouseAimTip").hidden = !mouseLocked();
});
screen.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  if (phase === "playing" && !renderer.xr.isPresenting && event.pointerType === "mouse") {
    if (mouseLocked()) {
      attackHeld = true;
      attack();
      return;
    }
    // Mouse aim is on: the first click grabs the mouse instead of shooting.
    if (prefs.mouseAim && $("settings").hidden) { lockMouse(); return; }
  }
  drag = { x: event.clientX, y: event.clientY, length: 0, at: time };
  try { screen.setPointerCapture(event.pointerId); } catch {}
});
screen.addEventListener("pointermove", event => {
  if (!drag) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  drag.x = event.clientX;
  drag.y = event.clientY;
  drag.length += Math.hypot(dx, dy);
  if (phase === "lobby") wardrobeAngle += dx * .012;
  if (phase === "playing") {
    const slow = scoped ? .3 : 1;
    yaw -= dx * .005 * slow;
    pitch = clamp(pitch - dy * .004 * slow, -.85, .62);
  }
});
screen.addEventListener("pointerup", () => {
  if (drag && drag.length < 7 && time - drag.at < .5) attack();
  drag = null;
});
screen.addEventListener("pointercancel", () => { drag = null; });
screen.addEventListener("wheel", event => {
  if (phase === "lobby" || phase === "playing") event.preventDefault();
  const step = Math.sign(event.deltaY);
  if (phase === "lobby") wardrobeZoom = clamp(wardrobeZoom + step * .31, 2.25, 6.1);
  if (phase === "playing") {
    zoom = clamp(zoom + step * .54, 0, 3.4);
    updateCameraButton();
  }
}, { passive: false });
for (const event of ["pointerup", "pointercancel"]) addEventListener(event, () => { attackHeld = false; });
// Arrow keys: up/down walk. With mouse aim on, left/right step sideways (the mouse turns you);
// with mouse aim off they turn you like a car. W A S D always move.
const keyboard = new Map([["arrowup", "w"], ["arrowdown", "s"], ["arrowleft", "q"], ["arrowright", "e"]]);
const strafeArrows = new Map([["arrowleft", "a"], ["arrowright", "d"]]);
const heldKeys = new Map();
addEventListener("keydown", event => {
  if (phase !== "playing" || event.altKey || event.ctrlKey || event.metaKey) return;
  const key = event.key.toLowerCase();
  if (key === "escape" || key === "p") { setScope(false); openSettings(true); return; }
  if (key === "v" && !event.repeat) toggleCamera();
  if (key === "r" && !event.repeat) reload();
  if (key === " " && !(event.target instanceof HTMLButtonElement)) {
    event.preventDefault();
    if (!event.repeat) jump();
  }
  if (key === "m" && !event.repeat) toggleMouseAim();
  if (key === "t" && !event.repeat) toggleTank();
  if (key === "z" && !event.repeat) setScope(!scoped);
  const slotKey = Object.keys(loadoutSlots).find(slot => loadoutSlots[slot].key === key);
  if (slotKey && !event.repeat) switchWeapon(slotKey);
  if (key === "f" && !event.repeat) {
    input.add("fire");
    attack();
  }
  if (key === "shift" && !event.repeat) dodge();
  if (key === "c" && !event.repeat) setSneak(!sneaking);
  const action = (mouseLocked() && strafeArrows.get(key)) || keyboard.get(key) || key;
  if (["w", "a", "s", "d", "q", "e"].includes(action)) {
    event.preventDefault();
    heldKeys.set(key, action);
    input.add(action);
  }
});
addEventListener("keyup", event => {
  const key = event.key.toLowerCase();
  input.delete(key === "f" ? "fire" : heldKeys.get(key) || keyboard.get(key) || key);
  // never leave a step or turn stuck, whichever way the arrow was used
  if (strafeArrows.has(key)) { input.delete(strafeArrows.get(key)); input.delete(keyboard.get(key)); }
  heldKeys.delete(key);
});
addEventListener("blur", () => { heldKeys.clear(); input.clear(); attackHeld = false; drag = null; });

// Smooth play: if the computer is struggling, draw fewer pixels and fewer effects.
// Graphics: "auto" watches the speed and only lowers effects if the game is really slow
// for a while, then raises them again when it is fast. "high" and "low" stay fixed.
const qualitySteps = [
  { ratio: Math.min(devicePixelRatio, 2), glow: true, shadow: 2048 },    // 0 sharpest
  { ratio: Math.min(devicePixelRatio, 1.5), glow: true, shadow: 2048 },  // 1 normal
  { ratio: Math.min(devicePixelRatio, 1.5), glow: false, shadow: 1024 }, // 2
  { ratio: Math.min(devicePixelRatio, 1.25), glow: false, shadow: 1024 },// 3 phones
  { ratio: 1, glow: false, shadow: 512 }                                 // 4 lightest
];
const isPhone = matchMedia("(pointer: coarse)").matches && Math.min(innerWidth, innerHeight) < 600;
// Same link on every device: look at the screen and pick the right controls.
//   computer -> mouse + keyboard layout     phone / iPad -> big thumb buttons
// (a short computer window also gets the thumb-button layout so everything fits)
function detectDevice() {
  const touch = navigator.maxTouchPoints > 0 && matchMedia("(any-pointer: coarse)").matches;
  const small = Math.min(innerWidth, innerHeight);
  const body = document.body.classList;
  body.toggle("touch", touch);
  body.toggle("phone", touch && small < 600);
  body.toggle("tablet", touch && small >= 600);
  body.toggle("touch-ui", touch || innerHeight <= 540);
}
detectDevice();
addEventListener("resize", detectDevice);
addEventListener("orientationchange", () => setTimeout(detectDevice, 200));
const autoBest = isPhone ? 3 : 1;
let quality = 1, qualityFrames = 0, qualityStart = 0, slowWindows = 0, fastWindows = 0, qualityHoldUntil = 0;
function setQuality(step) {
  quality = step;
  const q = qualitySteps[step];
  renderer.setPixelRatio(q.ratio);
  renderer.setSize(innerWidth, innerHeight);
  composer?.setPixelRatio(q.ratio);
  composer?.setSize(innerWidth, innerHeight);
  if (bloom) bloom.enabled = q.glow;
  if (sun.shadow.mapSize.x !== q.shadow) {
    sun.shadow.mapSize.set(q.shadow, q.shadow);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
}
function applyGraphics() {
  const mode = prefs.graphics;
  setQuality(mode === "high" ? 0 : mode === "low" ? 4 : autoBest);
  slowWindows = fastWindows = qualityFrames = 0;
  for (const button of document.querySelectorAll("[data-graphics]")) button.setAttribute("aria-pressed", button.dataset.graphics === mode);
}
function autoQuality(timestamp) {
  if (prefs.graphics !== "auto" || phase !== "playing" || renderer.xr.isPresenting || document.hidden || timestamp < qualityHoldUntil || !$("settings").hidden) { qualityFrames = 0; return; }
  if (!qualityFrames) qualityStart = timestamp;
  qualityFrames++;
  const span = timestamp - qualityStart;
  if (span < 3000) return;
  const fps = qualityFrames * 1000 / span;
  qualityFrames = 0;
  slowWindows = fps < 38 ? slowWindows + 1 : 0;
  fastWindows = fps > 56 ? fastWindows + 1 : 0;
  // Only step down after 6 slow seconds in a row; step back up after 9 fast seconds.
  if (slowWindows >= 2 && quality < qualitySteps.length - 1) { setQuality(quality + 1); slowWindows = 0; }
  else if (fastWindows >= 3 && quality > autoBest) { setQuality(quality - 1); fastWindows = 0; }
}
function frame(timestamp) {
  time = timestamp * .001;
  let dt = lastTime ? clamp(time - lastTime, 0, .05) : .016;
  if (phase === "playing" && !$("settings").hidden) dt = 0;
  lastTime = time;
  if (phase === "playing" && dt > 0 && helpClock < 20) {
    helpClock += dt;
    if (helpClock >= 20) document.body.classList.add("help-done");
  }
  if (phase === "lobby") {
    display.root.rotation.y = wardrobeAngle;
    display.root.position.y = display.soldier ? 0 : .014 * Math.sin(time * 2);
    animateSoldier(display, dt, false);
    if (buddyDisplay) {
      buddyDisplay.root.position.set(1.15, 0, .7);
      buddyDisplay.root.rotation.y = wardrobeAngle - .35;
      animateSoldier(buddyDisplay, dt, false);
    }
    for (const [index, [glimmer, base]] of stageGlimmers.entries()) {
      glimmer.position.y = base + .18 * Math.sin(time * .7 + index);
    }
    const mobile = innerWidth < 520;
    const portrait = mobile ? 1.75 : 1;
    camera.position.set(mobile ? -.57 : -.08, 1.25, -wardrobeZoom * portrait);
    camera.lookAt(mobile ? -.54 : .03, mobile ? -.31 : 1, 0);
    lantern.intensity = 34;
    rim.intensity = 37;
  } else {
    const forward = Number(input.has("w")) - Number(input.has("s"));
    const sideways = Number(input.has("d")) - Number(input.has("a"));
    if (renderer.xr.isPresenting) updateVR(dt);
    else if (phase === "playing") {
      yaw += (Number(input.has("q")) - Number(input.has("e"))) * dt * 2.4;
      if ((forward || sideways) && dodgeTime === 0) move(dt, forward, sideways, yaw);
      updateMoves(dt);
    }
    if (phase === "playing") {
      shake = Math.max(0, shake - dt);
      pulseVeins(time);
      updateCamera();
      // hold to keep firing: only machine guns, submachine guns and assault rifles are automatic
      if (!renderer.xr.isPresenting && (input.has("fire") || attackHeld) && autoGuns.has(prefs.weapon)) attack();
      tickMonster(dt);
      updateBuddy(dt);
      if (tank) updateTank(dt);
      updateBlasts(dt);
      const step = forward || sideways ? Math.sin(time * 11) * .42 : 0;
      player.legs[0].rotation.x = step;
      player.legs[1].rotation.x = -step;
      const since = time - attackTime;
      const swing = since < .28 ? Math.sin(since / .28 * Math.PI) : 0;
      const isSword = weapons[prefs.weapon].kind === "sword";
      player.arms[1].rotation.x = -step * .58 - swing * (isSword ? 1.5 : .13);
      animateSoldier(player, dt, Boolean(forward || sideways || dodgeTime > 0), isSword ? swing : swing * .1);
      heldWeapon.rotation.z = -.18 - swing * (isSword ? .98 : .06);
      // Reload: tilt the gun, drop the empty magazine, slide a new one in.
      const reloading = time < reloadUntil;
      const progress = reloading ? 1 - (reloadUntil - time) / (reloadTimes[prefs.weapon] || 1) : 1;
      const dip = reloading ? Math.sin(Math.min(1, progress * 1.1) * Math.PI) : 0;
      heldWeapon.rotation.x = (isSword ? -.29 : -.05) + dip * .5;
      heldWeapon.rotation.y = dip * .45;
      if (reloadMag) {
        reloadMag.visible = reloading && (progress < .3 || (progress > .42 && progress < .85));
        if (progress < .3) {
          const fall = progress / .3;
          reloadMag.position.set(.02, -.1 - fall * fall * .55, -.14);
          reloadMag.rotation.set(fall * .8, 0, fall * .6);
        } else {
          const rise = Math.min(1, (progress - .42) / .43);
          reloadMag.position.set(.02 + (1 - rise) * .14, -.1 - (1 - rise) * .32, -.14 + (1 - rise) * .1);
          reloadMag.rotation.set((1 - rise) * -.5, 0, (1 - rise) * .4);
        }
      }
      if (player.soldier) player.holder.rotation.z = dip * .6;
      hands.position.z = -.57 + swing * .075 + gunKick * 1.1;
      heldWeapon.rotation.x += gunKick * 3;
      const slide = heldWeapon.children[0]?.userData.slide;
      if (slide) slide.position.z = ammo === 0 && time >= reloadUntil ? .045 : Math.min(.05, gunKick * 1.1);
      hands.visible = hands.visible && !scoped;
      tracer.visible = tracer.visible && since < .09;
      if (since > .09) muzzle.intensity = 0;
    }
    updateGunEffects(dt);
    lantern.intensity = 27 + Math.sin(time * 9) * .9 + Math.sin(time * 23) * .6;
    if (snowfall.visible) updateSnow(dt);
    rim.intensity = 11;
    dust.position.set(position.x, 0, position.z);
    dust.rotation.y = time * .03;
    for (const [index, diamond] of crystals.entries()) {
      diamond.root.rotation.y = time * .74 + index * 1.2;
      diamond.root.position.y = 1.05 + .13 * Math.sin(time * 1.9 + index);
    }
    for (const [index, flame] of embers.entries()) {
      flame.children[1].scale.y = .36 + .035 * Math.sin(time * 11 + index * 4);
    }
    if (openedSecret && secretSlab) secretSlab.position.y = Math.min(3.4, secretSlab.position.y + dt * 3.7);
    if (collected === crystals.length && !enemy.hp) {
      if (!gate.userData.opened) { gate.userData.opened = true; sfx.gateOpen(); }
      gate.position.y = Math.min(2.65, gate.position.y + dt * 3.8);
    }
  }
  if (phase !== "lobby" && !renderer.xr.isPresenting) drawMiniMap();
  updateBossBar();
  if (story) storyTick(dt);
  updateFear(dt);
  autoQuality(timestamp);
  if (composer && phase !== "lobby" && !renderer.xr.isPresenting) composer.render(dt);
  else renderer.render(scene, camera);
}
lobby();
renderer.setAnimationLoop(frame);
loadSoldier();

screen.addEventListener("contextmenu", event => { if (phase === "playing") { event.preventDefault(); setScope(!scoped); } });
$("scopeButton")?.addEventListener("click", () => setScope(!scoped));

applyGraphics();
