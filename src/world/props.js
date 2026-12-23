// 山石、草木、亭台的几何雕刻
import * as THREE from 'three';
import { Sculpt, curve } from '../render/geo.js';
import { rng, fbm, noise2, TAU, lerp, smooth } from '../core/util.js';

/** 《千里江山图》式山峰：放射状山脊 + 褶皱。顶点色 r=相对高度 g=褶皱明暗 */
export function addPeak(S, x, y, z, h, r, seed, rings = 14, seg = 30) {
  const R = rng(seed * 977 + 5), pos = [], col = [], uv = [], idx = [];
  const ribs = 5 + Math.floor(R() * 4), ph = R() * TAU, lean = [R.range(-0.18, 0.18) * h, R.range(-0.18, 0.18) * h], sq = R.range(0.75, 1.2);
  const steps = R.range(0.02, 0.09), tip = R.range(0.02, 0.16), pw = R.range(0.75, 1.5);
  for (let i = 0; i <= rings; i++) {
    const t = 1 - Math.pow(1 - i / rings, 1.35);
    for (let j = 0; j <= seg; j++) {
      const a = (j / seg) * TAU, jj = j % seg, a2 = (jj / seg) * TAU;
      const ridge = Math.abs(Math.sin(a2 * ribs * 0.5 + ph + Math.sin(t * 4 + ph) * 0.35)), cr = 1 - ridge;
      const n = fbm(Math.cos(a2) * 1.7 + seed * 3.1, Math.sin(a2) * 1.7 + t * 3, 3);
      let rad = Math.pow(1 - Math.pow(t, 1.25 + pw * 0.5), 0.85) * (0.72 + 0.34 * ridge * (0.4 + 0.6 * t) + 0.42 * (n - 0.5) * 2 * (0.4 + t * 0.5));
      rad *= 1 + steps * Math.sin(t * 17 + n * 9);
      rad *= Math.sqrt(Math.max(0, 1 - Math.pow(t, 9))); if (i === rings) rad = 0;
      const bend = t * t; const yy = t * h * (0.93 + 0.12 * n * (i === rings ? 0 : 1)) + (i === rings ? 0.02 * h : 0);
      pos.push(Math.cos(a) * rad * r + lean[0] * bend, yy - (i === 0 ? 0.6 + h * 0.05 : 0), Math.sin(a) * rad * r * sq + lean[1] * bend);
      col.push(t, Math.min(1, cr * 1.1 + (0.5 - n) * 0.7), 0); uv.push(a / TAU, t);
    }
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const N = g.attributes.normal; for (let i = 0; i <= rings; i++) { const a = i * (seg + 1), b = a + seg; const v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); }
  const c0 = S.col.length; S.color([0, 0, 0]).still().add(g, [x, y, z]);
  for (let i = 0; i < col.length / 3; i++) { S.col[c0 + i * 4] = col[i * 3]; S.col[c0 + i * 4 + 1] = Math.max(0, col[i * 3 + 1]); S.col[c0 + i * 4 + 2] = R.last ?? 0; S.col[c0 + i * 4 + 3] = 0; }
}

/** 层云状松冠的苍松 */
export function addPine(S, x, y, z, s, seed, pal) {
  const R = rng(seed), h = R.range(3.6, 5.4) * s, dir = R() * TAU, lean = R.range(0.5, 1.5) * s;
  const pts = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push([x + Math.cos(dir) * lean * (t * t + 0.35 * Math.sin(t * 6)), y - 0.3 + h * t, z + Math.sin(dir) * lean * (t * t + 0.35 * Math.sin(t * 6 + 1))]); }
  const tr = curve(pts, 11); S.color(pal.bark, pal.bark2).swing(4, 0, 0, 0.0, 0).tube(tr, (t) => lerp(0.24, 0.07, t) * s, 7);
  const pads = 5 + Math.floor(R() * 3);
  for (let i = 0; i < pads; i++) {
    const t = 0.45 + 0.57 * (i / (pads - 1)), p = tr[Math.min(11, Math.round(t * 11))], a = dir + i * 2.4 + R() * 0.8, d = (1 - t) * 2.4 * s + 0.35 * s, w = lerp(1.5, 0.95, t) * s * R.range(0.8, 1.15);
    const cx = p.x + Math.cos(a) * d, cz = p.z + Math.sin(a) * d, cy = p.y + R.range(-0.1, 0.25) * s;
    S.color(pal.bark).swing(4, 0, 0, 0.0, 0).tube([[p.x, p.y - 0.25 * s, p.z], [(p.x + cx) / 2, cy - 0.12 * s, (p.z + cz) / 2], [cx, cy, cz]], [0.07 * s, 0.05 * s, 0.03 * s], 5);
    S.color(pal.leafLo, pal.leafHi, -1).swing(4, 0, 0, 0.05, R() * 6);
    for (let k = 0; k < 4; k++) { const b = R() * TAU, q = k === 0 ? 0 : w * 0.62; S.ball([cx + Math.cos(b) * q, cy + (k === 0 ? 0.12 * s : R.range(-0.05, 0.08) * s), cz + Math.sin(b) * q], [w * (k ? 0.62 : 0.85), 0.26 * s, w * (k ? 0.6 : 0.8)], [R.range(-0.12, 0.12), R() * 3, R.range(-0.12, 0.12)], 12, (p2) => { const n = 1 + 0.17 * Math.sin(Math.atan2(p2.z, p2.x) * 9 + k) * Math.hypot(p2.x, p2.z); p2.x *= n; p2.z *= n; if (p2.y < 0) p2.y *= 0.35; }); }
  }
}
/** 桃 / 梅 / 枫：曲枝 + 花团 */
export function addBlossom(S, x, y, z, s, seed, pal) {
  const R = rng(seed), h = R.range(1.7, 2.3) * s, dir = R() * TAU;
  const top = [x + Math.cos(dir) * 0.6 * s, y + h, z + Math.sin(dir) * 0.6 * s];
  S.color(pal.bark, pal.bark2).still().tube(curve([[x, y - 0.3, z], [x - Math.cos(dir) * 0.28 * s, y + h * 0.4, z + 0.1 * s], top], 7), (t) => lerp(0.22, 0.12, t) * s, 7);
  const n = 4 + Math.floor(R() * 2);
  for (let i = 0; i < n; i++) {
    const a = dir + (i / n) * TAU + R() * 0.6, L = R.range(1.0, 1.9) * s, e = [top[0] + Math.cos(a) * L, top[1] + R.range(0.5, 1.3) * s, top[2] + Math.sin(a) * L];
    S.color(pal.bark).still().tube(curve([top, [(top[0] + e[0]) / 2 + R.range(-0.2, 0.2) * s, top[1] + 0.2 * s, (top[2] + e[2]) / 2], e], 6), (t) => lerp(0.11, 0.03, t) * s, 5);
    S.color(pal.petalLo, pal.petalHi, -1).swing(4, 0, 0, 0.08, R() * 6);
    for (let k = 0; k < 4; k++) { const r = R.range(0.42, 0.78) * s; S.ball([e[0] + R.range(-0.6, 0.6) * s, e[1] + R.range(-0.15, 0.4) * s, e[2] + R.range(-0.6, 0.6) * s], [r * 1.25, r * 0.72, r * 1.2], [0, R() * 3, 0], 13, (p) => p.multiplyScalar(1 + 0.16 * Math.sin(p.x * 8 + k * 2) * Math.cos(p.y * 7 + p.z * 8))); }
  }
}
export function addDeadTree(S, x, y, z, s, seed, pal) {
  const R = rng(seed);
  const br = (p, a, b, L, w, d) => { const e = [p[0] + Math.cos(a) * Math.sin(b) * L, p[1] + Math.cos(b) * L, p[2] + Math.sin(a) * Math.sin(b) * L]; S.color(pal.bark, d ? pal.bark2 : pal.bark).still().tube([p, [(p[0] + e[0]) / 2 + R.range(-0.15, 0.15) * L, (p[1] + e[1]) / 2, (p[2] + e[2]) / 2 + R.range(-0.15, 0.15) * L], e], [w, w * 0.72, w * 0.45], 6); if (d < 3) for (let i = 0; i < 2 + (d === 0); i++) br(e, a + R.range(-1.5, 1.5) + i * 2, Math.min(1.5, b + R.range(-0.1, 0.7)), L * 0.66, w * 0.48, d + 1); };
  br([x, y - 0.3, z], R() * 6, 0.15, 1.7 * s, 0.24 * s, 0);
}
export function addBamboo(S, x, y, z, s, seed, pal) {
  const R = rng(seed);
  for (let i = 0; i < 9; i++) {
    const bx = x + R.range(-1.2, 1.2) * s, bz = z + R.range(-1.2, 1.2) * s, h = R.range(3.6, 6) * s, a = R() * TAU, l = R.range(0.2, 0.9) * s;
    const P = curve([[bx, y - 0.2, bz], [bx + Math.cos(a) * l * 0.25, y + h * 0.55, bz + Math.sin(a) * l * 0.25], [bx + Math.cos(a) * l, y + h, bz + Math.sin(a) * l]], 8);
    S.color(pal.bam, pal.bamHi).swing(4, 0, 0, 0.03, i).tube(P, (t) => (0.055 - t * 0.03) * s * (1 + 0.18 * (Math.round(t * 8) % 2)), 5);
    for (let k = 0; k < 10; k++) { const p = P[3 + Math.floor(R() * 6)], b = R() * TAU, L = R.range(0.5, 0.9) * s; S.color(pal.leafLo, pal.leafHi, -1).swing(4, 0, 0, 0.1, k + i).ball([p.x + Math.cos(b) * L * 0.5, p.y - 0.1 * s, p.z + Math.sin(b) * L * 0.5], [L * 0.55, 0.02 * s, 0.075 * s], [0, -b, -0.45], 5); }
  }
}

/** 翘角屋顶（攒尖/庑殿）：参数方格，四角起翘 */
function roofGeo(w, d, h, lift = 0.5, ridge = 0, n = 16) {
  const g = new THREE.PlaneGeometry(2, 2, n, n), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const u = P.getX(i), v = P.getY(i); const uu = Math.max(0, (Math.abs(u) - ridge) / (1 - ridge)) * Math.sign(u); const m = Math.max(Math.abs(uu), Math.abs(v)), c = Math.min(Math.abs(uu), Math.abs(v)) / Math.max(m, 1e-4);
    const y = h * Math.pow(1 - m, 1.55) + lift * Math.pow(m, 6) * Math.pow(c, 3.2), k = 1 + 0.07 * Math.pow(m, 6) * Math.pow(c, 3);
    P.setXYZ(i, u * w * 0.5 * k, y, -v * d * 0.5 * k);
  }
  g.computeVertexNormals(); return g;
}
export function addRoof(S, y, w, d, h, tile, pal, lift = 0.5, ridge = 0) {
  S.color(tile, null).add(roofGeo(w, d, h, lift, ridge), [0, y, 0]);
  S.color(pal.eave).add(roofGeo(w * 0.985, d * 0.985, h * 0.9, lift, ridge), [0, y - 0.09, 0], [0, 0, 0], [1, 1, 1]);
  // 四条戗脊
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const P = []; for (let i = 0; i <= 8; i++) { const m = i / 8, u = ridge + (1 - ridge) * m, k = 1 + 0.09 * Math.pow(m, 6); P.push([sx * u * w * 0.5 * k, y + h * Math.pow(1 - m, 1.55) + lift * Math.pow(m, 6) + 0.05 + (i === 8 ? 0.14 : 0), sz * m * d * 0.5 * k]); } S.color(pal.gold).tube(P, 0.06, 5); }
  if (ridge > 0) S.color(pal.gold).box([0, y + h + 0.06, 0], [w * ridge * 1.04, 0.16, 0.14]);
}
export function addPavilion(S, x, y, z, s, rot, pal, floors = 1) {
  S.push([x, y, z], [0, rot, 0], s).still();
  S.color(pal.stone, pal.stoneHi).box([0, -0.2, 0], [5, 1, 5]).box([0, 0.35, 0], [4.5, 0.28, 4.5]).box([0, 0.0, 2.75], [1.6, 0.5, 0.7]);
  let Y = 0.48, w = 3.6;
  for (let f = 0; f < floors; f++) {
    const H = f ? 1.7 : 2.6;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { S.color(pal.pillar).cyl([sx * w * 0.44, Y + H / 2, sz * w * 0.44], 0.13, 0.12, H, [0, 0, 0], 8); S.color(pal.gold).cyl([sx * w * 0.44, Y + 0.08, sz * w * 0.44], 0.19, 0.17, 0.16, [0, 0, 0], 8); }
    S.color(pal.pillar).box([0, Y + H - 0.15, w * 0.44], [w, 0.2, 0.12]).box([0, Y + H - 0.15, -w * 0.44], [w, 0.2, 0.12]).box([w * 0.44, Y + H - 0.15, 0], [0.12, 0.2, w]).box([-w * 0.44, Y + H - 0.15, 0], [0.12, 0.2, w]);
    if (floors > 1) S.color(pal.lamp, null, 0.8).box([0, Y + H * 0.5, 0], [w * 0.74, H * 0.8, w * 0.74]);
    for (const k of [-1, 1]) S.color(pal.pillar).box([k * w * 0.44, Y + 0.5, 0], [0.07, 0.08, w * 0.84]).box([k * w * 0.44, Y + 0.25, 0], [0.05, 0.06, w * 0.84]);
    addRoof(S, Y + H, w * 1.62, w * 1.62, f === floors - 1 ? 1.75 : 1.1, pal.tile, pal, 0.62);
    if (f === 0) for (const sx of [-1, 1]) for (const sz of [-1, 1]) { S.color(pal.lamp, null, 1.6).ball([sx * w * 0.74, Y + H - 0.42, sz * w * 0.74], [0.17, 0.22, 0.17], [0, 0, 0], 8); }
    Y += H + 0.75; w *= 0.8;
  }
  S.color(pal.gold).ball([0, Y + 1.0, 0], [0.18, 0.18, 0.18], [0, 0, 0], 8).cone([0, Y + 1.1, 0], 0.1, 0.6);
  S.pop();
}
export function addGate(S, x, y, z, s, rot, pal) {
  S.push([x, y, z], [0, rot, 0], s).still();
  for (const k of [-1, 1]) { S.color(pal.stone, pal.stoneHi).box([k * 2.6, 0.3, 0], [0.9, 1, 1.2]); S.color(pal.pillar).cyl([k * 2.6, 2.6, 0], 0.22, 0.2, 4.4, [0, 0, 0], 10); }
  S.color(pal.pillar).box([0, 4.0, 0], [6.4, 0.32, 0.3]).box([0, 3.2, 0], [5.4, 0.22, 0.22]); S.color(pal.tile).box([0, 3.6, 0.02], [1.8, 0.6, 0.3]); S.color(pal.gold, null, 0.25).box([0, 3.6, 0.19], [1.5, 0.36, 0.04]);
  addRoof(S, 4.3, 7.4, 2.2, 0.9, pal.tile, pal, 0.5, 0.6); S.pop();
}
export function addLantern(S, x, y, z, pal) {
  S.push([x, y, z]).still(); S.color(pal.stone, pal.stoneHi).cyl([0, 0.1, 0], 0.4, 0.32, 0.4, [0, 0, 0], 6).cyl([0, 0.75, 0], 0.13, 0.11, 1, [0, 0, 0], 6).cyl([0, 1.3, 0], 0.18, 0.34, 0.16, [0, 0, 0], 6);
  S.color(pal.lamp, null, 2.2).cyl([0, 1.6, 0], 0.22, 0.22, 0.42, [0, 0, 0], 6); S.color(pal.stone, pal.stoneHi).cyl([0, 1.93, 0], 0.5, 0.1, 0.28, [0, 0, 0], 6).ball([0, 2.12, 0], 0.09, [0, 0, 0], 6); S.pop();
}
export function addStuckSword(S, x, y, z, s, R, pal) {
  S.push([x, y, z], [R.range(-0.3, 0.3), R() * 6, R.range(-0.3, 0.3)], s).still();
  S.color(pal.iron, pal.ironHi).add(new THREE.CylinderGeometry(0.2, 0.2, 3.2, 4), [0, 1.2, 0], [0, 0, 0], [1, 1, 0.25]); S.color(pal.gold).box([0, 2.85, 0], [0.85, 0.16, 0.2]); S.color(pal.pillar).cyl([0, 3.3, 0], 0.08, 0.08, 0.8, [0, 0, 0], 6); S.color(pal.gold).ball([0, 3.75, 0], 0.13, [0, 0, 0], 6); S.pop();
}
export function addStele(S, x, y, z, rot, pal) { S.push([x, y, z], [0, rot, 0.04]).still().color(pal.stone, pal.stoneHi).box([0, 0.15, 0], [1.5, 0.5, 0.8]).box([0, 1.4, 0], [1.05, 2.2, 0.28]).ball([0, 2.5, 0], [0.55, 0.32, 0.16], [0, 0, 0], 10); S.color(pal.gold, null, 0.1); for (let i = 0; i < 4; i++) S.box([0.25, 2.1 - i * 0.4, 0.15], [0.16, 0.24, 0.02]).box([-0.2, 2.1 - i * 0.4, 0.15], [0.16, 0.24, 0.02]); S.pop(); }
export function addBridge(S, x, y, z, rot, len, pal) {
  S.push([x, y, z], [0, rot, 0]).still(); const n = 14;
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n - 0.5, yy = 0.95 * (1 - 4 * t * t); S.color(pal.stone, pal.stoneHi).box([t * len, yy - 0.1, 0], [len / n + 0.03, 0.22, 2.6], [0, 0, -8 * t * 0.95 / len]); if (i % 2 === 0) for (const k of [-1, 1]) S.color(pal.pillar).box([t * len, yy + 0.38, k * 1.22], [0.1, 0.8, 0.1]); }
  for (const k of [-1, 1]) S.color(pal.pillar).tube(Array.from({ length: 9 }, (_, i) => { const t = i / 8 - 0.5; return [t * len, 0.95 * (1 - 4 * t * t) + 0.75, k * 1.22]; }), 0.06, 5); S.pop();
}
/** 祥云：球簇，底平顶圆 */
export function addCloud(S, x, y, z, s, seed, lo, hi) {
  const R = rng(seed), n = 6 + Math.floor(R() * 5), len = R.range(3, 6);
  S.still().color(lo, hi); for (let i = 0; i < n; i++) { const t = (i / (n - 1) - 0.5) * 2, r = (1 - Math.abs(t) * 0.62) * R.range(0.85, 1.25); S.ball([x + t * len * s, y + r * 0.35 * s, z + R.range(-0.8, 0.8) * s], [r * 1.5 * s, r * 0.85 * s, r * 1.2 * s], [0, 0, 0], 10, (p) => { if (p.y < 0) p.y *= 0.3; }); }
}
