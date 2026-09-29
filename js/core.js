/* ===== 九阴九阳 · 八荒问道 —— 基础工具 / 资源 / 音频 ===== */
"use strict";

const U = {
  rnd: Math.random,
  ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
  rf(a, b) { return a + Math.random() * (b - a); },
  pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
  chance(p) { return Math.random() < p; },
  clamp(v, a, b) { return v < a ? a : v > b ? b : v; },
  lerp(a, b, t) { return a + (b - a) * t; },
  dist(ax, ay, bx, by) { return Math.hypot(bx - ax, by - ay); },
  d2(ax, ay, bx, by) { const x = bx - ax, y = by - ay; return x * x + y * y; },
  ang(ax, ay, bx, by) { return Math.atan2(by - ay, bx - ax); },
  angDiff(a, b) { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; },
  shuffle(arr) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; },
  weighted(list, wKey = "w") {
    let tot = 0; for (const x of list) tot += x[wKey] || 0;
    let r = Math.random() * tot;
    for (const x of list) { r -= x[wKey] || 0; if (r <= 0) return x; }
    return list[list.length - 1];
  },
  fmt(n) {
    n = Math.floor(n);
    if (n >= 1e8) return (n / 1e8).toFixed(n >= 1e9 ? 0 : 1) + "亿";
    if (n >= 1e4) return (n / 1e4).toFixed(n >= 1e5 ? 0 : 1) + "万";
    return String(n);
  },
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
  // 可复现随机数（地图生成用）
  seeded(seed) {
    let s = seed >>> 0 || 1;
    return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  },
  hash2(x, y, s = 0) {
    let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0;
    h = (h ^ (h >>> 13)) * 1274126177 | 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  },
  uid() { return Math.random().toString(36).slice(2, 9); },
};

const CN_NUM = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];

/* ---------- 值噪声 ---------- */
function makeNoise(seed) {
  const rand = U.seeded(seed);
  const P = new Uint8Array(512), G = new Float32Array(256);
  for (let i = 0; i < 256; i++) { P[i] = i; G[i] = rand(); }
  for (let i = 255; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; }
  for (let i = 0; i < 256; i++) P[i + 256] = P[i];
  const sm = t => t * t * (3 - 2 * t);
  function n2(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const a = G[P[(xi & 255) + P[yi & 255]]], b = G[P[((xi + 1) & 255) + P[yi & 255]]];
    const c = G[P[(xi & 255) + P[(yi + 1) & 255]]], d = G[P[((xi + 1) & 255) + P[(yi + 1) & 255]]];
    const u = sm(xf), v = sm(yf);
    return U.lerp(U.lerp(a, b, u), U.lerp(c, d, u), v);
  }
  return function fbm(x, y, oct = 4) {
    let s = 0, a = 0.5, f = 1, tot = 0;
    for (let i = 0; i < oct; i++) { s += n2(x * f, y * f) * a; tot += a; a *= 0.5; f *= 2; }
    return s / tot;
  };
}

/* ---------- 存储 ---------- */
const Store = {
  ok: true,
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { this.ok = false; return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { this.ok = false; return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
};

/* ---------- 图片资源 ---------- */
const Assets = {
  list: {
    playerM: "assets/sprite_player_male.png",
    playerF: "assets/sprite_player_female.png",
    wolf: "assets/sprite_wolf.png",
    tiger: "assets/sprite_tiger.png",
    snake: "assets/sprite_snake.png",
    boss: "assets/sprite_boss.png",
    slash: "assets/fx_slash.png",
    ground: "assets/ground_tile.png",
    portraitM: "assets/portrait_male.png",
    portraitF: "assets/portrait_female.png",
  },
  // 源图有效区域（x, y, 宽, 高），用于裁切
  bounds: {
    playerM: [169, 71, 729, 1091], playerF: [201, 74, 704, 1095],
    wolf: [104, 184, 1054, 818], tiger: [69, 122, 1122, 928],
    snake: [132, 62, 1000, 1078], boss: [136, 97, 974, 1038],
  },
  img: {},
  cache: {},
  loaded: 0,
  total: 0,
  load(onDone) {
    const keys = Object.keys(this.list);
    this.total = keys.length;
    let left = keys.length;
    const done = () => { if (--left === 0) onDone && onDone(); };
    for (const k of keys) {
      const im = new Image();
      im.onload = () => { this.img[k] = im; this.loaded++; done(); };
      im.onerror = () => { this.loaded++; done(); };
      im.src = this.list[k];
    }
  },
  // 生成裁切 + 缩放 + 着色的离屏精灵
  sprite(key, h = 128, tint = null, tintA = 0.45) {
    const ck = key + "|" + h + "|" + tint + "|" + tintA;
    if (this.cache[ck]) return this.cache[ck];
    const im = this.img[key];
    if (!im) return null;
    const b = this.bounds[key] || [0, 0, im.width, im.height]; // x, y, w, h
    const sw = b[2], sh = b[3];
    const w = Math.max(1, Math.round(h * sw / sh));
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const g = c.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(im, b[0], b[1], sw, sh, 0, 0, w, h);
    if (tint) {
      g.globalCompositeOperation = "source-atop";
      g.globalAlpha = tintA;
      g.fillStyle = tint;
      g.fillRect(0, 0, w, h);
    }
    // 白色剪影版本用于受击闪烁
    this.cache[ck] = c;
    return c;
  },
  flash(key, h, tint, tintA) {
    const ck = "F|" + key + "|" + h + "|" + tint + "|" + tintA;
    if (this.cache[ck]) return this.cache[ck];
    const base = this.sprite(key, h, tint, tintA);
    if (!base) return null;
    const c = document.createElement("canvas");
    c.width = base.width; c.height = base.height;
    const g = c.getContext("2d");
    g.drawImage(base, 0, 0);
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    this.cache[ck] = c;
    return c;
  },
};

/* ---------- 音频：合成音效 + 程序化古风配乐 ---------- */
const SFX = {
  ac: null, master: null, sfxGain: null, musGain: null,
  vol: { master: 0.8, sfx: 0.8, music: 0.45 },
  muted: false,
  init() {
    if (this.ac) return;
    try {
      this.ac = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ac.createGain();
      this.sfxGain = this.ac.createGain();
      this.musGain = this.ac.createGain();
      this.sfxGain.connect(this.master);
      this.musGain.connect(this.master);
      this.master.connect(this.ac.destination);
      this.applyVol();
      this._noise = this.ac.createBuffer(1, 44100, 44100);
      const d = this._noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { this.ac = null; }
  },
  applyVol() {
    if (!this.ac) return;
    this.master.gain.value = this.muted ? 0 : this.vol.master;
    this.sfxGain.gain.value = this.vol.sfx;
    this.musGain.gain.value = this.vol.music;
  },
  resume() { this.init(); if (this.ac && this.ac.state === "suspended") this.ac.resume(); },
  _t: {},
  tone(freq, dur, type = "sine", vol = 0.1, slideTo = 0, delay = 0, dest) {
    const ac = this.ac; if (!ac) return;
    const t = ac.currentTime + delay;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest || this.sfxGain);
    o.start(t); o.stop(t + dur + 0.02);
  },
  noise(dur, vol = 0.1, ftype = "bandpass", f0 = 1000, f1 = 0, delay = 0, q = 1) {
    const ac = this.ac; if (!ac) return;
    const t = ac.currentTime + delay;
    const n = ac.createBufferSource(); n.buffer = this._noise;
    const f = ac.createBiquadFilter(); f.type = ftype; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ac.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f).connect(g).connect(this.sfxGain);
    n.start(t, Math.random() * 0.5); n.stop(t + dur + 0.02);
  },
  play(name, p = 1) {
    if (!this.ac || this.muted) return;
    // 同类音效节流
    const now = performance.now();
    const gap = { hit: 30, swing: 40, coin: 40, hurt: 80, shoot: 50, ehit: 60 }[name] || 0;
    if (gap && this._t[name] && now - this._t[name] < gap) return;
    this._t[name] = now;
    switch (name) {
      case "swing": this.noise(0.1, 0.13 * p, "bandpass", 800, 3200, 0, 1.2); break;
      case "heavy": this.noise(0.18, 0.2, "bandpass", 400, 2000, 0, 0.8); this.tone(90, 0.2, "sine", 0.15, 45); break;
      case "hit": this.tone(160 + Math.random() * 40, 0.09, "square", 0.08 * p, 50); this.noise(0.06, 0.1 * p, "highpass", 2000); break;
      case "crit": this.tone(220, 0.14, "square", 0.12, 60); this.noise(0.12, 0.16, "bandpass", 3000, 800, 0, 2); this.tone(1400, 0.08, "triangle", 0.05, 900); break;
      case "ehit": this.tone(120, 0.1, "square", 0.05, 60); break;
      case "hurt": this.tone(220, 0.2, "sawtooth", 0.12, 70); this.noise(0.12, 0.08, "lowpass", 1200); break;
      case "dash": this.noise(0.16, 0.1, "highpass", 1400, 4000); break;
      case "shoot": this.tone(700, 0.08, "triangle", 0.05, 300); break;
      case "fire": this.noise(0.35, 0.14, "lowpass", 600, 2000); this.tone(110, 0.3, "sawtooth", 0.05, 60); break;
      case "ice": this.tone(1800, 0.25, "sine", 0.06, 2600); this.tone(2400, 0.2, "triangle", 0.03, 1200, 0.05); this.noise(0.2, 0.06, "highpass", 5000); break;
      case "thunder": this.noise(0.6, 0.3, "lowpass", 3000, 100, 0, 0.5); this.tone(60, 0.5, "sawtooth", 0.1, 30); break;
      case "boom": this.noise(0.5, 0.3, "lowpass", 1200, 60, 0, 0.7); this.tone(70, 0.4, "sine", 0.25, 30); break;
      case "coin": this.tone(1320, 0.06, "square", 0.03); this.tone(1760, 0.08, "square", 0.03, 0, 0.05); break;
      case "pick": this.tone(880, 0.08, "sine", 0.05, 1400); break;
      case "level": [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.45, "triangle", 0.08, 0, i * 0.08)); break;
      case "break": [262, 330, 392, 523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.8, "sine", 0.08, 0, i * 0.07)); this.noise(1.2, 0.08, "bandpass", 400, 4000); break;
      case "fail": [392, 330, 262, 196].forEach((f, i) => this.tone(f, 0.4, "sawtooth", 0.06, 0, i * 0.12)); break;
      case "ui": this.tone(660, 0.05, "sine", 0.04); break;
      case "open": this.tone(520, 0.12, "triangle", 0.05, 780); break;
      case "ult": this.noise(0.9, 0.2, "bandpass", 300, 5000, 0, 0.6); this.tone(55, 1.0, "sawtooth", 0.12, 220); break;
      case "bell": [0, 0.02].forEach(d => this.tone(392, 2.2, "sine", 0.1, 0, d)); this.tone(784, 1.5, "sine", 0.04); this.tone(1176, 1.0, "sine", 0.02); break;
      case "kill": this.noise(0.25, 0.12, "lowpass", 900, 200); break;
      case "parry": this.tone(2200, 0.15, "square", 0.05, 1500); this.tone(3300, 0.1, "sine", 0.05); break;
      case "warn": this.tone(440, 0.12, "square", 0.04); this.tone(440, 0.12, "square", 0.04, 0, 0.16); break;
      case "step": this.noise(0.05, 0.03, "lowpass", 500); break;
    }
  },

  /* 程序化配乐：五声音阶的琴、箫与鼓 */
  music: null,
  playMusic(mode) {
    if (!this.ac) return;
    if (this.music && this.music.mode === mode) return;
    this.stopMusic();
    const m = { mode, timer: null, step: 0 };
    this.music = m;
    const scales = {
      world: [196, 220, 262, 294, 330, 392, 440, 523, 587, 659],
      battle: [147, 165, 196, 220, 247, 294, 330, 392, 440, 494],
      boss: [131, 147, 156, 196, 208, 262, 294, 311, 392, 415],
      title: [220, 247, 294, 330, 370, 440, 494, 587, 659, 740],
      sad: [174, 196, 220, 262, 294, 349, 392, 440, 523, 587],
    };
    const sc = scales[mode] || scales.world;
    const tempo = mode === "boss" ? 0.17 : mode === "battle" ? 0.2 : 0.42;
    let phrase = 4;
    const tick = () => {
      if (this.music !== m) return;
      const ac = this.ac, t = ac.currentTime + 0.05;
      const s = m.step++;
      const dest = this.musGain;
      if (mode === "battle" || mode === "boss") {
        // 战鼓
        if (s % 4 === 0 || (mode === "boss" && s % 8 === 6)) this._drum(t, 70, 0.35);
        if (s % 4 === 2) this._drum(t, 110, 0.15);
        if (s % 2 === 1) this._hat(t, 0.03);
        if (s % 2 === 0 && Math.random() < 0.7) {
          phrase = U.clamp(phrase + U.ri(-2, 2), 0, sc.length - 1);
          this._pluck(t, sc[phrase], 0.07, 0.5);
        }
        if (s % 16 === 0) this._pad(t, sc[0] / 2, tempo * 16, 0.05);
      } else {
        if (Math.random() < (mode === "title" ? 0.55 : 0.45)) {
          phrase = U.clamp(phrase + U.pick([-2, -1, -1, 1, 1, 2, 0]), 0, sc.length - 1);
          this._pluck(t, sc[phrase], 0.09, 2.2);
          if (Math.random() < 0.2) this._pluck(t + tempo * 0.5, sc[U.clamp(phrase + 2, 0, sc.length - 1)], 0.05, 1.8);
        }
        if (s % 16 === 0) this._pad(t, sc[0] / 2, tempo * 16, 0.04);
        if (s % 32 === 8 && Math.random() < 0.6) this._flute(t, sc[U.ri(4, 8)], tempo * 6);
      }
      m.timer = setTimeout(tick, tempo * 1000);
    };
    tick();
  },
  stopMusic() { if (this.music) { clearTimeout(this.music.timer); this.music = null; } },
  _pluck(t, f, v, dur) {
    const ac = this.ac, o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter();
    o.type = "triangle"; o2.type = "sine"; o.frequency.value = f; o2.frequency.value = f * 2.01;
    fl.type = "lowpass"; fl.frequency.setValueAtTime(f * 6, t); fl.frequency.exponentialRampToValueAtTime(f * 1.5, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const g2 = ac.createGain(); g2.gain.value = 0.3;
    o.connect(fl); o2.connect(g2).connect(fl); fl.connect(g).connect(this.musGain);
    o.start(t); o2.start(t); o.stop(t + dur); o2.stop(t + dur);
  },
  _pad(t, f, dur, v) {
    const ac = this.ac, o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dur * 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.musGain); o.start(t); o.stop(t + dur);
  },
  _flute(t, f, dur) {
    const ac = this.ac, o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
    o.type = "sine"; o.frequency.value = f; lfo.frequency.value = 5; lg.gain.value = f * 0.01;
    lfo.connect(lg).connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.035, t + 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.musGain); o.start(t); lfo.start(t); o.stop(t + dur); lfo.stop(t + dur);
  },
  _drum(t, f, v) {
    const ac = this.ac, o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(f * 2, t); o.frequency.exponentialRampToValueAtTime(f * 0.5, t + 0.25);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g).connect(this.musGain); o.start(t); o.stop(t + 0.32);
  },
  _hat(t, v) {
    const ac = this.ac, n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    n.buffer = this._noise; f.type = "highpass"; f.frequency.value = 6000;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    n.connect(f).connect(g).connect(this.musGain); n.start(t, Math.random()); n.stop(t + 0.06);
  },
};
