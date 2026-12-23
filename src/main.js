// 一剑飞升：入口、镜头、状态机、存档
import * as THREE from 'three';
import { Pipeline } from './render/pipeline.js';
import { Stage } from './world/stage.js';
import { G } from './render/ink.js';
import { heightAt, standY, riverDist } from './world/terrain.js';
import { HeroModel, HOLO } from './actors/hero.js';
import { BUILD, FoeBatch, Dragon } from './actors/foes.js';
import { Fx, PT, GT } from './combat/fx.js';
import { Run } from './game/run.js';
import * as D from './game/data.js';
import { UI } from './ui/ui.js';
import { Audio } from './core/audio.js';
import { damp, clamp, lerp, smooth, rand, TAU } from './core/util.js';

const KEY = 'yijian_feisheng_v3';
const DEF = { gold: 0, meta: {}, heroes: ['qing'], hero: 'qing', stage: 0, tier: 0, open: 0, tiers: [0, 0, 0], best: {}, stats: {}, set: { master: 0.8, music: 0.55, sfx: 0.8, quality: 'auto', shake: 1 } };
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s ? { ...DEF, ...s, set: { ...DEF.set, ...s.set } } : structuredClone(DEF); } catch { return structuredClone(DEF); } };

class Game {
  constructor() {
    this.save = load(); this.audio = new Audio(); this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(48, 1, 0.3, 900); this.pipe = new Pipeline(document.getElementById('cv')); this.state = 'load'; this.keys = new Set(); this.mouse = { x: 0, y: 0, t: -99 }; this.inp = { mx: 0, mz: 0, dash: false, ult: false, aim: null }; this.camP = new THREE.Vector3(0, 8, 14); this.look = new THREE.Vector3(); this.cy = 0; this.fps = { n: 0, t: 0, bad: 0 };
  }
  async boot() {
    const ld = document.getElementById('load'), step = async (p, t) => { ld.style.setProperty('--p', p + '%'); document.getElementById('ldt').textContent = t; await new Promise((r) => setTimeout(r, 30)); };
    await step(12, '研墨铺绢……'); await Promise.race([Promise.all([document.fonts.load('40px MSZ', '一剑飞升0123'), document.fonts.load('600 16px NSS', '一剑飞升')]), new Promise((r) => setTimeout(r, 4000))]).catch(() => {});
    await step(30, '点染山河……'); this.stage = new Stage(this.scene); this.stage.load(Math.min(this.save.stage, this.save.open)); this.stageI = Math.min(this.save.stage, this.save.open);
    await step(58, '塑妖形……'); this.geo = {}; this.batches = {}; for (const k in BUILD) { this.geo[k] = BUILD[k](); this.batches[k] = new FoeBatch(this.scene, this.geo[k], D.FOE_CAP[k]); }
    await step(76, '祭飞剑……'); this.fx = new Fx(this.scene); this.setHero(this.save.hero); this.dr = new Dragon(this.scene, { len: 34, r: 1.12, a: [0.07, 0.012, 0.016], b: [0.42, 0.06, 0.03], g: [0.95, 0.52, 0.14], e: 0.32, seg: 110 }); this.dr.visible = false; this.ui = new UI(this); this.applySet(); this.bind();
    await step(92, '试剑……'); this.warm(); this.toTitle(); await step(100, '山门已开'); ld.classList.add('out'); let last = performance.now(); const loop = (n) => { requestAnimationFrame(loop); const dt = Math.min(0.1, (n - last) / 1000); last = n; if (!this.manual) this.frame(dt); }; requestAnimationFrame(loop);
  }
  /** 预热着色器，避免首次出现时卡顿 */
  warm() { this.fx.begin(this.cam); for (const k in this.batches) { const b = this.batches[k]; b.begin(); b.put(0, -50, 0, 0, 1, 0, 0, 0, 0, 0); b.end(); } for (const k in this.fx.lists) this.fx.put(k, 0, -50, 0, 1); this.fx.sword(0, -50, 0, 0, 0, 1, 1, 0, [1, 1, 1]); this.dr.visible = true; this.dr.reset(0, -50, 0); this.dr.move(0, -50, 1, 0.016); this.holo.setVisible(true); this.fx.end(0); this.frameCam(0.016); this.pipe.render(this.scene, this.cam); this.dr.visible = false; this.holo.setVisible(false); }
  setHero(k) { this.model?.dispose(); this.holo?.dispose(); this.model = new HeroModel(this.scene, k); this.holo = new HeroModel(this.scene, k, { scale: 5.4, holo: true }); this.holo.setVisible(false); }
  setStage(i) { if (this.stageI === i) return; this.stageI = i; this.stage.load(i); this.fx.clear(); }
  bossDragon() { return this.dr; }
  persist() { try { localStorage.setItem(KEY, JSON.stringify(this.save)); } catch { /* 隐私模式下忽略 */ } }
  stat(k) { this.save.stats[k] = (this.save.stats[k] || 0) + 1; if (k === 'boss_xing' && this.run && this.save.open === this.run.stageIdx && this.save.open < 2) { this.save.open++; this.run.unlock = ['新天地已开启']; } }
  applySet() { const s = this.save.set; Object.assign(this.audio.vol, { master: s.master, music: s.music, sfx: s.sfx }); this.audio.setVol(); const q = s.quality === 'auto' ? this.autoQ || 'high' : s.quality; if (q !== this.pipe.qName) this.pipe.setQuality(q); this.fx && (this.fx.q = { high: 1, mid: 0.75, low: 0.5 }[q]); }

  /* —— 状态 —— */
  toTitle() { this.run?.dispose(); this.run = null; this.state = 'title'; this.fx.clear(); this.stage.setTime(0.15); this.model.setVisible(true); this.model.sInit = false; const x = this.stage.def.seed === 1 ? 0 : 0; this.tp = this.findCliff(); this.audio.mood('title'); this.ui.title_(); Object.assign(this.pipe.fx, { ink: 0, hurt: 0, dark: 0, flash: 0, sat: 1, zoom: 0 }); }
  /** 标题机位：面向北方云海的崖边 */
  findCliff() { let best = null, bs = -1; for (let x = -32; x <= 32; x += 4) { let z = -60; for (; z > -115; z -= 0.5) if (heightAt(x, z) < -1.2) break; z += 2.6; let q = 99; for (const o of this.stage.obst) q = Math.min(q, Math.hypot(o.x - x, o.z - z - 2) - o.r); const sc = Math.min(riverDist(x, z), 22) + Math.min(q, 7) * 3; if (sc > bs) { bs = sc; best = { x, z }; } } return best; }
  startRun() { this.fx.clear(); this.run?.dispose(); this.model.setVisible(true); this.holo.setVisible(false); this.run = new Run(this, { heroKey: this.save.hero, stageIdx: this.stageI, tier: this.save.tier, meta: this.save.meta }); this.state = 'run'; this.ui.startHud(this.run); this.audio.mood('battle'); this.intro = 1; this.camP.set(0, standY(0, 3) + 3.2, 3 + 9); const n = this.stage.def; this.ui.title(n.name, n.sub, '#ffd97a', 2.4); Object.assign(this.pipe.fx, { ink: 1, hurt: 0, dark: 0, flash: 0 }); }
  pause() { if (this.state !== 'run' || this.run.over) return; this.state = 'pause'; this.ui.pause(); this.audio.play('click'); }
  resume() { this.ui.close(); this.state = 'run'; this.audio.play('click'); }
  onOver(won) { setTimeout(() => this.finish(won), won ? 200 : 1500); }
  finish(won, quit) {
    const r = this.run; if (!r || this.state === 'over') return; const s = this.save; this.state = 'over'; const earned = Math.round((r.gold + r.kills * 0.07 * r.S.gold + r.time * 0.15 * r.S.gold + (won ? 250 * r.S.gold : 0)) - (r.paid || 0)); r.paid = (r.paid || 0) + earned; s.gold += earned; const u = r.unlock || []; if (won && r.tier >= (s.tiers[r.stageIdx] || 0) && r.tier < 9) { s.tiers[r.stageIdx] = r.tier + 1; u.push(`${this.stage.def.name} · 更高劫数已开启`); } const b = s.best[r.stageIdx]; if (!b || r.time > b.t) s.best[r.stageIdx] = { t: r.time, k: r.kills }; this.persist();
    this.ui.result(r, won, earned, u, () => this.startRun(), () => this.toTitle(), won ? () => { r.won = false; r.endless = true; r.nextBoss = r.time + 45; r.hero.inv = 2; r.unlock = []; this.state = 'run'; this.ui.title('逆天再战', '天道无尽，此剑不休', '#ff7a4a'); } : null);
  }
  onRealm(i) { if (i === 2) this.ui.toast('金丹已成 · 御剑凌空'); if (i === 4) this.ui.toast('法相常驻'); }
  /** 局内暂停式选择队列 */
  pump() { const r = this.run; if (this.state !== 'run' || r.over || r.won || r.ult || (r.trib && r.trib.done)) return; if (r.pend > 0) { const O = r.options(); if (O.every((o) => ['heal', 'gold', 'power'].includes(o.kind))) { r.pend--; const o = O[r.hero.hp < r.S.hp * 0.5 ? 0 : 2]; r.take(o); this.ui.toast(o.kind === 'heal' ? '顿悟 · 气血尽复' : '顿悟 · 修为精进'); this.audio.play('level', 0.5); return; } this.state = 'pick'; r.model.cast = 0; this.ui.choose('lv', O, (o) => { r.pend--; r.take(o); this.state = 'run'; r.hero.inv = Math.max(r.hero.inv, 0.6); if (!r.pend) this.fx.ring(r.hero.x, r.hero.z, 5, [0.5, 1.6, 1.2], 0.5); }); } else if (r.queue.length) { const q = r.queue.shift(); this.state = 'pick'; if (q === 'fruit') this.ui.choose('fruit', r.fruitOptions(), (o) => { r.take(o); this.state = 'run'; r.hero.inv = Math.max(r.hero.inv, 1); }); else this.ui.chest(r.chestLoot(), () => { this.state = 'run'; r.hero.inv = Math.max(r.hero.inv, 0.6); }); } }

  /* —— 输入 —— */
  bind() {
    const K = this.keys, I = this.inp; addEventListener('resize', () => this.pipe.resize(innerWidth, innerHeight)); addEventListener('keydown', (e) => { if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault(); if (e.repeat) return; K.add(e.code); if (e.code === 'Space' || e.code === 'ShiftLeft') I.dash = true; if (e.code === 'KeyQ' || e.code === 'KeyE') I.ult = true; }); addEventListener('keyup', (e) => K.delete(e.code)); addEventListener('blur', () => { K.clear(); if (this.state === 'run' && !this.manual) this.pause(); }); addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.t = performance.now(); }); addEventListener('mousedown', (e) => { if (this.state === 'run' && e.button === 2) I.ult = true; if (this.state === 'run' && e.button === 0 && e.target.id !== 'pz') I.dash = true; }); addEventListener('pointerdown', () => this.audio.start(), { once: false });
    const T = document.getElementById('touch'); if (matchMedia('(pointer:coarse)').matches) { T.innerHTML = `<button class="tb" style="right:26px;bottom:104px" data-t="dash">影</button><button class="tb" style="right:116px;bottom:70px" data-t="ult">绝</button>`; T.addEventListener('touchstart', (e) => { const b = e.target.dataset?.t; if (b) { I[b] = true; e.preventDefault(); } }); const cv = document.getElementById('cv'); let id = null, ox, oy, j; const end = () => { id = null; j?.remove(); j = null; this.joy = null; }; cv.addEventListener('touchstart', (e) => { if (this.state !== 'run' || id !== null) return; const t = e.changedTouches[0]; id = t.identifier; ox = t.clientX; oy = t.clientY; j = document.createElement('div'); j.id = 'joy'; j.innerHTML = '<i></i>'; j.style.left = ox + 'px'; j.style.top = oy + 'px'; T.append(j); }); addEventListener('touchmove', (e) => { for (const t of e.changedTouches) if (t.identifier === id) { let x = (t.clientX - ox) / 50, y = (t.clientY - oy) / 50; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } this.joy = [x, y]; j.firstChild.style.transform = `translate(${x * 40}px,${y * 40}px)`; } }, { passive: true }); addEventListener('touchend', (e) => { for (const t of e.changedTouches) if (t.identifier === id) end(); }); addEventListener('touchcancel', end); }
  }
  readInput() {
    const K = this.keys, I = this.inp, on = (...a) => a.some((k) => K.has(k)); I.mx = (on('KeyD', 'ArrowRight') ? 1 : 0) - (on('KeyA', 'ArrowLeft') ? 1 : 0); I.mz = (on('KeyS', 'ArrowDown') ? 1 : 0) - (on('KeyW', 'ArrowUp') ? 1 : 0); if (this.joy) [I.mx, I.mz] = this.joy; const gp = navigator.getGamepads?.()[0]; I.aim = null;
    if (gp) { const [x, y, rx, ry] = gp.axes; if (Math.hypot(x, y) > 0.2) { I.mx = x; I.mz = y; } if (Math.hypot(rx, ry) > 0.35) I.aim = Math.atan2(ry, rx); const b = (i) => gp.buttons[i]?.pressed; if (b(0) && !this.gA) I.dash = true; this.gA = b(0); if ((b(2) || b(3)) && !this.gB) I.ult = true; this.gB = b(2) || b(3); }
    if (I.aim === null && performance.now() - this.mouse.t < 2500) { _r.set((this.mouse.x / innerWidth) * 2 - 1, 1 - (this.mouse.y / innerHeight) * 2, 0.5).unproject(this.cam).sub(this.cam.position); if (_r.y < -0.01) { const k = (this.run.hero.y + 0.8 - this.cam.position.y) / _r.y; I.aim = Math.atan2(this.cam.position.z + _r.z * k - this.run.hero.z, this.cam.position.x + _r.x * k - this.run.hero.x); } }
  }

  /* —— 帧 —— */
  frame(dt) {
    G.uReal.value += dt; const P = this.pipe.fx, r = this.run; this.fx.begin(this.cam);
    if (this.state === 'title') { G.uTime.value += dt; const t = this.tp, y = standY(t.x, t.z); this.model.update(dt, { x: t.x, y, z: t.z, yaw: Math.PI + 0.55, speed: 0 }); if (Math.random() < dt * 9) this.fx.part(PT.PETAL, t.x + rand(-9, 9), y + rand(2, 7), t.z + rand(-10, 7), 1.6, -0.5, -0.5, 7, 0.09, 0.09, this.stage.def.petal, 0.95, -0.1); const M = this.model, s = Math.sin; for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45, R0 = 1.25; const yaw = M.yaw, bx = -s(yaw), bz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -s(yaw); this.fx.sword(t.x + bx * 0.75 + rx * s(a) * R0, y + 1.25 + Math.cos(a) * R0 + 0.06 * s(G.uReal.value * 1.4 + i), t.z + bz * 0.75 + rz * s(a) * R0, rx * s(a), Math.cos(a), rz * s(a), 0.95, a, M.C.glow, 0.45); } }
    else if (r) {
      const live = this.state === 'run' || (this.state === 'over' && r.over); if (live) { this.readInput(); r.update(dt, this.inp); this.inp.dash = this.inp.ult = false; const h = r.hero, mv = Math.hypot(h.vx, h.vz) / r.S.speed; this.model.scale = 1; this.model.root.scale.setScalar(1); if (!r.over) { this.model.wind.set(0.4 - h.vx * 0.05, 0, 0.3 - h.vz * 0.05); this.model.update(r.dt, { x: h.x, y: h.y, z: h.z, yaw: h.yaw, speed: Math.min(1.3, mv), fly: r.realm >= 2, dash: h.dashT > 0, ult: !!r.ult || (r.trib && r.trib.done) }); } this.pump(); }
      r.draw(live ? r.dt : 0); this.ui.upd(r); this.stage.setTime(Math.min(3, r.time / 205)); this.audio.inten = clamp(r.time / 380 + r.foes.length / 700);
      // 法相
      const want = r.over ? 0 : r.ult ? 1 : r.trib?.done ? 1 : r.realm >= 6 ? 0.34 : r.realm >= 4 ? 0.22 : 0; HOLO.uHolo.value = damp(HOLO.uHolo.value, want * (r.realm >= 3 || r.ult ? 1 : 0.6), 4, dt); const on = HOLO.uHolo.value > 0.02; this.holo.setVisible(on); if (on) { const g = this.model.C.glow; HOLO.uHoloCol.value.set(g[0], g[1], g[2]).lerp(_g.set(1.3, 0.95, 0.45), 0.55); const h = r.hero; this.holo.ult = 0; this.holo.update(live ? r.dt : 0, { x: h.x, y: h.y - 0.6, z: h.z - 3.2, yaw: 0, speed: 0, ult: !!r.ult }); }
      P.ink = damp(P.ink, r.over ? 1 : r.inkT > 0 ? 1 : 0, r.inkT > 0 ? 26 : 5, dt); P.hurt = damp(P.hurt, h_low(r) ? 0.35 + 0.2 * Math.sin(G.uReal.value * 6) : 0, 4, dt); P.dark = damp(P.dark, r.dimT > 0 ? 0.8 : r.trib && !r.trib.done ? 0.5 : r.ult ? 0.35 : 0, 4, dt); P.flash = Math.max(0, P.flash - dt * 2.2); P.ca = damp(P.ca, r.shakeA > 0.3 ? r.shakeA : 0, 8, dt); P.sat = damp(P.sat, r.trib ? 0.8 : 1.04, 3, dt);
      this.arrows(r);
    }
    G.uFx.value = damp(G.uFx.value, r && this.state !== 'title' ? lerp(1, 0.58, clamp((r.realm - 1) / 5)) : 1, 3, dt); P.expo = this.stage.expo; this.frameCam(dt); this.fx.end(this.state === 'run' || this.state === 'title' ? (r?.dt ?? dt) : 0); this.pipe.render(this.scene, this.cam); this.watch(dt);
  }
  frameCam(dt) {
    const c = this.cam, asp = innerWidth / innerHeight; c.aspect = asp; const r = this.run; let fov = 48;
    if (this.state === 'title' || !r) { const t = this.tp || { x: 0, z: 0 }, y = standY(t.x, t.z), a = G.uReal.value * 0.11, w = asp < 1 ? 0 : 0.9; c.position.set(t.x + 1.5 + Math.sin(a) * 0.45, y + 1.02 + Math.sin(a * 1.3) * 0.08, t.z + 4.9); this.look.set(t.x + 0.35 - w * 0.55, y + 1.72, t.z - 4); c.fov = 46; c.updateProjectionMatrix(); c.lookAt(this.look); this.pipe.shadowSpan = 9; this.pipe.shadowFocus.set(t.x, y, t.z); G.uHero.value.set(t.x, y, t.z); G.uHeroScr.value.set(-9, -9, 0); c.updateMatrixWorld(); return; }
    const h = r.hero, tall = asp < 1 ? 1.35 : 1; this.intro = Math.max(0, (this.intro || 0) - dt * 0.55); const kk = smooth(0, 1, Math.max(this.intro, Math.min(1, r.kick * 1.5))); let dist = (18.2 + r.realm * 0.75 + (r.boss ? 2.2 : 0) + (r.ult ? 3 : 0) + (r.S.scale - 1) * 5) * tall, pitch = 0.8; dist = lerp(dist, 8.5, kk); pitch = lerp(pitch, 0.24, kk); this.cd = damp(this.cd || dist, dist, 3.2, dt); this.cp = damp(this.cp || pitch, pitch, 4.5, dt);
    const lx = h.x + h.vx * 0.12, lz = h.z + h.vz * 0.12; if (Math.hypot(this.look.x - lx, this.look.z - lz) > 30) this.look.set(lx, h.y, lz); this.look.x = damp(this.look.x, lx, 9, dt); this.look.z = damp(this.look.z, lz, 9, dt); this.look.y = damp(this.look.y, h.y + 1 + kk * 0.7, 6, dt); const s = r.shakeA * r.shakeA * 0.95 * this.save.set.shake, T = G.uReal.value * 47; const sx = s * Math.sin(T * 1.1) * 0.9, sy = s * Math.sin(T * 1.37 + 2);
    c.position.set(this.look.x + sx, this.look.y + Math.sin(this.cp) * this.cd + sy, this.look.z + Math.cos(this.cp) * this.cd + s * Math.sin(T * 0.9 + 4) * 0.6); c.fov = fov; c.updateProjectionMatrix(); _r.copy(this.look); _r.x += sx * 0.7; _r.z -= 0.8; c.lookAt(_r); c.updateMatrixWorld();
    this.pipe.shadowSpan = lerp(17 + r.realm * 0.8, 14, kk) * tall * 1.2; this.pipe.shadowFocus.set(this.look.x, h.y, this.look.z - 3.5); G.uHero.value.set(h.x, h.y, h.z); _r.set(h.x, h.y + 1.1, h.z).project(c); G.uHeroScr.value.set(_r.x * 0.5 + 0.5, _r.y * 0.5 + 0.5, c.position.distanceTo(_g.set(h.x, h.y + 1, h.z)));
  }
  /** 屏外目标指示 */
  arrows(r) { const L = [], add = (x, y, z, c, t) => { _r.set(x, y + 1, z).project(this.cam); if (Math.abs(_r.x) < 0.94 && Math.abs(_r.y) < 0.92) return; let dx = _r.x, dy = -_r.y; const m = Math.max(Math.abs(dx) / 0.9, Math.abs(dy) / 0.8); dx /= m; dy /= m; L.push({ x: (dx * 0.5 + 0.5) * innerWidth, y: (dy * 0.5 + 0.5) * innerHeight, r: (Math.atan2(dy * innerHeight, dx * innerWidth) * 180) / Math.PI + 90, c, t }); }; if (r.boss) add(r.boss.x, r.boss.y, r.boss.z, '#ff5a2a', '妖'); for (const e of r.items) if (e.k === 'chest' && L.length < 5) add(e.x, e.y, e.z, '#e3b456', '宝'); this.ui.arrows(L); }
  /** 自动画质 */
  watch(dt) { if (this.save.set.quality !== 'auto' || this.manual || document.hidden || this.state !== 'run') return; const f = this.fps; f.t += dt; f.n++; if (f.t > 3) { const ms = (f.t / f.n) * 1000; f.t = f.n = 0; f.bad = ms > 23 ? f.bad + 1 : 0; if (f.bad >= 2 && ms < 95) { f.bad = 0; const q = { high: 'mid', mid: 'low' }[this.pipe.qName]; if (q) { this.autoQ = q; this.applySet(); } } } }
}
const _r = new THREE.Vector3(), _g = new THREE.Vector3(); const h_low = (r) => !r.over && r.hero.hp < r.S.hp * 0.3;

window.__gT = () => G.uTime.value;
const game = new Game(); window.__game = game; game.D = D; game.PT = PT; game.GT = GT;
game.boot().catch((e) => { console.error(e); document.getElementById('ldt').textContent = '启动失败：' + e.message + '（需要支持 WebGL2 的浏览器）'; });
