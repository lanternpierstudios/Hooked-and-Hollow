/* Hooked & Hollow — (c) 2026 Lantern Pier Studios */
"use strict";

const EMAIL = "lanternpierstudios@proton.me";
const DAY_LENGTH = 240; // real seconds for one full in-game day

/* ---------- Game data ---------- */
const RARITY = [
  { name: "Common",    color: "#c8d3da", weight: 60 },
  { name: "Uncommon",  color: "#6fdc8c", weight: 25 },
  { name: "Rare",      color: "#5bb8ff", weight: 10 },
  { name: "Epic",      color: "#c58bff", weight: 4 },
  { name: "Legendary", color: "#ffc15e", weight: 1.2 },
  { name: "Mythic",    color: "#ff6b8b", weight: 0.3 }
];

// id, name, rarity, time, value, min cm, max cm, body colour, fin colour, length, height, description
const FISH = [
  ["minnow",   "Pier Minnow",      0, "any",   5,    4,   9, 0xb7c6cc, 0x7d959f, 0.8, 0.6, "Small, quick and always hungry."],
  ["perch",    "Striped Perch",    0, "day",   8,   15,  30, 0xb9a43b, 0xd8612c, 1.0, 1.0, "Loves the sunny side of the pier."],
  ["carp",     "Mud Carp",         0, "any",   9,   25,  60, 0x8a6d45, 0x6a5134, 1.2, 1.0, "Slow, heavy and unbothered."],
  ["bluegill", "Bluegill",         0, "day",   7,   10,  22, 0x4d7fa8, 0xe2a03f, 0.8, 1.3, "Round as a saucer."],
  ["catfish",  "Night Catfish",    0, "night",10,   30,  70, 0x4a4652, 0x2f2c36, 1.4, 0.8, "Feels its way along the bottom."],
  ["trout",    "Rainbow Trout",    1, "day",  22,   25,  55, 0x8fb996, 0xe57f94, 1.3, 0.8, "A flash of colour in the shallows."],
  ["eel",      "Reed Eel",         1, "night",26,   40, 100, 0x5d6b3a, 0x8a9a4e, 2.2, 0.4, "Slippery in every sense."],
  ["pike",     "Lake Pike",        1, "any",  30,   45, 110, 0x4f7a47, 0xb9b45a, 1.7, 0.7, "All teeth and patience."],
  ["koi",      "Sunset Koi",       2, "day",  70,   30,  80, 0xff7a30, 0xfff1df, 1.3, 1.0, "Said to bring good fortune."],
  ["moonfin",  "Moonfin",          2, "night",80,   20,  45, 0xbfd4ff, 0x6f7fe0, 1.0, 1.4, "Only rises when the moon is up."],
  ["sturgeon", "Old Sturgeon",     2, "any",  95,   90, 200, 0x6b737a, 0x454c52, 2.0, 0.7, "Older than the pier itself."],
  ["ember",    "Ember Snapper",    3, "day", 220,   35,  70, 0xd8342c, 0xffb03a, 1.2, 1.1, "Warm to the touch."],
  ["ghost",    "Ghost Pike",       3, "night",260,  60, 130, 0xdffcf4, 0x7fe0c8, 1.8, 0.7, "You can almost see through it."],
  ["crystal",  "Crystal Ray",      3, "any", 280,   50, 120, 0x7ff0ff, 0xb48cff, 1.0, 1.6, "Scales like cut glass."],
  ["king",     "Golden Lantern King",4,"day",800,   80, 160, 0xffcc33, 0xff8c1a, 1.5, 1.2, "The fish every angler brags about."],
  ["angler",   "Hollow Angler",    4, "night",950,  50, 110, 0x2a1b45, 0x66ffcc, 1.2, 1.3, "It carries its own little light."],
  ["leviathan","The Hollow One",   5, "night",3500,200, 450, 0x14101f, 0xff3d6e, 2.6, 0.9, "Something vast from beneath the lake."],
  ["dawn",     "Dawnscale Dragonfish",5,"day",3200,150, 320, 0xfff3b0, 0xff5fa2, 2.5, 0.8, "Seen once in a hundred sunrises."]
].map(f => ({ id: f[0], name: f[1], tier: f[2], time: f[3], value: f[4], min: f[5], max: f[6], body: f[7], fin: f[8], len: f[9], tall: f[10], text: f[11] }));

const RODS = [
  { id: "drift",   name: "Driftwood Rod", price: 0,    luck: 0,    reel: 1.0,  color: 0x8b6b45 },
  { id: "bamboo",  name: "Bamboo Rod",    price: 120,  luck: 0.25, reel: 1.15, color: 0xc9b458 },
  { id: "glass",   name: "Fiberglass Rod",price: 450,  luck: 0.6,  reel: 1.3,  color: 0x3a8fd9 },
  { id: "moon",    name: "Moonsteel Rod", price: 1500, luck: 1.1,  reel: 1.5,  color: 0xcfd8ff },
  { id: "hollow",  name: "Hollowwood Rod",price: 5000, luck: 2.0,  reel: 1.8,  color: 0x7a3fbf }
];

const LINES = [
  { id: "cotton",  name: "Cotton String",  price: 0,    strength: 1.0,  color: 0xffffff },
  { id: "nylon",   name: "Nylon Line",     price: 90,   strength: 1.3,  color: 0xbdf3ff },
  { id: "braid",   name: "Braided Line",   price: 350,  strength: 1.65, color: 0x9dff9d },
  { id: "silk",    name: "Silkwire Line",  price: 1200, strength: 2.1,  color: 0xffd86b },
  { id: "abyss",   name: "Abyssal Thread", price: 3500, strength: 2.8,  color: 0xff6bd6 }
];

/* ---------- Saving and accounts ---------- */
const storage = {
  memory: {},
  works: true,
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch (e) { this.works = false; return this.memory[key] || null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); this.works = true; }
    catch (e) { this.works = false; this.memory[key] = value; }
  }
};

function newSave() {
  return { coins: 0, total: 0, fish: {}, rods: ["drift"], lines: ["cotton"], rod: "drift", line: "cotton", time: 8 };
}

// Makes sure loaded or imported data is safe to use
function cleanSave(data) {
  const save = newSave();
  if (!data || typeof data !== "object") return save;
  const num = v => (Number.isFinite(v) && v >= 0 ? v : 0);
  save.coins = Math.floor(num(data.coins));
  save.total = Math.floor(num(data.total));
  save.time = num(data.time) % 24;
  FISH.forEach(f => {
    const entry = data.fish && data.fish[f.id];
    if (entry && num(entry.count) > 0) save.fish[f.id] = { count: Math.floor(entry.count), best: num(entry.best) };
  });
  RODS.forEach(r => { if (r.price && Array.isArray(data.rods) && data.rods.includes(r.id)) save.rods.push(r.id); });
  LINES.forEach(l => { if (l.price && Array.isArray(data.lines) && data.lines.includes(l.id)) save.lines.push(l.id); });
  if (save.rods.includes(data.rod)) save.rod = data.rod;
  if (save.lines.includes(data.line)) save.line = data.line;
  return save;
}

let accounts = storage.get("hh_accounts") || {};
let user = storage.get("hh_current");
if (!user || !accounts["u:" + user]) user = null;
let save = cleanSave(user ? accounts["u:" + user].save : storage.get("hh_guest"));

function persist() {
  if (user) {
    accounts["u:" + user].save = save;
    storage.set("hh_accounts", accounts);
  } else {
    storage.set("hh_guest", save);
  }
}

// Scrambles the password so it is not stored as plain text. Not real security.
function hash(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16);
}

function register(name, password) {
  if (!/^[A-Za-z0-9_ -]{3,16}$/.test(name)) return "Name must be 3-16 letters, numbers, spaces, _ or -.";
  if (password.length < 4) return "Password needs at least 4 characters.";
  if (accounts["u:" + name]) return "That name is already taken on this device.";
  // A guest's progress moves into their first account
  const carried = user ? newSave() : save;
  accounts["u:" + name] = { pass: hash(password), save: carried };
  if (!user) storage.set("hh_guest", newSave());
  user = name;
  save = carried;
  storage.set("hh_current", user);
  persist();
  return "";
}

function login(name, password) {
  const account = accounts["u:" + name];
  if (!account || account.pass !== hash(password)) return "Wrong name or password.";
  persist();
  user = name;
  save = cleanSave(account.save);
  storage.set("hh_current", user);
  return "";
}

function logout() {
  persist();
  user = null;
  storage.set("hh_current", null);
  save = cleanSave(storage.get("hh_guest"));
}

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const rod = () => RODS.find(r => r.id === save.rod);
const line = () => LINES.find(l => l.id === save.line);
const isNight = () => save.time < 6 || save.time >= 19;
const show = (id, visible) => $(id).classList.toggle("hidden", !visible);
const say = text => { $("message").textContent = text; };

/* ---------- 3D world ---------- */
const renderer = new THREE.WebGLRenderer({ canvas: $("game"), antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87c9f0);
scene.fog = new THREE.Fog(0x87c9f0, 40, 130);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);

function mesh(geometry, color, x, y, z, parent) {
  const m = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color, flatShading: true }));
  m.position.set(x, y, z);
  (parent || scene).add(m);
  return m;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ball = (r, a, b) => new THREE.SphereGeometry(r, a || 12, b || 10);
const cylinder = (a, b, h, s) => new THREE.CylinderGeometry(a, b, h, s || 8);
const cone = (r, h, s) => new THREE.ConeGeometry(r, h, s || 7);

const skyLight = new THREE.HemisphereLight(0xcfeaff, 0x34506a, 0.8);
const sunLight = new THREE.DirectionalLight(0xfff1d0, 0.8);
scene.add(skyLight, sunLight);

// Water
const waterGeo = new THREE.PlaneGeometry(300, 300, 90, 90);
waterGeo.rotateX(-Math.PI / 2);
const water = new THREE.Mesh(waterGeo, new THREE.MeshPhongMaterial({ color: 0x2b7fa6, shininess: 90, flatShading: true, transparent: true, opacity: 0.93 }));
scene.add(water);
const waveHeight = (x, z, t) => Math.sin(x * 0.5 + t * 1.3) * 0.09 + Math.cos(z * 0.4 + t) * 0.09;

// Pier
for (let i = 0; i < 14; i++) mesh(box(4, 0.18, 0.72), i % 2 ? 0x8a5a36 : 0x9b6a42, 0, 0.8, 10 - i * 0.77);
[-1.85, 1.85].forEach(x => [9.8, 6.5, 3.2, 0.1].forEach(z => mesh(cylinder(0.16, 0.16, 2.6), 0x5a3a24, x, 0.1, z)));

// Lanterns
const lanterns = [[-1.85, 0.1], [1.85, 6.5]].map(([x, z]) => {
  mesh(cylinder(0.06, 0.06, 1.2), 0x3a2a1c, x, 1.9, z);
  const glass = new THREE.Mesh(box(0.28, 0.34, 0.28), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
  glass.position.set(x, 2.65, z);
  const light = new THREE.PointLight(0xffb454, 0, 12);
  light.position.copy(glass.position);
  mesh(cone(0.28, 0.2, 4), 0x3a2a1c, x, 2.92, z);
  scene.add(glass, light);
  return light;
});

// Angler
const angler = new THREE.Group();
angler.position.set(0, 0.9, 1);
scene.add(angler);
[-0.17, 0.17].forEach(x => mesh(box(0.24, 0.6, 0.28), 0x2e3f57, x, 0.3, 0, angler));
mesh(box(0.7, 0.75, 0.42), 0xc9483b, 0, 0.98, 0, angler);
mesh(ball(0.28), 0xf0c39a, 0, 1.62, 0, angler);
mesh(cylinder(0.46, 0.46, 0.07, 12), 0xe0b84f, 0, 1.82, 0, angler);
mesh(cylinder(0.24, 0.28, 0.26, 12), 0xe0b84f, 0, 1.96, 0, angler);

// Rod
const rodBase = new THREE.Vector3(0.45, 1.95, 0.7);
const rodTip = new THREE.Vector3(0.9, 3.5, -1.4);
const rodMesh = mesh(cylinder(0.025, 0.06, rodBase.distanceTo(rodTip), 6), 0x8b6b45, 0, 0, 0);
rodMesh.position.copy(rodBase).add(rodTip).multiplyScalar(0.5);
rodMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), rodTip.clone().sub(rodBase).normalize());

// Bobber and fishing line
const bobber = new THREE.Group();
mesh(ball(0.17), 0xffffff, 0, 0, 0, bobber);
mesh(new THREE.SphereGeometry(0.175, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xe53935, 0, 0.01, 0, bobber);
bobber.visible = false;
scene.add(bobber);
const lineGeo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 20 }, () => rodTip.clone()));
const lineMesh = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xffffff }));
lineMesh.frustumCulled = false;
scene.add(lineMesh);

// Shore, trees and hills
for (let i = 0; i < 70; i++) {
  const angle = (i / 70) * Math.PI * 2, r = rand(62, 75);
  const x = Math.cos(angle) * r, z = Math.sin(angle) * r;
  mesh(ball(rand(5, 8), 7, 5), 0x3f7a4a, x * 1.06, -3, z * 1.06);
  mesh(cylinder(0.3, 0.4, 2), 0x5a3a24, x, 2, z);
  mesh(cone(rand(1.5, 2.6), rand(4, 7)), i % 3 ? 0x2f6b45 : 0x3d8052, x, 5, z);
}
for (let i = 0; i < 14; i++) {
  const angle = (i / 14) * Math.PI * 2;
  mesh(cone(rand(14, 24), rand(16, 30), 5), 0x4b6178, Math.cos(angle) * 100, 4, Math.sin(angle) * 100);
}

// Sun, moon and stars
const sun = new THREE.Mesh(ball(4), new THREE.MeshBasicMaterial({ color: 0xffe28a, fog: false }));
const moon = new THREE.Mesh(ball(3), new THREE.MeshBasicMaterial({ color: 0xe8efff, fog: false }));
scene.add(sun, moon);
const starPoints = Array.from({ length: 500 }, () => new THREE.Vector3().setFromSphericalCoords(180, rand(0, 1.45), rand(0, Math.PI * 2)));
const stars = new THREE.Points(new THREE.BufferGeometry().setFromPoints(starPoints),
  new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, fog: false }));
scene.add(stars);

// Glowing motes used during the rare-fish event
const motePoints = Array.from({ length: 120 }, () => new THREE.Vector3(rand(-9, 9), rand(0.2, 3), rand(-16, -1)));
const motes = new THREE.Points(new THREE.BufferGeometry().setFromPoints(motePoints),
  new THREE.PointsMaterial({ color: 0xd9a6ff, size: 0.13, transparent: true }));
motes.visible = false;
scene.add(motes);

/* ---------- Fish models ---------- */
function makeFish(f) {
  const fish = new THREE.Group();
  const body = mesh(ball(0.6, 14, 10), f.body, 0, 0, 0, fish);
  body.scale.set(f.len, f.tall * 0.65, 0.45);
  const length = 0.6 * f.len, height = 0.39 * f.tall;
  const tail = mesh(cone(0.42, 0.6, 4), f.fin, -length - 0.2, 0, 0, fish);
  tail.rotation.z = -Math.PI / 2;
  tail.scale.z = 0.2;
  const top = mesh(cone(0.28, 0.4, 4), f.fin, 0, height + 0.08, 0, fish);
  top.scale.z = 0.2;
  [-1, 1].forEach(side => {
    mesh(ball(0.09), 0xffffff, length * 0.6, height * 0.25, side * 0.22, fish);
    mesh(ball(0.045), 0x111111, length * 0.62, height * 0.25, side * 0.3, fish);
    const fin = mesh(cone(0.16, 0.34, 4), f.fin, 0.05, -height * 0.4, side * 0.3, fish);
    fin.rotation.set(side * 0.8, 0, 2.2);
  });
  if (f.id === "angler" || f.id === "leviathan") {
    const stalk = mesh(cylinder(0.02, 0.02, 0.6), f.fin, length * 0.6, height + 0.25, 0, fish);
    stalk.rotation.z = -0.6;
    const lamp = new THREE.Mesh(ball(0.11), new THREE.MeshBasicMaterial({ color: f.fin }));
    lamp.position.set(length * 0.6 + 0.2, height + 0.52, 0);
    fish.add(lamp);
  }
  return fish;
}

function disposeGroup(group) {
  group.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
}

// Renders a still picture of each 3D fish for the Fish Index
const thumbs = {};
let thumbRenderer = null;
function thumbnail(f) {
  if (thumbs[f.id]) return thumbs[f.id];
  if (!thumbRenderer) {
    thumbRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    thumbRenderer.setSize(260, 160);
  }
  const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, 260 / 160, 0.1, 50);
  c.position.set(0, 0, 7);
  const light = new THREE.DirectionalLight(0xffffff, 0.6);
  light.position.set(2, 4, 5);
  const model = makeFish(f);
  model.rotation.y = -0.25;
  model.scale.setScalar(Math.min(1.3, 2.9 / (f.len + 0.6)));
  model.position.x = 0.15;
  s.add(new THREE.AmbientLight(0xffffff, 0.65), light, model);
  thumbRenderer.render(s, c);
  thumbs[f.id] = thumbRenderer.domElement.toDataURL();
  disposeGroup(model);
  return thumbs[f.id];
}

/* ---------- Fishing ---------- */
let playing = false;
let state = "idle"; // idle, charging, casting, waiting, bite, reeling, caught
let holding = false;
let timer = 0, power = 0, progress = 0, tension = 0, surge = 0, nextSurge = 2;
let hooked = null, trophy = null;
let eventTime = 0, eventCheck = 45;
const target = new THREE.Vector3(0, 0, -8);

// Luck grows with your rod, how much you have fished, cast distance and events
function luck() {
  return rod().luck + Math.min(save.total * 0.01, 1.2) + (eventTime > 0 ? 1.5 : 0);
}

function pickFish() {
  const time = isNight() ? "night" : "day";
  const pool = FISH.filter(f => f.time === "any" || f.time === time);
  const boost = 1 + luck() + power * 0.3;
  const tiers = RARITY.map((r, i) => (pool.some(f => f.tier === i) ? r.weight * Math.pow(boost, i * 0.55) : 0));
  let roll = Math.random() * tiers.reduce((a, b) => a + b, 0);
  let tier = 0;
  while (tier < tiers.length - 1 && roll >= tiers[tier]) roll -= tiers[tier++];
  const choices = pool.filter(f => f.tier === tier);
  return choices[Math.floor(Math.random() * choices.length)];
}

function reset(message) {
  state = "idle";
  holding = false;
  bobber.visible = false;
  show("bite-alert", false);
  show("reel-panel", false);
  show("power-bar", false);
  show("catch-card", false);
  if (trophy) { scene.remove(trophy); disposeGroup(trophy); trophy = null; }
  $("action-btn").textContent = "Hold to Cast";
  show("action-btn", true);
  say(message || "Hold the button (or Space) to charge your cast.");
}

function press() {
  if (!playing || isPaused()) return;
  holding = true;
  if (state === "idle") {
    state = "charging";
    timer = 0;
    show("power-bar", true);
    say("Release to cast!");
  } else if (state === "waiting") {
    reset("You pulled in too early. Wait for the !");
  } else if (state === "bite") {
    state = "reeling";
    progress = 30; tension = 0; surge = 0; nextSurge = rand(1.5, 3);
    show("bite-alert", false);
    show("reel-panel", true);
    $("action-btn").textContent = "Hold to Reel";
    say("Hold to reel, let go before the line snaps!");
  }
}

function release() {
  holding = false;
  if (state !== "charging") return;
  state = "casting";
  timer = 0;
  show("power-bar", false);
  target.set(rand(-2, 2), 0, -4 - power * 11);
  bobber.visible = true;
  $("action-btn").textContent = "Reel In";
  say("Casting...");
}

function landCatch() {
  const f = hooked;
  const size = Math.round(rand(f.min, f.max));
  const isNew = !save.fish[f.id];
  const entry = save.fish[f.id] || { count: 0, best: 0 };
  entry.count++;
  entry.best = Math.max(entry.best, size);
  save.fish[f.id] = entry;
  save.total++;
  save.coins += f.value;
  persist();

  state = "caught";
  holding = false;
  bobber.visible = false;
  show("reel-panel", false);
  show("action-btn", false);
  say("");
  trophy = makeFish(f);
  scene.add(trophy);
  const rarity = RARITY[f.tier];
  $("catch-content").innerHTML =
    `<p class="small">${isNew ? "&#10024; NEW! Added to your Fish Index" : "You caught"}</p>
     <h3 style="color:${rarity.color}">${f.name}</h3>
     <p>${rarity.name} &middot; ${size} cm &middot; +${f.value} coins</p>
     <p class="small">${f.text}</p>`;
  show("catch-card", true);
  updateHud();
}

function updateFishing(dt, t) {
  if (state === "charging") {
    timer += dt;
    power = 1 - Math.abs((timer % 2) - 1);
    $("power-fill").style.width = power * 100 + "%";
  } else if (state === "casting") {
    timer += dt;
    const k = Math.min(timer / 0.8, 1);
    bobber.position.lerpVectors(rodTip, target, k);
    bobber.position.y += Math.sin(k * Math.PI) * 2;
    if (k === 1) {
      state = "waiting";
      timer = rand(2, 6);
      say("Waiting for a bite...");
    }
  } else if (state === "waiting") {
    timer -= dt;
    bobber.position.y = waveHeight(target.x, target.z, t);
    if (timer <= 0) {
      state = "bite";
      timer = 1.3;
      hooked = pickFish();
      show("bite-alert", true);
      $("action-btn").textContent = "HOOK IT!";
      say("Something bit! Press now!");
    }
  } else if (state === "bite") {
    timer -= dt;
    bobber.position.y = waveHeight(target.x, target.z, t) - 0.15 + Math.sin(t * 25) * 0.1;
    if (timer <= 0) reset("It got away... Be quicker next time.");
  } else if (state === "reeling") {
    const tier = hooked.tier;
    nextSurge -= dt;
    surge -= dt;
    if (nextSurge <= 0) { surge = 0.8; nextSurge = rand(2, 4); }
    if (holding) {
      progress += (22 * rod().reel / (1 + tier * 0.3)) * dt;
      tension += (38 * (1 + tier * 0.18) / line().strength) * (surge > 0 ? 1.9 : 1) * dt;
    } else {
      progress -= (3 + tier * 0.8) * dt;
      tension = Math.max(0, tension - 55 * dt);
    }
    bobber.position.set(
      target.x + Math.sin(t * (5 + tier)) * 0.5,
      waveHeight(target.x, target.z, t) - 0.05,
      target.z + (progress / 100) * (-2 - target.z)
    );
    $("progress-fill").style.width = Math.max(0, Math.min(100, progress)) + "%";
    $("tension-fill").style.width = Math.min(100, tension) + "%";
    $("tension-fill").style.background = tension > 70 ? "#ff5c5c" : "";
    $("surge-text").textContent = surge > 0 ? "The fish is thrashing! Ease off!" : "";
    if (tension >= 100) reset("SNAP! Your line broke. A stronger line would help.");
    else if (progress >= 100) landCatch();
    else if (progress <= 0) reset("The fish slipped the hook.");
  }
}

/* ---------- Day/night and events ---------- */
const skyStops = [
  [0, 0x07101f], [5, 0x101c38], [6.5, 0xf09a72], [8, 0x87c9f0],
  [16.5, 0x87c9f0], [18.5, 0xf2845c], [20, 0x141f40], [24, 0x07101f]
].map(([h, c]) => [h, new THREE.Color(c)]);

function updateSky(dt) {
  save.time = (save.time + (dt * 24) / DAY_LENGTH) % 24;
  const i = skyStops.findIndex(s => s[0] > save.time);
  const [h0, c0] = skyStops[i - 1], [h1, c1] = skyStops[i];
  scene.background.copy(c0).lerp(c1, (save.time - h0) / (h1 - h0));
  scene.fog.color.copy(scene.background);

  const angle = ((save.time - 6) / 24) * Math.PI * 2;
  const height = Math.sin(angle);
  const daylight = THREE.MathUtils.clamp(height * 2 + 0.3, 0, 1);
  sun.position.set(Math.cos(angle) * 90, height * 55, -110);
  moon.position.set(-Math.cos(angle) * 90, -height * 55, -110);
  sunLight.position.copy(height > 0 ? sun.position : moon.position);
  sunLight.intensity = 0.2 + daylight * 0.65;
  skyLight.intensity = 0.35 + daylight * 0.5;
  stars.material.opacity = 1 - daylight;
  lanterns.forEach(l => { l.intensity = (1 - daylight) * 1.6; });
}

function updateEvent(dt, t) {
  if (eventTime > 0) {
    eventTime -= dt;
  } else {
    eventCheck -= dt;
    if (eventCheck <= 0) {
      eventCheck = 45;
      // More catches means a better chance of the event
      if (Math.random() < 0.2 + Math.min(save.total * 0.004, 0.3)) eventTime = 30;
    }
  }
  show("event-banner", playing && eventTime > 0);
  motes.visible = eventTime > 0;
  motes.position.y = Math.sin(t) * 0.3;
}

/* ---------- HUD and windows ---------- */
let openPanel = null;
const isPaused = () => openPanel !== null;

function updateHud() {
  const h = Math.floor(save.time), m = Math.floor((save.time % 1) * 6) * 10;
  $("hud-coins").textContent = `🪙 ${save.coins}`;
  $("hud-clock").textContent = `${isNight() ? "🌙" : "☀️"} ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  $("hud-luck").textContent = `🍀 Luck +${Math.round(luck() * 100)}%`;
  $("hud-gear").textContent = `🎣 ${rod().name} · ${line().name}`;
  $("title-user").textContent = user ? `Signed in as ${user}` : "Playing as Guest";
  rodMesh.material.color.setHex(rod().color);
  lineMesh.material.color.setHex(line().color);
}

const panels = {
  index() {
    const found = FISH.filter(f => save.fish[f.id]).length;
    const cards = FISH.map(f => {
      const entry = save.fish[f.id];
      if (!entry) return `<div class="card"><div class="unknown">??</div><strong>??</strong><span class="small">??</span></div>`;
      const when = { day: "☀️ Day", night: "🌙 Night", any: "Any time" }[f.time];
      return `<div class="card" style="border-color:${RARITY[f.tier].color}">
        <img src="${thumbnail(f)}" alt="${f.name}">
        <strong>${f.name}</strong>
        <span style="color:${RARITY[f.tier].color}">${RARITY[f.tier].name}</span><br>
        <span class="small">${when} · Caught ${entry.count} · Best ${entry.best} cm</span></div>`;
    }).join("");
    return ["Fish Index / Catch Log", `<p>Discovered <b>${found} / ${FISH.length}</b> fish · ${save.total} total catches</p><div class="grid">${cards}</div>`];
  },

  shop() {
    const list = (items, owned, equipped, kind, info) => items.map(item => {
      const has = owned.includes(item.id), on = equipped === item.id;
      const label = on ? "Equipped" : has ? "Equip" : `Buy 🪙 ${item.price}`;
      const off = on || (!has && save.coins < item.price);
      return `<div class="item"><div><b>${item.name}</b><br><span class="small">${info(item)}</span></div>
        <button data-buy="${kind}:${item.id}" ${off ? "disabled" : ""}>${label}</button></div>`;
    }).join("");
    return ["Bait & Tackle Shop", `<p>You have 🪙 <b>${save.coins}</b></p>
      <h3>Fishing Rods</h3>${list(RODS, save.rods, save.rod, "rod", r => `Luck +${Math.round(r.luck * 100)}% · Reel speed x${r.reel}`)}
      <h3>Lines &amp; Strings</h3>${list(LINES, save.lines, save.line, "line", l => `Strength x${l.strength}`)}`];
  },

  account() {
    const note = storage.works
      ? "Accounts are saved in this browser on this device. Use a backup code to move to another device."
      : "⚠️ This browser is blocking storage, so progress will be lost when you close the page. Copy a backup code!";
    const signedIn = `<p>Signed in as <b id="account-name"></b>. Your progress saves automatically.</p>
      <div class="row"><button id="btn-logout">Log Out</button></div>`;
    const signedOut = `<p>Create an account to keep your fish. Your guest progress comes with you.</p>
      <input id="acc-name" placeholder="Username" maxlength="16" autocomplete="username">
      <input id="acc-pass" type="password" placeholder="Password" autocomplete="current-password">
      <div class="row"><button id="btn-register" class="primary">Create Account</button><button id="btn-login">Log In</button></div>`;
    return ["Account", `${user ? signedIn : signedOut}
      <p id="acc-note" class="note"></p>
      <h3>Backup code</h3>
      <textarea id="backup" rows="3" placeholder="Paste a backup code here to restore it"></textarea>
      <div class="row"><button id="btn-export">Make Backup Code</button><button id="btn-import">Restore From Code</button></div>
      <p class="small">${note}</p>`];
  },

  help: () => ["How to Play", `<ul>
    <li><b>Cast:</b> hold the button or Space, then let go. Longer casts give a little extra luck.</li>
    <li><b>Hook:</b> press when the <b>!</b> appears.</li>
    <li><b>Reel:</b> hold to fill the catch bar. Let go when tension gets high, especially when the fish thrashes.</li>
    <li><b>Get rarer fish:</b> the more you catch, the luckier you get. Watch for Glowing Waters.</li>
    <li><b>Day and night:</b> some fish only appear at certain times.</li>
    <li><b>Shop:</b> catches earn coins. Buy better rods and lines to land the biggest fish.</li></ul>`],

  contact: () => ["Contact", `<p><b>Lantern Pier Studios</b></p>
    <p>Questions, bugs or ideas? Email us:<br><a href="mailto:${EMAIL}?subject=Hooked%20%26%20Hollow">${EMAIL}</a></p>`]
};

function openWindow(name, note) {
  openPanel = name;
  holding = false;
  if (state === "charging") reset();
  const [title, html] = panels[name]();
  $("modal-title").textContent = title;
  $("modal-body").innerHTML = html;
  if ($("account-name")) $("account-name").textContent = user;
  if (note) $("acc-note").textContent = note;
  show("modal", true);
}

function closeWindow() {
  openPanel = null;
  show("modal", false);
}

// Call after the signed-in player or their save data changes
function refreshAccount(note) {
  reset();
  updateHud();
  openWindow("account", note);
}

$("modal-body").addEventListener("click", e => {
  const button = e.target.closest("button");
  if (!button) return;

  if (button.dataset.buy) {
    const [kind, id] = button.dataset.buy.split(":");
    const item = (kind === "rod" ? RODS : LINES).find(x => x.id === id);
    const owned = kind === "rod" ? save.rods : save.lines;
    if (!owned.includes(id)) {
      if (save.coins < item.price) return;
      save.coins -= item.price;
      owned.push(id);
    }
    save[kind] = id;
    persist();
    updateHud();
    const scroll = $("modal-body").scrollTop;
    openWindow("shop");
    $("modal-body").scrollTop = scroll;
  } else if (button.id === "btn-register" || button.id === "btn-login") {
    const action = button.id === "btn-register" ? register : login;
    const error = action($("acc-name").value.trim(), $("acc-pass").value);
    if (error) $("acc-note").textContent = error;
    else refreshAccount("Welcome aboard!");
  } else if (button.id === "btn-logout") {
    logout();
    refreshAccount("Logged out.");
  } else if (button.id === "btn-export") {
    $("backup").value = btoa(JSON.stringify(save));
    $("backup").select();
    $("acc-note").textContent = "Copy this code and keep it somewhere safe.";
  } else if (button.id === "btn-import") {
    try {
      const data = JSON.parse(atob($("backup").value.trim()));
      if (!data || !data.fish) throw new Error("bad code");
      if (!confirm("Replace your current progress with this backup?")) return;
      save = cleanSave(data);
      persist();
      refreshAccount("Progress restored!");
    } catch (err) {
      $("acc-note").textContent = "That code doesn't look right.";
    }
  }
});

document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => openWindow(b.dataset.open)));
$("modal-close").addEventListener("click", closeWindow);
$("modal").addEventListener("click", e => { if (e.target === $("modal")) closeWindow(); });

$("btn-play").addEventListener("click", e => {
  e.target.blur();
  playing = true;
  show("title-screen", false);
  show("hud", true);
  reset();
});
$("btn-menu").addEventListener("click", () => {
  playing = false;
  reset();
  persist();
  show("hud", false);
  show("title-screen", true);
});
$("btn-continue").addEventListener("click", () => reset());

/* ---------- Input ---------- */
[$("action-btn"), $("game")].forEach(el => el.addEventListener("pointerdown", e => { e.preventDefault(); press(); }));
window.addEventListener("pointerup", release);
window.addEventListener("pointercancel", release);
window.addEventListener("blur", release);
window.addEventListener("keydown", e => {
  if (e.code === "Escape" && openPanel) return closeWindow();
  if (e.code !== "Space" || !playing || openPanel) return;
  e.preventDefault();
  if (e.repeat) return;
  if (state === "caught") reset();
  else press();
});
window.addEventListener("keyup", e => { if (e.code === "Space") release(); });
window.addEventListener("beforeunload", persist);

function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

/* ---------- Main loop ---------- */
const clock = new THREE.Clock();
let saveTimer = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  if (!isPaused()) {
    updateSky(dt);
    updateEvent(dt, t);
    if (playing) updateFishing(dt, t);
  }

  const pos = waterGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, waveHeight(pos.getX(i), pos.getZ(i), t));
  pos.needsUpdate = true;

  // Fishing line sags from the rod tip to the bobber
  const end = bobber.visible ? bobber.position : new THREE.Vector3(rodTip.x, rodTip.y - 1, rodTip.z);
  const sag = state === "reeling" ? 0.1 : bobber.visible ? 0.8 : 0;
  const points = lineGeo.attributes.position;
  const p = new THREE.Vector3();
  for (let i = 0; i < points.count; i++) {
    const k = i / (points.count - 1);
    p.lerpVectors(rodTip, end, k);
    points.setXYZ(i, p.x, p.y - Math.sin(k * Math.PI) * sag, p.z);
  }
  points.needsUpdate = true;

  if (playing) {
    const narrow = camera.aspect < 0.8;
    camera.position.set(narrow ? 2 : 4.5, narrow ? 7 : 5, narrow ? 13 : 9);
    camera.lookAt(0, 1, -4);
  } else {
    const a = t * 0.06;
    camera.position.set(Math.sin(a) * 15, 6, Math.cos(a) * 15);
    camera.lookAt(0, 1.5, 0);
  }

  // Show the caught fish spinning in front of the camera
  if (trophy) {
    camera.updateMatrixWorld();
    trophy.position.set(0, 0.7, -5.5).applyMatrix4(camera.matrixWorld);
    trophy.rotation.y = t * 1.2;
    trophy.scale.setScalar(Math.min(1, camera.aspect * 1.2));
  }

  saveTimer += dt;
  if (saveTimer > 5) { saveTimer = 0; persist(); }
  if (playing) updateHud();
  renderer.render(scene, camera);
}

updateHud();
animate();
