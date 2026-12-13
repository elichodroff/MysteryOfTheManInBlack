// Automatic checks for The Mystery of the Man in Black.
// run-tests.py adds this file to the end of the built game and opens it in Chrome with no window.
// The part after # in the address picks which checks run (core, phone, tablet, tabletUpright, computer).
// Results are written into the page between TESTS-BEGIN and TESTS-END.
(() => {
  const group = location.hash.slice(1) || "core";
  const tests = [];
  const errors = [];
  addEventListener("error", event => errors.push(event.message));
  addEventListener("unhandledrejection", event => errors.push(String(event.reason)));
  const test = (name, run, groups = ["core"]) => tests.push({ name, run, groups });
  const sleep = ms => new Promise(done => setTimeout(done, ms));
  const expect = (ok, message) => { if (!ok) throw new Error(message); };
  const near = (a, b, slack = .05) => Math.abs(a - b) <= slack;

  // ---------- helpers ----------
  function freshPlayer() {
    removeTank();
    input.clear();
    attackHeld = false;
    pausedLevel = null;
    lostTo = null;
    prefs.cheats = {};
    prefs.tanks = 0;
    prefs.coins = 500;
    prefs.unlocked = 0;
    prefs.seenStory = true;
    prefs.loadout = { s1: "knife", s2: "glock", s3: "ak", s4: "sniper" };
    prefs.slot = "s3";
    prefs.weapon = "ak";
    $("settings").hidden = true;
    $("cheatBox").hidden = true;
    if (phase !== "lobby") lobby();
  }
  async function startLevel(index) {
    play(index);
    await sleep(300);
    expect(phase === "playing", "level " + (index + 1) + " did not start");
  }
  function aimAt(x, y, z) {
    zoom = 0;
    updateCamera();
    camera.updateMatrixWorld(true);
    const eye = camera.getWorldPosition(new T.Vector3());
    yaw = Math.atan2(-(x - eye.x), -(z - eye.z));
    pitch = Math.atan2(y - eye.y, Math.hypot(x - eye.x, z - eye.z));
    updateCamera();
    camera.updateMatrixWorld(true);
  }
  // stand `distance` meters from the monster, with nothing in between
  function standNearMonster(distance, radius = .3) {
    const m = enemy.root.position;
    for (let step = 0; step < 64; step++) {
      const angle = step / 64 * Math.PI * 2;
      const x = m.x + Math.sin(angle) * distance, z = m.z + Math.cos(angle) * distance;
      if (canStand(x, z, radius) && clearLine(x, z, m.x, m.z)) { position.set(x, 0, z); return true; }
    }
    return false;
  }
  // Chrome with no window doesn't run the game's animation loop, so step it by hand
  function runFrames(count) {
    for (let i = 0; i < count; i++) frame(((lastTime || time) + 1 / 60) * 1000);
  }
  function readyGun() {
    attackTime = -99;
    reloadUntil = 0;
    ammo = 30;
  }
  function innerWallNextToFloor() {
    for (let row = 1; row < map.length - 1; row++) for (let col = 1; col < map[0].length - 3; col++) {
      if (map[row][col] !== "#" && map[row][col + 1] === "#" && map[row][col + 2] && map[row][col + 2] !== "#") return { col, row };
    }
    return null;
  }
  function mapPixel(col, row) {
    const pixel = miniMap.getContext("2d").getImageData(col * 10 + 1, row * 10 + 1, 1, 1).data;
    return { r: pixel[0], g: pixel[1], b: pixel[2] };
  }
  async function typeCode(code) {
    $("cheatBox").hidden = false;
    $("cheatInput").value = code;
    $("cheatForm").requestSubmit();
    await sleep(50);
    return $("cheatMessage").textContent;
  }

  // ---------- levels and monsters ----------
  test("All 6 levels load with a monster and gems", async () => {
    for (let i = 0; i < levels.length; i++) {
      await startLevel(i);
      expect(enemy && enemy.root, "level " + (i + 1) + " has no monster");
      expect(crystals.length > 0, "level " + (i + 1) + " has no gems");
      expect(gate, "level " + (i + 1) + " has no exit gate");
    }
  });
  test("Monsters have the higher health (60 to 220)", async () => {
    const want = [60, 80, 100, 130, 160, 220];
    for (let i = 0; i < levels.length; i++) {
      await startLevel(i);
      expect(enemy.hp === want[i], "level " + (i + 1) + " monster has " + enemy.hp + " health, expected " + want[i]);
    }
  });
  test("Monsters are normal size and awake from the start (not giant)", async () => {
    for (let i = 0; i < 5; i++) {
      await startLevel(i);
      expect(enemy.root.visible && !enemy.dormant, "level " + (i + 1) + " monster is hidden or asleep");
      expect(enemy.root.scale.x < 3, "level " + (i + 1) + " monster is giant (scale " + enemy.root.scale.x + ")");
    }
  });
  test("Crystal Knight sleeps until every diamond is found", async () => {
    await startLevel(5);
    expect(enemy.dormant && !enemy.root.visible, "the Crystal Knight should start asleep and hidden");
    for (const gem of crystals.slice(1)) { gem.taken = true; collected++; }
    const last = crystals[0].root.position;
    position.set(last.x, 0, last.z + .3);
    move(.016, .1, 0, yaw);
    expect(!enemy.dormant && enemy.root.visible, "the Crystal Knight did not wake up after the last diamond");
  });
  test("Every level has its own gem", async () => {
    expect(gems.length === levels.length, "expected " + levels.length + " gems, found " + gems.length);
    expect(new Set(gems.map(gem => gem.name)).size === gems.length, "two levels use the same gem");
    expect(gems[3].name.toLowerCase().includes("ruby"), "the lava level should have a ruby");
  });

  // ---------- shooting ----------
  test("Close-up shots hurt the monster", async () => {
    await startLevel(0);
    roared.add(enemy);
    expect(standNearMonster(1.6), "could not find a spot next to the monster");
    const m = enemy.root.position;
    aimAt(m.x, 1.2, m.z);
    const before = enemy.hp;
    readyGun();
    attack();
    expect(enemy.hp < before, "a point-blank shot did no damage");
  });
  test("A Barrett headshot can't one-shot the first monster", async () => {
    await startLevel(0);
    const worst = weapons.barrett.damage * 2 * 3; // headshot x2 and sneak attack x3
    expect(worst < enemy.hp * 2, "Barrett can do " + worst + " vs " + enemy.hp + " health");
    expect(weapons.barrett.damage * 2 < enemy.hp, "one Barrett headshot beats the first monster");
  });
  test("Shooting a wall leaves a bullet hole", async () => {
    await startLevel(0);
    let best = null;
    for (let a = 0; a < 6.28; a += .1) {
      let d = .3;
      while (d < 8 && !solid(position.x - Math.sin(a) * d, position.z - Math.cos(a) * d)) d += .1;
      if (!best || d < best.d) best = { a, d };
    }
    const before = holes.length;
    for (let i = 0; i < 6; i++) {
      yaw = best.a + (i - 2.5) * .04;
      pitch = -.15;
      zoom = 0;
      updateCamera();
      camera.updateMatrixWorld(true);
      readyGun();
      attack();
    }
    expect(holes.length > before, "6 shots at a wall made no bullet holes");
  });
  test("Only machine guns, SMGs and rifles fire automatically", () => {
    for (const key of ["rpk", "m249", "minigun", "ak", "mp5"]) expect(autoGuns.has(key), key + " should be automatic");
    for (const key of ["barrett", "awm", "sniper", "deagle", "glock", "knife", "shotgun"]) expect(!autoGuns.has(key), key + " should not be automatic");
  });

  // ---------- weapons, pause and resume ----------
  test("You must pick 4 weapons before playing", () => {
    prefs.loadout = { s1: "knife", s2: "glock", s3: "ak", s4: null };
    expect(needWeapons(), "the game let you play with only 3 weapons");
    prefs.loadout = { s1: "knife", s2: "glock", s3: "ak", s4: "sniper" };
    expect(!needWeapons(), "the game blocked a full loadout");
  });
  test("Pause, go Home, then Resume the same spot", async () => {
    await startLevel(0);
    const r = enemy.root.position;
    position.set(position.x, 0, position.z);
    const spot = position.clone();
    $("homeFromPause").click();
    expect(phase === "lobby" && pausedLevel, "did not go home with a paused level");
    expect(!$("resumeLevel").hidden, "no Resume button on the home screen");
    resumeLevel();
    await sleep(100);
    expect(phase === "playing", "Resume did not go back into the level");
    expect(position.distanceTo(spot) < .01, "Resume did not keep your spot");
  });
  test("REVENGE! shows when you beat the monster that beat you", async () => {
    await startLevel(0);
    end(false);
    expect(lostTo === 0, "losing did not remember the monster");
    await startLevel(0);
    hurtBoss(enemy.hp);
    await sleep(1500);
    const words = [...document.querySelectorAll(".callout")].map(item => item.textContent);
    expect(words.includes("REVENGE!"), "no REVENGE! callout (saw " + words.join(", ") + ")");
  });

  // ---------- sounds ----------
  test("Picking up a gem plays a sound", async () => {
    await startLevel(0);
    const real = sfx.gemPickup;
    let played = 0;
    sfx.gemPickup = () => { played++; real(); };
    try {
      const gem = crystals[0].root.position;
      position.set(gem.x, 0, gem.z + .3);
      move(.016, .1, 0, yaw);
      expect(crystals[0].taken, "the gem was not picked up");
      expect(played === 1, "gem pickup sound played " + played + " times");
    } finally { sfx.gemPickup = real; }
  });
  test("The gate plays an opening sound, just once", async () => {
    await startLevel(0);
    const real = sfx.gateOpen;
    let played = 0;
    sfx.gateOpen = () => { played++; real(); };
    try {
      collected = crystals.length;
      enemy.hp = 0;
      runFrames(90);
      expect(gate.position.y > 1, "the gate did not open");
      expect(played === 1, "gate sound played " + played + " times");
    } finally { sfx.gateOpen = real; }
  });

  // ---------- winning, the ending, and the narrator ----------
  test("Beating the last level plays the ending, then says congratulations", async () => {
    await startLevel(5);
    end(true);
    await sleep(2800);
    expect(story && story.script.ending, "the ending video did not start");
    finishStory();
    expect(!$("result").hidden, "no congratulations card after the ending");
    expect(/congratulations/i.test($("resultTitle").textContent), "the card doesn't say congratulations");
    expect(!/character/i.test($("returnGear").textContent), "the final card still offers the Character button");
    $("resultAction").click();
    expect($("result").hidden && phase === "lobby", "Home did not close the card");
  });
  test("Level win and loss messages read well", async () => {
    await startLevel(0);
    end(true);
    expect($("resultTitle").textContent === "Level cleared!", "win title: " + $("resultTitle").textContent);
    expect(/found all the golden topazes and defeated the Golden Wyrm\.$/.test($("resultCopy").textContent), "win message: " + $("resultCopy").textContent);
    await startLevel(5);
    end(false);
    expect($("resultTitle").textContent === "The Crystal Knight won this round", "loss title: " + $("resultTitle").textContent);
  });
  test("Narrator has every line recorded and no walkie-talkie sound", () => {
    expect(STORY_VOICE.length === storyLines.length + endingLines.length, STORY_VOICE.length + " recordings for " + (storyLines.length + endingLines.length) + " lines");
    expect(typeof radioClick === "undefined" && typeof radioHiss === "undefined", "the radio click/hiss is still there");
  });

  // ---------- your soldier, sidekicks, torches, gun sounds ----------
  test("You play your own soldier; the others are sidekicks", async () => {
    prefs.sidekick = "ethan";
    await startLevel(0);
    expect(prefs.character === "custom", "you are not your own soldier");
    expect(buddy && buddy.key === "ethan", "Ethan did not come along");
    expect(!document.querySelector("[data-character]"), "the old character picker is still there");
    expect(document.querySelectorAll("[data-sidekick]").length === 6, "the sidekick picker is missing");
  });
  test("The sidekick follows you and shoots the monster", async () => {
    prefs.sidekick = "amin";
    await startLevel(0);
    const e = enemy.root.position;
    let spot = null;
    for (let a = 0; a < 24 && !spot; a++) for (const r of [6, 5, 4]) {
      const x = e.x + Math.sin(a / 24 * 6.283) * r, z = e.z + Math.cos(a / 24 * 6.283) * r;
      if (canStand(x, z, .4) && clearLine(x, z, e.x, e.z)) { spot = [x, z]; break; }
    }
    position.set(spot[0], 0, spot[1]);
    enemy.hp = 500;
    const before = enemy.hp;
    for (let i = 0; i < 600; i++) { updateBuddy(1 / 60); enemy.root.position.copy(e); }
    const far = Math.hypot(buddy.body.root.position.x - position.x, buddy.body.root.position.z - position.z);
    expect(far > 1.5 && far < 6, "the sidekick is " + far.toFixed(1) + " m away");
    expect(buddy.shots > 0, "the sidekick never fired");
    expect(enemy.hp < before || (enemy.minionList || []).some(m => !m.alive), "the sidekick never hurt anything");
  });
  test("No sidekick means you go alone", async () => {
    prefs.sidekick = "none";
    await startLevel(0);
    expect(buddy === null, "a sidekick still came along");
    prefs.sidekick = "amin";
  });
  test("No torch floats in the air", async () => {
    for (let level = 0; level < levels.length; level++) {
      await startLevel(level);
      const ray = new T.Raycaster();
      for (const flame of embers) {
        const p = flame.getWorldPosition(new T.Vector3());
        const holder = flame.parent !== world ? flame.parent : null;
        if (holder) {
          // wall torch: there must be a wall right behind it
          const back = holder.children.find(c => c.geometry === roundCyl && c.scale.y > .2).position.clone().setY(0).normalize();
          ray.set(new T.Vector3(p.x, 1.64, p.z), back);
          ray.far = .6;
          ray.camera = camera;
          const hit = ray.intersectObjects(world.children.filter(c => c !== holder), true).find(h => h.object.isMesh);
          expect(hit, levels[level].name + ": a wall torch has no wall behind it");
        } else {
          // standing torch: its pole reaches the ground
          const pole = world.children.find(c => c.geometry === cylinder && Math.abs(c.position.x - p.x) < .01 && Math.abs(c.position.z - p.z) < .01);
          expect(pole && pole.position.y - pole.scale.y / 2 <= .01, levels[level].name + ": a torch has no pole down to the ground");
        }
      }
    }
  });
  test("Gun sounds are real recorded-style shots, not hiss", () => {
    const a = sound();
    for (const type of Object.keys(shotTypes)) {
      const data = renderShot(a, shotTypes[type]).getChannelData(0);
      expect(data.every(Number.isFinite), type + " has broken samples");
      let peak = 0, early = 0;
      for (let i = 0; i < data.length; i++) {
        peak = Math.max(peak, Math.abs(data[i]));
        if (i < a.sampleRate * .01) early = Math.max(early, Math.abs(data[i]));
      }
      expect(early >= peak * .6, type + " doesn't start with a strong bang");
    }
  });

  // ---------- map ----------
  test("Exit gate shows on the map: red when locked, green when open", async () => {
    await startLevel(0);
    let spot = null;
    map.forEach((line, row) => line.forEach((tile, col) => { if (tile === "E") spot = { col, row }; }));
    expect(spot, "no gate on this level");
    lastMapView = "";
    drawMiniMap();
    const locked = mapPixel(spot.col, spot.row);
    expect(locked.r > 150 && locked.g < 120, "locked gate is not red on the map");
    collected = crystals.length;
    enemy.hp = 0;
    lastMapView = "";
    drawMiniMap();
    const open = mapPixel(spot.col, spot.row);
    expect(open.g > 150 && open.r < 150, "open gate is not green on the map");
  });

  // ---------- secret codes ----------
  test("Wrong secret code is turned away", async () => {
    const coins = prefs.coins;
    const said = await typeCode("BIGTONK");
    expect(/wrong/i.test(said), "wrong code was not rejected");
    expect(prefs.coins === coins && !prefs.cheats.tank, "wrong code changed something");
  });
  test("Tapping the title 5 times opens the code box", () => {
    for (let i = 0; i < 5; i++) $("homeTitle").click();
    expect(!$("cheatBox").hidden, "code box did not open");
    expect(getComputedStyle($("homeTitle")).pointerEvents !== "none", "the title can't be tapped");
  });
  test("MANINBLACK: unlimited coins + all levels, and turns off again", async () => {
    prefs.coins = 321;
    await typeCode("maninblack");
    expect(prefs.coins >= 999999 && prefs.unlocked === levels.length - 1, "coins or levels not unlocked");
    prefs.coins -= 100;
    await sleep(600);
    expect(prefs.coins >= 999999, "coins did not fill back up");
    await typeCode("MANINBLACK");
    expect(prefs.coins === 321 && !prefs.cheats.coins, "turning it off did not give back the old coins");
  });
  test("No tanks without the BIGTANK code", async () => {
    updateShop();
    expect(!document.querySelector(".tank-row"), "tank is in the shop without the code");
    await startLevel(0);
    prefs.tanks = 3;
    toggleTank();
    expect(!tank, "a tank deployed without the code");
  });

  // ---------- tank ----------
  test("BIGTANK: buy a tank for 100 coins, it works one time", async () => {
    await typeCode("BIGTANK");
    updateShop();
    const buy = document.querySelector(".tank-row button");
    expect(buy, "no tank in the shop after BIGTANK");
    prefs.coins = 150;
    updateShop();
    document.querySelector(".tank-row button").click();
    expect(prefs.coins === 50 && prefs.tanks === 1, "buying cost " + (150 - prefs.coins) + " coins, tanks: " + prefs.tanks);
    await startLevel(0);
    toggleTank();
    expect(tank && prefs.tanks === 0, "tank did not deploy, or was not used up");
    toggleTank();
    toggleTank();
    expect(!tank, "a used-up tank came back");
  });
  test("Tank armor takes the hits instead of your hearts", async () => {
    prefs.cheats.tank = true;
    prefs.tanks = 1;
    await startLevel(0);
    toggleTank();
    const hearts = health;
    damagePlayer();
    expect(health === hearts && tank.hp === tank.maxHp - 1, "the hit hurt you, not the tank");
  });
  test("Tank cannon does big damage", async () => {
    prefs.cheats.tank = true;
    prefs.tanks = 1;
    await startLevel(2);
    toggleTank();
    roared.add(enemy);
    expect(standNearMonster(4, 1), "no room for the tank near the monster");
    const m = enemy.root.position;
    aimAt(m.x, 1, m.z);
    const before = enemy.hp;
    tank.lastShot = -99;
    attack();
    expect(before - enemy.hp >= 15, "cannon only did " + (before - enemy.hp) + " damage");
  });
  test("Tank smashes inner walls but not the outside edge", async () => {
    prefs.cheats.tank = true;
    prefs.tanks = 1;
    await startLevel(3);
    toggleTank();
    const spot = innerWallNextToFloor();
    expect(spot, "no inner wall found");
    const [x, z] = at(spot.col, spot.row);
    position.set(x, 0, z);
    for (let i = 0; i < 60; i++) move(.05, 1, 0, -Math.PI / 2);
    expect(map[spot.row][spot.col + 1] === ".", "the wall was not smashed");
    const width = map[0].length;
    for (let i = 0; i < 400; i++) move(.05, 1, 0, -Math.PI / 2);
    expect(map.every(line => line[width - 1] !== "."), "the tank broke the outside edge");
    expect(position.x < (width - 1) * cell, "the tank drove off the map");
  });

  // ---------- devices ----------
  test("Device check picks phone, iPad or computer", () => {
    const realMatch = window.matchMedia;
    const realSize = ["innerWidth", "innerHeight"].map(key => [key, Object.getOwnPropertyDescriptor(window, key)]);
    const pretend = (touch, w, h) => {
      Object.defineProperty(navigator, "maxTouchPoints", { configurable: true, get: () => touch ? 5 : 0 });
      window.matchMedia = query => ({ matches: query.includes("coarse") ? touch : realMatch(query).matches });
      Object.defineProperty(window, "innerWidth", { configurable: true, value: w });
      Object.defineProperty(window, "innerHeight", { configurable: true, value: h });
      detectDevice();
      return ["touch", "phone", "tablet", "touch-ui"].filter(name => document.body.classList.contains(name)).join(" ");
    };
    try {
      expect(pretend(true, 844, 390) === "touch phone touch-ui", "iPhone sideways was not a phone");
      expect(pretend(true, 1180, 820) === "touch tablet touch-ui", "iPad was not a tablet");
      expect(pretend(true, 820, 1180) === "touch tablet touch-ui", "upright iPad was not a tablet");
      expect(pretend(false, 1440, 900) === "", "a computer got touch controls");
      expect(pretend(false, 1000, 500) === "touch-ui", "a short computer window should get the compact layout");
    } finally {
      window.matchMedia = realMatch;
      delete navigator.maxTouchPoints;
      for (const [key, real] of realSize) { delete window[key]; if (real) Object.defineProperty(window, key, real); }
      detectDevice();
    }
  });

  // ---------- layouts: nothing important covers anything else or sits off screen ----------
  const layoutGroups = ["phone", "tablet", "tabletUpright", "computer"];
  test("Game screen fits: nothing off screen, buttons don't overlap", async () => {
    if (group === "tablet" || group === "tabletUpright") {
      document.body.classList.add("touch", "tablet", "touch-ui");
      removeEventListener("resize", detectDevice);
    }
    prefs.cheats.tank = true;
    prefs.tanks = 1;
    await startLevel(0);
    document.body.classList.add("help-done");
    updateTankUi();
    await sleep(400);
    const parts = {
      "move arrows": ".touch nav", "Attack": "#attack", "Jump": "#jumpButton", "Dodge": "#dodgeButton",
      "Sneak": "#sneakButton", "Reload": "#reload", "weapons": "#weaponBar", "hearts": "#vitals",
      "level card": ".left-col .hud", "map": ".left-col .map-frame", "settings gear": "#settingsGame",
      "camera button": "#cameraMode", "tank button": "#tankButton", "bullets": "#ammo", "messages": ".bottom .hud"
    };
    const shown = Object.entries(parts).map(([name, selector]) => {
      const item = document.querySelector(selector);
      if (!item || item.closest("[hidden]")) return null;
      const box = item.getBoundingClientRect();
      const style = getComputedStyle(item);
      if (style.display === "none" || style.visibility === "hidden" || box.width < 2 || box.height < 2) return null;
      return { name, item, box };
    }).filter(Boolean);
    const problems = [];
    for (const part of shown) {
      const { box } = part;
      if (box.left < -1 || box.top < -1 || box.right > innerWidth + 1 || box.bottom > innerHeight + 1) {
        problems.push(part.name + " is off screen");
      }
    }
    for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++) {
      const a = shown[i], b = shown[j];
      if (a.item.contains(b.item) || b.item.contains(a.item)) continue;
      const round = part => getComputedStyle(part.item).borderRadius.includes("50%");
      if (round(a) && round(b)) {
        // round buttons: check the circles, not their square corners
        const gap = Math.hypot((a.box.left + a.box.right - b.box.left - b.box.right) / 2, (a.box.top + a.box.bottom - b.box.top - b.box.bottom) / 2);
        if (gap < a.box.width / 2 + b.box.width / 2 - 3) problems.push(a.name + " covers " + b.name);
        continue;
      }
      const w = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
      const h = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
      if (w > 3 && h > 3) problems.push(a.name + " covers " + b.name);
    }
    expect(shown.length >= 8, "only " + shown.length + " parts of the game screen showed");
    expect(!problems.length, problems.join("; ") + " (screen " + innerWidth + "x" + innerHeight + ")");
  }, layoutGroups);
  test("Right controls for this screen", async () => {
    const touchLayout = document.body.classList.contains("touch-ui");
    if (group === "computer") expect(!touchLayout, "computer got the thumb-button layout");
    else expect(touchLayout, group + " did not get the thumb-button layout");
    const help = touchLayout ? "p.touch-help" : "p.controls:not(.touch-help)";
    document.body.classList.remove("help-done");
    await sleep(50);
    expect(getComputedStyle(document.querySelector(help)).display !== "none", "the right help text is not showing");
  }, layoutGroups);

  // ---------- run ----------
  async function run() {
    await sleep(1200);
    const results = [];
    const mine = tests.filter(item => item.groups.includes(group));
    for (const item of mine) {
      try {
        freshPlayer();
        await item.run();
        results.push(["PASS", item.name]);
      } catch (error) {
        results.push(["FAIL", item.name, error.message]);
      }
    }
    results.push(errors.length ? ["FAIL", "No JavaScript errors", errors.slice(0, 3).join(" | ")] : ["PASS", "No JavaScript errors"]);
    const out = document.createElement("pre");
    out.id = "testResults";
    out.textContent = "\nTESTS-BEGIN\n" + results.map(row => row.join("\t")).join("\n") + "\nSCREEN\t" + innerWidth + "x" + innerHeight + "\nTESTS-END\n";
    document.body.append(out);
  }
  run();
})();
