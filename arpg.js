/* ===== 凡尘仙途 · 动作篇（水墨 ARPG） ===== */
"use strict";

const W = 960, H = 600;
const cv = document.getElementById("cv");
const ctx = cv.getContext("2d");

const META_KEY = "xiuxian_arpg_meta_v1";

/* ---------- 工具 ---------- */
const rnd = () => Math.random();
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist2 = (ax, ay, bx, by) => (ax - bx) ** 2 + (ay - by) ** 2;
const angTo = (ax, ay, bx, by) => Math.atan2(by - ay, bx - ax);
const lerp = (a, b, t) => a + (b - a) * t;
function angDiff(a, b) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/* ---------- 境界 ---------- */
const CN = ["一","二","三","四","五","六","七","八","九"];
const REALM_NAMES = (() => {
  const out = [];
  for (let i = 0; i < 9; i++) out.push("练气" + CN[i] + "层");
  for (const r of ["筑基","金丹","元婴","化神","合体","大乘"])
    for (const s of ["初期","中期","后期"]) out.push(r + s);
  out.push("渡劫期");
  return out; // 28 级
})();
const SKILL_UNLOCK_REALM = 9; // 筑基初期解锁御剑诀
const expNeed = lv => Math.floor(60 * Math.pow(1.28, lv));

/* ---------- 素材 ---------- */
const IMGS = {};
// 源图透明边距较大；以实际画面边界绘制，保持脚底与碰撞位置一致。
const SPRITE_BOUNDS = {
  playerM: [169, 71, 729, 1091], playerF: [201, 74, 704, 1095],
  wolf: [104, 184, 1054, 818], tiger: [69, 122, 1122, 928],
  snake: [132, 62, 1000, 1078], boss: [136, 97, 974, 1038],
};
const IMG_LIST = {
  playerM: "assets/sprite_player_male.png",
  playerF: "assets/sprite_player_female.png",
  wolf: "assets/sprite_wolf.png",
  tiger: "assets/sprite_tiger.png",
  snake: "assets/sprite_snake.png",
  boss: "assets/sprite_boss.png",
  slash: "assets/fx_slash.png",
  ground: "assets/ground_tile.png",
};
for (const [k, src] of Object.entries(IMG_LIST)) {
  const im = new Image();
  im.onload = () => { IMGS[k] = im; if (k === "ground") makeGroundPattern(); };
  im.src = src;
}
let groundPattern = null;
function makeGroundPattern() {
  const t = document.createElement("canvas");
  const s = 256;
  t.width = s; t.height = s;
  const g = t.getContext("2d");
  g.globalAlpha = 0.35;
  g.drawImage(IMGS.ground, 0, 0, s, s);
  groundPattern = ctx.createPattern(t, "repeat");
}

/* ---------- 音效（WebAudio 合成，无需素材） ---------- */
let AC = null;
function audio() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); return AC; }
function sfx(type) {
  try {
    const ac = audio();
    if (ac.state === "suspended") ac.resume();
    const t = ac.currentTime;
    if (type === "swing") {
      const n = ac.createBufferSource(), buf = ac.createBuffer(1, 2205, 44100);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (rnd() * 2 - 1) * (1 - i / d.length);
      n.buffer = buf;
      const f = ac.createBiquadFilter(); f.type = "bandpass";
      f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(2800, t + 0.05);
      const g = ac.createGain(); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      n.connect(f).connect(g).connect(ac.destination); n.start(t);
    } else if (type === "hit" || type === "heavy") {
      const o = ac.createOscillator(); o.type = "square";
      const base = type === "heavy" ? 90 : 140;
      o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.1);
      const g = ac.createGain(); g.gain.setValueAtTime(type === "heavy" ? 0.22 : 0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.13);
    } else if (type === "hurt") {
      const o = ac.createOscillator(); o.type = "sawtooth";
      o.frequency.setValueAtTime(200, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.18);
      const g = ac.createGain(); g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.22);
    } else if (type === "levelup") {
      [523, 659, 784, 1047].forEach((f, i) => {
        const o = ac.createOscillator(); o.type = "sine"; o.frequency.value = f;
        const g = ac.createGain();
        g.gain.setValueAtTime(0, t + i * 0.09); g.gain.linearRampToValueAtTime(0.14, t + i * 0.09 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.35);
        o.connect(g).connect(ac.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.4);
      });
    } else if (type === "pickup") {
      const o = ac.createOscillator(); o.type = "sine";
      o.frequency.setValueAtTime(880, t); o.frequency.exponentialRampToValueAtTime(1400, t + 0.06);
      const g = ac.createGain(); g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.1);
    } else if (type === "dash") {
      const n = ac.createBufferSource(), buf = ac.createBuffer(1, 3300, 44100);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (rnd() * 2 - 1) * (1 - i / d.length) * 0.7;
      n.buffer = buf;
      const f = ac.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 1200;
      const g = ac.createGain(); g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      n.connect(f).connect(g).connect(ac.destination); n.start(t);
    }
  } catch (e) { /* 音频失败不影响游戏 */ }
}

/* ---------- 输入 ---------- */
const keys = {};
let paused = false;
window.addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  keys[k] = true;
  if (k === "p" && !e.repeat && G.state === "play") togglePause();
  if (["arrowup","arrowdown","arrowleft","arrowright"," "].includes(k)) e.preventDefault();
});
window.addEventListener("keyup", e => { keys[e.key.toLowerCase()] = false; });
window.addEventListener("blur", () => {
  for (const k of Object.keys(keys)) keys[k] = false;
  if (G.state === "play" && !paused) togglePause();
});
function axis() {
  let x = 0, y = 0;
  if (keys["a"] || keys["arrowleft"]) x -= 1;
  if (keys["d"] || keys["arrowright"]) x += 1;
  if (keys["w"] || keys["arrowup"]) y -= 1;
  if (keys["s"] || keys["arrowdown"]) y += 1;
  if (x && y) { x *= 0.7071; y *= 0.7071; }
  return [x, y];
}

/* ---------- 全局状态 ---------- */
const G = {
  state: "start", // start | play | dead
  time: 0,
  wave: 0,
  stones: 0,
  kills: 0,
  hitstop: 0,
  shake: 0,
  flash: 0,
  waveRest: 0,
  gender: "m",
};
let P = null;         // 玩家
let enemies = [];
let projectiles = []; // 剑气 & 敌方毒弹
let drops = [];
let particles = [];
let floaters = [];    // 伤害数字

function meta() {
  try { return JSON.parse(localStorage.getItem(META_KEY)) || { deaths: 0, bestWave: 0 }; }
  catch { return { deaths: 0, bestWave: 0 }; }
}
function saveMeta(m) { localStorage.setItem(META_KEY, JSON.stringify(m)); }

/* ---------- 玩家 ---------- */
function newPlayer() {
  const inherit = 1 + Math.min(meta().deaths * 0.02, 0.2);
  return {
    x: W / 2, y: H / 2, r: 18,
    speed: 265,
    facing: 0,           // 弧度
    flip: false,
    hpMax: 120, hp: 120,
    mpMax: 100, mp: 100,
    exp: 0, realm: 0,
    atkBase: 14, inherit,
    combo: 0, comboTimer: 0,
    attackT: 0,          // 攻击动作剩余时间
    attackArc: null,     // 当前这一斩的判定信息
    dashT: 0, dashCd: 0, dashDx: 0, dashDy: 0,
    invuln: 0,
    hurtT: 0,
    walkT: 0,
    atkBuffer: 0, // 输入缓冲：攻击中按下J，动作结束立刻接下一段
  };
}
const pAtk = () => P.atkBase * Math.pow(1.18, P.realm) * P.inherit;
const pHpMax = () => Math.floor(120 * Math.pow(1.15, P.realm));

/* ---------- 敌人 ---------- */
const ENEMY_TYPES = {
  wolf:  { img: "wolf",  r: 20, hp: 40,  speed: 150, dmg: 12, atkRange: 60,  exp: 14, name: "妖狼" },
  tiger: { img: "tiger", r: 26, hp: 90,  speed: 105, dmg: 20, atkRange: 80,  exp: 30, name: "妖虎" },
  snake: { img: "snake", r: 22, hp: 60,  speed: 85,  dmg: 14, atkRange: 260, exp: 22, name: "妖蛇" },
  boss:  { img: "boss",  r: 46, hp: 700, speed: 90,  dmg: 30, atkRange: 100, exp: 300, name: "妖王" },
};
function spawnEnemy(type, mult) {
  const t = ENEMY_TYPES[type];
  // 从场地边缘外一点生成
  const side = ri(0, 3);
  let x, y;
  if (side === 0) { x = rnd() * W; y = -40; }
  else if (side === 1) { x = rnd() * W; y = H + 40; }
  else if (side === 2) { x = -40; y = rnd() * H; }
  else { x = W + 40; y = rnd() * H; }
  enemies.push({
    type, ...t,
    x, y,
    hp: t.hp * mult, hpMax: t.hp * mult,
    dmg: t.dmg * Math.sqrt(mult),
    state: "seek", stateT: 0,
    telAng: 0, telX: 0, telY: 0,
    flashT: 0, flip: false,
    knbX: 0, knbY: 0,
  });
}
function startWave() {
  G.wave++;
  if (window.Campaign) { window.Campaign.spawnWave(G.wave); return; }
  const n = G.wave;
  const mult = 1 + (n - 1) * 0.18;
  if (n % 5 === 0) {
    spawnEnemy("boss", mult * 0.9);
    for (let i = 0; i < Math.min(n / 5 + 1, 4); i++) spawnEnemy("wolf", mult);
  } else {
    const count = Math.min(2 + n, 12);
    for (let i = 0; i < count; i++) {
      let pool = ["wolf"];
      if (n >= 2) pool.push("wolf", "tiger");
      if (n >= 4) pool.push("snake");
      spawnEnemy(pool[ri(0, pool.length - 1)], mult);
    }
  }
  toast(n % 5 === 0 ? `第 ${n} 波 · 妖王现世！` : `第 ${n} 波妖潮来袭`, n % 5 === 0 ? "#a33c2f" : "#5a554b");
}

/* ---------- 特效 ---------- */
function inkSplash(x, y, n, color = "#2c2a26", spd = 160) {
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, v = spd * (0.3 + rnd() * 0.9);
    particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      r: 2 + rnd() * 4, life: 0.4 + rnd() * 0.35, t: 0, color,
    });
  }
}
function floater(x, y, text, color = "#a33c2f", size = 20) {
  floaters.push({ x: x + ri(-8, 8), y, text, color, size, t: 0, life: 0.8 });
}
let toastMsg = null;
function toast(text, color = "#2c2a26") { toastMsg = { text, color, t: 0, life: 2.2 }; }

/* ---------- 攻击判定 ---------- */
function playerSlash() {
  if (P.attackT > 0 || P.dashT > 0) return;
  if (window.Campaign) window.Campaign.aim();
  P.comboTimer = 0.55;
  P.combo = (P.combo % 3) + 1;
  const heavy = P.combo === 3;
  P.attackT = heavy ? 0.26 : 0.18;
  // 小幅前突
  const lunge = heavy ? 46 : 26;
  P.x = clamp(P.x + Math.cos(P.facing) * lunge, P.r, W - P.r);
  P.y = clamp(P.y + Math.sin(P.facing) * lunge, P.r, H - P.r);
  P.attackArc = { ang: P.facing, heavy, hitDone: false, t: 0 };
  sfx("swing");
}
function resolveSlash() {
  const arc = P.attackArc;
  if (!arc || arc.hitDone) return;
  arc.hitDone = true;
  const range = arc.heavy ? 95 : 78;
  const half = arc.heavy ? 1.25 : 1.0;
  const dmg = pAtk() * (arc.heavy ? 1.7 : 1) * (0.9 + rnd() * 0.2);
  let hitAny = false, killedAny = false;
  for (const e of enemies) {
    if (e.hp <= 0) continue;
    const d2 = dist2(P.x, P.y, e.x, e.y);
    const reach = range + e.r;
    if (d2 > reach * reach) continue;
    if (Math.abs(angDiff(arc.ang, angTo(P.x, P.y, e.x, e.y))) > half) continue;
    hitAny = true;
    e.hp -= dmg;
    e.flashT = 0.1;
    const kb = (arc.heavy ? 260 : 140) * (e.type === "boss" ? 0.25 : 1);
    e.knbX += Math.cos(arc.ang) * kb;
    e.knbY += Math.sin(arc.ang) * kb;
    inkSplash(e.x, e.y, arc.heavy ? 14 : 8);
    floater(e.x, e.y - e.r - 6, Math.floor(dmg), arc.heavy ? "#a33c2f" : "#2c2a26", arc.heavy ? 24 : 18);
    if (e.hp <= 0) { killedAny = true; killEnemy(e); }
  }
  if (hitAny) {
    G.hitstop = arc.heavy ? 0.09 : 0.045;
    G.shake = Math.max(G.shake, arc.heavy ? 9 : 4);
    sfx(arc.heavy ? "heavy" : "hit");
  }
  if (killedAny) G.shake = Math.max(G.shake, 8);
}
function killEnemy(e) {
  G.kills++;
  inkSplash(e.x, e.y, 22, "#2c2a26", 220);
  // 掉落
  const orbs = Math.max(1, Math.round(e.exp / 10));
  for (let i = 0; i < orbs; i++)
    drops.push({ kind: "exp", val: e.exp / orbs, x: e.x + ri(-16, 16), y: e.y + ri(-16, 16), t: 0 });
  drops.push({ kind: "stone", val: ri(2, 5) * (e.type === "boss" ? 10 : 1), x: e.x, y: e.y, t: 0 });
  if (rnd() < (e.type === "boss" ? 1 : 0.09))
    drops.push({ kind: "pill", val: 0.32, x: e.x + ri(-10, 10), y: e.y + ri(-10, 10), t: 0 });
}

function castSkill() {
  if (P.skillCd > 0) return;
  if (!window.Campaign && P.realm < SKILL_UNLOCK_REALM) { toast("御剑诀需筑基后方可施展", "#9a7b2d"); return; }
  if (P.mp < 30) { toast("灵力不足", "#4f7a7b"); return; }
  if (P.attackT > 0.1) return;
  P.mp -= 30;
  P.skillCd = window.Campaign ? 1.3 : 0.5;
  if (window.Campaign) { window.Campaign.aim(); window.Campaign.cast(); return; }
  projectiles.push({
    kind: "sword", x: P.x, y: P.y, ang: P.facing,
    speed: 520, r: 26, dmg: pAtk() * 2.3, life: 1.1, t: 0, hit: new Set(),
  });
  G.shake = Math.max(G.shake, 3);
  sfx("swing"); sfx("dash");
}

function hurtPlayer(dmg, fromX, fromY) {
  if (P.invuln > 0 || P.dashT > 0 || G.state !== "play") return;
  dmg *= P.damageTaken || 1;
  P.hp -= dmg;
  P.invuln = 0.7;
  P.hurtT = 0.25;
  const a = angTo(fromX, fromY, P.x, P.y);
  P.x = clamp(P.x + Math.cos(a) * 60, P.r, W - P.r);
  P.y = clamp(P.y + Math.sin(a) * 60, P.r, H - P.r);
  inkSplash(P.x, P.y, 12, "#a33c2f", 200);
  floater(P.x, P.y - 30, "-" + Math.floor(dmg), "#a33c2f", 22);
  G.shake = Math.max(G.shake, 10);
  G.flash = 0.12;
  sfx("hurt");
  if (P.hp <= 0) playerDie();
}
function playerDie() {
  if (window.Campaign) { window.Campaign.finish(false); return; }
  const m = meta();
  m.deaths++;
  m.bestWave = Math.max(m.bestWave, G.wave);
  saveMeta(m);
  G.state = "dead";
  document.getElementById("dead-stats").innerHTML =
    `坚持到第 <span class="hl">${G.wave}</span> 波 · 斩妖 <span class="hl">${G.kills}</span> 只 · 止步于 <span class="hl">${REALM_NAMES[P.realm]}</span><br>历史最佳：第 ${m.bestWave} 波`;
  document.getElementById("dead").classList.remove("hidden");
}

function gainExp(v) {
  if (window.Campaign) { P.exp += v; return; }
  P.exp += v;
  while (P.exp >= expNeed(P.realm) && P.realm < REALM_NAMES.length - 1) {
    P.exp -= expNeed(P.realm);
    P.realm++;
    P.hpMax = pHpMax();
    P.hp = P.hpMax;
    P.mp = P.mpMax;
    // 破境冲击波：击退全场
    for (const e of enemies) {
      const a = angTo(P.x, P.y, e.x, e.y);
      e.knbX += Math.cos(a) * 420; e.knbY += Math.sin(a) * 420;
      e.flashT = 0.15;
    }
    inkSplash(P.x, P.y, 40, "#9a7b2d", 320);
    G.shake = 14; G.flash = 0.2;
    toast(`境界突破 —— ${REALM_NAMES[P.realm]}！`, "#9a7b2d");
    if (P.realm === SKILL_UNLOCK_REALM) toast("悟得「御剑诀」！按 L 施放剑气", "#4f7a7b");
    sfx("levelup");
  }
}

/* ---------- 更新 ---------- */
function update(dt) {
  G.time += dt;
  if (G.hitstop > 0) { G.hitstop -= dt; return; } // 顿帧

  /* --- 玩家 --- */
  P.comboTimer -= dt; if (P.comboTimer <= 0) P.combo = 0;
  P.invuln -= dt; P.hurtT -= dt;
  P.dashCd -= dt;
  P.skillCd = Math.max(0, (P.skillCd || 0) - dt);
  P.mp = clamp(P.mp + 14 * dt, 0, P.mpMax);

  if (P.dashT > 0) {
    P.dashT -= dt;
    P.x = clamp(P.x + P.dashDx * dt, P.r, W - P.r);
    P.y = clamp(P.y + P.dashDy * dt, P.r, H - P.r);
    if (rnd() < 0.6) particles.push({ x: P.x, y: P.y + 10, vx: 0, vy: 0, r: 6 * rnd() + 3, life: 0.3, t: 0, color: "rgba(79,122,123,0.5)" });
  } else if (P.attackT > 0) {
    P.attackT -= dt;
    if (keys["j"]) P.atkBuffer = 0.25;
    if (P.attackArc) {
      P.attackArc.t += dt;
      if (P.attackArc.t > 0.06) resolveSlash();
    }
  } else {
    const [ax, ay] = axis();
    if (ax || ay) {
      P.facing = Math.atan2(ay, ax);
      P.flip = ax < 0 || (ax === 0 && Math.abs(P.facing) > Math.PI / 2);
      P.x = clamp(P.x + ax * P.speed * dt, P.r, W - P.r);
      P.y = clamp(P.y + ay * P.speed * dt, P.r, H - P.r);
      P.walkT += dt;
    }
    P.atkBuffer -= dt;
    if (keys["j"] || P.atkBuffer > 0) { P.atkBuffer = 0; playerSlash(); }
    if (keys["l"]) castSkill();
    if (keys["k"] && P.dashCd <= 0) {
      const [dx, dy] = axis();
      const a = (dx || dy) ? Math.atan2(dy, dx) : P.facing;
      P.dashT = 0.15; P.dashCd = 0.75;
      P.dashDx = Math.cos(a) * 1150; P.dashDy = Math.sin(a) * 1150;
      sfx("dash");
    }
  }

  /* --- 敌人 --- */
  for (const e of enemies) {
    if (e.hp <= 0) continue;
    if (window.Campaign && e.type === "boss" && !e.enraged && e.hp < e.hpMax * .5) {
      e.enraged = true; e.speed *= 1.2; e.dmg *= 1.15;
      toast("妖王震怒 · 注意闪避蓄力冲锋", "#a33c2f");
      inkSplash(e.x, e.y, 25, "#a33c2f", 260);
    }
    e.flashT -= dt;
    // 击退衰减
    e.x = clamp(e.x + e.knbX * dt, -60, W + 60);
    e.y = clamp(e.y + e.knbY * dt, -60, H + 60);
    e.knbX *= Math.pow(0.0001, dt); e.knbY *= Math.pow(0.0001, dt);
    e.stateT += dt;
    const dToP = Math.sqrt(dist2(e.x, e.y, P.x, P.y));

    if (e.state === "seek") {
      const a = angTo(e.x, e.y, P.x, P.y);
      e.flip = Math.cos(a) > 0; // 素材默认朝左
      e.x += Math.cos(a) * e.speed * dt;
      e.y += Math.sin(a) * e.speed * dt;
      // 同类分离
      for (const o of enemies) {
        if (o === e) continue;
        const d2 = dist2(e.x, e.y, o.x, o.y), min = (e.r + o.r) * 0.9;
        if (d2 < min * min && d2 > 0) {
          const a2 = angTo(o.x, o.y, e.x, e.y);
          e.x += Math.cos(a2) * 40 * dt; e.y += Math.sin(a2) * 40 * dt;
        }
      }
      if (dToP < e.atkRange) { e.state = "tel"; e.stateT = 0; e.telAng = angTo(e.x, e.y, P.x, P.y); e.telX = P.x; e.telY = P.y; }
    } else if (e.state === "tel") {
      const telDur = e.type === "boss" ? (e.enraged ? 0.55 : 0.7) : 0.45;
      if (e.stateT >= telDur) {
        e.state = "atk"; e.stateT = 0;
        if (e.type === "snake") {
          // 毒弹
          projectiles.push({ kind: "venom", x: e.x, y: e.y, ang: e.telAng, speed: 300, r: 9, dmg: e.dmg, life: 1.6, t: 0 });
          e.state = "rec"; e.stateT = 0;
        }
      }
    } else if (e.state === "atk") {
      // 扑击 / 冲锋
      const dur = e.type === "tiger" ? 0.32 : e.type === "boss" ? 0.36 : 0.22;
      const spd = e.type === "tiger" ? 620 : e.type === "boss" ? 520 : 480;
      e.x = clamp(e.x + Math.cos(e.telAng) * spd * dt, e.r, W - e.r);
      e.y = clamp(e.y + Math.sin(e.telAng) * spd * dt, e.r, H - e.r);
      const rr = e.r + P.r;
      if (dist2(e.x, e.y, P.x, P.y) < rr * rr) {
        hurtPlayer(e.dmg, e.x, e.y);
        if (G.state !== "play") return;
        e.state = "rec"; e.stateT = 0;
      }
      if (e.stateT >= dur) { e.state = "rec"; e.stateT = 0; }
    } else if (e.state === "rec") {
      if (e.stateT >= (e.type === "boss" ? 0.5 : 0.7)) { e.state = "seek"; e.stateT = 0; }
    }
  }
  enemies = enemies.filter(e => e.hp > 0);

  /* --- 波次 --- */
  if (enemies.length === 0 && G.state === "play") {
    if (G.waveRest <= 0) G.waveRest = G.wave === 0 ? 0.5 : 3.5;
    G.waveRest -= dt;
    if (G.waveRest <= 0) {
      if (window.Campaign && G.wave >= window.Campaign.waveCount()) { window.Campaign.finish(true); return; }
      startWave(); G.waveRest = 0;
    }
  }

  /* --- 投射物 --- */
  for (const p of projectiles) {
    p.t += dt;
    p.x += Math.cos(p.ang) * p.speed * dt;
    p.y += Math.sin(p.ang) * p.speed * dt;
    if (p.kind === "sword") {
      for (const e of enemies) {
        if (e.hp <= 0 || p.hit.has(e)) continue;
        const rr = p.r + e.r;
        if (dist2(p.x, p.y, e.x, e.y) < rr * rr) {
          p.hit.add(e);
          e.hp -= p.dmg;
          e.flashT = 0.1;
          e.knbX += Math.cos(p.ang) * 180; e.knbY += Math.sin(p.ang) * 180;
          inkSplash(e.x, e.y, 10, "#4f7a7b");
          floater(e.x, e.y - e.r - 6, Math.floor(p.dmg), "#4f7a7b", 22);
          G.hitstop = 0.03; G.shake = Math.max(G.shake, 5);
          sfx("hit");
          if (e.hp <= 0) killEnemy(e);
        }
      }
      if (rnd() < 0.5) particles.push({ x: p.x, y: p.y, vx: 0, vy: 0, r: 4, life: 0.25, t: 0, color: "rgba(79,122,123,0.45)" });
    } else if (p.kind === "venom") {
      const rr = p.r + P.r;
      if (dist2(p.x, p.y, P.x, P.y) < rr * rr) { hurtPlayer(p.dmg, p.x, p.y); p.life = 0; if (G.state !== "play") return; }
    }
  }
  projectiles = projectiles.filter(p => p.t < p.life && p.x > -60 && p.x < W + 60 && p.y > -60 && p.y < H + 60);
  enemies = enemies.filter(e => e.hp > 0);

  /* --- 掉落 --- */
  for (const d of drops) {
    d.t += dt;
    const d2 = dist2(d.x, d.y, P.x, P.y);
    if (d2 < 130 * 130) { // 磁吸
      const a = angTo(d.x, d.y, P.x, P.y);
      const sp = 420 * clamp(1 - Math.sqrt(d2) / 130 + 0.4, 0.4, 1.2);
      d.x += Math.cos(a) * sp * dt; d.y += Math.sin(a) * sp * dt;
    }
    if (d2 < (P.r + 10) ** 2) {
      d.dead = true;
      if (d.kind === "exp") { gainExp(d.val); }
      else if (d.kind === "stone") { G.stones += d.val; }
      else if (d.kind === "pill") { P.hp = clamp(P.hp + P.hpMax * d.val, 0, P.hpMax); floater(P.x, P.y - 34, "回春 +" + Math.floor(P.hpMax * d.val), "#4f7a7b", 20); }
      sfx("pickup");
    }
  }
  drops = drops.filter(d => !d.dead && d.t < 25);

  /* --- 粒子 / 数字 / 提示 --- */
  for (const pt of particles) {
    pt.t += dt;
    pt.x += pt.vx * dt; pt.y += pt.vy * dt;
    pt.vx *= 0.92; pt.vy *= 0.92;
  }
  particles = particles.filter(p => p.t < p.life);
  for (const f of floaters) { f.t += dt; f.y -= 40 * dt; }
  floaters = floaters.filter(f => f.t < f.life);
  if (toastMsg) { toastMsg.t += dt; if (toastMsg.t > toastMsg.life) toastMsg = null; }

  G.shake = Math.max(0, G.shake - 60 * dt);
  G.flash = Math.max(0, G.flash - dt);
}

/* ---------- 绘制 ---------- */
function drawSprite(imgKey, x, y, size, flip, rot = 0, alpha = 1) {
  const im = IMGS[imgKey];
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  if (flip) ctx.scale(-1, 1);
  ctx.globalAlpha = alpha;
  if (im) {
    const crop = SPRITE_BOUNDS[imgKey] || [0, 0, im.width, im.height];
    const ratio = crop[3] / crop[2];
    const w = size, h = size * ratio;
    ctx.drawImage(im, ...crop, -w / 2, -h * 0.92, w, h);
  } else {
    // 兜底：水墨团
    ctx.fillStyle = "rgba(44,42,38,0.75)";
    ctx.beginPath(); ctx.arc(0, -size * 0.3, size * 0.42, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function draw() {
  ctx.save();
  // 震屏
  if (G.shake > 0.5) ctx.translate(ri(-G.shake, G.shake) * 0.5, ri(-G.shake, G.shake) * 0.5);

  // 地面
  ctx.fillStyle = "#f2ecdf";
  ctx.fillRect(-20, -20, W + 40, H + 40);
  if (groundPattern) { ctx.fillStyle = groundPattern; ctx.fillRect(-20, -20, W + 40, H + 40); }
  if (window.Campaign) window.Campaign.drawScene(ctx);
  // 场地边界（水墨描边）
  ctx.strokeStyle = "rgba(44,42,38,0.35)";
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, W - 12, H - 12);

  // 掉落物
  for (const d of drops) {
    const bob = Math.sin(d.t * 5) * 3;
    if (d.kind === "exp") {
      ctx.fillStyle = "rgba(154,123,45,0.85)";
      ctx.beginPath(); ctx.arc(d.x, d.y + bob, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(154,123,45,0.4)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(d.x, d.y + bob, 8, 0, Math.PI * 2); ctx.stroke();
    } else if (d.kind === "stone") {
      ctx.fillStyle = "rgba(79,122,123,0.9)";
      ctx.save(); ctx.translate(d.x, d.y + bob); ctx.rotate(0.7);
      ctx.fillRect(-5, -5, 10, 10); ctx.restore();
    } else {
      ctx.fillStyle = "rgba(163,60,47,0.9)";
      ctx.beginPath(); ctx.arc(d.x, d.y + bob, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.beginPath(); ctx.arc(d.x - 2, d.y + bob - 2, 2, 0, Math.PI * 2); ctx.fill();
    }
  }

  // 敌人（按 y 排序画玩家一起处理层级）
  const drawList = [];
  for (const e of enemies) drawList.push({ y: e.y, fn: () => drawEnemy(e) });
  drawList.push({ y: P.y, fn: drawPlayer });
  drawList.sort((a, b) => a.y - b.y);
  for (const d of drawList) d.fn();

  // 投射物
  for (const p of projectiles) {
    if (p.kind === "sword") {
      if (IMGS.slash) {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.ang);
        ctx.globalAlpha = 0.9;
        ctx.drawImage(IMGS.slash, -34, -26, 68, 52);
        ctx.restore();
      } else {
        ctx.strokeStyle = "rgba(79,122,123,0.9)"; ctx.lineWidth = 5;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.ang);
        ctx.beginPath(); ctx.arc(0, 0, 22, -1.1, 1.1); ctx.stroke(); ctx.restore();
      }
    } else {
      ctx.fillStyle = "rgba(90,110,60,0.85)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  // 粒子
  for (const pt of particles) {
    ctx.globalAlpha = 1 - pt.t / pt.life;
    ctx.fillStyle = pt.color;
    ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r * (1 - pt.t / pt.life * 0.5), 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 伤害数字
  for (const f of floaters) {
    ctx.globalAlpha = 1 - f.t / f.life;
    ctx.fillStyle = f.color;
    ctx.font = `700 ${f.size}px KaiTi, serif`;
    ctx.textAlign = "center";
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1;

  drawHUD();
  ctx.restore();

  // 受击红闪
  if (G.flash > 0) {
    ctx.fillStyle = `rgba(163,60,47,${G.flash * 1.4})`;
    ctx.fillRect(0, 0, W, H);
  }
}

function drawEnemy(e) {
  // 预警
  if (e.state === "tel") {
    if (e.type !== "snake") {
      ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.telAng);
      ctx.fillStyle = "rgba(163,60,47,0.12)";
      ctx.fillRect(0, -e.r, e.type === "boss" ? 190 : 120, e.r * 2);
      ctx.restore();
    }
    ctx.strokeStyle = "rgba(163,60,47,0.55)";
    ctx.lineWidth = 2 + Math.sin(G.time * 20) * 1;
    if (e.type === "snake") {
      ctx.beginPath(); ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + Math.cos(e.telAng) * 260, e.y + Math.sin(e.telAng) * 260); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r + 10, e.telAng - 0.6, e.telAng + 0.6); ctx.stroke();
    }
  }
  // 阴影
  ctx.fillStyle = "rgba(44,42,38,0.15)";
  ctx.beginPath(); ctx.ellipse(e.x, e.y + 4, e.r * 0.9, e.r * 0.35, 0, 0, Math.PI * 2); ctx.fill();

  const size = e.r * 2.6;
  drawSprite(e.img, e.x, e.y, size, e.flip, 0, 1);
  // 受击白闪
  if (e.flashT > 0) {
    ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.5;
    drawSprite(e.img, e.x, e.y, size, e.flip, 0, 0.6);
    ctx.restore();
  }
  // 血条
  if (e.hp < e.hpMax) {
    const w = e.r * 2, hRatio = clamp(e.hp / e.hpMax, 0, 1);
    ctx.fillStyle = "rgba(44,42,38,0.25)";
    ctx.fillRect(e.x - w / 2, e.y - e.r * 2.2, w, 4);
    ctx.fillStyle = e.type === "boss" ? "#a33c2f" : "#5a554b";
    ctx.fillRect(e.x - w / 2, e.y - e.r * 2.2, w * hRatio, 4);
  }
}

function drawPlayer() {
  // 影子
  ctx.fillStyle = "rgba(44,42,38,0.18)";
  ctx.beginPath(); ctx.ellipse(P.x, P.y + 4, 16, 6, 0, 0, Math.PI * 2); ctx.fill();

  const imgKey = G.gender === "m" ? "playerM" : "playerF";
  const bob = P.attackT <= 0 ? Math.sin(P.walkT * 12) * 2 : 0;
  let rot = 0;
  if (P.attackT > 0 && P.attackArc) {
    const prog = 1 - P.attackT / (P.attackArc.heavy ? 0.26 : 0.18);
    rot = (P.flip ? -1 : 1) * Math.sin(prog * Math.PI) * (P.attackArc.heavy ? 0.5 : 0.3);
  }
  const blink = P.invuln > 0 && Math.floor(G.time * 14) % 2 === 0 && P.dashT <= 0;
  drawSprite(imgKey, P.x, P.y + bob, 52, P.flip, rot, blink ? 0.35 : 1);

  // 攻击弧光（画在小人之上）
  if (P.attackT > 0 && P.attackArc) {
    const arc = P.attackArc;
    const prog = clamp(arc.t / (arc.heavy ? 0.2 : 0.14), 0, 1);
    const range = arc.heavy ? 95 : 78;
    const half = arc.heavy ? 1.25 : 1.0;
    ctx.save();
    ctx.translate(P.x, P.y - 8);
    ctx.rotate(arc.ang);
    ctx.globalAlpha = (1 - prog) * 0.85;
    ctx.strokeStyle = arc.heavy ? "rgba(163,60,47,0.9)" : "rgba(44,42,38,0.85)";
    ctx.lineWidth = arc.heavy ? 9 : 6;
    ctx.lineCap = "round";
    const sweep = lerp(-half, half, prog);
    ctx.beginPath();
    ctx.arc(0, 0, range * (0.85 + prog * 0.15), sweep - 0.7, sweep + 0.35);
    ctx.stroke();
    ctx.globalAlpha *= 0.4;
    ctx.lineWidth *= 0.45;
    ctx.beginPath();
    ctx.arc(0, 0, range * 0.7, sweep - 0.5, sweep + 0.3);
    ctx.stroke();
    ctx.restore();
  }
}

function drawHUD() {
  // 左上：血条/灵力/修为
  const bx = 18, by = 16, bw = 240;
  ctx.textAlign = "left";
  const bar = (y, ratio, color, label) => {
    ctx.fillStyle = "rgba(44,42,38,0.18)";
    ctx.fillRect(bx, y, bw, 10);
    ctx.fillStyle = color;
    ctx.fillRect(bx, y, bw * clamp(ratio, 0, 1), 10);
    ctx.strokeStyle = "rgba(44,42,38,0.4)"; ctx.lineWidth = 1;
    ctx.strokeRect(bx, y, bw, 10);
    ctx.fillStyle = "#2c2a26"; ctx.font = "13px KaiTi, serif";
    ctx.fillText(label, bx + bw + 8, y + 9);
  };
  bar(by, P.hp / P.hpMax, "#a33c2f", `气血 ${Math.ceil(P.hp)}/${P.hpMax}`);
  bar(by + 16, P.mp / P.mpMax, "#4f7a7b", `灵力 ${Math.floor(P.mp)}`);
  bar(by + 32, P.exp / expNeed(P.realm), "#9a7b2d", `修为`);
  ctx.font = "700 17px KaiTi, serif";
  ctx.fillStyle = "#a33c2f";
  ctx.fillText(REALM_NAMES[P.realm], bx, by + 64);
  ctx.fillStyle = "#5a554b";
  ctx.font = "14px KaiTi, serif";
  ctx.fillText(`灵石 ${G.stones}   斩妖 ${G.kills}`, bx + 90, by + 64);

  // 右上：波次
  ctx.textAlign = "right";
  ctx.font = "700 20px KaiTi, serif";
  ctx.fillStyle = "#2c2a26";
  ctx.fillText(`第 ${G.wave} 波`, W - 20, 34);
  if (enemies.length > 0) {
    ctx.font = "14px KaiTi, serif"; ctx.fillStyle = "#5a554b";
    ctx.fillText(`余妖 ${enemies.length}`, W - 20, 54);
  } else if (G.waveRest > 0 && G.state === "play") {
    ctx.font = "14px KaiTi, serif"; ctx.fillStyle = "#9a7b2d";
    ctx.fillText(`下一波 ${G.waveRest.toFixed(1)}s`, W - 20, 54);
  }

  // 技能提示（未解锁灰色）
  ctx.textAlign = "left";
  ctx.font = "13px KaiTi, serif";
  ctx.fillStyle = window.Campaign || P.realm >= SKILL_UNLOCK_REALM ? (P.mp >= 30 ? "#4f7a7b" : "rgba(79,122,123,0.4)") : "rgba(90,85,75,0.4)";
  ctx.fillText(window.Campaign ? `L ${window.Campaign.skillName()} · ${P.skillCd > 0 ? P.skillCd.toFixed(1) + "秒" : "30灵力"}` : P.realm >= SKILL_UNLOCK_REALM ? "L 御剑诀（30灵力）" : "L 御剑诀（筑基解锁）", bx, H - 16);
  ctx.fillStyle = P.dashCd <= 0 ? "#5a554b" : "rgba(90,85,75,0.35)";
  ctx.fillText("K 疾遁", bx + 190, H - 16);
  const boss = enemies.find(e => e.type === "boss" && e.hp > 0);
  if (boss) {
    ctx.fillStyle = "rgba(242,236,223,0.92)"; ctx.fillRect(380, 12, 250, 48);
    ctx.textAlign = "center"; ctx.font = "16px KaiTi, serif"; ctx.fillStyle = "#a33c2f";
    ctx.fillText(boss.enraged ? "赤霄妖王 · 狂暴" : "赤霄妖王", 505, 32);
    ctx.fillStyle = "#d6cbbb"; ctx.fillRect(390, 42, 230, 6);
    ctx.fillStyle = "#a33c2f"; ctx.fillRect(390, 42, 230 * clamp(boss.hp / boss.hpMax, 0, 1), 6);
  }

  // 中央提示
  if (toastMsg) {
    const a = clamp(Math.min(toastMsg.t * 4, (toastMsg.life - toastMsg.t) * 2), 0, 1);
    ctx.globalAlpha = a;
    ctx.textAlign = "center";
    ctx.font = "700 30px KaiTi, serif";
    ctx.fillStyle = toastMsg.color;
    ctx.fillText(toastMsg.text, W / 2, 110);
    ctx.globalAlpha = 1;
  }
}

/* ---------- 主循环 ---------- */
let lastT = 0;
function loop(t) {
  const dt = Math.min((t - lastT) / 1000, 0.05);
  lastT = t;
  if (G.state === "play" && !paused) update(dt);
  if (G.state === "play" || G.state === "dead") draw();
  requestAnimationFrame(loop);
}

function togglePause() {
  paused = !paused;
  document.getElementById("pause").classList.toggle("hidden", !paused);
}

function startRun() {
  P = newPlayer();
  enemies = []; projectiles = []; drops = []; particles = []; floaters = [];
  G.state = "play"; G.wave = 0; G.stones = 0; G.kills = 0;
  G.waveRest = 0; G.hitstop = 0; G.shake = 0; G.flash = 0;
  paused = false;
  document.getElementById("start").classList.add("hidden");
  document.getElementById("dead").classList.add("hidden");
  document.getElementById("pause").classList.add("hidden");
  audio(); // 用户手势后初始化音频
  const inh = meta().deaths;
  if (inh > 0) toast(`前世传承：攻击 +${Math.min(inh * 2, 20)}%`, "#9a7b2d");
}

/* ---------- UI 绑定 ---------- */
document.getElementById("pick-male").onclick = e => {
  G.gender = "m";
  e.target.classList.add("active");
  document.getElementById("pick-female").classList.remove("active");
};
document.getElementById("pick-female").onclick = e => {
  G.gender = "f";
  e.target.classList.add("active");
  document.getElementById("pick-male").classList.remove("active");
};
document.getElementById("btn-start").onclick = startRun;
document.getElementById("btn-retry").onclick = startRun;

requestAnimationFrame(loop);
