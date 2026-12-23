/* ===== 九阴九阳 · 八荒问道 —— 大地图 ===== */
"use strict";

const T = { GRASS: 0, FOREST: 1, HILL: 2, PEAK: 3, WATER: 4, SNOW: 6, SAND: 7, LAVA: 8, SWAMP: 9, CLOUD: 10, VOID: 11, ASH: 12, ICE: 13 };
const T_BLOCK = new Set([T.PEAK, T.WATER, T.LAVA, T.VOID]);
const T_COLOR = {
  0: [220, 216, 186], 1: [178, 190, 152], 2: [204, 196, 172], 3: [150, 146, 134], 4: [176, 198, 196],
  6: [240, 241, 238], 7: [229, 211, 168], 8: [206, 104, 70], 9: [182, 190, 150], 10: [236, 233, 243],
  11: [196, 198, 218], 12: [196, 184, 172], 13: [214, 230, 238],
};
const T_NAME = { 0: "原野", 1: "山林", 2: "丘陵", 3: "高山", 4: "水泽", 6: "雪原", 7: "黄沙", 8: "熔岩", 9: "沼泽", 10: "云海", 11: "虚空", 12: "焦土", 13: "冰湖" };

const World = {
  W: 140, H: 90, TS: 48,
  grid: null, reg: null, road: null,
  base: null, fog: null, lock: null, paper: null,
  stamps: {},
  cam: { x: 0, y: 0, zoom: 1, tx: 0, ty: 0 },
  path: [], stepT: 0, moving: false, walkAnim: 0,
  hover: null, drag: null,
  pendingTarget: null,

  /* ---------- 地图生成 ---------- */
  gen(seed) {
    const { W, H } = this;
    const n1 = makeNoise(seed), n2 = makeNoise(seed + 7), n3 = makeNoise(seed + 13), n4 = makeNoise(seed + 29);
    const grid = new Uint8Array(W * H), reg = new Uint8Array(W * H), road = new Uint8Array(W * H);
    const border = new Float32Array(W * H), hs = new Float32Array(W * H), ms = new Float32Array(W * H);
    let hmin = 1, hmax = 0, mmin = 1, mmax = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const wx = x + (n2(x * 0.05, y * 0.05) - 0.5) * 18, wy = y + (n3(x * 0.05, y * 0.05) - 0.5) * 18;
      let b1 = 1e9, b2 = 1e9, r1 = 0;
      for (const r of D.REGIONS) {
        const d = Math.hypot(wx - r.center[0], (wy - r.center[1]) * 1.15);
        if (d < b1) { b2 = b1; b1 = d; r1 = r.id; } else if (d < b2) b2 = d;
      }
      reg[i] = r1; border[i] = b2 - b1;
      const h = n1(x * 0.07, y * 0.07, 5); hs[i] = h;
      const m = n4(x * 0.09 + 50, y * 0.09, 3); ms[i] = m;
      if (h < hmin) hmin = h; if (h > hmax) hmax = h; if (m < mmin) mmin = m; if (m > mmax) mmax = m;
    }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const h = (hs[i] - hmin) / (hmax - hmin), m = (ms[i] - mmin) / (mmax - mmin);
      const bio = D.REGIONS[reg[i]].biome;
      let t = T.GRASS;
      if (bio === "plain") t = h < 0.24 ? T.WATER : h > 0.8 ? T.PEAK : h > 0.68 ? T.HILL : m > 0.58 ? T.FOREST : T.GRASS;
      else if (bio === "jungle") t = h < 0.22 ? T.WATER : h < 0.34 ? T.SWAMP : h > 0.8 ? T.PEAK : h > 0.7 ? T.HILL : m > 0.42 ? T.FOREST : T.GRASS;
      else if (bio === "volcano") t = h > 0.84 ? T.LAVA : h > 0.72 ? T.PEAK : h > 0.62 ? T.HILL : h < 0.2 ? T.LAVA : m > 0.6 ? T.ASH : m < 0.3 ? T.SAND : T.ASH;
      else if (bio === "snow") t = h < 0.18 ? T.WATER : h < 0.3 ? T.ICE : h > 0.8 ? T.PEAK : h > 0.66 ? T.HILL : m > 0.6 ? T.FOREST : T.SNOW;
      else if (bio === "desert") t = h < 0.16 ? T.WATER : h > 0.82 ? T.PEAK : h > 0.7 ? T.HILL : T.SAND;
      else if (bio === "heaven") t = h < 0.3 ? T.VOID : h > 0.82 ? T.PEAK : m > 0.64 ? T.FOREST : T.CLOUD;
      // 地域交界处为连绵山脉
      if (border[i] < 2.6) t = D.REGIONS[reg[i]].biome === "heaven" ? T.VOID : T.PEAK;
      else if (border[i] < 4.2 && t !== T.WATER) t = T.HILL;
      // 四海
      const e = Math.min(x, y, W - 1 - x, H - 1 - y) + (n2(x * 0.15, y * 0.15) - 0.5) * 6;
      if (e < 2.5) t = T.WATER;
      grid[i] = t;
    }
    this.grid = grid; this.reg = reg; this.road = road;
    // 地点周围清理
    for (const p of D.POIS) {
      const [px, py] = p.pos;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const i = this.idx(px + dx, py + dy);
        reg[i] = p.r;
        if (T_BLOCK.has(grid[i]) || grid[i] === T.HILL) grid[i] = this.groundOf(p.r);
      }
    }
    // 道路：区域内所有地点连到主城，主城依次相连
    const cities = D.REGIONS.map(r => D.POIS.find(p => p.r === r.id && p.type === "city"));
    for (const p of D.POIS) { const c = cities[p.r]; if (p !== c) this.carveRoad(p.pos, c.pos); }
    for (let r = 0; r < cities.length - 1; r++) this.carveRoad(cities[r].pos, cities[r + 1].pos);
  },
  groundOf(r) { return { plain: T.GRASS, jungle: T.GRASS, volcano: T.ASH, snow: T.SNOW, desert: T.SAND, heaven: T.CLOUD }[D.REGIONS[r].biome]; },
  idx(x, y) { return U.clamp(y, 0, this.H - 1) * this.W + U.clamp(x, 0, this.W - 1); },
  inb(x, y) { return x >= 0 && y >= 0 && x < this.W && y < this.H; },
  terrain(x, y) { return this.grid[this.idx(x, y)]; },
  regionAt(x, y) { return this.reg[this.idx(x, y)]; },
  passable(x, y) {
    if (!this.inb(x, y)) return false;
    const i = this.idx(x, y);
    return !!this.road[i] || !T_BLOCK.has(this.grid[i]);
  },
  unlocked(r) { return S && M.realmOf(S.hero.L) >= D.REGIONS[r].realm; },
  carveRoad(a, b) {
    const cost = (x, y) => {
      const i = this.idx(x, y), t = this.grid[i];
      if (this.road[i]) return 0.6;
      return { 0: 1, 1: 2, 2: 3, 3: 22, 4: 14, 6: 1.2, 7: 1.2, 8: 26, 9: 2, 10: 1, 11: 30, 12: 1.2, 13: 1.5 }[t] || 1;
    };
    const p = this.astar(a[0], a[1], b[0], b[1], cost, 60000);
    this.road[this.idx(a[0], a[1])] = 1;
    if (!p) return;
    let px = a[0], py = a[1];
    for (const [x, y] of p) {
      // 斜向步进补一格，保证道路四连通
      if (x !== px && y !== py) this.road[this.idx(x, py)] = 1;
      this.road[this.idx(x, y)] = 1;
      px = x; py = y;
    }
  },

  /* ---------- A* 寻路 ---------- */
  astar(sx, sy, tx, ty, costFn, limit = 20000) {
    const W = this.W, H = this.H;
    const start = sy * W + sx, goal = ty * W + tx;
    const g = new Float32Array(W * H).fill(1e9), from = new Int32Array(W * H).fill(-1), closed = new Uint8Array(W * H);
    const heap = []; // [f, i]
    const push = (f, i) => { heap.push([f, i]); let c = heap.length - 1; while (c > 0) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let c = 0; for (;;) { const l = c * 2 + 1, r = l + 1; let m = c; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === c) break; [heap[m], heap[c]] = [heap[c], heap[m]]; c = m; } } return top; };
    g[start] = 0; push(0, start);
    const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
    let n = 0;
    while (heap.length && n++ < limit) {
      const [, cur] = pop();
      if (cur === goal) break;
      if (closed[cur]) continue;
      closed[cur] = 1;
      const cx = cur % W, cy = (cur / W) | 0;
      for (const [dx, dy, dc] of dirs) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const c = costFn(nx, ny);
        if (c === Infinity) continue;
        if (dx && dy && (costFn(cx + dx, cy) === Infinity || costFn(cx, cy + dy) === Infinity)) continue;
        const ni = ny * W + nx, ng = g[cur] + c * dc;
        if (ng < g[ni]) { g[ni] = ng; from[ni] = cur; push(ng + Math.hypot(tx - nx, ty - ny) * 0.9, ni); }
      }
    }
    if (from[goal] === -1 && start !== goal) return null;
    const out = []; let c = goal;
    while (c !== start && c !== -1) { out.push([c % W, (c / W) | 0]); c = from[c]; }
    return out.reverse();
  },
  findPath(tx, ty) {
    const h = S.world;
    const cost = (x, y) => {
      if (!this.passable(x, y)) return Infinity;
      if (!this.unlocked(this.regionAt(x, y))) return Infinity;
      return this.road[this.idx(x, y)] ? 0.7 : 1;
    };
    if (cost(tx, ty) === Infinity) return null;
    return this.astar(h.x, h.y, tx, ty, cost, 40000);
  },

  /* ---------- 渲染资源 ---------- */
  buildTextures() {
    const { W, H } = this, B = 6;
    const c = document.createElement("canvas"); c.width = W * B; c.height = H * B;
    const g = c.getContext("2d");
    const img = g.createImageData(c.width, c.height), d = img.data;
    const nz = makeNoise(S.seed + 99);
    const col = new Float32Array(W * H * 4);
    for (let i = 0; i < W * H; i++) {
      const t = this.grid[i];
      let cc = T_COLOR[t] || T_COLOR[0];
      const r = D.REGIONS[this.reg[i]];
      if (t === T.GRASS && r.biome === "jungle") cc = [205, 212, 170];
      if (t === T.FOREST && r.biome === "jungle") cc = [160, 180, 132];
      if (t === T.FOREST && r.biome === "snow") cc = [206, 216, 214];
      if (t === T.HILL && r.biome === "snow") cc = [226, 230, 232];
      if (t === T.HILL && r.biome === "volcano") cc = [196, 170, 150];
      if (t === T.HILL && r.biome === "desert") cc = [214, 190, 150];
      if (t === T.HILL && r.biome === "heaven") cc = [214, 210, 226];
      col[i * 4] = cc[0]; col[i * 4 + 1] = cc[1]; col[i * 4 + 2] = cc[2]; col[i * 4 + 3] = (t === T.WATER || t === T.VOID || t === T.LAVA) ? 1 : 0;
    }
    const wx = makeNoise(S.seed + 131), wy = makeNoise(S.seed + 137);
    for (let py = 0; py < c.height; py++) for (let px = 0; px < c.width; px++) {
      // 域扭曲：让水岸、岩浆边缘不再贴合方格
      const fx = px / B - 0.5 + (wx(px * 0.035, py * 0.035, 2) - 0.5) * 1.8;
      const fy = py / B - 0.5 + (wy(px * 0.035, py * 0.035, 2) - 0.5) * 1.8;
      const x0 = U.clamp(Math.floor(fx), 0, W - 1), y0 = U.clamp(Math.floor(fy), 0, H - 1);
      const x1 = Math.min(W - 1, x0 + 1), y1 = Math.min(H - 1, y0 + 1);
      const tx = U.clamp(fx - x0, 0, 1), ty = U.clamp(fy - y0, 0, 1);
      const i00 = (y0 * W + x0) * 4, i10 = (y0 * W + x1) * 4, i01 = (y1 * W + x0) * 4, i11 = (y1 * W + x1) * 4;
      const n = (nz(px * 0.05, py * 0.05, 3) - 0.5) * 26 + (Math.random() - 0.5) * 6;
      const o = (py * c.width + px) * 4;
      let wet = 0;
      for (let k = 0; k < 4; k++) {
        const a = col[i00 + k] + (col[i10 + k] - col[i00 + k]) * tx;
        const b = col[i01 + k] + (col[i11 + k] - col[i01 + k]) * tx;
        const v = a + (b - a) * ty;
        if (k < 3) d[o + k] = U.clamp(v + n, 0, 255); else wet = v;
      }
      // 水岸墨线
      if (wet > 0.35 && wet < 0.62) { const k = 1 - Math.abs(wet - 0.48) * 7; for (let j = 0; j < 3; j++) d[o + j] *= 1 - 0.28 * Math.max(0, k); }
      d[o + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    this.base = c;
    this.buildFog();
    this.buildLock();
    // 纸纹
    const p = document.createElement("canvas"); p.width = p.height = 256;
    const pg = p.getContext("2d"), pd = pg.createImageData(256, 256);
    for (let i = 0; i < pd.data.length; i += 4) { const v = Math.random() * 40; pd.data[i] = pd.data[i + 1] = pd.data[i + 2] = 60; pd.data[i + 3] = v * 0.35; }
    pg.putImageData(pd, 0, 0);
    this.paper = p;
    this.buildStamps();
  },
  buildFog() {
    const { W, H } = this;
    const c = this.fog || document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d"), img = g.createImageData(W, H);
    const ex = S.world.explored;
    for (let i = 0; i < W * H; i++) {
      const o = i * 4, e = ex[i] === "1";
      img.data[o] = 234; img.data[o + 1] = 227; img.data[o + 2] = 210;
      img.data[o + 3] = e ? 0 : 245;
    }
    g.putImageData(img, 0, 0);
    this.fog = c;
  },
  buildLock() {
    const { W, H } = this;
    const c = this.lock || document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d"), img = g.createImageData(W, H);
    for (let i = 0; i < W * H; i++) {
      const o = i * 4, lk = !this.unlocked(this.reg[i]);
      img.data[o] = 40; img.data[o + 1] = 34; img.data[o + 2] = 44; img.data[o + 3] = lk ? 95 : 0;
    }
    g.putImageData(img, 0, 0);
    this.lock = c;
    this.lockState = D.REGIONS.map(r => this.unlocked(r.id)).join();
  },
  reveal(cx, cy, rad = 5) {
    const ex = S.world.explored.split("");
    let changed = false;
    for (let y = cy - rad; y <= cy + rad; y++) for (let x = cx - rad; x <= cx + rad; x++) {
      if (!this.inb(x, y)) continue;
      if ((x - cx) ** 2 + (y - cy) ** 2 > rad * rad) continue;
      const i = y * this.W + x;
      if (ex[i] !== "1") { ex[i] = "1"; changed = true; }
    }
    if (changed) { S.world.explored = ex.join(""); this.buildFog(); }
  },
  isExplored(x, y) { return S.world.explored[this.idx(x, y)] === "1"; },

  buildStamps() {
    const mk = (w, h, fn) => { const c = document.createElement("canvas"); c.width = w; c.height = h; fn(c.getContext("2d"), w, h); return c; };
    const ink = "rgba(40,38,34,";
    const mountain = (g, w, h, dark, cap, seed) => {
      const rnd = U.seeded(seed);
      const peaks = 1 + Math.floor(rnd() * 2);
      for (let p = 0; p < peaks; p++) {
        const cx = w * (0.3 + rnd() * 0.4), top = h * (0.08 + rnd() * 0.2), bw = w * (0.35 + rnd() * 0.2);
        const grad = g.createLinearGradient(0, top, 0, h);
        grad.addColorStop(0, `rgba(${dark[0]},${dark[1]},${dark[2]},0.85)`);
        grad.addColorStop(0.55, `rgba(${dark[0]},${dark[1]},${dark[2]},0.35)`);
        grad.addColorStop(1, `rgba(${dark[0]},${dark[1]},${dark[2]},0)`);
        g.fillStyle = grad;
        g.beginPath(); g.moveTo(cx - bw, h);
        g.quadraticCurveTo(cx - bw * 0.45, top + h * 0.25, cx, top);
        g.quadraticCurveTo(cx + bw * 0.4, top + h * 0.3, cx + bw, h);
        g.closePath(); g.fill();
        g.strokeStyle = ink + "0.7)"; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(cx - bw * 0.8, h * 0.9); g.quadraticCurveTo(cx - bw * 0.4, top + h * 0.25, cx, top); g.quadraticCurveTo(cx + bw * 0.3, top + h * 0.35, cx + bw * 0.7, h * 0.8); g.stroke();
        // 皴法
        g.lineWidth = 1; g.strokeStyle = ink + "0.35)";
        for (let k = 0; k < 4; k++) { const sx = cx + (rnd() - 0.5) * bw * 0.8, sy = top + h * (0.25 + rnd() * 0.4); g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + (rnd() - 0.5) * 10, sy + 10 + rnd() * 12); g.stroke(); }
        if (cap) {
          g.fillStyle = cap; g.beginPath(); g.moveTo(cx, top); g.lineTo(cx - bw * 0.22, top + h * 0.2); g.lineTo(cx - bw * 0.05, top + h * 0.15); g.lineTo(cx + bw * 0.08, top + h * 0.22); g.lineTo(cx + bw * 0.2, top + h * 0.16); g.closePath(); g.fill();
        }
      }
    };
    const tree = (g, w, h, color, seed, pine) => {
      const rnd = U.seeded(seed);
      const n = 2 + Math.floor(rnd() * 3);
      for (let k = 0; k < n; k++) {
        const x = w * (0.2 + rnd() * 0.6), y = h * (0.45 + rnd() * 0.4), s = 7 + rnd() * 7;
        g.strokeStyle = ink + "0.6)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - s * 1.2); g.stroke();
        if (pine) {
          g.fillStyle = color;
          for (let j = 0; j < 3; j++) { const yy = y - s * 0.6 - j * s * 0.5, ww = s * (1 - j * 0.25); g.beginPath(); g.moveTo(x - ww, yy); g.lineTo(x, yy - s * 0.8); g.lineTo(x + ww, yy); g.closePath(); g.fill(); }
        } else {
          g.fillStyle = color;
          for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(x + (rnd() - 0.5) * s, y - s * 1.3 + (rnd() - 0.5) * s * 0.8, s * (0.45 + rnd() * 0.3), 0, 7); g.fill(); }
        }
      }
    };
    const S_ = this.stamps;
    S_.mtn = [0, 1, 2, 3].map(i => mk(96, 72, (g, w, h) => mountain(g, w, h, [70, 76, 70], null, 11 + i)));
    S_.peak = [0, 1, 2, 3].map(i => mk(120, 110, (g, w, h) => mountain(g, w, h, [38, 40, 38], null, 31 + i)));
    S_.snowmtn = [0, 1, 2].map(i => mk(96, 72, (g, w, h) => mountain(g, w, h, [110, 130, 140], "rgba(255,255,255,0.95)", 51 + i)));
    S_.snowpeak = [0, 1, 2].map(i => mk(120, 110, (g, w, h) => mountain(g, w, h, [70, 90, 104], "rgba(255,255,255,0.95)", 61 + i)));
    S_.firemtn = [0, 1, 2].map(i => mk(96, 72, (g, w, h) => mountain(g, w, h, [96, 60, 44], null, 71 + i)));
    S_.firepeak = [0, 1, 2].map(i => mk(120, 110, (g, w, h) => { mountain(g, w, h, [60, 30, 24], "rgba(230,90,40,0.9)", 81 + i); }));
    S_.sandmtn = [0, 1, 2].map(i => mk(96, 72, (g, w, h) => mountain(g, w, h, [150, 110, 70], null, 91 + i)));
    S_.skymtn = [0, 1, 2].map(i => mk(120, 110, (g, w, h) => mountain(g, w, h, [80, 70, 110], "rgba(255,240,200,0.7)", 101 + i)));
    S_.tree = [0, 1, 2, 3].map(i => mk(56, 56, (g, w, h) => tree(g, w, h, "rgba(52,74,52,0.62)", 121 + i)));
    S_.jungle = [0, 1, 2].map(i => mk(64, 64, (g, w, h) => tree(g, w, h, "rgba(38,76,40,0.7)", 131 + i)));
    S_.pine = [0, 1, 2].map(i => mk(56, 56, (g, w, h) => tree(g, w, h, "rgba(50,70,70,0.65)", 141 + i, true)));
    S_.deadtree = [0, 1].map(i => mk(56, 56, (g, w, h) => tree(g, w, h, "rgba(60,40,36,0.5)", 151 + i, true)));
    S_.skytree = [0, 1].map(i => mk(56, 56, (g, w, h) => tree(g, w, h, "rgba(150,110,170,0.55)", 161 + i)));
    S_.grass = [0, 1, 2].map(i => mk(40, 30, (g, w, h) => { const r = U.seeded(171 + i); g.strokeStyle = ink + "0.35)"; g.lineWidth = 1; for (let k = 0; k < 5; k++) { const x = 6 + r() * 28, y = 24; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y - 8, x + (r() - 0.5) * 8, y - 12 - r() * 6); g.stroke(); } }));
    S_.wave = [0, 1].map(i => mk(44, 20, (g, w, h) => { g.strokeStyle = "rgba(60,90,96,0.35)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(4, 12); g.quadraticCurveTo(12, 4 + i * 2, 20, 12); g.quadraticCurveTo(28, 18, 38, 10); g.stroke(); }));
    S_.cloud = [0, 1, 2].map(i => mk(80, 40, (g, w, h) => { const r = U.seeded(181 + i); g.fillStyle = "rgba(255,255,255,0.8)"; g.strokeStyle = "rgba(120,110,150,0.45)"; g.lineWidth = 1.2; for (let k = 0; k < 4; k++) { const x = 16 + k * 14 + r() * 6, y = 22 + (r() - 0.5) * 8, rr = 9 + r() * 6; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); g.stroke(); } }));
    S_.dune = [0, 1].map(i => mk(60, 24, (g, w, h) => { g.strokeStyle = "rgba(140,100,60,0.35)"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(2, 18); g.quadraticCurveTo(24, 2 + i * 4, 58, 16); g.stroke(); }));
    S_.lava = [0, 1].map(i => mk(44, 30, (g, w, h) => { g.strokeStyle = "rgba(255,150,60,0.55)"; g.lineWidth = 2; g.beginPath(); g.moveTo(4, 16); g.lineTo(14, 10 + i * 4); g.lineTo(24, 18); g.lineTo(38, 12); g.stroke(); }));
    S_.reed = [0, 1].map(i => mk(40, 34, (g, w, h) => { g.strokeStyle = "rgba(70,90,60,0.5)"; g.lineWidth = 1; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(6 + k * 5, 30); g.lineTo(4 + k * 5 + i * 3, 8 + (k % 3) * 4); g.stroke(); } }));
  },
  stampFor(x, y) {
    const t = this.grid[this.idx(x, y)], bio = D.REGIONS[this.reg[this.idx(x, y)]].biome;
    const hv = U.hash2(x, y, S.seed);
    const S_ = this.stamps, pk = (arr) => arr[Math.floor(hv * 997) % arr.length];
    if (t === T.PEAK) return bio === "snow" ? pk(S_.snowpeak) : bio === "volcano" ? pk(S_.firepeak) : bio === "heaven" ? pk(S_.skymtn) : bio === "desert" ? pk(S_.firemtn) : pk(S_.peak);
    if (t === T.HILL) { if (hv > 0.55) return null; return bio === "snow" ? pk(S_.snowmtn) : bio === "volcano" ? pk(S_.firemtn) : bio === "desert" ? pk(S_.sandmtn) : bio === "heaven" ? pk(S_.skymtn) : pk(S_.mtn); }
    if (t === T.FOREST) return bio === "snow" ? pk(S_.pine) : bio === "jungle" ? pk(S_.jungle) : bio === "heaven" ? pk(S_.skytree) : bio === "volcano" ? pk(S_.deadtree) : pk(S_.tree);
    if (t === T.WATER) return hv < 0.18 ? pk(S_.wave) : null;
    if (t === T.CLOUD) return hv < 0.12 ? pk(S_.cloud) : null;
    if (t === T.VOID) return hv < 0.3 ? pk(S_.cloud) : null;
    if (t === T.SAND) return hv < 0.14 ? pk(S_.dune) : null;
    if (t === T.LAVA) return hv < 0.4 ? pk(S_.lava) : null;
    if (t === T.SWAMP) return hv < 0.5 ? pk(S_.reed) : null;
    if (t === T.GRASS) return hv < 0.1 ? pk(S_.grass) : hv < 0.14 && bio !== "desert" ? pk(S_.tree) : null;
    if (t === T.ASH) return hv < 0.08 ? pk(S_.deadtree) : null;
    if (t === T.SNOW) return hv < 0.06 ? pk(S_.pine) : null;
    return null;
  },

  /* ---------- 相机 ---------- */
  centerOn(x, y, instant) {
    this.cam.tx = (x + 0.5) * this.TS; this.cam.ty = (y + 0.5) * this.TS;
    if (instant) { this.cam.x = this.cam.tx; this.cam.y = this.cam.ty; }
  },
  screenToTile(sx, sy, w, h) {
    const z = this.cam.zoom;
    const wx = (sx - w / 2) / z + this.cam.x, wy = (sy - h / 2) / z + this.cam.y;
    return [Math.floor(wx / this.TS), Math.floor(wy / this.TS), wx, wy];
  },

  /* ---------- 更新 ---------- */
  heroPx: 0, heroPy: 0,
  update(dt) {
    const c = this.cam;
    if (this.lockState !== D.REGIONS.map(r => this.unlocked(r.id)).join()) this.buildLock();
    if (!this.drag || !this.drag.moved) {
      c.x += (c.tx - c.x) * Math.min(1, dt * 6);
      c.y += (c.ty - c.y) * Math.min(1, dt * 6);
    }
    const w = S.world;
    // 平滑移动
    const tx = (w.x + 0.5) * this.TS, ty = (w.y + 0.5) * this.TS;
    if (!this.heroPx) { this.heroPx = tx; this.heroPy = ty; }
    const sp = this.TS * 7 * dt;
    const dx = tx - this.heroPx, dy = ty - this.heroPy, dd = Math.hypot(dx, dy);
    if (dd <= sp) { this.heroPx = tx; this.heroPy = ty; } else { this.heroPx += dx / dd * sp; this.heroPy += dy / dd * sp; }
    if (this.path.length && Game.canAct()) {
      this.stepT -= dt;
      if (this.stepT <= 0 && dd < this.TS * 0.3) {
        this.stepT = 0.13;
        const [nx, ny] = this.path.shift();
        if (!this.passable(nx, ny) || !this.unlocked(this.regionAt(nx, ny))) { this.path = []; return; }
        w.facing = nx < w.x ? -1 : nx > w.x ? 1 : w.facing;
        w.x = nx; w.y = ny;
        this.walkAnim += 1;
        if (this.walkAnim % 2 === 0) SFX.play("step");
        this.reveal(nx, ny, 5);
        if (!this.drag) this.centerOn(nx, ny);
        const stop = Game.onStep(nx, ny, this.path.length === 0);
        if (stop) this.path = [];
        if (!this.path.length && this.pendingTarget) {
          const t = this.pendingTarget; this.pendingTarget = null;
          if (t.x === w.x && t.y === w.y || Math.abs(t.x - w.x) <= 1 && Math.abs(t.y - w.y) <= 1) Game.onArrive(t);
        }
      }
    }
    this.moving = this.path.length > 0;
  },

  /* ---------- 绘制 ---------- */
  render(g, w, h, time) {
    const c = this.cam, z = c.zoom, TS = this.TS;
    g.fillStyle = "#e6dfcb"; g.fillRect(0, 0, w, h);
    g.save();
    g.translate(w / 2, h / 2); g.scale(z, z); g.translate(-c.x, -c.y);
    const vx0 = c.x - w / 2 / z, vy0 = c.y - h / 2 / z, vx1 = c.x + w / 2 / z, vy1 = c.y + h / 2 / z;
    // 底色
    g.imageSmoothingEnabled = true;
    const B = this.base.width / this.W;
    g.drawImage(this.base, 0, 0, this.base.width, this.base.height, 0, 0, this.W * TS, this.H * TS);
    const tx0 = Math.max(0, Math.floor(vx0 / TS) - 2), ty0 = Math.max(0, Math.floor(vy0 / TS) - 2);
    const tx1 = Math.min(this.W - 1, Math.ceil(vx1 / TS) + 2), ty1 = Math.min(this.H - 1, Math.ceil(vy1 / TS) + 3);
    // 道路
    g.strokeStyle = "rgba(122,92,58,0.55)"; g.lineWidth = 3.2; g.setLineDash([7, 6]); g.lineCap = "round";
    g.beginPath();
    for (let y = ty0; y <= ty1; y++) for (let x = tx0; x <= tx1; x++) {
      if (!this.road[y * this.W + x]) continue;
      const px = (x + 0.5) * TS, py = (y + 0.5) * TS;
      for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (!this.inb(nx, ny) || !this.road[ny * this.W + nx]) continue;
        if (dx && dy && (this.road[y * this.W + nx] || this.road[ny * this.W + x])) continue;
        g.moveTo(px, py); g.lineTo((nx + 0.5) * TS, (ny + 0.5) * TS);
      }
    }
    g.stroke(); g.setLineDash([]);
    // 桥
    for (let y = ty0; y <= ty1; y++) for (let x = tx0; x <= tx1; x++) {
      const i = y * this.W + x;
      if (this.road[i] && (this.grid[i] === T.WATER || this.grid[i] === T.LAVA || this.grid[i] === T.VOID)) {
        g.fillStyle = this.grid[i] === T.VOID ? "rgba(180,160,120,0.8)" : "rgba(120,86,52,0.75)";
        g.fillRect(x * TS + 6, y * TS + 14, TS - 12, TS - 28);
        g.strokeStyle = "rgba(60,40,20,0.6)"; g.lineWidth = 1; g.strokeRect(x * TS + 6, y * TS + 14, TS - 12, TS - 28);
      }
    }
    // 地貌装饰（按行绘制，保持遮挡顺序）
    for (let y = ty0; y <= ty1; y++) for (let x = tx0; x <= tx1; x++) {
      if (this.road[y * this.W + x]) continue;
      const st = this.stampFor(x, y);
      if (!st) continue;
      const hv = U.hash2(x, y, 7);
      const px = (x + 0.5) * TS + (hv - 0.5) * 14 - st.width / 2, py = (y + 1) * TS - st.height + (hv - 0.5) * 8;
      g.drawImage(st, px, py);
    }
    // 锁定地域
    g.imageSmoothingEnabled = true;
    g.drawImage(this.lock, 0, 0, this.W, this.H, 0, 0, this.W * TS, this.H * TS);
    this.drawEntities(g, time, vx0, vy0, vx1, vy1);
    // 迷雾
    g.drawImage(this.fog, 0, 0, this.W, this.H, -TS * 0.5, -TS * 0.5, this.W * TS, this.H * TS);
    // 地域名
    g.textAlign = "center"; g.textBaseline = "middle";
    for (const r of D.REGIONS) {
      const px = r.center[0] * TS, py = (r.center[1] - 9) * TS;
      if (px < vx0 - 600 || px > vx1 + 600 || py < vy0 - 300 || py > vy1 + 300) continue;
      const lk = !this.unlocked(r.id);
      g.font = `${z < 0.6 ? 64 : 42}px ${UI.fontBrush}`;
      g.fillStyle = lk ? "rgba(90,30,30,0.45)" : "rgba(40,36,30,0.18)";
      g.fillText(r.name, px, py);
      if (lk) {
        g.font = `22px ${UI.fontSerif}`; g.fillStyle = "rgba(120,30,30,0.6)";
        g.fillText(`【封】需 ${D.REALMS[r.realm].name} 境界方可踏足`, px, py + 46);
      }
    }
    g.restore();
    // 纸纹
    if (this.paper) { g.globalAlpha = 0.5; g.fillStyle = g.createPattern(this.paper, "repeat"); g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
    // 暗角
    const vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
    vg.addColorStop(0, "rgba(60,40,20,0)"); vg.addColorStop(1, "rgba(60,40,20,0.28)");
    g.fillStyle = vg; g.fillRect(0, 0, w, h);
  },

  drawEntities(g, time, vx0, vy0, vx1, vy1) {
    const TS = this.TS, w = S.world;
    const inView = (x, y) => x * TS > vx0 - 100 && x * TS < vx1 + 100 && y * TS > vy0 - 100 && y * TS < vy1 + 100;
    // 路径
    if (this.path.length) {
      g.strokeStyle = "rgba(176,48,42,0.7)"; g.lineWidth = 3; g.setLineDash([2, 8]); g.lineCap = "round";
      g.beginPath(); g.moveTo(this.heroPx, this.heroPy);
      for (const [x, y] of this.path) g.lineTo((x + 0.5) * TS, (y + 0.5) * TS);
      g.stroke(); g.setLineDash([]);
      const [ex, ey] = this.path[this.path.length - 1];
      g.strokeStyle = "rgba(176,48,42,0.8)"; g.lineWidth = 2;
      g.beginPath(); g.arc((ex + 0.5) * TS, (ey + 0.5) * TS, 10 + Math.sin(time * 6) * 2, 0, 7); g.stroke();
    }
    // 悬停格
    if (this.hover && this.inb(this.hover[0], this.hover[1])) {
      const [hx, hy] = this.hover;
      g.strokeStyle = this.passable(hx, hy) && this.unlocked(this.regionAt(hx, hy)) ? "rgba(47,107,94,0.7)" : "rgba(176,48,42,0.6)";
      g.lineWidth = 2; g.strokeRect(hx * TS + 3, hy * TS + 3, TS - 6, TS - 6);
    }
    const objs = [];
    // 固定地点
    for (const p of D.POIS) {
      if (!inView(p.pos[0], p.pos[1])) continue;
      objs.push({ y: p.pos[1], draw: () => this.drawPoi(g, p, time) });
    }
    // 动态奇遇
    for (const e of w.dyn) {
      if (!inView(e.x, e.y) || !this.isExplored(e.x, e.y)) continue;
      objs.push({ y: e.y, draw: () => this.drawDyn(g, e, time) });
    }
    // 妖兽
    for (const m of w.mobs) {
      if (!inView(m.x, m.y) || !this.isExplored(m.x, m.y)) continue;
      objs.push({ y: m.y + 0.1, draw: () => this.drawMob(g, m, time) });
    }
    // NPC
    for (const n of S.npcs) {
      if (n.dead || !inView(n.x, n.y) || !this.isExplored(n.x, n.y)) continue;
      objs.push({ y: n.y + 0.2, draw: () => this.drawNpc(g, n, time) });
    }
    objs.push({ y: this.heroPy / TS - 0.5 + 0.3, draw: () => this.drawHero(g, time) });
    objs.sort((a, b) => a.y - b.y);
    for (const o of objs) o.draw();
    // 任务指引
    const tgt = Quest.target();
    if (tgt) {
      const px = (tgt[0] + 0.5) * TS, py = (tgt[1] + 0.5) * TS;
      g.strokeStyle = "rgba(201,129,42,0.9)"; g.lineWidth = 2.5;
      g.beginPath(); g.arc(px, py, 30 + Math.sin(time * 3) * 4, 0, 7); g.stroke();
    }
  },
  drawSeal(g, x, y, ch, color, size = 30, shape = "diamond") {
    g.save(); g.translate(x, y);
    g.fillStyle = color; g.strokeStyle = "rgba(255,248,230,0.9)"; g.lineWidth = 2;
    g.beginPath();
    if (shape === "diamond") { g.moveTo(0, -size); g.lineTo(size, 0); g.lineTo(0, size); g.lineTo(-size, 0); }
    else if (shape === "circle") g.arc(0, 0, size * 0.85, 0, 7);
    else g.rect(-size * 0.8, -size * 0.8, size * 1.6, size * 1.6);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#f8f1e0"; g.font = `${Math.round(size * 0.9)}px ${UI.fontBrush}`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(ch, 0, 2);
    g.restore();
  },
  label(g, x, y, text, sub, color = "#2a2622") {
    g.font = `16px ${UI.fontSerif}`; g.textAlign = "center"; g.textBaseline = "middle";
    const tw = g.measureText(text).width + 16;
    g.fillStyle = "rgba(248,242,228,0.92)"; g.strokeStyle = "rgba(60,50,40,0.35)"; g.lineWidth = 1;
    g.fillRect(x - tw / 2, y - 11, tw, 22); g.strokeRect(x - tw / 2, y - 11, tw, 22);
    g.fillStyle = color; g.fillText(text, x, y + 1);
    if (sub) { g.font = `12px ${UI.fontSerif}`; g.fillStyle = "rgba(80,70,60,0.85)"; g.fillText(sub, x, y + 22); }
  },
  drawPoi(g, p, time) {
    const TS = this.TS, x = (p.pos[0] + 0.5) * TS, y = (p.pos[1] + 0.5) * TS;
    const explored = this.isExplored(p.pos[0], p.pos[1]);
    if (!explored && p.type !== "city") return;
    const colors = { city: "#2f5d55", sect: "#3d4f7a", lair: "#7a3a2c", boss: "#9c2323", realm: "#6b4f8a", land: "#8a6a2a", story: "#5a4a3a" };
    const shape = { city: "square", sect: "square", lair: "diamond", boss: "diamond", realm: "circle", land: "circle", story: "circle" }[p.type];
    const st = S.world.poi[p.id] || {};
    let col = colors[p.type];
    if ((p.type === "boss") && st.cleared) col = "#6b6b60";
    // 城镇底座
    if (p.type === "city" || p.type === "sect") {
      g.fillStyle = "rgba(70,60,50,0.12)"; g.beginPath(); g.ellipse(x, y + 16, 44, 16, 0, 0, 7); g.fill();
    }
    const bob = p.type === "boss" && !st.cleared ? Math.sin(time * 3) * 2 : 0;
    this.drawSeal(g, x, y - 6 + bob, p.icon, col, p.type === "city" || p.type === "sect" ? 22 : 18, shape);
    let sub = "";
    if (p.type === "lair" || p.type === "realm") sub = `${M.realmName(p.lv)}`;
    if (p.type === "boss") sub = st.cleared ? "已平定" : `首领 · ${M.realmName(p.lv)}`;
    if (p.type === "realm" && st.cd > S.time) sub = "秘境封闭中";
    this.label(g, x, y + 30, p.name, sub);
  },
  drawDyn(g, e, time) {
    const TS = this.TS, x = (e.x + 0.5) * TS, y = (e.y + 0.5) * TS;
    const b = Math.sin(time * 4 + e.x) * 3;
    g.fillStyle = "rgba(0,0,0,0.12)"; g.beginPath(); g.ellipse(x, y + 14, 14, 5, 0, 0, 7); g.fill();
    const col = e.kind === "herb" ? "#3f8f5a" : e.kind === "danger" ? "#9c2323" : "#c9812a";
    g.fillStyle = col; g.strokeStyle = "#fff8e8"; g.lineWidth = 2;
    g.beginPath(); g.arc(x, y - 8 + b, 13, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "#fff"; g.font = `bold 16px ${UI.fontSerif}`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(e.kind === "herb" ? "草" : e.kind === "danger" ? "险" : "!", x, y - 7 + b);
    g.globalAlpha = 0.4 + Math.sin(time * 5) * 0.2; g.strokeStyle = col; g.beginPath(); g.arc(x, y - 8 + b, 18 + Math.sin(time * 3) * 2, 0, 7); g.stroke(); g.globalAlpha = 1;
  },
  drawMob(g, m, time) {
    const TS = this.TS, x = (m.x + 0.5) * TS, y = (m.y + 0.5) * TS;
    const def = D.ENEMIES[m.foes[0]];
    const heroLv = S.hero.L, danger = m.lv - heroLv;
    const col = danger >= 2 ? "#9c2323" : danger >= 1 ? "#c9812a" : danger <= -2 ? "#6b6b60" : "#3f6f5a";
    g.fillStyle = "rgba(0,0,0,0.15)"; g.beginPath(); g.ellipse(x, y + 16, 18, 6, 0, 0, 7); g.fill();
    g.strokeStyle = col; g.lineWidth = 2; g.setLineDash([4, 4]);
    g.beginPath(); g.arc(x, y + 4, 22, 0, 7); g.stroke(); g.setLineDash([]);
    const spr = Battle.getSprite(def, 40);
    if (spr) { const s = spr.width > 70 ? 70 / spr.width : 1; g.drawImage(spr, x - spr.width * s / 2, y + 16 - spr.height * s + Math.sin(time * 5 + m.x) * 1.5, spr.width * s, spr.height * s); }
    else { g.fillStyle = def.color || "#333"; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); }
    g.font = `12px ${UI.fontSerif}`; g.fillStyle = col; g.textAlign = "center";
    g.fillText((m.elite ? "精英·" : "") + def.name, x, y + 32);
  },
  drawNpc(g, n, time) {
    const TS = this.TS, x = (n.x + 0.5) * TS, y = (n.y + 0.5) * TS;
    const spr = Assets.sprite(n.gender === "f" ? "playerF" : "playerM", 44, n.tint || null, 0.25);
    g.fillStyle = "rgba(0,0,0,0.15)"; g.beginPath(); g.ellipse(x, y + 16, 12, 4, 0, 0, 7); g.fill();
    if (spr) g.drawImage(spr, x - spr.width / 2, y + 16 - spr.height);
    const rel = NPC.relInfo(n);
    g.font = `12px ${UI.fontSerif}`; g.textAlign = "center"; g.fillStyle = rel.color;
    g.fillText(n.name, x, y + 30);
  },
  drawHero(g, time) {
    const h = S.hero, x = this.heroPx, y = this.heroPy;
    const spr = Assets.sprite(h.gender === "f" ? "playerF" : "playerM", 62);
    g.fillStyle = "rgba(0,0,0,0.2)"; g.beginPath(); g.ellipse(x, y + 18, 16, 6, 0, 0, 7); g.fill();
    // 阴阳光环
    g.save(); g.translate(x, y + 16); g.scale(1, 0.35); g.rotate(time);
    g.strokeStyle = "rgba(176,48,42,0.5)"; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 26, 0, Math.PI); g.stroke();
    g.strokeStyle = "rgba(40,60,90,0.5)"; g.beginPath(); g.arc(0, 0, 26, Math.PI, Math.PI * 2); g.stroke();
    g.restore();
    if (spr) {
      const bob = this.moving ? Math.abs(Math.sin(time * 14)) * 3 : Math.sin(time * 2) * 1;
      g.save(); g.translate(x, y + 18 - bob);
      if (S.world.facing > 0) g.scale(-1, 1);
      g.drawImage(spr, -spr.width / 2, -spr.height);
      g.restore();
    }
  },

  /* ---------- 小地图 ---------- */
  renderMini(cv) {
    const g = cv.getContext("2d"), w = cv.width, h = cv.height;
    g.clearRect(0, 0, w, h);
    g.imageSmoothingEnabled = true;
    g.drawImage(this.base, 0, 0, w, h);
    g.drawImage(this.lock, 0, 0, w, h);
    g.drawImage(this.fog, 0, 0, w, h);
    const sx = w / this.W, sy = h / this.H;
    for (const p of D.POIS) {
      if (!this.isExplored(p.pos[0], p.pos[1]) && p.type !== "city") continue;
      g.fillStyle = p.type === "city" ? "#2f5d55" : p.type === "boss" ? "#9c2323" : "#5a4a3a";
      g.fillRect(p.pos[0] * sx - 2, p.pos[1] * sy - 2, 4, 4);
    }
    const tgt = Quest.target();
    if (tgt) { g.strokeStyle = "#c9812a"; g.lineWidth = 1.5; g.beginPath(); g.arc(tgt[0] * sx, tgt[1] * sy, 5, 0, 7); g.stroke(); }
    g.fillStyle = "#b0302a"; g.beginPath(); g.arc(S.world.x * sx, S.world.y * sy, 3.5, 0, 7); g.fill();
    // 视野框
    const z = this.cam.zoom, vw = Game.W / z / this.TS * sx, vh = Game.H / z / this.TS * sy;
    g.strokeStyle = "rgba(40,30,20,0.6)"; g.lineWidth = 1;
    g.strokeRect(this.cam.x / this.TS * sx - vw / 2, this.cam.y / this.TS * sy - vh / 2, vw, vh);
  },
};
