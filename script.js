/* Hooked & Hollow v1.1 — (c) 2026 Lantern Pier Studios */
"use strict";

const EMAIL = "lanternpierstudios@proton.me";
const EVENT_RATE = 0.3;      // share of bites that come from the Christmas pool while it is live
const GIFT_CHANCE = 0.18;    // chance of a gift drop on a catch during the event

/* ---------- Game data ---------- */
const RARITY = [
  { name: "Common",    color: "#c8d3da", weight: 60 },
  { name: "Uncommon",  color: "#6fdc8c", weight: 25 },
  { name: "Rare",      color: "#5bb8ff", weight: 10 },
  { name: "Epic",      color: "#c58bff", weight: 4 },
  { name: "Legendary", color: "#ffc15e", weight: 1.2 },
  { name: "Mythic",    color: "#ff6b8b", weight: 0.3 }
];

// id, name, rarity, time, value, min cm, max cm, body colour, fin colour, length, height, description, [christmas event fish]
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
  ["dawn",     "Dawnscale Dragonfish",5,"day",3200,150, 320, 0xfff3b0, 0xff5fa2, 2.5, 0.8, "Seen once in a hundred sunrises."],
  // Christmas event fish (only bite while the event is live)
  ["candy",    "Candy Cane Carp",  0, "any",   14,  20,  50, 0xfff4f4, 0xe5303a, 1.2, 1.0, "Striped red and white, smells of peppermint.", true],
  ["ginger",   "Gingerbread Goby", 0, "day",   16,  10,  25, 0xb87a3d, 0xfff0d0, 0.9, 0.9, "Crunchy-looking. Do not taste.", true],
  ["mistle",   "Mistletoe Minnow", 1, "any",   40,   6,  14, 0x6fcf7e, 0xe5303a, 0.8, 0.7, "Found drifting under the pier lights.", true],
  ["frost",    "Frostbite Trout",  2, "any",  110,  30,  65, 0xbfe8ff, 0x7fb8ff, 1.3, 0.8, "Cold enough to frost your gloves.", true],
  ["reindeer", "Reindeer Ray",     3, "night",320,  60, 130, 0x8a5a3a, 0xe5303a, 1.0, 1.5, "Has a very shiny red nose.", true],
  ["aurora",   "Aurora Salmon",    4, "night",1100, 70, 150, 0x6fffc0, 0xb77bff, 1.6, 0.9, "Its scales ripple like northern lights.", true],
  ["sleigh",   "Starlight Sleigh-Fin",5,"night",4200,120,300, 0xc0102a, 0xffd34d, 2.2, 1.0, "Said to guide the sleigh on the longest night.", true]
].map(f => ({ id: f[0], name: f[1], tier: f[2], time: f[3], value: f[4], min: f[5], max: f[6], body: f[7], fin: f[8], len: f[9], tall: f[10], text: f[11], event: !!f[12] }));

const RODS = [
  { id: "drift",  name: "Driftwood Rod",  price: 0,    luck: 0,    reel: 1.0,  color: 0x8b6b45 },
  { id: "bamboo", name: "Bamboo Rod",     price: 120,  luck: 0.25, reel: 1.15, color: 0xc9b458 },
  { id: "glass",  name: "Fiberglass Rod", price: 450,  luck: 0.6,  reel: 1.3,  color: 0x3a8fd9 },
  { id: "moon",   name: "Moonsteel Rod",  price: 1500, luck: 1.1,  reel: 1.5,  color: 0xcfd8ff },
  { id: "candy",  name: "Candy Cane Rod", price: 2200, luck: 1.5,  reel: 1.6,  color: 0xff4d5a, event: true },
  { id: "hollow", name: "Hollowwood Rod", price: 5000, luck: 2.0,  reel: 1.8,  color: 0x7a3fbf }
];

const LINES = [
  { id: "cotton", name: "Cotton String",  price: 0,    strength: 1.0,  color: 0xffffff },
  { id: "nylon",  name: "Nylon Line",     price: 90,   strength: 1.3,  color: 0xbdf3ff },
  { id: "braid",  name: "Braided Line",   price: 350,  strength: 1.65, color: 0x9dff9d },
  { id: "silk",   name: "Silkwire Line",  price: 1200, strength: 2.1,  color: 0xffd86b },
  { id: "tinsel", name: "Tinsel Line",    price: 1800, strength: 2.4,  color: 0x7dffb0, event: true },
  { id: "abyss",  name: "Abyssal Thread", price: 3500, strength: 2.8,  color: 0xff6bd6 }
];

/* ---------- Saving, settings and accounts ---------- */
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

const nonNeg = v => (Number.isFinite(v) && v >= 0 ? v : 0);

const DEFAULT_SETTINGS = { sfx: 70, music: 35, ambient: true, quality: "high", day: "normal", xmas: "auto" };
function cleanSettings(s) {
  const out = Object.assign({}, DEFAULT_SETTINGS);
  if (!s || typeof s !== "object") return out;
  const pct = (v, d) => (Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : d);
  out.sfx = pct(s.sfx, out.sfx);
  out.music = pct(s.music, out.music);
  out.ambient = s.ambient !== false;
  if (["low", "medium", "high"].includes(s.quality)) out.quality = s.quality;
  if (["slow", "normal", "fast", "paused"].includes(s.day)) out.day = s.day;
  if (["auto", "on", "off"].includes(s.xmas)) out.xmas = s.xmas;
  return out;
}
let settings = cleanSettings(storage.get("hh_settings"));

function newSave() {
  return { coins: 0, total: 0, fish: {}, rods: ["drift"], lines: ["cotton"], rod: "drift", line: "cotton", time: 8, gifts: 0, bounty: null };
}

const BOUNTY_KINDS = ["count", "tier", "species", "night", "day", "coins", "xmas"];
function cleanBounty(b) {
  if (!b || typeof b.day !== "string" || !Array.isArray(b.list)) return null;
  const list = [];
  for (const x of b.list.slice(0, 3)) {
    if (!x || !BOUNTY_KINDS.includes(x.kind)) return null;
    const need = Math.floor(nonNeg(x.need)), reward = Math.floor(nonNeg(x.reward));
    if (need < 1 || reward < 1) return null;
    const item = { kind: x.kind, need, reward, have: Math.min(need, Math.floor(nonNeg(x.have))), claimed: !!x.claimed };
    if (x.kind === "species") {
      if (!FISH.some(f => f.id === x.arg)) return null;
      item.arg = x.arg;
    }
    if (x.kind === "tier") {
      if (!(x.arg >= 0 && x.arg < RARITY.length)) return null;
      item.arg = Math.floor(x.arg);
    }
    list.push(item);
  }
  return list.length ? { day: b.day.slice(0, 10), list } : null;
}

// Makes sure loaded or imported data is safe to use
function cleanSave(data) {
  const save = newSave();
  if (!data || typeof data !== "object") return save;
  save.coins = Math.floor(nonNeg(data.coins));
  save.total = Math.floor(nonNeg(data.total));
  save.gifts = Math.floor(nonNeg(data.gifts));
  save.time = nonNeg(data.time) % 24;
  FISH.forEach(f => {
    const entry = data.fish && data.fish[f.id];
    if (entry && nonNeg(entry.count) > 0) save.fish[f.id] = { count: Math.floor(entry.count), best: nonNeg(entry.best) };
  });
  RODS.forEach(r => { if (r.price && Array.isArray(data.rods) && data.rods.includes(r.id)) save.rods.push(r.id); });
  LINES.forEach(l => { if (l.price && Array.isArray(data.lines) && data.lines.includes(l.id)) save.lines.push(l.id); });
  if (save.rods.includes(data.rod)) save.rod = data.rod;
  if (save.lines.includes(data.line)) save.line = data.line;
  save.bounty = cleanBounty(data.bounty);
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
const shown = {};
const setText = (id, text) => { if (shown[id] !== text) { shown[id] = text; $(id).textContent = text; } };

// Small repeatable random generator, so the forest and daily bounties are the same every time
function seeded(seed) {
  let a = 0;
  for (const c of String(seed)) a = (Math.imul(31, a) + c.charCodeAt(0)) | 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let toastTimer = 0;
function toast(text) {
  $("toast").textContent = text;
  show("toast", true);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => show("toast", false), 3500);
}

/* ---------- Christmas event ---------- */
// Runs December 1 to January 5, or whenever Settings forces it on
function eventOn() {
  if (settings.xmas === "on") return true;
  if (settings.xmas === "off") return false;
  const d = new Date();
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 5);
}
let xmasActive = eventOn();

/* ---------- Sound (made with Web Audio, so there are no audio files) ---------- */
const audio = { ctx: null, sfx: null, music: null, amb: null, noise: null, next: 0, step: 0 };
const midi = n => 440 * Math.pow(2, (n - 69) / 12);
// "Jingle Bells" is public domain. [midi note, beats], 0 = rest
const JINGLE = [[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,0.5],[64,4],
  [65,1],[65,1],[65,1.5],[65,0.5],[65,1],[64,1],[64,1],[64,0.5],[64,0.5],[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],[0,4]];
const CALM = [62, 65, 67, 69, 72, 74];

function audioInit() {
  if (audio.ctx) { if (audio.ctx.state === "suspended") audio.ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    const ctx = audio.ctx = new AC();
    audio.sfx = ctx.createGain();
    audio.music = ctx.createGain();
    audio.amb = ctx.createGain();
    [audio.sfx, audio.music, audio.amb].forEach(g => g.connect(ctx.destination));
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    audio.noise = buffer;
    // Soft lapping water in the background
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 450;
    source.connect(filter).connect(audio.amb);
    source.start();
    applyAudioSettings();
    audio.next = ctx.currentTime + 0.3;
    setInterval(musicTick, 150);
  } catch (e) { audio.ctx = null; }
}

function applyAudioSettings() {
  if (!audio.ctx) return;
  const t = audio.ctx.currentTime;
  audio.sfx.gain.setTargetAtTime(settings.sfx / 100, t, 0.05);
  audio.music.gain.setTargetAtTime((settings.music / 100) * 0.5, t, 0.05);
  audio.amb.gain.setTargetAtTime(settings.ambient ? 0.05 : 0, t, 0.1);
}

function tone(freq, dur, o) {
  const ctx = audio.ctx;
  if (!ctx || !freq) return;
  o = o || {};
  const t = ctx.currentTime + (o.at || 0);
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = o.type || "sine";
  osc.frequency.setValueAtTime(freq, t);
  if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq * o.slide), t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(o.vol || 0.25, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(o.dest || audio.sfx);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

function hiss(dur, freq, vol, at, dest) {
  const ctx = audio.ctx;
  if (!ctx) return;
  const t = ctx.currentTime + (at || 0);
  const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
  source.buffer = audio.noise;
  filter.type = "bandpass";
  filter.frequency.value = freq;
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  source.connect(filter).connect(gain).connect(dest || audio.sfx);
  source.start(t);
  source.stop(t + dur + 0.05);
}

function play(name, tier) {
  if (!audio.ctx) return;
  if (name === "click") tone(660, 0.06, { type: "square", vol: 0.06 });
  else if (name === "cast") hiss(0.35, 1800, 0.3);
  else if (name === "splash") { hiss(0.45, 900, 0.5); tone(220, 0.2, { slide: 0.5, vol: 0.15 }); }
  else if (name === "bite") { tone(880, 0.12, { type: "triangle" }); tone(1175, 0.18, { type: "triangle", at: 0.1 }); }
  else if (name === "hook") tone(330, 0.15, { type: "triangle", slide: 2 });
  else if (name === "snap") { hiss(0.25, 3000, 0.5); tone(150, 0.25, { type: "sawtooth", slide: 0.4, vol: 0.2 }); }
  else if (name === "coin") { tone(988, 0.08, { type: "square", vol: 0.1 }); tone(1319, 0.2, { type: "square", vol: 0.1, at: 0.07 }); }
  else if (name === "gift") [1319, 1568, 2093, 1568, 2093].forEach((f, i) => tone(f, 0.18, { type: "triangle", vol: 0.2, at: i * 0.08 }));
  else if (name === "catch") {
    const notes = [523, 659, 784, 1047, 1319, 1568];
    for (let i = 0; i < (tier || 0) + 3; i++) tone(notes[i], 0.22, { type: "triangle", vol: 0.25, at: i * 0.1 });
    if (xmasActive) tone(2093, 0.4, { type: "sine", vol: 0.1, at: 0.3 });
  }
}

function musicTick() {
  const ctx = audio.ctx;
  if (!ctx) return;
  if (ctx.state !== "running") { audio.next = Math.max(audio.next, ctx.currentTime); return; }
  while (audio.next < ctx.currentTime + 0.5) {
    const at = audio.next - ctx.currentTime, loud = settings.music > 0;
    if (xmasActive) {
      const [n, beats] = JINGLE[audio.step++ % JINGLE.length], beat = 0.3;
      if (loud && n) {
        tone(midi(n), beats * beat * 0.9, { type: "triangle", vol: 0.3, at, dest: audio.music });
        hiss(0.06, 7000, 0.12, at, audio.music); // sleigh bell
      }
      audio.next += beats * beat;
    } else {
      if (loud && Math.random() < 0.75) tone(midi(CALM[Math.floor(Math.random() * CALM.length)]), 1.8, { vol: 0.25, at, dest: audio.music });
      audio.next += Math.random() < 0.5 ? 0.9 : 1.2;
    }
  }
}
document.addEventListener("visibilitychange", () => {
  if (!audio.ctx) return;
  if (document.hidden) audio.ctx.suspend(); else audio.ctx.resume();
});

/* ---------- 3D world ---------- */
const renderer = new THREE.WebGLRenderer({ canvas: $("game"), antialias: true });
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87c9f0);
scene.fog = new THREE.Fog(0x87c9f0, 45, 170);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 500);

function mesh(geometry, color, x, y, z, parent) {
  const m = new THREE.Mesh(geometry, new THREE.MeshPhongMaterial({ color, flatShading: true, shininess: 6 }));
  m.position.set(x || 0, y || 0, z || 0);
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
const waterGeo = new THREE.PlaneGeometry(320, 320, 90, 90);
waterGeo.rotateX(-Math.PI / 2);
const water = new THREE.Mesh(waterGeo, new THREE.MeshPhongMaterial({ color: 0x2b7fa6, shininess: 90, flatShading: true, transparent: true, opacity: 0.93 }));
scene.add(water);
const waveHeight = (x, z, t) => Math.sin(x * 0.5 + t * 1.3) * 0.09 + Math.cos(z * 0.4 + t) * 0.09;

/* Land: a shore that wraps around the lake, plus a bank behind the pier */
const shoreR = a => 38 + 8 * Math.sin(a * 3 + 0.5) + 4 * Math.cos(a * 5 + 1.2);
const BANK = { x: 0, z: 34, r: 24, y: 0.75 };
const inBank = (x, z) => Math.hypot(x - BANK.x, z - BANK.z) < BANK.r;
function groundY(x, z) {
  const r = Math.hypot(x, z), t = Math.max(0, (r - shoreR(Math.atan2(z, x))) / 60);
  return 0.35 + t * t * 16 + t * 1.5 + Math.sin(x * 0.21) * Math.cos(z * 0.17) * 0.35 * Math.min(1, t * 4);
}
const terrainY = (x, z) => Math.max(groundY(x, z), inBank(x, z) ? BANK.y : -9);

const groundGeo = new THREE.RingGeometry(1, 2, 96, 14);
groundGeo.rotateX(-Math.PI / 2);
const gp = groundGeo.attributes.position;
const summerColors = new Float32Array(gp.count * 3), snowColors = new Float32Array(gp.count * 3);
const tmpColor = new THREE.Color();
for (let i = 0; i < gp.count; i++) {
  // Stretch the ring so its inner edge follows the wavy shoreline and its outer edge is 125 away
  const px = gp.getX(i), pz = gp.getZ(i), a = Math.atan2(pz, px), s = shoreR(a);
  const r = s + (125 - s) * Math.pow(Math.max(0, Math.hypot(px, pz) - 1), 1.6);
  const x = Math.cos(a) * r, z = Math.sin(a) * r, y = groundY(x, z);
  gp.setXYZ(i, x, y, z);
  const wobble = ((i * 7919) % 13) / 13 * 0.08;
  const summer = y < 0.55 ? 0xcdbb8a : y < 3 ? 0x4e8a4b : y < 8 ? 0x3f7442 : y < 14 ? 0x77806f : 0xeef3f7;
  const snow = y < 0.55 ? 0xc9dbe8 : 0xeef4f8;
  tmpColor.setHex(summer).offsetHSL(0, 0, wobble - 0.04);
  summerColors.set([tmpColor.r, tmpColor.g, tmpColor.b], i * 3);
  tmpColor.setHex(snow).offsetHSL(0, 0, wobble - 0.05);
  snowColors.set([tmpColor.r, tmpColor.g, tmpColor.b], i * 3);
}
groundGeo.setAttribute("color", new THREE.BufferAttribute(summerColors.slice(), 3));
const ground = new THREE.Mesh(groundGeo, new THREE.MeshPhongMaterial({ vertexColors: true, flatShading: true, shininess: 2 }));
scene.add(ground);

const bank = mesh(new THREE.CircleGeometry(BANK.r, 40).rotateX(-Math.PI / 2), 0x5b8f4e, BANK.x, BANK.y, BANK.z);

// Distant mountains with snowy tops
for (let i = 0; i < 18; i++) {
  const a = (i / 18) * Math.PI * 2 + 0.2, r = 138, h = 32 + ((i * 37) % 23), w = 24 + ((i * 53) % 14);
  const x = Math.cos(a) * r, z = Math.sin(a) * r;
  mesh(cone(w, h, 6), 0x55697e, x, h / 2 - 3, z);
  mesh(cone(w * 0.36, h * 0.36, 6), 0xf1f6fa, x, h * 0.82 - 3, z);
}

/* Pier */
for (let i = 0; i < 14; i++) mesh(box(4, 0.18, 0.72), i % 2 ? 0x8a5a36 : 0x9b6a42, 0, 0.8, 10 - i * 0.77);
const POSTS = [9.8, 6.5, 3.2, 0.1];
[-1.85, 1.85].forEach(x => POSTS.forEach(z => mesh(cylinder(0.16, 0.16, 2.6), 0x5a3a24, x, 0.1, z)));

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

// Things on the pier: a tackle box and a bucket
const tackle = mesh(box(0.46, 0.22, 0.28), 0xc23b2b, 1.0, 1.0, 1.6);
mesh(box(0.3, 0.04, 0.05), 0x2a2a2a, 0, 0.13, 0, tackle);
mesh(box(0.5, 0.03, 0.32), 0x9a2d20, 0, 0.1, 0, tackle);
mesh(cylinder(0.2, 0.16, 0.3, 12), 0x2f6fb0, -1.0, 1.04, 1.5);
mesh(cylinder(0.17, 0.17, 0.02, 12), 0x14304d, -1.0, 1.19, 1.5);

/* ---------- The angler ---------- */
const SKIN = 0xe0ac8a, JACKET = 0x2d4a6b, PANTS = 0x4a4e3a, BOOTS = 0x3b2b20;
const UP = new THREE.Vector3(0, 1, 0);
const angler = new THREE.Group();
angler.position.set(0, 0.9, 1);
scene.add(angler);

// Legs, boots and hips
[-1, 1].forEach(s => {
  const leg = mesh(cylinder(0.075, 0.065, 0.86, 8), PANTS, s * 0.105, 0.53, 0, angler);
  leg.rotation.z = s * 0.03;
  mesh(box(0.13, 0.12, 0.3), BOOTS, s * 0.11, 0.07, -0.05, angler);
  mesh(box(0.14, 0.03, 0.31), 0x1c140e, s * 0.11, 0.015, -0.05, angler);
});
const hips = mesh(cylinder(0.19, 0.19, 0.22, 10), PANTS, 0, 0.98, 0, angler);
hips.scale.z = 0.7;

// Upper body pivots at the hips so it can lean and breathe
const torso = new THREE.Group();
torso.position.set(0, 0.98, 0);
angler.add(torso);
const chest = mesh(cylinder(0.2, 0.17, 0.62, 10), JACKET, 0, 0.33, 0, torso);
chest.scale.z = 0.62;
mesh(cylinder(0.19, 0.19, 0.05, 10), 0x1c1c1c, 0, 0.02, 0, torso).scale.z = 0.66;           // belt
const hood = mesh(ball(0.13, 10, 8), JACKET, 0, 0.7, 0.07, torso);
hood.scale.set(1.25, 0.75, 0.95);
mesh(cylinder(0.05, 0.055, 0.1, 8), SKIN, 0, 0.7, -0.01, torso);                             // neck
// Backpack with straps and a bedroll, the part the camera sees most
mesh(box(0.34, 0.4, 0.15), 0x8a6a3a, 0, 0.33, 0.2, torso);
mesh(box(0.28, 0.12, 0.05), 0x6f5430, 0, 0.2, 0.3, torso);
mesh(cylinder(0.06, 0.06, 0.36, 8), 0x9a8a5a, 0, 0.58, 0.2, torso).rotation.z = Math.PI / 2;
[-1, 1].forEach(s => mesh(box(0.05, 0.5, 0.02), 0x3a2a1c, s * 0.12, 0.38, 0.115, torso).rotation.z = s * 0.02);
const shoulderMarks = [-1, 1].map(s => {
  const mark = new THREE.Object3D();
  mark.position.set(s * 0.235, 0.57, 0);
  torso.add(mark);
  mesh(ball(0.085, 10, 8), JACKET, s * 0.235, 0.57, 0, torso);
  return mark;
});

// Head: face, hair, ears and both hats
const head = new THREE.Group();
head.position.set(0, 0.86, 0);
torso.add(head);
const skull = mesh(ball(0.115, 14, 10), SKIN, 0, 0, 0, head);
skull.scale.set(0.95, 1.2, 1.0);
mesh(ball(0.025, 6, 5), 0xd09878, 0, -0.01, -0.115, head).scale.set(1, 1.4, 1.4);           // nose
[-1, 1].forEach(s => {
  mesh(ball(0.016, 6, 5), 0x1a1a1a, s * 0.045, 0.03, -0.1, head);                            // eyes
  mesh(box(0.05, 0.01, 0.01), 0x3a2a1c, s * 0.045, 0.062, -0.105, head);                     // brows
  mesh(ball(0.028, 6, 5), SKIN, s * 0.115, 0, 0.0, head).scale.set(0.5, 1, 0.8);             // ears
});
mesh(box(0.06, 0.012, 0.01), 0x9a5a4a, 0, -0.065, -0.1, head);                                // mouth
const hair = mesh(new THREE.SphereGeometry(0.122, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), 0x3a2a1c, 0, 0.01, 0.015, head);
hair.scale.set(0.97, 1.2, 1.02);
const bucketHat = new THREE.Group();
head.add(bucketHat);
mesh(cylinder(0.205, 0.205, 0.015, 16), 0xc9b27a, 0, 0.115, 0, bucketHat);
mesh(cylinder(0.112, 0.125, 0.09, 14), 0xc9b27a, 0, 0.165, 0, bucketHat);
mesh(cylinder(0.127, 0.127, 0.02, 14), 0x6b4a2a, 0, 0.14, 0, bucketHat);
const santaHat = new THREE.Group();
santaHat.visible = false;
head.add(santaHat);
mesh(cylinder(0.128, 0.128, 0.05, 14), 0xf6f6f6, 0, 0.11, 0, santaHat);
const santaCone = mesh(cone(0.12, 0.3, 12), 0xd1202a, 0, 0.27, 0.03, santaHat);
santaCone.rotation.x = 0.45;
mesh(ball(0.045, 8, 6), 0xf6f6f6, 0, 0.4, 0.14, santaHat);

// Arms are two bones each, solved every frame so the hands stay on the rod
const arms = [-1, 1].map(s => ({
  side: s,
  upper: mesh(cylinder(0.052, 0.062, 1, 8).translate(0, 0.5, 0), JACKET, 0, 0, 0, angler),
  fore: mesh(cylinder(0.042, 0.052, 1, 8).translate(0, 0.5, 0), JACKET, 0, 0, 0, angler),
  elbow: mesh(ball(0.056, 8, 6), JACKET, 0, 0, 0, angler),
  hand: mesh(ball(0.048, 8, 6), SKIN, 0, 0, 0, angler)
}));

/* Fishing rod: a handle, a reel and a chain of bending segments */
const rodGroup = new THREE.Group();
rodGroup.position.set(0.16, 1.15, -0.3);
angler.add(rodGroup);
const rodMat = new THREE.MeshPhongMaterial({ color: 0x8b6b45, shininess: 40 });
rodGroup.add(new THREE.Mesh(cylinder(0.024, 0.027, 0.5, 8).translate(0, -0.05, 0), new THREE.MeshPhongMaterial({ color: 0x4a3322 })));
const reel = new THREE.Group();
reel.position.set(0, 0.1, -0.06);
rodGroup.add(reel);
const reelBody = mesh(cylinder(0.05, 0.05, 0.05, 12), 0xb8c0c8, 0, 0, 0, reel);
reelBody.rotation.z = Math.PI / 2;
const reelSpin = new THREE.Group();
reelSpin.position.x = 0.04;
reel.add(reelSpin);
mesh(box(0.012, 0.09, 0.012), 0x2a2a2a, 0.02, 0.045, 0, reelSpin);
mesh(ball(0.016, 6, 5), 0xe5483d, 0.02, 0.09, 0, reelSpin);
const SEGS = 8, SEG_LEN = 0.38, rodSegs = [];
let rodParent = rodGroup;
for (let i = 0; i < SEGS; i++) {
  const r0 = 0.02 * (1 - i / SEGS) + 0.004, r1 = 0.02 * (1 - (i + 1) / SEGS) + 0.004;
  const seg = new THREE.Group();
  seg.position.y = i === 0 ? 0.2 : SEG_LEN;
  rodParent.add(seg);
  seg.add(new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, SEG_LEN, 6).translate(0, SEG_LEN / 2, 0), rodMat));
  rodSegs.push(seg);
  rodParent = seg;
}
const tipMarker = new THREE.Object3D();
tipMarker.position.y = SEG_LEN;
rodParent.add(tipMarker);
const gripR = new THREE.Object3D(), gripL = new THREE.Object3D();
gripL.position.y = -0.2;
rodGroup.add(gripR, gripL);
// Where the left hand rests when it lets go of the rod to cast
const leftRest = new THREE.Object3D();
leftRest.position.set(-0.24, 0.0, -0.14);
torso.add(leftRest);
let leftLetGo = 0;
const rodTip = new THREE.Vector3(0.9, 3.5, -1.4);

// Arm solver: finds an elbow so both bones reach from the shoulder to the hand
const UPPER = 0.34, FORE = 0.32;
const vS = new THREE.Vector3(), vH = new THREE.Vector3(), vU = new THREE.Vector3(), vP = new THREE.Vector3(), vE = new THREE.Vector3(), vD = new THREE.Vector3(), vA = new THREE.Vector3();
function boneBetween(m, a, b) {
  vD.subVectors(b, a);
  const len = vD.length() || 0.001;
  m.position.copy(a);
  m.quaternion.setFromUnitVectors(UP, vD.divideScalar(len));
  m.scale.set(1, len, 1);
}
function solveArm(arm, shoulder, grip, rest, letGo) {
  shoulder.getWorldPosition(vS).sub(angler.position);
  grip.getWorldPosition(vH).sub(angler.position);
  if (rest && letGo > 0) {
    rest.getWorldPosition(vA).sub(angler.position);
    vH.lerp(vA, letGo);
  }
  vU.subVectors(vH, vS);
  const reach = UPPER + FORE - 0.01;
  let d = vU.length() || 0.001;
  if (d > reach) { vU.multiplyScalar(reach / d); vH.copy(vS).add(vU); d = reach; }
  vU.divideScalar(d);
  const along = (UPPER * UPPER - FORE * FORE + d * d) / (2 * d);
  const lift = Math.sqrt(Math.max(UPPER * UPPER - along * along, 0));
  vP.set(arm.side * 0.5, -1, 0.35);
  vP.addScaledVector(vU, -vP.dot(vU)).normalize();
  vE.copy(vS).addScaledVector(vU, along).addScaledVector(vP, lift);
  boneBetween(arm.upper, vS, vE);
  boneBetween(arm.fore, vE, vH);
  arm.elbow.position.copy(vE);
  arm.hand.position.copy(vH);
}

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

/* ---------- Trees: pines and oaks, drawn with instancing so there can be many ---------- */
const xmas = new THREE.Group();   // everything that only exists during the Christmas event
scene.add(xmas);

const forestRng = seeded("hollow-forest");
const fr = (a, b) => a + forestRng() * (b - a);
const parts = { trunk: [], pine: [], cap: [], blob: [] };
const pines = [];
function plant(name, x, y, z, sx, sy, sz, ry, hex, jitter) {
  parts[name].push({ x, y, z, sx, sy, sz, ry, color: new THREE.Color(hex).offsetHSL(0, 0, (forestRng() - 0.5) * (jitter || 0.08)) });
}
const PINE_GREENS = [0x244f35, 0x2a5d3d, 0x2f6b45, 0x377a4f];
function pine(x, z, H, g) {
  const w = H * 0.34, ry = fr(0, 6.28);
  plant("trunk", x, g, z, H * 0.03, H * 0.3, H * 0.03, 0, 0x5b3d26);
  for (let i = 0; i < 4; i++) {
    const base = g + H * (0.16 + i * 0.18), h = H * (0.44 - i * 0.05), r = w * (1 - i * 0.2);
    plant("pine", x, base, z, r, h, r, ry + i, PINE_GREENS[i], 0.1);
    plant("cap", x, base + h * 0.5, z, r * 0.54, h * 0.5, r * 0.54, ry + i, 0xf4f8fb, 0.03);
  }
  pines.push({ x, z, g, H, w });
}
function oak(x, z, k, g) {
  const T = fr(2.2, 3.4) * k, ry = fr(0, 6.28);
  plant("trunk", x, g, z, 0.32 * k, T, 0.32 * k, ry, 0x6a4a30);
  const hue = [0x4c8f52, 0x5a9a4c, 0x3f8450][Math.floor(forestRng() * 3)];
  for (let i = 0; i < 4; i++) {
    const s = fr(1.5, 2.4) * k;
    plant("blob", x + fr(-1.3, 1.3) * k, g + T + fr(0.2, 1.6) * k, z + fr(-1.3, 1.3) * k, s, s * 0.8, s, fr(0, 6.28), hue, 0.14);
  }
}
for (let i = 0; i < 170; i++) {
  const a = fr(0, Math.PI * 2), r = shoreR(a) + 1.5 + Math.pow(forestRng(), 1.7) * 65;
  const x = Math.cos(a) * r, z = Math.sin(a) * r;
  if (inBank(x, z)) continue;
  const g = groundY(x, z), far = r > shoreR(a) + 30 ? 1.4 : 1;
  if (forestRng() < 0.72) pine(x, z, fr(6, 12) * far, g); else oak(x, z, fr(0.9, 1.5) * far, g);
}
for (let i = 0; i < 26; i++) {   // trees on the bank behind the pier
  const x = (forestRng() < 0.5 ? -1 : 1) * fr(7, 22), z = fr(16, 48);
  if (!inBank(x, z)) continue;
  if (forestRng() < 0.65) pine(x, z, fr(5, 9), BANK.y); else oak(x, z, fr(0.8, 1.2), BANK.y);
}

const dummy = new THREE.Object3D();
function instanced(name, geometry, material, parent) {
  const list = parts[name];
  const im = new THREE.InstancedMesh(geometry, material, Math.max(1, list.length));
  im.frustumCulled = false;   // instances are spread far from the origin
  list.forEach((p, i) => {
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(0, p.ry, 0);
    dummy.scale.set(p.sx, p.sy, p.sz);
    dummy.updateMatrix();
    im.setMatrixAt(i, dummy.matrix);
    im.setColorAt(i, p.color);
  });
  im.instanceMatrix.needsUpdate = true;
  if (im.instanceColor) im.instanceColor.needsUpdate = true;
  parent.add(im);
  return im;
}
const phong = o => new THREE.MeshPhongMaterial(Object.assign({ color: 0xffffff, flatShading: true, shininess: 2 }, o));
const pineMat = phong(), foliageMat = phong(), snowMat = phong();
instanced("trunk", cylinder(0.7, 1, 1, 6).translate(0, 0.5, 0), phong(), scene);
instanced("pine", cone(1, 1, 8).translate(0, 0.5, 0), pineMat, scene);
instanced("blob", new THREE.IcosahedronGeometry(1, 0), foliageMat, scene);
instanced("cap", cone(1, 1, 8).translate(0, 0.5, 0), snowMat, xmas);

// Christmas lights on the pines nearest the view, in two sets that take turns
const lightSets = [new THREE.Group(), new THREE.Group()];
{
  const view = pines.filter(p => Math.hypot(p.x, p.z) < 90 && Math.atan2(p.z, p.x) < -0.6 && Math.atan2(p.z, p.x) > -2.5)
    .sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z)).slice(0, 16);
  const palette = [0xff3b3b, 0xffd24a, 0x4dff88, 0x58b8ff, 0xff7ad9];
  [0, 1].forEach(set => {
    const spots = [];
    view.forEach(p => {
      for (let k = set; k < 16; k += 2) {
        const f = (k + 0.5) / 16, a = k * 2.4, rad = p.w * (1 - f * 0.8) * 0.92;
        spots.push([p.x + Math.cos(a) * rad, p.g + p.H * (0.2 + f * 0.62), p.z + Math.sin(a) * rad]);
      }
    });
    const lights = new THREE.InstancedMesh(ball(0.2, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), Math.max(1, spots.length));
    lights.frustumCulled = false;
    spots.forEach((s, i) => {
      dummy.position.set(s[0], s[1], s[2]);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      lights.setMatrixAt(i, dummy.matrix);
      lights.setColorAt(i, new THREE.Color(palette[i % palette.length]));
    });
    lights.instanceMatrix.needsUpdate = true;
    if (lights.instanceColor) lights.instanceColor.needsUpdate = true;
    lightSets[set].add(lights);
    xmas.add(lightSets[set]);
  });
}

/* ---------- Christmas decorations on and around the pier ---------- */
const bulbs = [];
{
  const palette = [0xff3b3b, 0xffd24a, 0x4dff88, 0x58b8ff];
  [-1.85, 1.85].forEach(x => {
    for (let p = 0; p < POSTS.length - 1; p++) {
      for (let k = 0; k <= 8; k++) {
        const f = k / 8, z = POSTS[p] + (POSTS[p + 1] - POSTS[p]) * f;
        const b = new THREE.Mesh(ball(0.07, 6, 4), new THREE.MeshBasicMaterial({ color: palette[(k + p) % palette.length] }));
        b.position.set(x, 1.85 - Math.sin(f * Math.PI) * 0.22, z);
        xmas.add(b);
        bulbs.push(b);
      }
    }
  });
  POSTS.forEach(z => [-1.85, 1.85].forEach(x => mesh(ball(0.2, 8, 5), 0xf4f8fb, x, 1.45, z, xmas).scale.y = 0.5));
  lanterns.forEach((l, i) => mesh(ball(0.3, 8, 5), 0xf4f8fb, l.position.x, 3.02, l.position.z, xmas).scale.y = 0.4);
  const wreath = mesh(new THREE.TorusGeometry(0.3, 0.09, 8, 18), 0x1f7a46, -2.04, 1.1, 0.1, xmas);
  wreath.rotation.y = Math.PI / 2;
  mesh(ball(0.07, 6, 5), 0xe5303a, -2.12, 0.78, 0.1, xmas);
}

// A decorated tree, presents and a snowman on the pier
const xmasTree = new THREE.Group();
xmasTree.position.set(-1.3, 0.9, 4.6);
xmas.add(xmasTree);
mesh(cylinder(0.1, 0.14, 0.4, 8), 0x5b3d26, 0, 0.2, 0, xmasTree);
for (let i = 0; i < 4; i++) {
  mesh(cone(0.85 - i * 0.18, 0.95, 9), i % 2 ? 0x1f6a3d : 0x2a7a48, 0, 0.7 + i * 0.5, 0, xmasTree);
  mesh(cone(0.46 - i * 0.1, 0.5, 9), 0xf4f8fb, 0, 1.0 + i * 0.5, 0, xmasTree).scale.set(1.04, 1, 1.04);
}
const orn = [0xe5303a, 0xffd24a, 0x58b8ff, 0xff7ad9];
for (let k = 0; k < 20; k++) {
  const f = k / 20, a = k * 2.4, r = 0.78 * (1 - f * 0.85);
  const o = new THREE.Mesh(ball(0.06, 6, 5), new THREE.MeshBasicMaterial({ color: orn[k % 4] }));
  o.position.set(Math.cos(a) * r, 0.75 + f * 1.45, Math.sin(a) * r);
  xmasTree.add(o);
}
const treeStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.17), new THREE.MeshBasicMaterial({ color: 0xfff2a8 }));
treeStar.position.set(0, 2.85, 0);
xmasTree.add(treeStar);
const treeLight = new THREE.PointLight(0xffd7a0, 0, 9);
treeLight.position.set(-1.3, 2.9, 4.6);
xmas.add(treeLight);
[[-0.6, 5.3, 0xe5303a, 0.3], [-1.9, 5.2, 0x2a7a48, 0.26], [-0.8, 3.9, 0x3a78c9, 0.24], [-1.7, 3.8, 0xe0a82e, 0.28]].forEach(([x, z, c, s]) => {
  mesh(box(s, s, s), c, x, 0.9 + s / 2, z, xmas);
  mesh(box(s + 0.02, s + 0.02, 0.05), 0xf6f6f6, x, 0.9 + s / 2, z, xmas);
  mesh(box(0.05, s + 0.02, s + 0.02), 0xf6f6f6, x, 0.9 + s / 2, z, xmas);
});
const snowman = new THREE.Group();
snowman.position.set(1.4, 0.9, 5.0);
snowman.rotation.y = -0.5;
xmas.add(snowman);
mesh(ball(0.38, 12, 9), 0xf4f8fb, 0, 0.36, 0, snowman);
mesh(ball(0.28, 12, 9), 0xf4f8fb, 0, 0.85, 0, snowman);
mesh(ball(0.2, 12, 9), 0xf4f8fb, 0, 1.2, 0, snowman);
mesh(cylinder(0.2, 0.2, 0.03, 12), 0x222222, 0, 1.33, 0, snowman);
mesh(cylinder(0.12, 0.12, 0.2, 12), 0x222222, 0, 1.45, 0, snowman);
const carrot = mesh(cone(0.04, 0.22, 6), 0xf28a1a, 0, 1.2, -0.22, snowman);
carrot.rotation.x = -Math.PI / 2;
[-1, 1].forEach(s => {
  mesh(ball(0.025, 5, 4), 0x111111, s * 0.07, 1.26, -0.17, snowman);
  mesh(ball(0.03, 5, 4), 0x111111, 0, 0.9 - s * 0.1, -0.27, snowman);
  const arm = mesh(cylinder(0.012, 0.018, 0.5, 5), 0x5a3a24, s * 0.38, 0.9, 0, snowman);
  arm.rotation.z = s * 1.0;
});
const scarf = mesh(new THREE.TorusGeometry(0.19, 0.045, 6, 14), 0xd1202a, 0, 1.02, 0, snowman);
scarf.rotation.x = Math.PI / 2;

// Falling snow
const SNOW_MAX = 1100;
const snowPos = new Float32Array(SNOW_MAX * 3), snowSpeed = new Float32Array(SNOW_MAX);
for (let i = 0; i < SNOW_MAX; i++) {
  snowPos.set([rand(-32, 32), rand(0, 24), rand(-48, 18)], i * 3);
  snowSpeed[i] = rand(0.8, 2.2);
}
const snowGeo = new THREE.BufferGeometry();
snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.2, transparent: true, opacity: 0.9, depthWrite: false }));
snow.frustumCulled = false;
xmas.add(snow);

// Sun, moon and stars
const sun = new THREE.Mesh(ball(4), new THREE.MeshBasicMaterial({ color: 0xffe28a, fog: false }));
const moon = new THREE.Mesh(ball(3), new THREE.MeshBasicMaterial({ color: 0xe8efff, fog: false }));
scene.add(sun, moon);
const starPoints = Array.from({ length: 500 }, () => new THREE.Vector3().setFromSphericalCoords(260, rand(0, 1.45), rand(0, Math.PI * 2)));
const stars = new THREE.Points(new THREE.BufferGeometry().setFromPoints(starPoints),
  new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, fog: false }));
scene.add(stars);

// Glowing motes used during the rare-fish event
const motePoints = Array.from({ length: 120 }, () => new THREE.Vector3(rand(-9, 9), rand(0.2, 3), rand(-16, -1)));
const motes = new THREE.Points(new THREE.BufferGeometry().setFromPoints(motePoints),
  new THREE.PointsMaterial({ color: 0xd9a6ff, size: 0.13, transparent: true }));
motes.visible = false;
scene.add(motes);

// Switches the whole world between its normal look and its Christmas look
function applyEvent(announce) {
  const was = xmasActive;
  xmasActive = eventOn();
  xmas.visible = xmasActive;
  santaHat.visible = xmasActive;
  bucketHat.visible = !xmasActive;
  ground.geometry.attributes.color.array.set(xmasActive ? snowColors : summerColors);
  ground.geometry.attributes.color.needsUpdate = true;
  bank.material.color.setHex(xmasActive ? 0xe6eef4 : 0x5b8f4e);
  foliageMat.color.setHex(xmasActive ? 0xdfeaf2 : 0xffffff);
  pineMat.color.setHex(xmasActive ? 0xf2f7fa : 0xffffff);
  water.material.color.setHex(xmasActive ? 0x2a6f98 : 0x2b7fa6);
  show("title-chip", xmasActive);
  show("btn-event", xmasActive);
  if (xmasActive !== was) audio.step = 0;
  if (announce && xmasActive && !was) toast("🎄 The Christmas Event is live! Snow, gifts and festive fish.");
  updateHud();
}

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
  if (f.id === "candy") {
    [-0.5, 0, 0.5].forEach(u => {
      const s = Math.sqrt(1 - u * u);
      mesh(ball(0.6, 10, 8), 0xe5303a, u * length, 0, 0, fish).scale.set(0.06, f.tall * 0.65 * s * 1.03, 0.46 * s * 1.03);
    });
  }
  if (f.id === "mistle") {
    mesh(ball(0.1, 6, 5), 0x2f9a4a, 0.05, height + 0.1, 0.06, fish);
    mesh(ball(0.1, 6, 5), 0x2f9a4a, -0.1, height + 0.1, -0.06, fish);
    mesh(ball(0.045, 6, 5), 0xffffff, 0, height + 0.18, 0, fish);
  }
  if (f.id === "reindeer") {
    [-1, 1].forEach(s => {
      mesh(cylinder(0.015, 0.02, 0.45, 5), 0x8a5a2a, length * 0.4, height + 0.28, s * 0.14, fish).rotation.x = s * 0.5;
      mesh(cylinder(0.012, 0.015, 0.25, 5), 0x8a5a2a, length * 0.4, height + 0.5, s * 0.26, fish).rotation.x = s * 0.9;
    });
    mesh(ball(0.1), 0xff2a2a, length + 0.02, -0.02, 0, fish);
  }
  if (f.id === "sleigh") {
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), new THREE.MeshBasicMaterial({ color: 0xfff2a8 }));
    star.position.set(0, height + 0.4, 0);
    fish.add(star);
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
const castFrom = new THREE.Vector3();

// Luck grows with your rod, how much you have fished, cast distance and events
function luck() {
  return rod().luck + Math.min(save.total * 0.01, 1.2) + (eventTime > 0 ? 1.5 : 0) + (xmasActive ? 0.4 : 0);
}
const boostFor = p => 1 + luck() + p * 0.3;

function tierWeights(pool, boost) {
  return RARITY.map((r, i) => (pool.some(f => f.tier === i) ? r.weight * Math.pow(boost, i * 0.55) : 0));
}
function poolFor(wantEvent) {
  const time = isNight() ? "night" : "day";
  return FISH.filter(f => (f.time === "any" || f.time === time) && f.event === wantEvent);
}

function pickFish() {
  const pool = poolFor(xmasActive && Math.random() < EVENT_RATE);
  const tiers = tierWeights(pool, boostFor(power));
  let roll = Math.random() * tiers.reduce((a, b) => a + b, 0);
  let tier = 0;
  while (tier < tiers.length - 1 && roll >= tiers[tier]) roll -= tiers[tier++];
  const choices = pool.filter(f => f.tier === tier);
  return choices[Math.floor(Math.random() * choices.length)];
}

// Chance of each rarity on your next bite, shown in the Rarity Tiers window
function tierOdds() {
  const share = w => { const sum = w.reduce((a, b) => a + b, 0); return w.map(x => (sum ? x / sum : 0)); };
  const normal = share(tierWeights(poolFor(false), boostFor(0)));
  if (!xmasActive) return normal;
  const festive = share(tierWeights(poolFor(true), boostFor(0)));
  return normal.map((p, i) => p * (1 - EVENT_RATE) + festive[i] * EVENT_RATE);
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
  audioInit();
  holding = true;
  if (state === "idle") {
    state = "charging";
    timer = 0;
    show("power-bar", true);
    say("Release to cast!");
  } else if (state === "waiting") {
    play("click");
    reset("You pulled in too early. Wait for the !");
  } else if (state === "bite") {
    state = "reeling";
    progress = 30; tension = 0; surge = 0; nextSurge = rand(1.5, 3);
    show("bite-alert", false);
    show("reel-panel", true);
    $("action-btn").textContent = "Hold to Reel";
    say("Hold to reel, let go before the line snaps!");
    play("hook");
  }
}

function release() {
  holding = false;
  if (state !== "charging") return;
  state = "casting";
  timer = 0;
  show("power-bar", false);
  castFrom.copy(rodTip);
  target.set(rand(-2, 2), 0, -4 - power * 11);
  bobber.visible = true;
  $("action-btn").textContent = "Reel In";
  say("Casting...");
  play("cast");
}

/* ---------- Daily bounties (the Bounty Board) ---------- */
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

function makeBounties(day) {
  const r = seeded("hh-bounty-" + day), between = (a, b) => a + Math.floor(r() * (b - a + 1));
  const easy = FISH.filter(f => !f.event && f.tier <= 2);
  const makers = [
    () => { const n = between(4, 8); return { kind: "count", need: n, reward: n * 14 }; },
    () => { const t = between(1, 2); return { kind: "tier", arg: t, need: 1, reward: t === 1 ? 45 : 130 }; },
    () => { const f = easy[Math.floor(r() * easy.length)], n = between(1, 3); return { kind: "species", arg: f.id, need: n, reward: 50 + n * 25 + f.tier * 40 }; },
    () => { const n = between(2, 4); return { kind: "night", need: n, reward: n * 30 }; },
    () => { const n = between(2, 4); return { kind: "day", need: n, reward: n * 24 }; },
    () => { const n = between(3, 6) * 50; return { kind: "coins", need: n, reward: Math.round(n * 0.35) }; }
  ];
  for (let i = makers.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [makers[i], makers[j]] = [makers[j], makers[i]]; }
  const list = makers.slice(0, 3).map(m => Object.assign(m(), { have: 0, claimed: false }));
  if (xmasActive) list[2] = { kind: "xmas", need: 3, reward: 160, have: 0, claimed: false };
  return list;
}

function ensureBounty() {
  const day = todayKey();
  if (!save.bounty || save.bounty.day !== day) {
    save.bounty = { day, list: makeBounties(day) };
    persist();
  }
  return save.bounty;
}

function bountyText(b) {
  const name = id => FISH.find(f => f.id === id).name;
  return {
    count: `Catch ${b.need} fish`,
    tier: `Catch ${b.need} ${RARITY[b.arg] ? RARITY[b.arg].name : ""} or better fish`,
    species: `Catch ${b.need} × ${b.kind === "species" ? name(b.arg) : ""}`,
    night: `Catch ${b.need} fish at night`,
    day: `Catch ${b.need} fish during the day`,
    coins: `Earn ${b.need} coins from fishing`,
    xmas: `Catch ${b.need} Christmas fish`
  }[b.kind];
}

// Called after every catch. Returns the bounties that just got completed.
function bountyProgress(f) {
  const finished = [];
  ensureBounty().list.forEach(b => {
    if (b.claimed || b.have >= b.need) return;
    let gain = 0;
    if (b.kind === "count") gain = 1;
    else if (b.kind === "tier") gain = f.tier >= b.arg ? 1 : 0;
    else if (b.kind === "species") gain = f.id === b.arg ? 1 : 0;
    else if (b.kind === "night") gain = isNight() ? 1 : 0;
    else if (b.kind === "day") gain = isNight() ? 0 : 1;
    else if (b.kind === "coins") gain = f.value;
    else if (b.kind === "xmas") gain = f.event ? 1 : 0;
    b.have = Math.min(b.need, b.have + gain);
    if (b.have >= b.need) finished.push(b);
  });
  return finished;
}
const bountiesReady = () => (save.bounty && save.bounty.day === todayKey() ? save.bounty.list.filter(b => b.have >= b.need && !b.claimed).length : 0);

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
  let gift = 0;
  if (xmasActive && Math.random() < GIFT_CHANCE) {
    gift = Math.round(rand(30, 90) * (1 + f.tier * 0.6));
    save.coins += gift;
    save.gifts++;
  }
  const finished = bountyProgress(f);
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
    `<p class="small">${isNew ? "&#10024; NEW! Added to your Fish Index" : "You caught"}${f.event ? " &middot; &#127876; Christmas fish" : ""}</p>
     <h3 style="color:${rarity.color}">${f.name}</h3>
     <p>${rarity.name} &middot; ${size} cm &middot; +${f.value} coins</p>
     <p class="small">${f.text}</p>
     ${gift ? `<p class="gift">&#127873; A gift floated up with it! +${gift} coins</p>` : ""}
     ${finished.length ? `<p class="done">&#127919; Bounty complete! Claim it on the Bounty Board.</p>` : ""}`;
  show("catch-card", true);
  play("catch", f.tier);
  if (gift) setTimeout(() => play("gift"), 500);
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
    bobber.position.lerpVectors(castFrom, target, k);
    bobber.position.y += Math.sin(k * Math.PI) * 2;
    if (k === 1) {
      state = "waiting";
      timer = rand(2, 6);
      say("Waiting for a bite...");
      play("splash");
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
      play("bite");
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
    if (tension >= 100) { play("snap"); reset("SNAP! Your line broke. A stronger line would help."); }
    else if (progress >= 100) landCatch();
    else if (progress <= 0) reset("The fish slipped the hook.");
  }
}

/* ---------- Angler animation ---------- */
let pitch = 0.95;
function updateAngler(dt, t) {
  let target = 0.95 + Math.sin(t * 0.8) * 0.01, bend = 0.045, lean = -0.06, rate = 8;
  if (playing) {
    if (state === "charging") { target = -0.35 - power * 0.15; lean = 0.06; }
    else if (state === "casting") {
      if (timer < 0.22) { target = 1.3; rate = 30; lean = -0.22; } else { target = 0.95; rate = 6; lean = -0.1; }
      bend = 0.045 + 0.1 * (1 - Math.min(timer / 0.8, 1));
    } else if (state === "bite") {
      target = 0.95 + Math.sin(t * 22) * 0.06;
      bend = 0.09 + Math.abs(Math.sin(t * 18)) * 0.06;
      lean = -0.12;
    } else if (state === "reeling") {
      target = 0.85 + Math.sin(t * (surge > 0 ? 30 : 12)) * 0.03 * (1 + tension / 50);
      bend = 0.07 + Math.min(tension, 100) / 100 * 0.1;
      lean = -0.14 - Math.min(tension, 100) / 100 * 0.08;
    } else if (state === "caught") { target = 0.45; bend = 0.12; }
  }
  pitch += (target - pitch) * Math.min(1, dt * rate);
  rodGroup.rotation.set(-pitch, 0, -0.2);
  rodSegs.forEach(s => { s.rotation.x = -bend; });
  torso.rotation.x += (lean - torso.rotation.x) * Math.min(1, dt * 6);
  torso.scale.y = 1 + Math.sin(t * 1.7) * 0.006;
  head.rotation.y = Math.sin(t * 0.35) * 0.12;
  head.rotation.x = state === "waiting" || state === "bite" ? 0.08 : 0;
  if (state === "reeling" && holding) reelSpin.rotation.x += 14 * dt;
  // The off hand lets go of the rod during the back-swing and cast
  const oneHanded = playing && (state === "charging" || (state === "casting" && timer < 0.5));
  leftLetGo += ((oneHanded ? 1 : 0) - leftLetGo) * Math.min(1, dt * 12);
  arms.forEach((arm, i) => (i === 0 ? solveArm(arm, shoulderMarks[0], gripL, leftRest, leftLetGo) : solveArm(arm, shoulderMarks[1], gripR)));
  tipMarker.getWorldPosition(rodTip);
}

/* ---------- Day/night and events ---------- */
const skyStops = [
  [0, 0x07101f], [5, 0x101c38], [6.5, 0xf09a72], [8, 0x87c9f0],
  [16.5, 0x87c9f0], [18.5, 0xf2845c], [20, 0x141f40], [24, 0x07101f]
].map(([h, c]) => [h, new THREE.Color(c)]);
const DAY_SECONDS = { slow: 480, normal: 240, fast: 120 };

function updateSky(dt) {
  if (settings.day !== "paused") save.time = (save.time + (dt * 24) / DAY_SECONDS[settings.day]) % 24;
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
  treeLight.intensity = (1 - daylight) * 1.2;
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

const snowDrawn = () => ({ low: 350, medium: 700, high: SNOW_MAX }[settings.quality]);
function updateChristmas(dt, t) {
  if (!xmasActive) return;
  const n = snowDrawn();
  snowGeo.setDrawRange(0, n);
  for (let i = 0; i < n; i++) {
    const k = i * 3;
    snowPos[k + 1] -= snowSpeed[i] * dt;
    snowPos[k] += Math.sin(t * 0.7 + i) * 0.4 * dt;
    if (snowPos[k + 1] < 0.3) snowPos[k + 1] = 24;
  }
  snowGeo.attributes.position.needsUpdate = true;
  bulbs.forEach((b, i) => b.scale.setScalar(0.8 + 0.3 * Math.sin(t * 3 + i * 1.3)));
  lightSets[0].visible = Math.floor(t / 0.8) % 2 === 0;
  lightSets[1].visible = !lightSets[0].visible;
  treeStar.rotation.y = t * 1.5;
}

/* ---------- HUD and windows ---------- */
let openPanel = null;
const isPaused = () => openPanel !== null;

function updateHud() {
  const h = Math.floor(save.time), m = Math.floor((save.time % 1) * 6) * 10;
  setText("hud-coins", `🪙 ${save.coins}`);
  setText("hud-clock", `${isNight() ? "🌙" : "☀️"} ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  setText("hud-luck", `🍀 Luck +${Math.round(luck() * 100)}%`);
  setText("hud-gear", `🎣 ${rod().name} · ${line().name}`);
  setText("title-user", user ? `Signed in as ${user}` : "Playing as Guest");
  const ready = bountiesReady();
  setText("btn-bounty", ready ? `Bounties (${ready})` : "Bounties");
  $("btn-bounty").classList.toggle("ready", ready > 0);
  rodMat.color.setHex(rod().color);
  lineMesh.material.color.setHex(line().color);
}

function fishCard(f) {
  const entry = save.fish[f.id];
  if (!entry) return `<div class="card"><div class="unknown">??</div><strong>??</strong><span class="small">??</span></div>`;
  const when = { day: "☀️ Day", night: "🌙 Night", any: "Any time" }[f.time];
  return `<div class="card" style="border-color:${RARITY[f.tier].color}">
    <img src="${thumbnail(f)}" alt="${f.name}">
    <strong>${f.event ? "🎄 " : ""}${f.name}</strong>
    <span style="color:${RARITY[f.tier].color}">${RARITY[f.tier].name}</span><br>
    <span class="small">${when} · Caught ${entry.count} · Best ${entry.best} cm</span></div>`;
}

const pctText = p => (p < 0.01 ? "<1%" : p < 0.1 ? (p * 100).toFixed(1) + "%" : Math.round(p * 100) + "%");

const panels = {
  index() {
    const regular = FISH.filter(f => !f.event), festive = FISH.filter(f => f.event);
    const got = list => list.filter(f => save.fish[f.id]).length;
    return ["Fish Index / Catch Log", `<p>Discovered <b>${got(FISH)} / ${FISH.length}</b> fish · ${save.total} total catches</p>
      <h3>Lake fish (${got(regular)} / ${regular.length})</h3><div class="grid">${regular.map(fishCard).join("")}</div>
      <h3>🎄 Christmas Event fish (${got(festive)} / ${festive.length})</h3><div class="grid">${festive.map(fishCard).join("")}</div>`];
  },

  rarity() {
    const odds = tierOdds();
    const tiers = RARITY.map((r, i) => {
      const list = FISH.filter(f => f.tier === i && (xmasActive || !f.event || save.fish[f.id]));
      const found = list.filter(f => save.fish[f.id]).length;
      const values = list.map(f => f.value);
      const chips = list.map(f => (save.fish[f.id]
        ? `<span class="chip" style="border-color:${r.color}">${f.event ? "🎄 " : ""}${f.name}</span>`
        : `<span class="chip dim">??</span>`)).join("");
      return `<div class="tier" style="border-color:${r.color}">
        <div class="tier-head"><b style="color:${r.color}">${r.name}</b><span class="small">${found} / ${list.length} found</span></div>
        <div class="odds"><div class="odds-fill" style="width:${Math.max(2, odds[i] * 100)}%;background:${r.color}"></div></div>
        <p class="small">Your odds: <b>${pctText(odds[i])}</b> · Reel difficulty ${"★".repeat(i + 1)}${"☆".repeat(5 - i)} · Worth 🪙 ${Math.min(...values)}–${Math.max(...values)}</p>
        <div class="chips">${chips}</div></div>`;
    }).join("");
    return ["Rarity Tiers", `<p>Odds for your next bite, right now: <b>${isNight() ? "🌙 night" : "☀️ day"}</b>, luck <b>+${Math.round(luck() * 100)}%</b>.
      Better rods, more catches, a long cast and events all push the odds toward the rarer tiers. Higher tiers fight harder, so bring a strong line.</p>${tiers}`];
  },

  shop() {
    const list = (items, owned, equipped, kind, info) => items.filter(item => !item.event || xmasActive || owned.includes(item.id)).map(item => {
      const has = owned.includes(item.id), on = equipped === item.id;
      const label = on ? "Equipped" : has ? "Equip" : `Buy 🪙 ${item.price}`;
      const off = on || (!has && save.coins < item.price);
      return `<div class="item ${item.event ? "event" : ""}"><div><b>${item.event ? "🎄 " : ""}${item.name}</b><br><span class="small">${info(item)}</span></div>
        <button data-buy="${kind}:${item.id}" ${off ? "disabled" : ""}>${label}</button></div>`;
    }).join("");
    return ["Bait & Tackle Shop", `<p>You have 🪙 <b>${save.coins}</b></p>
      <h3>Fishing Rods</h3>${list(RODS, save.rods, save.rod, "rod", r => `Luck +${Math.round(r.luck * 100)}% · Reel speed x${r.reel}`)}
      <h3>Lines &amp; Strings</h3>${list(LINES, save.lines, save.line, "line", l => `Strength x${l.strength}`)}`];
  },

  bounty() {
    const board = ensureBounty();
    const now = new Date(), midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(1, Math.round((midnight - now) / 60000));
    const cards = board.list.map((b, i) => {
      const done = b.have >= b.need;
      return `<div class="bounty ${done ? "complete" : ""} ${b.claimed ? "claimed" : ""}">
        <div class="bounty-head"><div><b>${bountyText(b)}</b><br><span class="small">Reward 🪙 ${b.reward} · ${b.have} / ${b.need}</span></div>
        <button data-claim="${i}" ${done && !b.claimed ? "" : "disabled"} class="${done && !b.claimed ? "primary" : ""}">${b.claimed ? "Claimed" : done ? "Claim" : "In progress"}</button></div>
        <div class="bar"><div style="width:${Math.min(100, (b.have / b.need) * 100)}%"></div></div></div>`;
    }).join("");
    return ["Bounty Board", `<p>Three new bounties every day. Finish them for bonus coins.</p>${cards}
      <p class="small">New bounties in ${Math.floor(mins / 60)}h ${mins % 60}m.</p>`];
  },

  event() {
    const festive = FISH.filter(f => f.event);
    const got = festive.filter(f => save.fish[f.id]).length;
    return ["🎄 Christmas Event", `<p class="${xmasActive ? "note" : "small"}">${xmasActive
      ? "🎄 LIVE NOW! The event runs every year from December 1 to January 5."
      : "Not live right now. It returns every December. You can preview it any time in Settings."}</p>
      <ul>
        <li>❄️ A snowy lake with falling snow, lights, a decorated tree and a snowman.</li>
        <li>🐟 ${festive.length} festive fish bite about ${Math.round(EVENT_RATE * 100)}% of the time, including a Mythic one.</li>
        <li>🎁 Each catch has a ${Math.round(GIFT_CHANCE * 100)}% chance of a gift with bonus coins. Gifts found: <b>${save.gifts}</b>.</li>
        <li>🍀 +40% luck while the event is live.</li>
        <li>🛒 Event gear in the Shop: the Candy Cane Rod and Tinsel Line. Keep them forever once bought.</li>
        <li>🎯 A Christmas bounty joins the Bounty Board.</li>
      </ul>
      <h3>Christmas fish (${got} / ${festive.length})</h3><div class="grid">${festive.map(fishCard).join("")}</div>`];
  },

  settings() {
    const select = (key, options) => `<select data-setting="${key}">${options.map(([v, label]) => `<option value="${v}" ${settings[key] === v ? "selected" : ""}>${label}</option>`).join("")}</select>`;
    const slider = key => `<input type="range" min="0" max="100" value="${settings[key]}" data-setting="${key}" aria-labelledby="lbl-${key}"><span class="val" id="val-${key}">${Math.round(settings[key])}</span>`;
    return ["Settings", `
      <div class="setting"><label id="lbl-sfx">Sound effects</label><div class="control">${slider("sfx")}</div></div>
      <div class="setting"><label id="lbl-music">Music</label><div class="control">${slider("music")}</div></div>
      <div class="setting"><label for="set-ambient">Water sounds</label><div class="control"><input type="checkbox" id="set-ambient" data-setting="ambient" ${settings.ambient ? "checked" : ""}></div></div>
      <div class="setting"><label>Graphics quality<br><span class="small">Lower it if the game runs slowly.</span></label><div class="control">${select("quality", [["low", "Low"], ["medium", "Medium"], ["high", "High"]])}</div></div>
      <div class="setting"><label>Day and night speed</label><div class="control">${select("day", [["slow", "Slow (8 min)"], ["normal", "Normal (4 min)"], ["fast", "Fast (2 min)"], ["paused", "Stop time"]])}</div></div>
      <div class="setting"><label>Christmas Event<br><span class="small">Auto follows the calendar (Dec 1 – Jan 5).</span></label><div class="control">${select("xmas", [["auto", "Auto"], ["on", "Always on"], ["off", "Off"]])}</div></div>
      <div class="setting"><label>Reset progress<br><span class="small">Erases the fish, coins and gear of the current profile.</span></label><div class="control"><button id="btn-reset" class="danger">Reset</button></div></div>
      <p class="small">Settings are saved on this device.</p>`];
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
    <li><b>Get rarer fish:</b> the more you catch, the luckier you get. Check <b>Rarity Tiers</b> to see your odds.</li>
    <li><b>Day and night:</b> some fish only appear at certain times.</li>
    <li><b>Shop:</b> catches earn coins. Buy better rods and lines to land the biggest fish.</li>
    <li><b>Bounties:</b> finish the three daily bounties for bonus coins.</li>
    <li><b>Christmas Event:</b> snow, gifts and festive fish every December.</li></ul>`],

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
  if (note && $("acc-note")) $("acc-note").textContent = note;
  show("modal", true);
  audioInit();
  play("click");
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

function applySetting(el) {
  const key = el.dataset.setting;
  settings[key] = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value;
  settings = cleanSettings(settings);
  storage.set("hh_settings", settings);
  if (key === "sfx" || key === "music" || key === "ambient") applyAudioSettings();
  if (key === "quality") applyQuality();
  if (key === "xmas") applyEvent(true);
  const label = $("val-" + key);
  if (label) label.textContent = Math.round(settings[key]);
}
$("modal-body").addEventListener("input", e => { if (e.target.dataset.setting) applySetting(e.target); });
$("modal-body").addEventListener("change", e => {
  if (!e.target.dataset.setting) return;
  applySetting(e.target);
  if (e.target.dataset.setting === "sfx") play("coin");
});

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
      play("coin");
    }
    save[kind] = id;
    persist();
    updateHud();
    const scroll = $("modal-body").scrollTop;
    openWindow("shop");
    $("modal-body").scrollTop = scroll;
  } else if (button.dataset.claim) {
    const b = ensureBounty().list[Number(button.dataset.claim)];
    if (b && b.have >= b.need && !b.claimed) {
      b.claimed = true;
      save.coins += b.reward;
      persist();
      updateHud();
      play("coin");
      openWindow("bounty");
    }
  } else if (button.id === "btn-reset") {
    if (!confirm("Erase all fish, coins and gear on this profile? This cannot be undone.")) return;
    save = newSave();
    persist();
    reset();
    updateHud();
    openWindow("settings");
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
  audioInit();
  playing = true;
  show("title-screen", false);
  show("hud", true);
  reset();
  if (xmasActive) toast("🎄 Christmas Event is live! Look out for festive fish and gifts.");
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
  const cap = { low: 1, medium: 1.5, high: 2 }[settings.quality];
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}
const applyQuality = resize;
window.addEventListener("resize", resize);
resize();

// Browser tab icon, drawn from the same logo artwork as the title screen
try {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs>${$("logo-defs").innerHTML}</defs>${document.querySelector("#logo-mark").innerHTML}</svg>`;
  $("favicon").href = "data:image/svg+xml," + encodeURIComponent(svg);
} catch (e) { /* the icon is optional */ }

/* ---------- Main loop ---------- */
const clock = new THREE.Clock();
let saveTimer = 0, eventCheckTimer = 0;
const lineEnd = new THREE.Vector3(), lineP = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  if (!isPaused()) {
    updateSky(dt);
    updateEvent(dt, t);
    updateChristmas(dt, t);
    if (playing) updateFishing(dt, t);
  }
  updateAngler(dt, t);

  const pos = waterGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, waveHeight(pos.getX(i), pos.getZ(i), t));
  pos.needsUpdate = true;

  // Fishing line sags from the rod tip to the bobber
  if (bobber.visible) lineEnd.copy(bobber.position); else lineEnd.set(rodTip.x, rodTip.y - 1, rodTip.z);
  const sag = state === "reeling" ? 0.1 : bobber.visible ? 0.8 : 0;
  const points = lineGeo.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const k = i / (points.count - 1);
    lineP.lerpVectors(rodTip, lineEnd, k);
    points.setXYZ(i, lineP.x, lineP.y - Math.sin(k * Math.PI) * sag, lineP.z);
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
  eventCheckTimer += dt;
  if (eventCheckTimer > 60) { eventCheckTimer = 0; applyEvent(true); }   // notices when the calendar rolls into December
  if (playing) updateHud();
  renderer.render(scene, camera);
}

applyEvent(false);
ensureBounty();
updateHud();
animate();
