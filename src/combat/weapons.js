// 八门功法与其仙术形态
import { rand, TAU, clamp, pick, angDiff, damp } from '../core/util.js';
import { PT, GT } from './fx.js';
import { WEAPONS } from '../game/data.js';
import { Dragon } from '../actors/foes.js';
import { standY } from '../world/terrain.js';

const TR = 9;
const newSword = (h, a, s) => ({ x: h.x + Math.cos(a) * 1.1, y: h.y + 1.9 + rand(-0.3, 0.5), z: h.z + Math.sin(a) * 1.1, a, vy: 0, v: 12, t: 0, tgt: null, hit: new Map(), s, P: new Float32Array(TR * 3), ti: 0, tn: 0, alive: true, roll: rand(TAU) });
function stepSword(R, s, dt, dmg, id, evo) {
  s.t += dt; if (!s.tgt || s.tgt.dead || s.tgt.death > 0) s.tgt = R.pickFoe(s.x, s.z, 15, s.hit, s.t) || null;
  if (s.tgt) { const f = s.tgt, dx = f.x - s.x, dz = f.z - s.z, d = Math.hypot(dx, dz), da = angDiff(s.a, Math.atan2(dz, dx)); const tr = (d < 2.4 ? 22 : 11) * dt; s.a += clamp(da, -tr, tr); s.v = damp(s.v, 25, 5, dt); s.vy = damp(s.vy, (f.y + 0.8 * f.sc - s.y) * 7, 9, dt); if (s.hit.has(f)) s.tgt = null; }
  else { const h = R.hero, da = angDiff(s.a, Math.atan2(h.z - s.z, h.x - s.x) + 1.1); s.a += clamp(da, -5 * dt, 5 * dt); s.v = damp(s.v, 13, 3, dt); s.vy = damp(s.vy, (h.y + 2 - s.y) * 3, 6, dt); }
  s.x += Math.cos(s.a) * s.v * dt; s.z += Math.sin(s.a) * s.v * dt; s.y += s.vy * dt;
  R.near(s.x, s.z, 0.75 * s.s + 0.2, (f) => { const l = s.hit.get(f); if (l !== undefined && s.t - l < 0.5) return; s.hit.set(f, s.t); R.hit(f, dmg, { id, kx: Math.cos(s.a) * 2, kz: Math.sin(s.a) * 2 }); s.pierce--; s.tgt = null; });
  if (s.hit.size > 24) s.hit.clear();
  const k = s.ti * 3; s.P[k] = s.x; s.P[k + 1] = s.y; s.P[k + 2] = s.z; s.ti = (s.ti + 1) % TR; s.tn = Math.min(TR, s.tn + 1);
}
const drawSword = (fx, s, c, g = 1) => { fx.sword(s.x, s.y, s.z, Math.cos(s.a), clamp(s.vy / Math.max(4, s.v), -0.8, 0.8), Math.sin(s.a), s.s * 1.25, s.roll, c, g); fx.ribbon(s.P, s.tn, 0.17 * s.s, c, 0.95, 0.2, true, s.tn < TR ? 0 : s.ti); };

export const LOGIC = {
  sword: {
    init(w) { w.L = []; w.cd = 0.3; },
    update(w, dt, R) {
      const S = R.S, l = w.lv, dmg = 92 * (1 + 0.2 * (l - 1) + (l >= 3 ? 0.2 : 0) + (l >= 5 ? 0.45 : 0)) * (w.evo ? 1.25 : 1), n = [2, 3, 3, 4, 4, 6][l - 1] + S.count + (R.heroKey === 'qing' ? 1 : 0);
      if (w.evo) { const N = 18 + S.count * 3; while (w.L.length < N) { const s = newSword(R.hero, rand(TAU), 1.15 * Math.sqrt(S.area)); s.evo = 1; w.L.push(s); } for (const s of w.L) { s.pierce = 9; stepSword(R, s, dt * (1 + 0.5 * (1 / S.cd - 1)), dmg, 'sword', true); } }
      else { w.cd -= dt; if (w.cd <= 0) { w.cd = (l >= 4 ? 0.85 : 1.05) * S.cd; R.castAnim(); R.snd('sword'); for (let i = 0; i < n; i++) { const s = newSword(R.hero, R.hero.yawA + ((i + 0.5) / n - 0.5) * 2.6, 0.95 * Math.sqrt(S.area)); s.pierce = 2 + (l >= 3 ? 1 : 0) + Math.floor(l / 3); w.L.push(s); } }
        for (let i = w.L.length - 1; i >= 0; i--) { const s = w.L[i]; if (s.pierce > 0 && s.t < 2.6) stepSword(R, s, dt, dmg, 'sword'); else { R.fx.burst(PT.STAR, s.x, s.y, s.z, 1, 1, 0.3, 0.5, 0.1, [0.5, 1.4, 1.3]); w.L.splice(i, 1); } } }
      if (w.extra) for (let i = w.extra.length - 1; i >= 0; i--) { const s = w.extra[i]; stepSword(R, s, dt, dmg, 'sword'); if (s.pierce <= 0 || s.t > 1.6) w.extra.splice(i, 1); }
    },
    draw(w, R) { const c = w.evo ? [0.55, 1.25, 1.15] : WEAPONS.sword.col; for (const s of w.L) drawSword(R.fx, s, s.evo && s.roll > 4.2 ? [1.6, 1.1, 0.4] : c); if (w.extra) for (const s of w.extra) drawSword(R.fx, s, c); },
  },
  thunder: {
    init(w) { w.cd = 0.8; },
    update(w, dt, R) {
      w.cd -= dt; if (w.cd > 0) return; const S = R.S, l = w.lv, n = (l >= 5 ? 3 : l >= 3 ? 2 : 1) + Math.ceil(S.count * 0.6) + (w.evo ? 2 : 0), ch = 3 + (l >= 2 ? 2 : 0) + (l >= 4 ? 2 : 0) + (w.evo ? 3 : 0), dmg = 210 * (1 + 0.16 * (l - 1) + (l >= 4 ? 0.3 : 0) + (l >= 6 ? 0.7 : 0)); w.cd = (l >= 5 ? 1.1 : 1.3) * S.cd * (w.evo ? 0.72 : 1);
      const c = WEAPONS.thunder.col, fx = R.fx; let any = false;
      for (let i = 0; i < n; i++) { let f = R.randomFoe(15); if (!f) break; any = true; fx.bolt(f.x + rand(-3, 3), f.y + 17, f.z - rand(2, 5), f.x, f.y + 0.4, f.z, c, w.evo ? 0.55 : 0.34, 0.26, 0.13, 2); fx.burst(PT.SPARK, f.x, f.y + 0.4, f.z, 7, 11, 0.35, 0.35, 0.05, c, 0, -14, 1); fx.ring(f.x, f.z, (w.evo ? 3.4 : 1.7) * S.area, c, 0.35); 
        if (w.evo) { fx.ground('f', GT.CRACK, f.x, f.z, 2.6 * S.area, 2.6 * S.area, rand(TAU), 0.9, c, 0, Math.random()); R.beam(f.x, f.z, 0.75 * S.area, 15, c, 0.4); R.area(f.x, f.z, 3.0 * S.area, dmg, { id: 'thunder', stun: 0.35, kb: 2 }); }
        const seen = new Set([f]); if (!w.evo) R.hit(f, dmg, { id: 'thunder', stun: 0.25 }); let p = f; for (let k = 0; k < ch; k++) { const q = R.pickFoe(p.x, p.z, 5.5, seen); if (!q) break; seen.add(q); fx.bolt(p.x, p.y + 0.8, p.z, q.x, q.y + 0.8, q.z, c, 0.2, 0.2, 0.2, 0); R.hit(q, dmg * 0.7, { id: 'thunder', stun: 0.2 }); p = q; } }
      if (any) { R.snd('thunder'); R.shake(w.evo ? 0.16 : 0.07); }
    },
  },
  fire: {
    init(w) { w.cd = 0.6; w.L = []; },
    add(w, R, x, z, k = 1) { const q = 1 / (1 + 0.1 * w.L.length); const S = R.S, l = w.lv, r = (l >= 6 ? 2.9 : l >= 2 ? 2.4 : 2.0) * S.area * k * (w.evo ? 1.45 : 1), life = (l >= 6 ? 4.2 : 3.2), c = WEAPONS.fire.col; w.L.push({ x, z, r, t: 0, life, tick: 0, k }); R.fx.ground('f', GT.FIRE, x, z, r * 1.12, r * 1.12, rand(TAU), life, c.map((x) => x * (0.35 + 0.65 * q)), 0.75, Math.random()); R.fx.ground('f', GT.LOTUS, x, z, r, r, rand(TAU), life, [1.5 * q, 0.55 * q, 0.13 * q]); },
    update(w, dt, R) {
      const S = R.S, l = w.lv, fx = R.fx, dmg = 46 * (1 + 0.16 * (l - 1) + (l >= 4 ? 0.45 : 0)) * (R.heroKey === 'hong' ? 1.25 : 1) * (w.evo ? 1.45 : 1); w.cd -= dt;
      if (w.cd <= 0) { w.cd = 2.5 * S.cd; const n = 1 + (l >= 3) + (l >= 5) + Math.ceil(S.count * 0.7); for (let i = 0; i < n; i++) { const f = R.dense(13); const x = f ? f.x : R.hero.x + rand(-6, 6), z = f ? f.z : R.hero.z + rand(-6, 6); this.add(w, R, x + rand(-0.8, 0.8), z + rand(-0.8, 0.8)); } R.snd('fire'); R.castAnim(); }
      for (let i = w.L.length - 1; i >= 0; i--) { const p = w.L[i]; p.t += dt; p.tick -= dt; if (Math.random() < dt * 14 * fx.q * p.r * 0.4) { const a = rand(TAU), d = Math.sqrt(Math.random()) * p.r * 0.85, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; fx.part(PT.FLAME, x, standY(x, z) + 0.45, z, 0, 1.6, 0, rand(0.5, 0.9), rand(0.7, 1.2), 0.5, [1.7, 0.5, 0.1], 0.35); if (Math.random() < 0.4) fx.part(PT.GLOW, x, standY(x, z) + 0.3, z, rand(-1, 1), rand(2, 5), rand(-1, 1), 0.9, 0.14, 0.04, [2, 0.8, 0.2]); }
        if (p.tick <= 0) { p.tick = 0.4; R.area(p.x, p.z, p.r, dmg, { id: 'fire', kb: 0, burn: w.evo ? 1 : 0, quiet: true }); }
        if (p.t >= p.life) { w.L.splice(i, 1); if (w.evo) { R.area(p.x, p.z, p.r * 1.35, dmg * 6, { id: 'fire', kb: 6 }); fx.ring(p.x, p.z, p.r * 1.7, [2, 0.7, 0.15], 0.5); fx.burst(PT.FLAME, p.x, standY(p.x, p.z) + 0.6, p.z, 14, 9, 0.6, 1.1, 0.4, [1.8, 0.55, 0.1], 0.3, 0, 0.8); R.snd('boom', 0.5); } } }
    },
  },
  ice: {
    init(w) { w.cd = 1; w.L = []; w.sp = []; },
    nova(w, R, dl) { const S = R.S, l = w.lv, r = (l >= 5 ? 8.2 : l >= 2 ? 6.8 : 5.4) * S.area * (w.evo ? 1.25 : 1); w.L.push({ t: -dl, r, done: new Set(), x: 0, z: 0, go: false }); },
    update(w, dt, R) {
      const S = R.S, l = w.lv, fx = R.fx, c = WEAPONS.ice.col, dmg = 135 * (1 + 0.16 * (l - 1) + (l >= 3 ? 0.25 : 0) + (l >= 6 ? 0.6 : 0)) * (w.evo ? 1.3 : 1), fr = w.evo ? 1 : l >= 6 ? 0.45 : l >= 3 ? 0.2 : 0; w.cd -= dt; if (w.cd <= 0) { w.cd = (l >= 4 ? 2.5 : 3.1) * S.cd; const n = (w.evo ? 3 : 1) + Math.floor(S.count / 2); for (let i = 0; i < n; i++) this.nova(w, R, i * 0.28); R.castAnim(); }
      for (let i = w.L.length - 1; i >= 0; i--) { const v = w.L[i]; v.t += dt; if (v.t < 0) continue; if (!v.go) { v.go = true; v.x = R.hero.x; v.z = R.hero.z; fx.ring(v.x, v.z, v.r, c, 0.6); fx.ground('f', GT.FROST, v.x, v.z, v.r * 0.95, v.r * 0.95, rand(TAU), 1.7, c, 0.25, Math.random()); R.snd('ice'); const m = Math.round((w.evo ? 26 : 12) * (0.6 + 0.4 * fx.q)); for (let k = 0; k < m; k++) { const a = (k / m) * TAU + rand(0.2), d = v.r * (k % 2 ? rand(0.75, 0.95) : rand(0.4, 0.65)); w.sp.push({ x: v.x + Math.cos(a) * d, z: v.z + Math.sin(a) * d, a: rand(TAU), t: (-d / v.r) * 0.3, s: rand(0.55, 1.05) * (w.evo ? 1.35 : 1), tl: rand(0.2, 0.45), dir: a }); } for (let k = 0; k < 14 * fx.q; k++) { const a = rand(TAU); fx.part(PT.SMOKE, v.x, standY(v.x, v.z) + 0.3, v.z, Math.cos(a) * v.r * 2.4, 0.4, Math.sin(a) * v.r * 2.4, 0.8, 0.6, 2, [0.35, 0.6, 0.85], 0.35); } }
        const R1 = v.r * (1 - Math.pow(1 - clamp(v.t / 0.45), 3)); R.near(v.x, v.z, R1, (f) => { if (v.done.has(f)) return; v.done.add(f); R.hit(f, dmg * (f.freeze > 0 ? 1.5 : 1), { id: 'ice', slow: 1.8, freeze: Math.random() < fr ? (R.heroKey === 'shuang' ? 2.2 : 1.5) : 0 }); }); if (v.t > 0.5) w.L.splice(i, 1); }
      for (let i = w.sp.length - 1; i >= 0; i--) { const s = w.sp[i]; s.t += dt; if (s.t > 1.15) { if (Math.random() < 0.5) fx.burst(PT.SPARK, s.x, standY(s.x, s.z) + 0.6, s.z, 2, 4, 0.4, 0.2, 0.05, c, 0, -9); w.sp.splice(i, 1); } }
    },
    draw(w, R) { for (const s of w.sp) { if (s.t < 0) continue; const g = Math.min(1, s.t / 0.12), o = clamp((1.15 - s.t) / 0.25); R.fx.put('ice', s.x, standY(s.x, s.z) - 0.15, s.z, s.s, -s.dir + Math.PI / 2, s.tl, 1, g * (0.3 + 0.7 * o)); } },
  },
  disc: {
    init(w) { w.a = 0; w.hit = new Map(); w.tk = 0; w.L = []; },
    update(w, dt, R) {
      const S = R.S, l = w.lv, h = R.hero, n = [2, 3, 3, 4, 4, 6][l - 1] + S.count + (w.evo ? 1 : 0), dmg = 78 * (1 + 0.17 * (l - 1) + (l >= 3 ? 0.2 : 0) + (l >= 5 ? 0.35 : 0)), rad = (l >= 5 ? 3.9 : 3.1) * Math.sqrt(S.area) + (w.evo ? 2.6 * S.area : 0), sp = (l >= 3 ? 3.3 : 2.6) / S.cd; w.a += dt * sp * (w.evo ? 0.8 : 1); w.L.length = 0; w.T = (w.T || 0) + dt;
      for (let i = 0; i < n; i++) { const a = w.a + (i / n) * TAU, x = h.x + Math.cos(a) * rad, z = h.z + Math.sin(a) * rad; w.L.push(x, z, a); R.near(x, z, 0.95 * S.area, (f) => { const t = w.hit.get(f); if (t && w.T - t < 0.4) return; w.hit.set(f, w.T); R.hit(f, dmg, { id: 'disc', kx: Math.cos(a) * 7, kz: Math.sin(a) * 7 }); }); if (Math.random() < dt * 20) R.fx.part(PT.GLOW, x, h.y + 0.9, z, 0, 0.3, 0, 0.35, 0.35, 0.05, [1.2, 0.75, 0.2]); }
      if (w.hit.size > 500) w.hit.clear();
      if (w.evo) { const r = 6.3 * S.area; w.tk -= dt; if (!w.g || w.gt <= 0) { w.g = R.fx.ground('f', GT.TAIJI, h.x, h.z, r, r, 0, 6, [1.0, 0.85, 0.55], 0.6, 0.9); w.gt = 5.7; } w.gt -= dt; R.fx.moveGround('f', w.g, h.x, h.z); R.near(h.x, h.z, r, (f) => { if (f.boss || f.heavy) return; const dx = h.x - f.x, dz = h.z - f.z, d = Math.hypot(dx, dz) || 1; if (d > 2.6) { f.x += ((dx / d) * 1.7 - dz / d * 2.6) * dt; f.z += ((dz / d) * 1.7 + dx / d * 2.6) * dt; } }); if (w.tk <= 0) { w.tk = 0.3; R.area(h.x, h.z, r, dmg * 0.62, { id: 'disc', kb: 0, quiet: true }); } }
    },
    draw(w, R) { const h = R.hero, s = 1.15 * Math.sqrt(R.S.area) * (w.evo ? 1.25 : 1); for (let i = 0; i < w.L.length; i += 3) R.fx.put('disc', w.L[i], h.y + 0.85 + Math.sin(w.a * 2 + i) * 0.12, w.L[i + 1], s, -w.a * 5, 0.28, 1, 1); },
  },
  seal: {
    init(w) { w.cd = 1.2; w.L = []; },
    update(w, dt, R) {
      const S = R.S, l = w.lv, fx = R.fx, c = WEAPONS.seal.col, dmg = 390 * (1 + 0.16 * (l - 1) + (l >= 3 ? 0.3 : 0) + (l >= 6 ? 0.7 : 0)) * (w.evo ? 1.5 : 1), r = (l >= 2 ? 2.9 : 2.35) * S.area * (w.evo ? 1.5 : 1); w.cd -= dt;
      if (w.cd <= 0) { w.cd = (l >= 5 ? 2.6 : 3.3) * S.cd; const n = 1 + (l >= 4) + Math.ceil(S.count * 0.6) + (w.evo ? 1 : 0); for (let i = 0; i < n; i++) { const f = R.dense(13); const x = f ? f.x : R.hero.x + rand(-5, 5), z = f ? f.z : R.hero.z + rand(-5, 5); w.L.push({ x, z, r, t: -i * 0.17, a: rand(TAU), hit: false }); fx.ground('f', GT.ARRAY, x, z, r * 1.15, r * 1.15, 0, 0.9 + i * 0.17, c, 0, 1.4); } R.castAnim(); }
      for (let i = w.L.length - 1; i >= 0; i--) { const s = w.L[i]; s.t += dt; if (!s.hit && s.t >= 0.42) { s.hit = true; const y = standY(s.x, s.z); R.area(s.x, s.z, s.r, dmg, { id: 'seal', stun: 0.9, kb: 5 }); R.shake(w.evo ? 0.4 : 0.22); R.snd('slam'); fx.ring(s.x, s.z, s.r * 1.8, c, 0.45); fx.ground('f', GT.CRACK, s.x, s.z, s.r * 1.4, s.r * 1.4, rand(TAU), 1.4, c, 0, Math.random()); for (let k = 0; k < 12 * fx.q; k++) { const a = rand(TAU); fx.part(PT.SMOKE, s.x + Math.cos(a) * s.r * 0.6, y + 0.2, s.z + Math.sin(a) * s.r * 0.6, Math.cos(a) * 9, 1.6, Math.sin(a) * 9, 0.7, 0.6, 1.7, [0.42, 0.33, 0.2], 0.55); } fx.burst(PT.SPARK, s.x, y + 0.3, s.z, 8, 12, 0.4, 0.35, 0.05, c, 0, -16, 0.9); if (w.evo) R.after(0.3, () => { R.area(s.x, s.z, s.r * 2, dmg * 0.45, { id: 'seal', kb: 4 }); fx.ring(s.x, s.z, s.r * 2.5, c, 0.5); }); } if (s.t > 0.85) w.L.splice(i, 1); }
    },
    draw(w, R) { for (const s of w.L) { if (s.t < 0) continue; const k = clamp(s.t / 0.42), y = standY(s.x, s.z) + 15 * (1 - k * k * k), o = clamp((0.85 - s.t) / 0.14), z = s.r * 0.62; R.fx.put('seal', s.x, y, s.z, z * o, s.a + (1 - k) * 2.5, 0, 1, s.hit ? 1 - 0.18 * Math.max(0, 1 - (s.t - 0.42) * 9) : 1); if (!s.hit) R.fx.part(PT.GLOW, s.x + rand(-1, 1) * z, y + 1.5 * z, s.z + rand(-1, 1) * z, 0, 5, 0, 0.3, 0.6, 0.1, [0.4, 1.4, 0.8]); } },
  },
  wave: {
    init(w) { w.cd = 0.4; w.L = []; },
    update(w, dt, R) {
      const S = R.S, l = w.lv, h = R.hero, dmg = 125 * (1 + 0.16 * (l - 1) + (l >= 3 ? 0.25 : 0) + (l >= 6 ? 0.6 : 0)) * (w.evo ? 1.3 : 1), sz = (l >= 4 ? 1.75 : 1.35) * S.area * (w.evo ? 1.95 : 1), rg = (l >= 4 ? 17 : 13) * (w.evo ? 1.3 : 1); w.cd -= dt;
      if (w.cd <= 0) { w.cd = (l >= 6 ? 1.0 : 1.35) * S.cd; const n = 1 + (l >= 2) + (l >= 5) + S.count, A = h.aimA; R.castAnim(); R.snd('slash'); const mk = (a) => w.L.push({ x: h.x + Math.cos(a) * 0.8, z: h.z + Math.sin(a) * 0.8, a, d: 0, hit: new Set(), s: sz }); for (let i = 0; i < n; i++) mk(A + (i - (n - 1) / 2) * 0.27); if (w.evo) for (let i = 0; i < Math.ceil(n / 2); i++) mk(A + Math.PI + (i - (Math.ceil(n / 2) - 1) / 2) * 0.35); if (w.evo) R.shake(0.12); }
      for (let i = w.L.length - 1; i >= 0; i--) { const s = w.L[i], v = 21 * dt; s.d += v; s.x += Math.cos(s.a) * v; s.z += Math.sin(s.a) * v; const nx = -Math.sin(s.a), nz = Math.cos(s.a); for (const o of [-0.6, 0, 0.6]) R.near(s.x + nx * o * s.s * 1.1, s.z + nz * o * s.s * 1.1, 0.72 * s.s, (f) => { if (s.hit.has(f)) return; s.hit.add(f); R.hit(f, dmg, { id: 'wave', kx: Math.cos(s.a) * 5, kz: Math.sin(s.a) * 5 }); }); if (s.d > rg) w.L.splice(i, 1); else s.f = clamp((rg - s.d) / 4); }
    },
    draw(w, R) { for (const s of w.L) { const c = w.evo ? [1.5, 1.35, 0.7] : WEAPONS.wave.col; R.fx.put('slash', s.x, standY(s.x, s.z) + 0.75, s.z, s.s * 1.5 * (0.7 + 0.3 * Math.min(1, s.d / 2)), Math.PI / 2 - s.a, 0.0, 1, 1, c[0], c[1], c[2], s.f * (w.evo ? 0.55 : 0.95)); } },
  },
  dragon: {
    init(w) { w.cd = 0.6; w.D = []; w.act = 0; w.pool = []; },
    spawn(w, R, i) { const gold = i === 1; const L = 10 + w.lv * 0.5 + (w.evo ? 3 : 0); const d = w.pool[i] ||= new Dragon(R.scene, { len: L, r: 0.36, a: gold ? [0.25, 0.12, 0.02] : [0.02, 0.12, 0.16], b: gold ? [0.85, 0.5, 0.1] : [0.1, 0.62, 0.66], g: gold ? [1.0, 0.8, 0.35] : [0.75, 0.95, 0.8], e: 0.85, seg: 58 }); d.len = L; d.visible = true; const h = R.hero; d.reset(h.x, h.y - 2, h.z, 0, 1, 0.3); d.a = rand(TAU); d.ph = i * Math.PI; d.vx = 0; d.vz = 0; d.hx = h.x; d.hz = h.z; d.hy = h.y; d.tgt = null; d.hits = new Map(); d.T = 0; w.D.push(d); R.snd('dragon'); },
    update(w, dt, R) {
      const S = R.S, l = w.lv, dmg = 125 * (1 + 0.17 * (l - 1) + (l >= 2 ? 0.15 : 0) + (l >= 4 ? 0.25 : 0) + (l >= 6 ? 0.6 : 0)) * (w.evo ? 1.4 : 1), dur = (l >= 3 ? 5.5 : 4) + S.count * 0.4; const N = w.evo ? 2 : 1;
      if (w.evo) { while (w.D.length < N) this.spawn(w, R, w.D.length); w.act = 9; } else if (w.act > 0) { w.act -= dt; if (w.act <= 0) { w.cd = (l >= 5 ? 3 : 4.6) * S.cd; for (const d of w.D) { R.fx.burst(PT.GLOW, d.pos.x, d.pos.y, d.pos.z, 16, 6, 0.6, 0.7, 0.1, [0.3, 1, 1.1]); d.visible = false; } w.D.length = 0; } } else { w.cd -= dt; if (w.cd <= 0) { w.act = dur; this.spawn(w, R, 0); } }
      for (const d of w.D) { d.T += dt; if (!d.tgt || d.tgt.dead || d.tgt.death > 0 || d.tt < 0) { d.tgt = R.dense(15); d.tt = 1.1; } d.tt -= dt; const h = R.hero, f = d.tgt, tx = f ? f.x : h.x + Math.cos(d.T * 1.5 + d.ph) * 6, tz = f ? f.z : h.z + Math.sin(d.T * 1.5 + d.ph) * 6; const dx = tx - d.hx, dz = tz - d.hz, dist = Math.hypot(dx, dz); const da = angDiff(d.a, Math.atan2(dz, dx) + Math.sin(d.T * 4) * 0.5); d.a += clamp(da, -4.6 * dt, 4.6 * dt); if (dist < 1.6) d.tgt = null; const v = 15.5; d.hx += Math.cos(d.a) * v * dt; d.hz += Math.sin(d.a) * v * dt; const ty = standY(d.hx, d.hz) + 1.5 + Math.sin(d.T * 3.1 + d.ph) * 0.9; d.hy = damp(d.hy, ty, 6, dt); d.open = 0.5 + 0.5 * Math.sin(d.T * 6); d.scale = 1; d.move(d.hx, d.hy, d.hz, dt);
        const hitAt = (x, z, r) => R.near(x, z, r, (q) => { const t = d.hits.get(q); if (t && d.T - t < 0.38) return; d.hits.set(q, d.T); R.hit(q, dmg, { id: 'dragon', kx: Math.cos(d.a) * 4, kz: Math.sin(d.a) * 4 }); }); hitAt(d.hx, d.hz, 1.7 * S.area); for (let i = 6; i < 50; i += 7) hitAt(d.pts[i].x, d.pts[i].z, 0.85 * S.area); if (d.hits.size > 400) d.hits.clear(); if (Math.random() < dt * 40) { const p = d.pts[Math.floor(rand(50))]; R.fx.part(PT.GLOW, p.x, p.y, p.z, rand(-1, 1), rand(1), rand(-1, 1), 0.7, 0.4, 0.05, d.glow); } }
    },
    draw(w, R) { for (const d of w.D) d.whiskers(R.fx); },
    dispose(w) { for (const d of w.pool) d?.dispose(); w.D.length = 0; w.pool = []; },
  },
};
export { newSword };
