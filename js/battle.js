/* ===== 九阴九阳 · 八荒问道 —— 实时战斗引擎 ===== */
"use strict";

const Battle = {
  on: false, cfg: null, t: 0,
  AW: 1800, AH: 1150,
  P: null, foes: [], projs: [], tels: [], fields: [], fx: [], parts: [], texts: [], pend: [], orbits: [], clones: [], props: [], orbs: [], minis: [],
  cam: { x: 0, y: 0, shake: 0, zoom: 1, zt: 1, s: 1 },
  hitstop: 0, slow: 1, slowT: 0,
  keys: {}, mouse: { x: 0, y: 0, wx: 0, wy: 0, down: false, rdown: false, last: -99 },
  touch: { active: false, id: null, sx: 0, sy: 0, dx: 0, dy: 0 },
  wave: 0, kills: 0, combo: 0, comboT: 0, maxCombo: 0,
  loot: null, ended: false, endT: 0, paused: false, banner: null, boss: null,

  /* ---------- 精灵 ---------- */
  getSprite(def, h) {
    if (!def) return null;
    if (def.sp && def.sp.startsWith("p:")) {
      const ck = "P|" + def.sp + "|" + (def.color || "") + "|" + h;
      if (Assets.cache[ck]) return Assets.cache[ck];
      const c = document.createElement("canvas"); c.width = h * 1.6; c.height = h * 1.3;
      const g = c.getContext("2d"); g.translate(c.width / 2, c.height * 0.85);
      this.drawProc(g, def.sp.slice(2), h, def.color || "#555", 0, 1);
      Assets.cache[ck] = c; return c;
    }
    return Assets.sprite(def.sp, h, def.tint || null, def.tintA || 0.45);
  },

  /* ---------- 开战 ---------- */
  start(cfg) {
    this.cfg = cfg;
    this.on = true; this.ended = false; this.paused = false; this.endT = 0;
    this.t = 0; this.wave = -1; this.kills = 0; this.combo = 0; this.maxCombo = 0; this.comboT = 0;
    this.foes = []; this.projs = []; this.tels = []; this.fields = []; this.fx = []; this.parts = []; this.texts = [];
    this.pend = []; this.orbits = []; this.clones = []; this.orbs = []; this.minis = [];
    this.hitstop = 0; this.slow = 1; this.slowT = 0; this.boss = null; this.banner = null;
    this.loot = { exp: 0, stones: 0, items: {}, gear: [], mastery: {} };
    this.region = D.REGIONS[cfg.region != null ? cfg.region : 0];
    this.AW = cfg.big ? 2100 : 1800; this.AH = cfg.big ? 1300 : 1150;
    const st = M.stats(), h = S.hero;
    const sf = h.slots.shenfa ? D.SKILLS[h.slots.shenfa].dash : { dist: 170, cd: 0.7, charges: 1 };
    this.P = {
      x: this.AW / 2, y: this.AH / 2 + 120, vx: 0, vy: 0, r: 20,
      hp: Math.max(1, Math.min(st.maxHp, h.hp || st.maxHp)), maxHp: st.maxHp, mp: Math.min(st.maxMp, h.mp || st.maxMp), maxMp: st.maxMp,
      atk: st.atk * (h.injury > 0 ? 0.8 : 1), def: st.def, spd: st.spd, st,
      rage: cfg.rage || 0, face: -Math.PI / 2, flip: 1, inv: cfg.guard ? 2 : 0.8,
      dash: { ...sf, charges: sf.charges + st.dash, max: sf.charges + st.dash, cdT: 0, t: 0, dx: 0, dy: 0 },
      mv: null, mvT: 0, combo: 0, comboWin: 0, queued: false, hitDone: false,
      cds: { l0: 0, l1: 0, s0: 0, s1: 0 }, potCd: 0, flash: 0, burn: 0, chill: 0,
      wings: 0, critNext: false, dmgBuff: 1, trail: [], walk: 0, lastHitT: 0,
    };
    if (st.m && st.m.startGuard) this.P.inv = 2;
    this.cam.x = this.P.x; this.cam.y = this.P.y; this.cam.shake = 0; this.cam.zoom = 1; this.cam.zt = 1;
    // 布景
    this.props = [];
    const rnd = U.seeded(Math.floor(Math.random() * 1e9));
    const nRock = 5 + Math.floor(rnd() * 4);
    for (let i = 0; i < nRock; i++) {
      const x = 180 + rnd() * (this.AW - 360), y = 180 + rnd() * (this.AH - 360);
      if (U.dist(x, y, this.P.x, this.P.y) < 220) continue;
      this.props.push({ x, y, r: 26 + rnd() * 26, kind: "rock", seed: rnd() * 1000, solid: true });
    }
    for (let i = 0; i < 40; i++) this.props.push({ x: rnd() * this.AW, y: rnd() * this.AH, r: 10, kind: rnd() < 0.6 ? "grass" : "stone", seed: rnd() * 1000 });
    // 宠物
    if (h.pet) this.minis.push({ kind: "pet", x: this.P.x - 40, y: this.P.y, t: 0, cd: 1, ang: 0 });
    this.nextWave();
    SFX.playMusic(cfg.boss ? "boss" : "battle");
    UI.showBattle(true);
    if (cfg.intro) this.showBanner(cfg.intro, cfg.introSub || "", 2.2);
  },

  showBanner(text, sub = "", dur = 1.8) { this.banner = { text, sub, t: dur, max: dur }; },

  nextWave() {
    this.wave++;
    const cfg = this.cfg;
    if (cfg.trial === "thunder") { this.startThunderWave(); return; }
    if (this.wave >= cfg.waves.length) { this.finish(true); return; }
    const list = cfg.waves[this.wave];
    if (cfg.waves.length > 1 && this.wave > 0 || cfg.waves.length > 1 && !cfg.intro) {
      const isBossWave = list.some(e => e.boss);
      if (!isBossWave) this.showBanner(`第 ${CN_NUM[this.wave + 1] || this.wave + 1} 波`, `余 ${cfg.waves.length - this.wave - 1} 波`, 1.3);
    }
    list.forEach((e, i) => this.pend.push({ t: 0.35 + i * 0.12, fn: () => this.spawnFoe(e.id, e.lv, e) }));
  },

  spawnFoe(id, lv, o = {}) {
    const isBoss = o.def ? !!o.boss : !!D.BOSSES[id];
    const def = o.def || D.BOSSES[id] || D.ENEMIES[id];
    if (!def) return null;
    const P = this.P;
    let x, y, tries = 0;
    do {
      if (o.x != null) { x = o.x; y = o.y; break; }
      const a = Math.random() * Math.PI * 2, d = isBoss ? 380 : U.rf(360, 620);
      x = U.clamp(P.x + Math.cos(a) * d, 80, this.AW - 80); y = U.clamp(P.y + Math.sin(a) * d, 80, this.AH - 80);
    } while (U.dist(x, y, P.x, P.y) < 300 && ++tries < 12);
    const elite = !!o.elite && !isBoss;
    const rf = M.realmOf(Math.min(lv, D.MAX_L)); // 高境界敌人额外成长，抵消功法与神通的叠加
    const hpM = (isBoss ? def.hp * 5 * (1 + 0.35 * rf) : def.hp * 1.4 * (1 + 0.2 * rf)) * (elite ? 3 : 1) * (o.hpMul || 1);
    const e = {
      id, def, name: (elite ? "精英·" : "") + def.name, lv,
      x, y, vx: 0, vy: 0, r: Math.max(16, def.h * 0.28), h: def.h * (elite ? 1.18 : 1),
      maxHp: Math.round(62 * Math.pow(1.34, lv) * hpM), atk: 15 * Math.pow(1.31, lv) * (1 + 0.12 * rf) * def.atk * (elite ? 1.3 : 1) * (o.atkMul || 1),
      dfn: 4 * Math.pow(1.31, lv) * (isBoss ? 1.3 : 1), spd: def.spd * (elite ? 1.1 : 1),
      ai: isBoss ? "boss" : def.ai, boss: isBoss, elite, el: def.el,
      state: "spawn", st: 0.6, cd: U.rf(0.6, 1.4), face: 1, flash: 0, stun: 0, freeze: 0, chill: 0, frz: 0,
      burn: 0, burnD: 0, ab: 0, root: 0, anim: Math.random() * 10, pat: 0, phase: 1, hitCd: 0, dead: false,
      affix: elite ? U.pick(["狂暴", "坚甲", "吸血", "迅捷"]) : null,
    };
    if (e.affix === "坚甲") e.dfn *= 2; if (e.affix === "迅捷") e.spd *= 1.35; if (e.affix === "狂暴") e.atk *= 1.3;
    if (isBoss) { e.r = def.h * 0.3; e.state = "intro"; e.st = 1.6; e.cd = 1.2; this.boss = e;
      this.showBanner(def.name, def.title, 2.2); this.cam.zt = 1.15; this.slow = 0.5; this.slowT = 0.8; SFX.play("bell"); }
    if (def.mirror) { e.wt = M.weaponType(); e.name = "心魔·" + S.hero.name; }
    e.hp = e.maxHp;
    this.foes.push(e);
    // 召唤阵
    this.fx.push({ kind: "summon", x, y, t: 0.6, max: 0.6, r: e.r * 2.2, color: isBoss ? "#9c2323" : "#3a3530" });
    return e;
  },

  /* ---------- 雷劫 ---------- */
  startThunderWave() {
    const n = this.wave;
    if (n >= 9) { this.finish(true); return; }
    this.showBanner(`第${CN_NUM[n + 1]}重雷劫`, n === 8 ? "最后一劫，天威浩荡！" : "", 1.6);
    SFX.play("thunder");
    this.trialT = 7 + n * 0.6;
    this.trialStrikeT = 0.6;
    const spirits = Math.floor(n / 2) + 1;
    for (let i = 0; i < spirits; i++) this.pend.push({ t: 0.5 + i * 0.3, fn: () => this.spawnFoe("thunderspirit", this.cfg.lv, { hpMul: 0.7 }) });
  },

  /* ---------- 主更新 ---------- */
  update(rdt) {
    if (!this.on || this.paused) return;
    let dt = Math.min(rdt, 0.05);
    if (this.hitstop > 0) { this.hitstop -= dt; this.updateFx(dt * 0.2); return; }
    if (this.slowT > 0) { this.slowT -= dt; if (this.slowT <= 0) this.slow = 1; }
    dt *= this.slow;
    this.t += dt;
    const P = this.P;
    // 延迟事件
    for (let i = this.pend.length - 1; i >= 0; i--) { const p = this.pend[i]; p.t -= dt; if (p.t <= 0) { this.pend.splice(i, 1); p.fn(); } }
    if (this.ended) {
      this.endT -= rdt;
      this.updateFx(dt); this.updateOrbs(dt);
      if (this.endT <= 0 && !this.endDone) { this.endDone = true; this.cfg.onEnd && this.cfg.onEnd(this.result); }
      return;
    }
    this.updatePlayer(dt);
    this.updateFoes(dt);
    this.updateProjs(dt);
    this.updateTels(dt);
    this.updateFields(dt);
    this.updateOrbits(dt);
    this.updateMinis(dt);
    this.updateOrbs(dt);
    this.updateFx(dt);
    if (this.comboT > 0) { this.comboT -= dt; if (this.comboT <= 0) this.combo = 0; }
    // 雷劫
    if (this.cfg.trial === "thunder" && this.wave < 9) {
      this.trialT -= dt; this.trialStrikeT -= dt;
      if (this.trialStrikeT <= 0) {
        const n = this.wave;
        this.trialStrikeT = Math.max(0.28, 1.1 - n * 0.09);
        const cnt = 1 + Math.floor(n / 2);
        for (let i = 0; i < cnt; i++) {
          const x = i === 0 ? P.x + P.vx * 0.5 : P.x + U.rf(-300, 300), y = i === 0 ? P.y + P.vy * 0.5 : P.y + U.rf(-240, 240);
          this.tel({ shape: "circle", x, y, r: 70 + n * 4, t: 0.9, dmg: this.foeAtk(this.cfg.lv) * (1.4 + n * 0.16), el: "thunder", style: "thunder", onFire: (tl) => { this.boltFx(tl.x, tl.y); } });
        }
      }
      if (this.trialT <= 0) { for (const e of this.foes) if (!e.dead) this.killFoe(e, true); this.nextWave(); }
    } else if (!this.foes.some(e => !e.dead) && !this.pend.length && this.wave >= 0) {
      this.nextWave();
    }
    // 相机
    const c = this.cam;
    const lookX = P.x + Math.cos(P.face) * 60, lookY = P.y + Math.sin(P.face) * 40;
    c.x += (lookX - c.x) * Math.min(1, rdt * 5); c.y += (lookY - c.y) * Math.min(1, rdt * 5);
    c.zoom += (c.zt - c.zoom) * Math.min(1, rdt * 4);
    if (c.zt !== 1 && this.slowT <= 0) c.zt = 1;
    c.shake = Math.max(0, c.shake - rdt * 40);
    if (this.banner) { this.banner.t -= rdt; if (this.banner.t <= 0) this.banner = null; }
  },

  /* ---------- 输入 ---------- */
  inputDir() {
    const k = this.keys;
    let dx = (k.d || k.arrowright ? 1 : 0) - (k.a || k.arrowleft ? 1 : 0);
    let dy = (k.s || k.arrowdown ? 1 : 0) - (k.w || k.arrowup ? 1 : 0);
    if (this.touch.active) { dx = this.touch.dx; dy = this.touch.dy; }
    const l = Math.hypot(dx, dy);
    if (l > 1) { dx /= l; dy /= l; }
    return [dx, dy];
  },
  aimAngle() {
    const P = this.P;
    const useMouse = !this.touch.used && (this.t - this.mouse.last < 3 || this.mouse.down) && !Game.isTouch;
    if (useMouse) return U.ang(P.x, P.y, this.mouse.wx, this.mouse.wy);
    // 自动索敌
    const [dx, dy] = this.inputDir();
    let best = null, bd = 520 * 520;
    for (const e of this.foes) {
      if (e.dead || e.state === "spawn") continue;
      let d = U.d2(P.x, P.y, e.x, e.y);
      if (dx || dy) { const a = U.ang(P.x, P.y, e.x, e.y), mv = Math.atan2(dy, dx); if (Math.abs(U.angDiff(a, mv)) > 1.4) d *= 2.2; }
      if (e.boss) d *= 0.8;
      if (d < bd) { bd = d; best = e; }
    }
    if (best) return U.ang(P.x, P.y, best.x, best.y);
    if (dx || dy) return Math.atan2(dy, dx);
    return P.face;
  },
  press(action) {
    if (!this.on || this.ended || this.paused) return;
    SFX.resume();
    const P = this.P;
    switch (action) {
      case "atk": if (P.mv) P.queued = true; else this.startMove(); break;
      case "dash": this.doDash(); break;
      case "l0": this.castLingji(0); break;
      case "l1": this.castLingji(1); break;
      case "s0": this.castShentong(0); break;
      case "s1": this.castShentong(1); break;
      case "ult": this.castUlt(); break;
      case "pot": this.usePotion("hp"); break;
      case "potmp": this.usePotion("mp"); break;
    }
  },

  /* ---------- 玩家 ---------- */
  updatePlayer(dt) {
    const P = this.P, st = P.st;
    P.inv = Math.max(0, P.inv - dt); P.flash = Math.max(0, P.flash - dt); P.potCd = Math.max(0, P.potCd - dt);
    for (const k in P.cds) P.cds[k] = Math.max(0, P.cds[k] - dt);
    P.wings = Math.max(0, P.wings - dt);
    P.mp = Math.min(P.maxMp, P.mp + P.maxMp * st.mpRegen / 100 * dt);
    if (st.regen) P.hp = Math.min(P.maxHp, P.hp + P.maxHp * st.regen / 100 * dt);
    if (P.burn > 0) { P.burn -= dt; P.hp -= P.maxHp * 0.012 * dt; if (P.hp <= 0) { this.playerDown(); return; } }
    P.chill = Math.max(0, P.chill - dt);
    // 闪避充能
    const d = P.dash;
    if (d.charges < d.max) { d.cdT -= dt; if (d.cdT <= 0) { d.charges++; d.cdT = d.cd; } }
    if (this.keys.attackHeld || this.mouse.down) { if (!P.mv) this.startMove(); else P.queued = true; }
    // 冲刺中
    if (d.t > 0) {
      d.t -= dt;
      const sp = d.dist / 0.16;
      P.x += d.dx * sp * dt; P.y += d.dy * sp * dt;
      if (Math.random() < 0.9) P.trail.push({ x: P.x, y: P.y, t: 0.3, flip: P.flip });
      if (d.trail === "thunder") for (const e of this.foes) if (!e.dead && !e._dashHit && U.dist(P.x, P.y, e.x, e.y) < e.r + 40) { e._dashHit = true; this.hitFoe(e, d.m || 1, { el: "thunder", kb: 80 }); }
      this.collideWorld(P);
      return;
    }
    const [mx, my] = this.inputDir();
    let spd = P.spd * (P.wings > 0 ? 1.5 : 1) * (P.chill > 0 ? 0.6 : 1);
    if (P.mv) spd *= 0.35;
    P.vx += (mx * spd - P.vx) * Math.min(1, dt * 14);
    P.vy += (my * spd - P.vy) * Math.min(1, dt * 14);
    P.x += P.vx * dt; P.y += P.vy * dt;
    if (mx || my) P.walk += dt * 12;
    this.collideWorld(P);
    // 与敌人分离
    for (const e of this.foes) {
      if (e.dead) continue;
      const dd = U.dist(P.x, P.y, e.x, e.y), min = P.r + e.r * 0.8;
      if (dd < min && dd > 0.01) { const push = (min - dd) * 0.5; P.x -= (e.x - P.x) / dd * push; P.y -= (e.y - P.y) / dd * push; }
    }
    // 朝向
    if (!P.mv) { const a = this.aimAngle(); P.face = a; }
    P.flip = Math.cos(P.face) < 0 ? -1 : 1;
    // 招式
    if (P.mv) {
      P.mvT -= dt;
      const mv = P.mv, frac = 1 - P.mvT / P.mvDur;
      if (!P.hitDone && frac >= (mv.k === "proj" || mv.k === "ring" ? 0.15 : 0.32)) { P.hitDone = true; this.execMove(mv, P, 1, P.mvSid); for (const cl of this.clones) this.execMove(mv, cl, 0.4, null); }
      if (P.mvT <= 0) {
        P.mv = null;
        P.comboWin = 0.5;
        if (P.queued) { P.queued = false; this.startMove(); }
      }
    } else if (P.comboWin > 0) { P.comboWin -= dt; if (P.comboWin <= 0) P.combo = 0; }
    // 残影
    for (let i = P.trail.length - 1; i >= 0; i--) { P.trail[i].t -= dt; if (P.trail[i].t <= 0) P.trail.splice(i, 1); }
  },
  collideWorld(o) {
    o.x = U.clamp(o.x, 40, this.AW - 40); o.y = U.clamp(o.y, 60, this.AH - 30);
    for (const p of this.props) {
      if (!p.solid) continue;
      const d = U.dist(o.x, o.y, p.x, p.y), min = p.r + (o.r || 16) * 0.8;
      if (d < min && d > 0.01) { o.x = p.x + (o.x - p.x) / d * min; o.y = p.y + (o.y - p.y) / d * min; }
    }
  },
  startMove() {
    const P = this.P;
    if (P.mv || P.dash.t > 0) return;
    const w = M.wujiMoves();
    const moves = w.moves;
    if (P.combo >= moves.length) P.combo = 0;
    const mv = moves[P.combo];
    P.combo = (P.combo + 1) % moves.length;
    P.mv = mv; P.mvSid = w.sid;
    const spdMul = 1 + (S.hero.roots.wind || 0) / 400;
    P.mvDur = P.mvT = mv.t / spdMul;
    P.hitDone = false; P.comboWin = 0;
    P.face = this.aimAngle(); P.flip = Math.cos(P.face) < 0 ? -1 : 1;
    if (mv.lunge) { P.vx += Math.cos(P.face) * mv.lunge * 6; P.vy += Math.sin(P.face) * mv.lunge * 6; }
    SFX.play(mv.fx === "heavy" ? "heavy" : "swing");
  },
  doDash() {
    const P = this.P, d = P.dash;
    if (d.charges <= 0 || d.t > 0) return;
    d.charges--; if (d.charges === d.max - 1) d.cdT = d.cd;
    let [dx, dy] = this.inputDir();
    if (!dx && !dy) { dx = Math.cos(P.face); dy = Math.sin(P.face); }
    const l = Math.hypot(dx, dy); d.dx = dx / l; d.dy = dy / l;
    d.t = 0.16; P.inv = Math.max(P.inv, 0.3);
    P.mv = null; P.queued = false;
    for (const e of this.foes) e._dashHit = false;
    SFX.play("dash");
    if (d.clone) {
      const cl = { x: P.x, y: P.y, t: 1.0 };
      this.pend.push({ t: 1.0, fn: () => { this.burstAt(cl.x, cl.y, 120, 1.2, { el: "wind" }); this.fx.push({ kind: "ring", x: cl.x, y: cl.y, t: 0.4, max: 0.4, r: 120, color: "#5a8aa0" }); } });
      this.fx.push({ kind: "decoy", x: P.x, y: P.y, t: 1.0, max: 1.0, flip: P.flip });
    }
    if (d.critNext) P.critNext = true;
    this.fx.push({ kind: "ring", x: P.x, y: P.y, t: 0.25, max: 0.25, r: 40, color: "#2a2622" });
  },
  usePotion(kind) {
    const P = this.P;
    if (P.potCd > 0) return;
    if (kind === "hp") {
      const id = M.count("p_hp2") && P.hp < P.maxHp * 0.5 ? "p_hp2" : M.count("p_hp1") ? "p_hp1" : M.count("p_hp2") ? "p_hp2" : null;
      if (!id) { this.hint("丹药耗尽", "#888"); return; }
      M.take(id, 1);
      const amt = P.maxHp * D.ITEMS[id].use.heal / 100 * (1 + P.st.potion / 100);
      P.hp = Math.min(P.maxHp, P.hp + amt); P.burn = 0;
      this.text(P.x, P.y - 90, "+" + Math.round(amt), "#3f8f5a", 26);
    } else {
      if (!M.take("p_mp", 1)) { this.hint("回气丹耗尽", "#888"); return; }
      P.mp = Math.min(P.maxMp, P.mp + P.maxMp * 0.6);
      this.text(P.x, P.y - 90, "真气回复", "#3a6fb0", 20);
    }
    P.potCd = 1.2;
    SFX.play("pick");
    for (let i = 0; i < 16; i++) this.part(P.x + U.rf(-20, 20), P.y - U.rf(0, 60), U.rf(-30, 30), U.rf(-120, -40), 0.7, kind === "hp" ? "#5fbf7a" : "#6a9fdf", 4);
  },

  /* ---------- 招式执行 ---------- */
  execMove(mv, src, mulScale, sid, opt = {}) {
    const P = this.P;
    const ang = src === P ? P.face : (src.face != null ? src.face : P.face);
    const sk = sid ? D.SKILLS[sid] : null;
    const el = mv.el || opt.el || (sk && sk.el) || null;
    const ms = sid ? M.masteryMult(sid) : 1;
    const m = (mv.m || 1) * mulScale * ms;
    const wt = opt.wt !== undefined ? opt.wt : M.weaponType();
    const hitOpt = { el, kb: mv.kb || 60, sid, wt, heavy: mv.fx === "heavy" };
    const x = src.x, y = src.y;
    const hits = mv.hits || 1;
    switch (mv.k) {
      case "arc": {
        for (const e of this.foes) {
          if (e.dead || e.state === "spawn") continue;
          const d = U.dist(x, y, e.x, e.y);
          if (d > mv.r + e.r) continue;
          if (Math.abs(U.angDiff(ang, U.ang(x, y, e.x, e.y))) > (mv.a / 2) * Math.PI / 180 + 0.2) continue;
          this.hitFoe(e, m, { ...hitOpt, ax: x, ay: y });
        }
        this.fx.push({ kind: "arc", x, y, ang, r: mv.r, a: mv.a * Math.PI / 180, t: 0.18, max: 0.18, flip: mv.flip, el, heavy: mv.fx === "heavy", clone: src !== P });
        break;
      }
      case "thrust": case "beam": {
        const doHit = (k) => {
          for (const e of this.foes) {
            if (e.dead || e.state === "spawn") continue;
            const dx = e.x - x, dy = e.y - y;
            const along = dx * Math.cos(ang) + dy * Math.sin(ang), perp = Math.abs(-dx * Math.sin(ang) + dy * Math.cos(ang));
            if (along < -e.r || along > mv.len + e.r || perp > mv.w / 2 + e.r) continue;
            this.hitFoe(e, m, { ...hitOpt, ax: x, ay: y, kbAng: ang, noStop: k > 0 });
          }
        };
        if (hits > 1) for (let k = 0; k < hits; k++) this.pend.push({ t: k * 0.05, fn: () => { doHit(k); this.fx.push({ kind: "thrust", x: src.x, y: src.y, ang: ang + U.rf(-0.1, 0.1), len: mv.len, w: mv.w * 0.6, t: 0.1, max: 0.1, el }); } });
        else doHit(0);
        this.fx.push({ kind: mv.k === "beam" ? "beam" : "thrust", x, y, ang, len: mv.len, w: mv.w, t: mv.k === "beam" ? 0.35 : 0.16, max: mv.k === "beam" ? 0.35 : 0.16, el, style: mv.style, clone: src !== P });
        if (mv.k === "beam") SFX.play(el === "ice" ? "ice" : "shoot");
        break;
      }
      case "spin": {
        for (const e of this.foes) if (!e.dead && e.state !== "spawn" && U.dist(x, y, e.x, e.y) < mv.r + e.r) this.hitFoe(e, m, { ...hitOpt, ax: x, ay: y });
        this.fx.push({ kind: "spin", x, y, r: mv.r, t: 0.25, max: 0.25, el, clone: src !== P });
        break;
      }
      case "burst": {
        const bx = x + Math.cos(ang) * (mv.at || 0), by = y + Math.sin(ang) * (mv.at || 0);
        const go = () => { this.burstAt(bx, by, mv.r, m, hitOpt); this.fx.push({ kind: "burst", x: bx, y: by, r: mv.r, t: 0.3, max: 0.3, style: mv.style || el }); if (mv.style === "thunder") this.boltFx(bx, by); };
        if (mv.delay) { this.fx.push({ kind: "mark", x: bx, y: by, r: mv.r, t: mv.delay, max: mv.delay, color: "#3a6fb0" }); this.pend.push({ t: mv.delay, fn: go }); } else go();
        break;
      }
      case "proj": {
        const n = mv.n || 1, spread = (mv.spread || 0) * Math.PI / 180, grp = n > 3 ? new Map() : null;
        for (let i = 0; i < n; i++) {
          const a = ang + (n > 1 ? -spread / 2 + spread * i / (n - 1) : 0);
          this.shoot(x + Math.cos(a) * 24, y + Math.sin(a) * 24, a, mv, m, hitOpt, grp);
        }
        if (mv.style === "fire") SFX.play("fire"); else SFX.play("shoot");
        break;
      }
      case "ring": {
        const n = mv.n || 12, grp = new Map();
        for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + ang; this.shoot(x, y, a, mv, m, hitOpt, grp); }
        SFX.play(mv.style === "ice" ? "ice" : "shoot");
        break;
      }
      case "strike": {
        const range = mv.range || 500;
        const targets = this.foes.filter(e => !e.dead && e.state !== "spawn" && U.dist(x, y, e.x, e.y) < range).sort((a, b) => U.d2(x, y, a.x, a.y) - U.d2(x, y, b.x, b.y));
        const pts = [];
        for (let i = 0; i < mv.n; i++) {
          const e = targets.length ? targets[i % targets.length] : null;
          pts.push(e ? e : { x: x + Math.cos(ang) * 200 + U.rf(-120, 120), y: y + Math.sin(ang) * 200 + U.rf(-120, 120) });
        }
        pts.forEach((tg, i) => {
          const tx = tg.x, ty = tg.y;
          this.pend.push({ t: (mv.delay || 0.2) + i * (mv.chain ? 0.08 : 0.05), fn: () => {
            const px = tg.dead === false || tg.hp ? tg.x : tx, py = tg.dead === false || tg.hp ? tg.y : ty;
            this.burstAt(px, py, mv.r, m, { ...hitOpt, el: "thunder" });
            this.boltFx(px, py);
          } });
        });
        SFX.play("thunder");
        break;
      }
      case "orbit": {
        const o = { owner: src, n: mv.n, r: mv.r, m, dur: mv.dur, t: mv.dur, ang: 0, style: mv.style, hitOpt, cds: new Map() };
        this.orbits.push(o);
        break;
      }
      case "rain": {
        const cx = x + Math.cos(ang) * (mv.at || 0), cy = y + Math.sin(ang) * (mv.at || 0);
        for (let i = 0; i < mv.n; i++) {
          const rx = cx + U.rf(-mv.area, mv.area), ry = cy + U.rf(-mv.area, mv.area) * 0.7;
          const dl = (mv.delay || 0.3) + i * 0.05;
          this.fx.push({ kind: "mark", x: rx, y: ry, r: mv.r, t: dl, max: dl, color: mv.style === "fire" ? "#d2512f" : "#3a6fb0" });
          this.fx.push({ kind: "fall", x: rx, y: ry, t: dl, max: dl, style: mv.style });
          this.pend.push({ t: dl, fn: () => { this.burstAt(rx, ry, mv.r, m, hitOpt); this.fx.push({ kind: "burst", x: rx, y: ry, r: mv.r, t: 0.25, max: 0.25, style: mv.style }); this.cam.shake = Math.max(this.cam.shake, 4); SFX.play(mv.style === "fire" ? "boom" : "hit"); } });
        }
        break;
      }
      case "field": {
        const fx = x + Math.cos(ang) * (mv.at || 0), fy = y + Math.sin(ang) * (mv.at || 0);
        this.fields.push({ x: fx, y: fy, r: mv.r, t: mv.dur, max: mv.dur, tick: 0, m, friendly: true, style: mv.style, root: mv.root, slow: mv.slow, follow: mv.follow ? src : null, hitOpt });
        break;
      }
      case "heal": {
        const amt = P.maxHp * mv.pct / 100;
        P.hp = Math.min(P.maxHp, P.hp + amt);
        this.text(P.x, P.y - 90, "+" + Math.round(amt), "#3f8f5a", 24);
        for (let i = 0; i < 14; i++) this.part(P.x + U.rf(-30, 30), P.y - U.rf(0, 70), 0, U.rf(-100, -40), 0.8, "#6fcf7f", 4);
        break;
      }
    }
    if (mv.also) this.execMove(mv.also, src, mulScale, sid, opt);
    if (mv.shake) this.cam.shake = Math.max(this.cam.shake, mv.shake);
  },
  shoot(x, y, a, mv, m, hitOpt, grp) {
    this.projs.push({ grp,
      x, y, vx: Math.cos(a) * mv.spd, vy: Math.sin(a) * mv.spd, r: (mv.size || 12) / 2, life: mv.life || 0.6, max: mv.life || 0.6,
      m, friendly: true, pierce: mv.pierce || 1, hit: new Set(), style: mv.style || "qi", el: hitOpt.el, explode: mv.explode, hitOpt,
      tick: mv.tick || 0, tickT: 0, pull: mv.pull, kb: mv.kb || hitOpt.kb, ang: a, homing: mv.homing,
    });
  },
  burstAt(x, y, r, m, hitOpt) {
    for (const e of this.foes) if (!e.dead && e.state !== "spawn" && U.dist(x, y, e.x, e.y) < r + e.r) this.hitFoe(e, m, { ...hitOpt, ax: x, ay: y, noStop: true });
  },

  /* ---------- 灵技 / 神通 / 绝技 ---------- */
  castLingji(i) {
    const P = this.P, sid = S.hero.slots.lingji[i];
    if (!sid) { this.hint("未装配灵技", "#888"); return; }
    const sk = D.SKILLS[sid], key = "l" + i;
    if (P.cds[key] > 0) return;
    if (P.mp < sk.cost) { this.hint("真气不足", "#3a6fb0"); return; }
    P.mp -= sk.cost;
    P.cds[key] = sk.cd * (1 - P.st.cdr / 100);
    P.face = this.aimAngle();
    for (const mv of sk.cast) { this.execMove(mv, P, 1, sid, { el: sk.el, wt: null }); for (const cl of this.clones) if (mv.k !== "heal" && mv.k !== "orbit" && mv.k !== "field") this.execMove(mv, cl, 0.4, null, { el: sk.el, wt: null }); }
    this.gainMastery(sid, 3);
    this.castFx(P.x, P.y, D.ELEMENTS[sk.el] ? D.ELEMENTS[sk.el].color : "#333");
  },
  castFx(x, y, color) {
    this.fx.push({ kind: "ring", x, y, t: 0.35, max: 0.35, r: 70, color });
    for (let i = 0; i < 12; i++) { const a = Math.random() * 7; this.part(x + Math.cos(a) * 30, y + Math.sin(a) * 30 - 30, Math.cos(a) * 80, Math.sin(a) * 80, 0.5, color, 4); }
  },
  castShentong(i) {
    const P = this.P, sid = S.hero.slots.shentong[i];
    if (!sid) { this.hint("未装配神通", "#888"); return; }
    const sk = D.SKILLS[sid], key = "s" + i;
    if (P.cds[key] > 0) return;
    if (P.mp < sk.cost) { this.hint("真气不足", "#3a6fb0"); return; }
    P.mp -= sk.cost;
    P.cds[key] = sk.cd * (1 - P.st.stCdr / 100);
    const atkM = 1 + (S.hero.yin + S.hero.yang) * 0.08;
    this.showBanner(sk.name, "", 0.9);
    switch (sid) {
      case "st_qiankun": {
        const a = this.aimAngle();
        const useMouse = !Game.isTouch && this.t - this.mouse.last < 3;
        let tx = useMouse ? this.mouse.wx : P.x + Math.cos(a) * 320, ty = useMouse ? this.mouse.wy : P.y + Math.sin(a) * 320;
        const dd = U.dist(P.x, P.y, tx, ty); if (dd > 420) { tx = P.x + (tx - P.x) / dd * 420; ty = P.y + (ty - P.y) / dd * 420; }
        const reflect = (cx, cy) => {
          for (const p of this.projs) if (!p.friendly && U.dist(cx, cy, p.x, p.y) < 300) {
            p.friendly = true; p.m = 1.6 * atkM; p.hit = new Set(); p.pierce = 2; p.life = 1.2; p.hitOpt = { el: p.el, kb: 100 };
            const tg = this.nearestFoe(p.x, p.y, 900);
            const sp = Math.hypot(p.vx, p.vy) * 1.4 + 100, aa = tg ? U.ang(p.x, p.y, tg.x, tg.y) : Math.atan2(-p.vy, -p.vx);
            p.vx = Math.cos(aa) * sp; p.vy = Math.sin(aa) * sp; p.style = "taiji";
          }
        };
        reflect(P.x, P.y);
        this.fx.push({ kind: "taiji", x: P.x, y: P.y, r: 90, t: 0.5, max: 0.5 });
        P.x = tx; P.y = ty; this.collideWorld(P); P.inv = Math.max(P.inv, 0.5);
        reflect(P.x, P.y);
        this.burstAt(P.x, P.y, 140, 1.8 * atkM, { el: null, kb: 240 });
        this.fx.push({ kind: "taiji", x: P.x, y: P.y, r: 140, t: 0.6, max: 0.6 });
        SFX.play("dash"); SFX.play("parry");
        break;
      }
      case "st_jiuyang": {
        this.burstAt(P.x, P.y, 240, 3 * atkM, { el: "fire", kb: 300 });
        const grp = new Map();
        for (let k = 0; k < 24; k++) this.shoot(P.x, P.y, k / 24 * Math.PI * 2, { spd: 520, size: 26, life: 0.8, pierce: 3, style: "fire" }, 1.0 * atkM, { el: "fire", kb: 80 }, grp);
        this.fields.push({ x: P.x, y: P.y, r: 210, t: 4, max: 4, tick: 0, m: 0.4 * atkM, friendly: true, style: "fire", hitOpt: { el: "fire", kb: 0 } });
        this.fx.push({ kind: "burst", x: P.x, y: P.y, r: 240, t: 0.45, max: 0.45, style: "fire" });
        this.cam.shake = 14; this.hitstop = 0.08; SFX.play("fire"); SFX.play("boom");
        break;
      }
      case "st_jiuyin": {
        for (const e of this.foes) if (!e.dead && U.dist(P.x, P.y, e.x, e.y) < 400) {
          this.hitFoe(e, 1.6 * atkM, { el: "ice", kb: 0, noStop: true });
          e.freeze = e.boss ? 1.2 : 2.5;
        }
        for (const p of this.projs) if (!p.friendly && U.dist(P.x, P.y, p.x, p.y) < 400) p.life = 0;
        this.fx.push({ kind: "frost", x: P.x, y: P.y, r: 400, t: 0.7, max: 0.7 });
        this.cam.shake = 8; SFX.play("ice");
        break;
      }
      case "st_sanying": {
        this.clones = [0, 1].map(k => ({ x: P.x, y: P.y, off: k === 0 ? -1 : 1, t: 10, face: P.face, r: 18 }));
        this.fx.push({ kind: "ring", x: P.x, y: P.y, t: 0.5, max: 0.5, r: 110, color: "#222" });
        SFX.play("dash");
        break;
      }
      case "st_xueyi": {
        P.wings = 8;
        this.fx.push({ kind: "ring", x: P.x, y: P.y, t: 0.5, max: 0.5, r: 130, color: "#8a1020" });
        for (let i = 0; i < 30; i++) this.part(P.x, P.y - 40, U.rf(-200, 200), U.rf(-200, 100), 0.7, "#9c1020", 5);
        SFX.play("ult");
        break;
      }
      case "st_wangu": {
        const lvM = 1 + (S.hero.pet ? S.hero.pet.lv * 0.1 : 0);
        for (let k = 0; k < 10; k++) {
          const a = k / 10 * Math.PI * 2;
          this.projs.push({ x: P.x, y: P.y, vx: Math.cos(a) * 200, vy: Math.sin(a) * 200, r: 9, life: 6, max: 6, m: 0.16 * atkM * lvM, friendly: true, pierce: 999, hit: new Set(), style: "gu", el: "wood", hitOpt: { el: "wood", kb: 10 }, homing: 1, tick: 0.35, tickT: 0 });
        }
        SFX.play("shoot");
        break;
      }
      case "st_guiyi": {
        this.slow = 0.25; this.slowT = 0.9; this.cam.zt = 0.85;
        this.fx.push({ kind: "taiji", x: P.x, y: P.y, r: 900, t: 1.6, max: 1.6, big: 1 });
        this.pend.push({ t: 0.35, fn: () => {
          for (const e of this.foes) if (!e.dead) this.hitFoe(e, 12 * atkM, { el: null, kb: 400, noStop: true });
          for (const p of this.projs) if (!p.friendly) p.life = 0;
          P.hp = Math.min(P.maxHp, P.hp + P.maxHp * 0.3);
          this.cam.shake = 22; SFX.play("boom"); SFX.play("bell");
        } });
        SFX.play("ult");
        break;
      }
    }
    this.castFx(P.x, P.y, "#2a2622");
  },
  castUlt() {
    const P = this.P, sid = S.hero.slots.jueji;
    if (!sid) { this.hint("未装配绝技", "#888"); return; }
    if (P.rage < 100) { this.hint("战意未满", "#b0302a"); return; }
    const sk = D.SKILLS[sid];
    if (sk.wt !== "any" && sk.wt !== M.weaponType()) { this.hint(`需装备${D.WEAPONS[sk.wt].name}类兵器`, "#b0302a"); return; }
    P.rage = 0;
    const ms = M.masteryMult(sid);
    this.gainMastery(sid, 8);
    const a = this.aimAngle(); P.face = a;
    const opt = { el: null, kb: 260, sid, wt: M.weaponType(), noStop: true };
    this.showBanner(sk.name, "", 1.2);
    SFX.play("ult");
    this.cam.zt = 1.12; this.slow = 0.35; this.slowT = 0.35;
    P.inv = Math.max(P.inv, 1.2);
    switch (sk.ult) {
      case "chain": {
        const tg = this.foes.filter(e => !e.dead).sort((x, y) => U.d2(P.x, P.y, x.x, x.y) - U.d2(P.x, P.y, y.x, y.y)).slice(0, sk.n);
        this.slow = 0.15; this.slowT = 0.2 + tg.length * 0.09;
        let px = P.x, py = P.y;
        tg.forEach((e, i) => this.pend.push({ t: 0.03 + i * 0.012, fn: () => {
          if (e.dead) return;
          const nx = e.x + U.rf(-30, 30), ny = e.y + U.rf(-30, 30);
          this.fx.push({ kind: "line", x: px, y: py, x2: nx, y2: ny, t: 0.5, max: 0.5, color: "#1a1a1a", w: 6 });
          px = nx; py = ny; P.x = nx; P.y = ny;
          this.hitFoe(e, sk.m * ms, opt); SFX.play("crit");
        } }));
        break;
      }
      case "slam": {
        this.pend.push({ t: 0.12, fn: () => {
          const len = 760, w = 170;
          for (const e of this.foes) {
            if (e.dead) continue;
            const dx = e.x - P.x, dy = e.y - P.y, al = dx * Math.cos(a) + dy * Math.sin(a), pp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a));
            if (al > -40 && al < len && pp < w / 2 + e.r) this.hitFoe(e, sk.m * ms, { ...opt, kbAng: a });
          }
          this.fx.push({ kind: "thrust", x: P.x, y: P.y, ang: a, len, w, t: 0.5, max: 0.5, el: "metal", big: 1 });
          for (let k = 1; k <= 5; k++) this.pend.push({ t: k * 0.05, fn: () => this.fx.push({ kind: "burst", x: P.x + Math.cos(a) * k * 140, y: P.y + Math.sin(a) * k * 140, r: 90, t: 0.35, max: 0.35, style: "rock" }) });
          this.cam.shake = 26; this.hitstop = 0.12; SFX.play("boom");
        } });
        break;
      }
      case "dragon": {
        this.projs.push({ x: P.x, y: P.y, vx: Math.cos(a) * 620, vy: Math.sin(a) * 620, r: 60, life: 1.6, max: 1.6, m: sk.m * ms, friendly: true, pierce: 999, hit: new Set(), style: "dragon", el: "wind", hitOpt: { ...opt, el: "wind" }, ang: a, trailPts: [] });
        this.cam.shake = 10;
        break;
      }
      case "barrage": {
        for (let k = 0; k < sk.n; k++) this.pend.push({ t: k * 0.035, fn: () => {
          const aa = a + U.rf(-0.5, 0.5);
          this.execMove({ k: "arc", r: 170, a: 90, m: sk.m, kb: 20 }, { x: P.x, y: P.y, face: aa }, ms, null, opt);
          this.fx.push({ kind: "fist", x: P.x + Math.cos(aa) * U.rf(50, 150), y: P.y + Math.sin(aa) * U.rf(50, 150) - 30, t: 0.2, max: 0.2 });
          if (k % 3 === 0) SFX.play("hit");
        } });
        break;
      }
      case "wave": {
        this.projs.push({ x: P.x, y: P.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, r: 110, life: 1.5, max: 1.5, m: sk.m * ms, friendly: true, pierce: 999, hit: new Set(), style: "bigpalm", el: null, hitOpt: { ...opt, kb: 500 }, ang: a });
        this.cam.shake = 12;
        break;
      }
      case "sweep": {
        [-0.5, 0, 0.5].forEach((off, k) => this.pend.push({ t: k * 0.12, fn: () => {
          const aa = a + off;
          this.execMove({ k: "beam", len: 900, w: 50, m: sk.m, style: "gold" }, { x: P.x, y: P.y, face: aa }, ms, null, opt);
          this.cam.shake = 10;
        } }));
        break;
      }
      case "nova": default: {
        this.burstAt(P.x, P.y, 330, sk.m * ms, { ...opt, kb: 420 });
        this.fx.push({ kind: "burst", x: P.x, y: P.y, r: 330, t: 0.5, max: 0.5, style: "ink" });
        this.fx.push({ kind: "ring", x: P.x, y: P.y, t: 0.6, max: 0.6, r: 360, color: "#1a1a1a" });
        this.cam.shake = 20; this.hitstop = 0.1; SFX.play("boom");
      }
    }
  },
  nearestFoe(x, y, max = 1e9) {
    let b = null, bd = max * max;
    for (const e of this.foes) { if (e.dead || e.state === "spawn") continue; const d = U.d2(x, y, e.x, e.y); if (d < bd) { bd = d; b = e; } }
    return b;
  },
  gainMastery(sid, v) {
    if (!sid) return;
    const h = S.hero;
    h.mastery[sid] = Math.min(1000, (h.mastery[sid] || 0) + v);
    this.loot.mastery[sid] = (this.loot.mastery[sid] || 0) + v;
  },

  /* ---------- 伤害：我方 → 敌方 ---------- */
  hitFoe(e, mult, o = {}) {
    if (e.dead || e.state === "spawn" || e.inv > 0) return;
    const P = this.P, st = P.st;
    let raw = P.atk * mult;
    if (o.wt) raw *= 1 + (st.m["w_" + o.wt] || 0) / 100;
    raw *= M.elemMult(o.el, st) * (1 + st.dmgPct / 100) * P.dmgBuff;
    if (e.boss) raw *= 1 + st.bossDmg / 100;
    let crit = Math.random() * 100 < st.crit;
    if (P.critNext) { crit = true; P.critNext = false; }
    if (crit) raw *= st.critDmg / 100;
    const def = e.dfn * (e.ab > 0 ? 0.6 : 1);
    let dmg = raw * raw / (raw + def * 1.2) * U.rf(0.92, 1.08);
    if (e.freeze > 0) dmg *= 1.2;
    dmg = Math.max(1, dmg);
    e.hp -= dmg; e.flash = 0.1;
    // 击退
    if (!e.boss || e.stagger) {
      const ka = o.kbAng != null ? o.kbAng : U.ang(o.ax != null ? o.ax : P.x, o.ay != null ? o.ay : P.y, e.x, e.y);
      const kb = (o.kb || 50) * (o.el === "wind" ? 1.5 : 1) * (e.elite ? 0.5 : 1);
      e.vx += Math.cos(ka) * kb * 3; e.vy += Math.sin(ka) * kb * 3;
      if (o.heavy && e.state !== "charge") { e.stun = Math.max(e.stun, 0.25); }
    }
    if (e.boss) e.stagger = (e.stagger || 0) + dmg / e.maxHp;
    // 元素
    this.applyEl(e, o.el, dmg);
    const h = S.hero;
    if (h.yang && Math.random() < h.yang * 0.03) this.applyEl(e, "fire", dmg * 0.6);
    if (h.yin && Math.random() < h.yin * 0.03) this.applyEl(e, "ice", dmg * 0.6);
    // 吸血
    const ls = st.lifesteal + (P.wings > 0 ? 15 : 0);
    if (ls) P.hp = Math.min(P.maxHp, P.hp + dmg * ls / 100);
    P.rage = Math.min(100, P.rage + 1.6 * (1 + st.rage / 100) * (o.sid && D.SKILLS[o.sid] && D.SKILLS[o.sid].type === "jueji" ? 0 : 1));
    P.mp = Math.min(P.maxMp, P.mp + 0.4);
    if (o.sid) this.gainMastery(o.sid, 0.25);
    this.combo++; this.comboT = 2.2; this.maxCombo = Math.max(this.maxCombo, this.combo);
    // 表现
    const col = crit ? "#c43a31" : o.el ? D.ELEMENTS[o.el].color : "#2a2622";
    this.text(e.x + U.rf(-16, 16), e.y - e.h * 0.8, Math.round(dmg), col, crit ? 30 : 20, crit);
    const n = crit ? 10 : 5;
    for (let i = 0; i < n; i++) { const a = U.ang(P.x, P.y, e.x, e.y) + U.rf(-0.8, 0.8); this.part(e.x, e.y - e.h * 0.4, Math.cos(a) * U.rf(120, 320), Math.sin(a) * U.rf(120, 320), 0.35, o.el ? D.ELEMENTS[o.el].color : "#1d1b18", crit ? 5 : 3.5, "ink"); }
    if (!o.noStop) this.hitstop = Math.max(this.hitstop, crit ? 0.07 : o.heavy ? 0.06 : 0.035);
    this.cam.shake = Math.max(this.cam.shake, crit ? 7 : o.heavy ? 6 : 3);
    SFX.play(crit ? "crit" : "hit");
    if (e.hp <= 0) this.killFoe(e);
  },
  applyEl(e, el, dmg) {
    if (!el) return;
    if (el === "fire") { e.burn = 3; e.burnD = Math.max(e.burnD, dmg * 0.18); }
    else if (el === "ice") { e.chill = 2; e.frz += e.boss ? 10 : 25; if (e.frz >= 100) { e.frz = 0; e.freeze = e.boss ? 0.8 : 1.6; this.text(e.x, e.y - e.h, "冻结", "#4aa3c9", 18); } }
    else if (el === "thunder") { e.stun = Math.max(e.stun, e.boss ? 0.05 : 0.15); if (Math.random() < 0.2) { const o = this.foes.find(x => x !== e && !x.dead && U.dist(x.x, x.y, e.x, e.y) < 220); if (o) { this.fx.push({ kind: "line", x: e.x, y: e.y - 30, x2: o.x, y2: o.y - 30, t: 0.2, max: 0.2, color: "#8a6ad8", w: 3, zig: 1 }); this.pend.push({ t: 0.05, fn: () => this.hitFoe(o, 0.5, { el: null, kb: 20, noStop: true }) }); } } }
    else if (el === "metal") e.ab = 4;
    else if (el === "wood") { if (Math.random() < 0.2) e.root = 1; this.P.hp = Math.min(this.P.maxHp, this.P.hp + dmg * 0.01); }
  },
  killFoe(e, silent) {
    if (e.dead) return;
    e.dead = true; e.hp = 0;
    if (silent) { this.fx.push({ kind: "puff", x: e.x, y: e.y, t: 0.5, max: 0.5, r: e.r * 2 }); return; }
    this.kills++;
    if (!this.cfg.spar) Quest.onKill(e.id);
    const lv = e.lv, def = e.def;
    const mult = (def.exp || 1) * (e.elite ? 3 : 1) * (e.boss ? 25 : 1);
    this.loot.exp += M.expNeed(Math.min(lv, D.MAX_L - 1)) * 0.022 * mult * (this.cfg.expMul || 1);
    const stones = Math.round((3 + (def.stone || 1) * 2) * Math.pow(1.45, lv) * (e.elite ? 3 : 1) * (e.boss ? 20 : 1) * U.rf(0.7, 1.3));
    this.loot.stones += stones;
    // 掉落
    const tier = Math.min(5, Math.floor(lv / 3));
    const st = this.P.st;
    const dropMul = 1 + (st.m.dropPct || 0) / 100;
    if (Math.random() < 0.25 * dropMul) this.addLoot(["h", "c", "o"][U.ri(0, 2)] + tier);
    if (Math.random() < 0.08 * dropMul) this.addLoot(U.pick(["p_hp1", "p_mp", "p_hp1"]));
    if (Math.random() < (e.boss ? 1 : e.elite ? 0.4 : 0.05) * dropMul) {
      const slot = U.pick(["weapon", "weapon", "armor", "acc"]);
      const it = M.genEquip(slot, tier, e.boss ? Math.max(2, M.rollQuality(tier, 25)) : M.rollQuality(tier, e.elite ? 12 : 0));
      this.loot.gear.push(it);
    }
    if (e.boss && Math.random() < 0.8) this.addLoot("c" + tier, 2);
    // 阴阳
    if (e.el === "ice") this.loot.yin = (this.loot.yin || 0) + 3 + lv;
    if (e.el === "fire") this.loot.yang = (this.loot.yang || 0) + 3 + lv;
    // 表现
    SFX.play("kill");
    for (let i = 0; i < (e.boss ? 60 : 18); i++) { const a = Math.random() * 7, s = U.rf(60, e.boss ? 500 : 260); this.part(e.x, e.y - e.h * 0.4, Math.cos(a) * s, Math.sin(a) * s, U.rf(0.4, 0.9), "#171512", U.rf(3, 8), "ink"); }
    this.fx.push({ kind: "splat", x: e.x, y: e.y, t: 3, max: 3, r: e.r * 1.6, seed: Math.random() * 100 });
    for (let i = 0; i < Math.min(8, 2 + Math.floor(stones / 20)); i++) this.orbs.push({ x: e.x, y: e.y - 20, vx: U.rf(-160, 160), vy: U.rf(-220, -60), t: 0, kind: i % 3 ? "stone" : "exp" });
    if (e.def.split && !e.splitDone) { for (let k = 0; k < 3; k++) this.spawnFoe(e.def.split, Math.max(0, lv - 1), { x: e.x + U.rf(-40, 40), y: e.y + U.rf(-40, 40) }); }
    if (e.def.deathBoom) this.tel({ shape: "circle", x: e.x, y: e.y, r: 110, t: 0.8, dmg: e.atk * 1.5, el: "fire", style: "fire" });
    if (e.boss) {
      this.slow = 0.2; this.slowT = 1.4; this.cam.zt = 1.2; this.cam.shake = 26;
      SFX.play("boom"); SFX.play("bell");
      this.showBanner("斩！", e.def.name + " 伏诛", 2);
      for (const f of this.foes) if (!f.dead && f !== e) this.killFoe(f, true);
      for (const p of this.projs) if (!p.friendly) p.life = 0; for (const t of this.tels) { t.dmg = 0; t.visual = 1; t.onFire = null; }
    } else if (!this.foes.some(f => !f.dead) && !this.pend.length && this.cfg.waves && this.wave >= this.cfg.waves.length - 1 && this.cfg.trial !== "thunder") {
      this.slow = 0.3; this.slowT = 0.7; this.cam.zt = 1.08;
    }
  },
  addLoot(id, n = 1) { if (!M.itemDef(id)) return; this.loot.items[id] = (this.loot.items[id] || 0) + n; },

  /* ---------- 伤害：敌方 → 我方 ---------- */
  foeAtk(lv) { return 15 * Math.pow(1.31, lv) * (1 + 0.12 * M.realmOf(Math.min(lv, D.MAX_L))); },
  hurtPlayer(raw, o = {}) {
    const P = this.P;
    if (P.inv > 0 || this.ended || P.dash.t > 0) return false;
    if (o.ground && P.wings > 0) return false;
    let d = raw * raw / (raw + P.def * 1.25) * (1 - P.st.dmgRed / 100);
    if (this.cfg.trial === "thunder") d *= 1 - ((P.st.m.tribRed || 0) / 100);
    if (this.cfg.spar) d *= 0.8;
    d = Math.max(1, d * U.rf(0.92, 1.08));
    P.hp -= d; P.inv = 0.6; P.flash = 0.2;
    P.rage = Math.min(100, P.rage + 4);
    if (o.el === "fire") P.burn = 2; if (o.el === "ice") P.chill = 1.5;
    if (o.ls && o.src) o.src.hp = Math.min(o.src.maxHp, o.src.hp + d * 0.5);
    this.text(P.x, P.y - 90, "-" + Math.round(d), "#b0302a", 24);
    this.cam.shake = Math.max(this.cam.shake, 9);
    this.hitstop = Math.max(this.hitstop, 0.05);
    this.combo = 0;
    SFX.play("hurt");
    for (let i = 0; i < 8; i++) this.part(P.x, P.y - 40, U.rf(-200, 200), U.rf(-200, 50), 0.4, "#9c2323", 4);
    if (o.kbx != null) { P.vx += o.kbx; P.vy += o.kby; }
    if (P.hp <= 0) this.playerDown();
    return true;
  },
  playerDown() {
    const P = this.P;
    P.hp = 0;
    this.finish(false);
  },

  /* ---------- 敌人 AI ---------- */
  updateFoes(dt) {
    const P = this.P;
    for (const e of this.foes) {
      if (e.dead) continue;
      e.anim += dt;
      e.flash = Math.max(0, e.flash - dt);
      if (e.inv) e.inv = Math.max(0, e.inv - dt);
      if (e.state === "spawn") { e.st -= dt; if (e.st <= 0) e.state = "idle"; continue; }
      // 状态
      if (e.burn > 0) { e.burn -= dt; e.burnT = (e.burnT || 0) - dt; if (e.burnT <= 0) { e.burnT = 0.5; e.hp -= e.burnD * 0.5; this.text(e.x, e.y - e.h * 0.9, Math.round(e.burnD * 0.5), "#d2512f", 14); if (Math.random() < 0.5) this.part(e.x, e.y - 20, 0, -60, 0.5, "#e2572b", 4); if (e.hp <= 0) { this.killFoe(e); continue; } } }
      e.chill = Math.max(0, e.chill - dt); e.ab = Math.max(0, e.ab - dt); e.root = Math.max(0, e.root - dt);
      e.hitCd = Math.max(0, e.hitCd - dt);
      e.frz = Math.max(0, e.frz - dt * 6);
      // 物理
      e.x += e.vx * dt; e.y += e.vy * dt;
      const fr = Math.pow(0.001, dt); e.vx *= fr; e.vy *= fr;
      this.collideWorld(e);
      if (e.freeze > 0) { e.freeze -= dt; continue; }
      if (e.stun > 0) { e.stun -= dt; continue; }
      const sm = (e.chill > 0 ? 0.55 : 1) * (e.root > 0 ? 0 : 1) * (e.boss && e.phase >= 3 ? 1.25 : 1);
      // 分离
      for (const o of this.foes) {
        if (o === e || o.dead) continue;
        const d = U.dist(e.x, e.y, o.x, o.y), min = (e.r + o.r) * 0.8;
        if (d < min && d > 0.01) { const p = (min - d) * 0.5; e.x += (e.x - o.x) / d * p; e.y += (e.y - o.y) / d * p; }
      }
      const dx = P.x - e.x, dy = P.y - e.y, dist = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
      e.face = dx < 0 ? -1 : 1;
      e.cd -= dt;
      e.st -= dt;
      const mv = (a, s) => { e.x += Math.cos(a) * s * sm * dt; e.y += Math.sin(a) * s * sm * dt; e.moving = true; };
      e.moving = false;
      if (e.ai === "boss") { this.bossAI(e, dt, dist, ang, sm); continue; }
      switch (e.ai) {
        case "melee": case "swarm": {
          if (e.state === "windup") {
            if (e.st <= 0) {
              e.state = "recover"; e.st = 0.35;
              e.vx += Math.cos(e.atkA) * 500; e.vy += Math.sin(e.atkA) * 500;
              if (U.dist(e.x, e.y, P.x, P.y) < e.r + P.r + 55 && Math.abs(U.angDiff(e.atkA, U.ang(e.x, e.y, P.x, P.y))) < 1.2) this.hurtPlayer(e.atk * (e.ai === "swarm" ? 0.7 : 1), { el: e.el, src: e, ls: e.def.lifesteal || e.affix === "吸血" });
              this.fx.push({ kind: "claw", x: e.x + Math.cos(e.atkA) * 40, y: e.y - 20 + Math.sin(e.atkA) * 40, ang: e.atkA, t: 0.18, max: 0.18 });
            }
          } else if (e.state === "recover") { if (e.st <= 0) e.state = "idle"; }
          else {
            const wob = e.ai === "swarm" ? Math.sin(e.anim * 6 + e.x) * 0.8 : 0;
            if (dist > e.r + P.r + 40) mv(ang + wob, e.spd);
            else if (e.cd <= 0) { e.state = "windup"; e.st = e.ai === "swarm" ? 0.28 : 0.42; e.atkA = ang; e.cd = U.rf(1.0, 1.6); }
          }
          break;
        }
        case "charger": {
          if (e.state === "aim") {
            if (e.st <= 0) { e.state = "charge"; e.st = 0.5; e.hitOnce = false; SFX.play("dash"); }
          } else if (e.state === "charge") {
            mv(e.atkA, e.spd * 4.2 / sm);
            if (e.def.trail === "fire" && Math.random() < 0.5) this.fields.push({ x: e.x, y: e.y, r: 34, t: 2, max: 2, tick: 0, m: 0, dmg: e.atk * 0.25, friendly: false, style: "fire" });
            if (!e.hitOnce && U.dist(e.x, e.y, P.x, P.y) < e.r + P.r + 10) { e.hitOnce = this.hurtPlayer(e.atk * 1.4, { el: e.el, kbx: Math.cos(e.atkA) * 500, kby: Math.sin(e.atkA) * 500 }); }
            if (e.st <= 0 || e.x <= 42 || e.x >= this.AW - 42 || e.y <= 62 || e.y >= this.AH - 32) { e.state = "tired"; e.st = 0.8; this.cam.shake = Math.max(this.cam.shake, 3); }
          } else if (e.state === "tired") { if (e.st <= 0) e.state = "idle"; }
          else if (e.state === "windup") {
            if (e.st <= 0) { e.state = "recover"; e.st = 0.4; if (dist < e.r + P.r + 55) this.hurtPlayer(e.atk, { el: e.el }); this.fx.push({ kind: "claw", x: e.x + Math.cos(e.atkA) * 40, y: e.y - 20, ang: e.atkA, t: 0.18, max: 0.18 }); }
          } else if (e.state === "recover") { if (e.st <= 0) e.state = "idle"; }
          else {
            if (dist < 420 && dist > 140 && e.cd <= 0) {
              e.state = "aim"; e.st = 0.65; e.atkA = ang; e.cd = U.rf(2.4, 3.4);
              this.tel({ shape: "line", x: e.x, y: e.y, ang, len: e.spd * 4.2 * 0.5 + 40, w: e.r * 2 + 20, t: 0.65, dmg: 0, visual: 1 });
            } else if (dist < e.r + P.r + 40 && e.cd <= 1.2) { e.state = "windup"; e.st = 0.4; e.atkA = ang; }
            else mv(ang, e.spd);
          }
          break;
        }
        case "ranged": case "caster": {
          const want = e.ai === "caster" ? 360 : 300;
          if (dist > want + 80) mv(ang, e.spd);
          else if (dist < want - 90) mv(ang + Math.PI, e.spd * 0.9);
          else mv(ang + Math.PI / 2 * (e.x % 2 ? 1 : -1), e.spd * 0.5);
          if (e.cd <= 0 && dist < 700) {
            e.cd = e.ai === "caster" ? U.rf(2.2, 3) : U.rf(1.5, 2.2);
            if (e.ai === "caster") {
              const n = Math.random() < 0.3 ? 3 : 1;
              for (let k = 0; k < n; k++) this.tel({ shape: "circle", x: P.x + (k ? U.rf(-120, 120) : P.vx * 0.4), y: P.y + (k ? U.rf(-120, 120) : P.vy * 0.4), r: 75, t: 0.95, dmg: e.atk * 1.2, el: e.el, style: e.el === "wood" ? "poison" : "dark" });
              e.flash = 0.05;
            } else this.foeShoot(e, e.def.shot || "arrow", ang);
          }
          break;
        }
        case "human": this.humanAI(e, dt, dist, ang, sm, mv); break;
      }
      // 接触伤害（群兽）
      if (e.ai === "swarm" && e.hitCd <= 0 && U.dist(e.x, e.y, P.x, P.y) < e.r + P.r) { e.hitCd = 0.8; this.hurtPlayer(e.atk * 0.5, { el: e.el, src: e, ls: e.def.lifesteal }); }
    }
    this.foes = this.foes.filter(e => !e.dead || false);
  },
  foeShoot(e, kind, ang) {
    const a = e.atk;
    const sh = (aa, spd, r, m, style, extra = {}) => this.projs.push({ x: e.x, y: e.y - e.h * 0.35, vx: Math.cos(aa) * spd, vy: Math.sin(aa) * spd, r, life: 3, max: 3, dmg: a * m, friendly: false, style, el: e.el, src: e, ...extra });
    switch (kind) {
      case "arrow": sh(ang, 560, 7, 0.9, "arrow"); break;
      case "poison": sh(ang, 330, 12, 1, "poison", { puddle: 1 }); break;
      case "poison3": for (let k = -1; k <= 1; k++) sh(ang + k * 0.25, 340, 11, 0.9, "poison", { puddle: k === 0 }); break;
      case "fire3": for (let k = -1; k <= 1; k++) sh(ang + k * 0.2, 400, 11, 0.9, "efire"); break;
      case "ice5": for (let k = -2; k <= 2; k++) sh(ang + k * 0.16, 430, 9, 0.7, "eice"); break;
      case "thunder": this.tel({ shape: "circle", x: this.P.x, y: this.P.y, r: 65, t: 0.8, dmg: a * 1.3, el: "thunder", style: "thunder", onFire: (t) => this.boltFx(t.x, t.y) }); break;
      case "blood": sh(ang, 480, 10, 1, "blood"); break;
      case "qi": sh(ang, 520, 16, 1.1, "eqi"); break;
    }
    SFX.play("shoot", 0.6);
  },
  humanAI(e, dt, dist, ang, sm, mv) {
    const P = this.P;
    if (e.state === "windup") {
      if (e.st <= 0) {
        e.state = "recover"; e.st = 0.25; e.combo = (e.combo || 0) + 1;
        e.vx += Math.cos(e.atkA) * 420; e.vy += Math.sin(e.atkA) * 420;
        if (U.dist(e.x, e.y, P.x, P.y) < e.r + P.r + 75 && Math.abs(U.angDiff(e.atkA, U.ang(e.x, e.y, P.x, P.y))) < 1.1) this.hurtPlayer(e.atk * 1.05, { el: e.el, src: e, ls: e.def.lifesteal });
        this.fx.push({ kind: "arc", x: e.x, y: e.y, ang: e.atkA, r: 100, a: 2, t: 0.15, max: 0.15, enemy: 1 });
        SFX.play("swing", 0.6);
      }
      return;
    }
    if (e.state === "recover") { if (e.st <= 0) { if (e.combo < (e.elite ? 3 : 2) && dist < 150) { e.state = "windup"; e.st = 0.3; e.atkA = ang; } else { e.state = "idle"; e.combo = 0; e.cd = Math.max(e.cd, U.rf(1.2, 2)); } } return; }
    if (e.state === "dodge") { mv(e.dodgeA, e.spd * 3.4 / sm); if (e.st <= 0) e.state = "idle"; return; }
    // 闪避玩家攻击
    if (P.mv && dist < 170 && Math.random() < dt * 2.2) { e.state = "dodge"; e.st = 0.18; e.dodgeA = ang + Math.PI + U.rf(-1, 1); this.fx.push({ kind: "ring", x: e.x, y: e.y, t: 0.2, max: 0.2, r: 30, color: "#555" }); return; }
    if (e.cd <= 0 && dist > 180 && dist < 520) {
      e.cd = U.rf(2.4, 3.4);
      const wt = e.def.wt || e.wt || "sword";
      if (wt === "palm") this.foeShoot(e, "qi", ang);
      else if (wt === "finger") { for (let k = 0; k < 3; k++) this.pend.push({ t: k * 0.12, fn: () => !e.dead && this.foeShoot(e, e.def.lifesteal ? "blood" : "arrow", U.ang(e.x, e.y, P.x, P.y)) }); }
      else if (wt === "spear" || wt === "sword") {
        this.tel({ shape: "line", x: e.x, y: e.y, ang, len: 420, w: 44, t: 0.6, dmg: e.atk * 1.2, el: e.el, follow: e });
      } else {
        this.tel({ shape: "circle", x: e.x, y: e.y, r: 150, t: 0.7, dmg: e.atk * 1.3, el: e.el, follow: e });
      }
      return;
    }
    if (dist > e.r + P.r + 60) mv(ang + Math.sin(e.anim * 2) * 0.4, e.spd);
    else if (e.cd <= 0.3) { e.state = "windup"; e.st = 0.42; e.atkA = ang; e.combo = 0; }
    else mv(ang + Math.PI / 2, e.spd * 0.6);
  },

  /* ---------- 首领 AI ---------- */
  bossAI(e, dt, dist, ang, sm) {
    const P = this.P, def = e.def;
    const hpf = e.hp / e.maxHp;
    if (e.phase === 1 && hpf < 0.55) { e.phase = 2; this.showBanner(def.name + " 暴怒", "招式更加凌厉", 1.4); SFX.play("warn"); e.cd = 0.5; }
    if (e.phase === 2 && hpf < 0.25) { e.phase = 3; this.showBanner("困兽犹斗", "", 1.2); SFX.play("warn"); e.cd = 0.3; if (def.summon) for (let k = 0; k < 3; k++) this.spawnFoe(def.summon, Math.max(0, e.lv - 2), {}); }
    if (e.stagger > 0.12) { e.stagger = 0; e.stun = 0.8; this.text(e.x, e.y - e.h, "破防", "#c9812a", 26); }
    const spdF = e.phase === 3 ? 1.35 : e.phase === 2 ? 1.15 : 1;
    if (e.state === "intro") { if (e.st <= 0) e.state = "idle"; return; }
    if (e.state === "act") {
      e.actT -= dt * spdF;
      e.act(dt * spdF);
      if (e.actT <= 0) { e.state = "idle"; e.cd = (e.phase === 3 ? 0.5 : e.phase === 2 ? 0.8 : 1.1); }
      return;
    }
    // 走位
    if (dist > 240) { e.x += Math.cos(ang) * e.spd * sm * dt; e.y += Math.sin(ang) * e.spd * sm * dt; e.moving = true; }
    else if (dist < 120) { e.x -= Math.cos(ang) * e.spd * 0.6 * dt; e.y -= Math.sin(ang) * e.spd * 0.6 * dt; }
    if (e.cd > 0) return;
    const name = def.pat[e.pat % def.pat.length]; e.pat++;
    this.bossPattern(e, name);
  },
  bossPattern(e, name) {
    const P = this.P, a = e.atk, T = this;
    const aim = () => U.ang(e.x, e.y, P.x, P.y);
    const bullet = (x, y, ang, spd, r, m, style, extra = {}) => T.projs.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r, life: 4, max: 4, dmg: a * m, friendly: false, style, el: e.el, src: e, ...extra });
    const style = e.el === "fire" ? "efire" : e.el === "ice" ? "eice" : e.el === "thunder" ? "ethunder" : e.el === "wood" ? "poison" : e.def.lifesteal ? "blood" : "dark";
    e.state = "act"; e.actT = 1.5; e.act = () => {};
    const ph = e.phase;
    switch (name) {
      case "ring": {
        const waves = 1 + ph; let k = 0;
        e.actT = 0.3 + waves * 0.35;
        e.act = () => { e.tick = (e.tick || 0) + 1; };
        for (let w = 0; w < waves; w++) T.pend.push({ t: w * 0.35, fn: () => { if (e.dead) return; const n = 16 + ph * 4; for (let i = 0; i < n; i++) bullet(e.x, e.y - 30, i / n * Math.PI * 2 + w * 0.2, 230 + w * 20, 10, 0.8, style); SFX.play("shoot"); } });
        break;
      }
      case "spiral": {
        e.actT = 3; let t = 0, emit = 0;
        e.act = (dt) => { t += dt; emit -= dt; if (emit <= 0) { emit = 0.07; const arms = 2 + ph; for (let i = 0; i < arms; i++) bullet(e.x, e.y - 30, t * 2.4 + i / arms * Math.PI * 2, 250, 9, 0.6, style); } };
        break;
      }
      case "palmWave": {
        e.actT = 1.2;
        T.pend.push({ t: 0.4, fn: () => { if (e.dead) return; const aa = aim(); for (let k = -1 - (ph > 1); k <= 1 + (ph > 1); k++) bullet(e.x, e.y - 30, aa + k * 0.28, 300, 28, 1.3, "epalm"); SFX.play("heavy"); } });
        e.flash = 0.05;
        break;
      }
      case "swordFan": {
        e.actT = 1.1;
        T.pend.push({ t: 0.35, fn: () => { if (e.dead) return; const aa = aim(); const n = 5 + ph * 2; for (let k = 0; k < n; k++) bullet(e.x, e.y - 30, aa - 0.7 + 1.4 * k / (n - 1), 460, 10, 0.9, "esword"); SFX.play("swing"); } });
        break;
      }
      case "dashCombo": case "charge": {
        const cnt = name === "charge" ? 2 + ph : 2 + (ph > 1);
        e.actT = cnt * 0.95;
        let i = 0, phase = "aim", t = 0.55, ca = 0, hit = false;
        const tl = () => { ca = aim(); T.tel({ shape: "line", x: e.x, y: e.y, ang: ca, len: 520, w: e.r * 2 + 30, t: 0.55, dmg: 0, visual: 1 }); };
        tl();
        e.act = (dt) => {
          t -= dt;
          if (phase === "aim") { if (t <= 0) { phase = "go"; t = 0.4; hit = false; SFX.play("dash"); } }
          else if (phase === "go") {
            e.x += Math.cos(ca) * 1300 * dt; e.y += Math.sin(ca) * 1300 * dt; T.collideWorld(e);
            if (Math.random() < 0.6) T.fx.push({ kind: "ghost", x: e.x, y: e.y, t: 0.25, max: 0.25, e });
            if (e.def.trail === "fire") T.fields.push({ x: e.x, y: e.y, r: 40, t: 2.5, max: 2.5, tick: 0, dmg: a * 0.3, friendly: false, style: "fire" });
            if (!hit && U.dist(e.x, e.y, P.x, P.y) < e.r + P.r + 20) hit = T.hurtPlayer(a * 1.6, { el: e.el, kbx: Math.cos(ca) * 600, kby: Math.sin(ca) * 600 });
            if (t <= 0) { i++; if (name === "dashCombo") { for (let k = 0; k < 10; k++) bullet(e.x, e.y - 30, k / 10 * Math.PI * 2, 260, 9, 0.6, style); } if (i >= cnt) { e.actT = 0; } else { phase = "aim"; t = 0.45; tl(); } }
          }
        };
        break;
      }
      case "slam": {
        e.actT = 1.6;
        const tx = P.x, ty = P.y;
        T.tel({ shape: "circle", x: tx, y: ty, r: 150, t: 0.9, dmg: a * 2, el: e.el });
        e.inv = 0.9;
        T.pend.push({ t: 0.9, fn: () => { if (e.dead) return; e.x = tx; e.y = ty; T.cam.shake = 18; SFX.play("boom"); for (let k = 0; k < 18 + ph * 4; k++) bullet(tx, ty - 10, k / (18 + ph * 4) * Math.PI * 2, 280, 10, 0.7, style); T.fx.push({ kind: "burst", x: tx, y: ty, r: 150, t: 0.4, max: 0.4, style: "rock" }); } });
        e.act = () => { e.hide = e.actT > 0.7; };
        break;
      }
      case "summon": {
        e.actT = 1;
        const n = 2 + ph;
        if (e.def.summon && T.foes.filter(f => !f.dead).length < 12) for (let k = 0; k < n; k++) T.pend.push({ t: 0.2 + k * 0.15, fn: () => !e.dead && T.spawnFoe(e.def.summon, Math.max(0, e.lv - 2), { x: e.x + U.rf(-200, 200), y: e.y + U.rf(-160, 160) }) });
        T.fx.push({ kind: "ring", x: e.x, y: e.y, t: 0.6, max: 0.6, r: 160, color: "#9c2323" });
        SFX.play("warn");
        break;
      }
      case "poisonRain": case "meteor": case "circles": {
        const n = name === "meteor" ? 10 + ph * 4 : name === "circles" ? 6 + ph * 2 : 7 + ph * 2;
        e.actT = name === "meteor" ? 2.6 : 1.4;
        for (let k = 0; k < n; k++) {
          const dl = name === "meteor" ? k * 0.16 : k * 0.07;
          T.pend.push({ t: dl, fn: () => {
            if (e.dead) return;
            let x, y;
            if (name === "circles") { const aa = k / n * Math.PI * 2; x = P.x + Math.cos(aa) * 150 * (k % 2 ? 1 : 0.2); y = P.y + Math.sin(aa) * 150 * (k % 2 ? 1 : 0.2); }
            else if (k === 0) { x = P.x; y = P.y; }
            else { x = P.x + U.rf(-360, 360); y = P.y + U.rf(-260, 260); }
            T.tel({ shape: "circle", x, y, r: name === "meteor" ? 95 : 80, t: 0.95, dmg: a * 1.4, el: e.el, style: name === "poisonRain" ? "poison" : e.el === "fire" ? "fire" : "dark",
              fall: name === "meteor", onFire: (tl) => { if (name === "poisonRain") T.fields.push({ x: tl.x, y: tl.y, r: 70, t: 3.5, max: 3.5, tick: 0, dmg: a * 0.3, friendly: false, style: "poison" }); if (name === "meteor") { T.cam.shake = Math.max(T.cam.shake, 6); SFX.play("boom"); } } });
          } });
        }
        break;
      }
      case "fireNova": {
        e.actT = 1.8;
        for (let w = 0; w < 3; w++) T.pend.push({ t: 0.3 + w * 0.4, fn: () => { if (e.dead) return; const n = 22; for (let i = 0; i < n; i++) bullet(e.x, e.y - 20, i / n * Math.PI * 2 + w * 0.14, 200 + w * 40, 12, 0.8, "efire"); SFX.play("fire"); } });
        T.fields.push({ x: e.x, y: e.y, r: 170, t: 3, max: 3, tick: 0, dmg: a * 0.35, friendly: false, style: "fire" });
        break;
      }
      case "iceBreath": {
        e.actT = 2.2; const ca = aim(); let t = 0, emit = 0;
        T.tel({ shape: "cone", x: e.x, y: e.y, ang: ca, len: 520, a: 0.9, t: 0.6, dmg: 0, visual: 1 });
        e.act = (dt) => { t += dt; if (t < 0.6) return; emit -= dt; if (emit <= 0) { emit = 0.05; bullet(e.x, e.y - 30, ca + U.rf(-0.45, 0.45), U.rf(320, 460), 11, 0.5, "eice"); } };
        SFX.play("ice");
        break;
      }
      case "laser": {
        e.actT = 3.2; const start = aim() - 1.2, dir = Math.random() < 0.5 ? 1 : -1; let t = 0;
        const s0 = dir > 0 ? start : start + 2.4;
        T.tel({ shape: "line", x: e.x, y: e.y, ang: s0, len: 1400, w: 20, t: 0.8, dmg: 0, visual: 1 });
        SFX.play("warn");
        e.act = (dt) => {
          t += dt; if (t < 0.8) return;
          const la = s0 + dir * (t - 0.8) * 1.1;
          e.laser = { ang: la, t: 0.1 };
          const dx = P.x - e.x, dy = P.y - e.y, al = dx * Math.cos(la) + dy * Math.sin(la), pp = Math.abs(-dx * Math.sin(la) + dy * Math.cos(la));
          if (al > 0 && al < 1400 && pp < 26 + P.r) T.hurtPlayer(a * 1.2, { el: e.el });
          if (Math.random() < 0.3) T.part(e.x + Math.cos(la) * al, e.y + Math.sin(la) * al, U.rf(-50, 50), U.rf(-50, 50), 0.3, "#8a6ad8", 4);
          if (t > 3) e.laser = null;
        };
        break;
      }
      case "bloodLaser": {
        e.actT = 2.4;
        for (let k = 0; k < 3; k++) T.pend.push({ t: k * 0.6, fn: () => { if (e.dead) return; T.tel({ shape: "line", x: e.x, y: e.y, ang: aim(), len: 1300, w: 40, t: 0.6, dmg: a * 1.5, el: null, style: "blood" }); } });
        break;
      }
      case "blink": {
        e.actT = 1.4;
        T.fx.push({ kind: "puff", x: e.x, y: e.y, t: 0.4, max: 0.4, r: 60 });
        const aa = Math.random() * 7;
        e.x = U.clamp(P.x + Math.cos(aa) * 160, 60, T.AW - 60); e.y = U.clamp(P.y + Math.sin(aa) * 160, 80, T.AH - 40);
        T.fx.push({ kind: "puff", x: e.x, y: e.y, t: 0.4, max: 0.4, r: 60 });
        SFX.play("dash");
        for (let k = 0; k < 3; k++) T.pend.push({ t: 0.35 + k * 0.28, fn: () => { if (e.dead) return; T.tel({ shape: "cone", x: e.x, y: e.y, ang: aim(), len: 190, a: 1.6, t: 0.25, dmg: a * 1.2, el: e.el, follow: e }); } });
        break;
      }
      case "batSwarm": {
        e.actT = 1.4;
        for (let k = 0; k < 3 + ph; k++) T.pend.push({ t: k * 0.12, fn: () => !e.dead && T.spawnFoe("bat", Math.max(0, e.lv - 2), { x: e.x + U.rf(-80, 80), y: e.y + U.rf(-80, 80) }) });
        for (let i = 0; i < 20; i++) bullet(e.x, e.y - 30, i / 20 * Math.PI * 2, 240, 10, 0.7, "blood");
        break;
      }
    }
  },

  /* ---------- 预警区域 ---------- */
  tel(o) { o.max = o.t; this.tels.push(o); if (!o.visual && o.dmg) SFX.play("warn"); },
  updateTels(dt) {
    const P = this.P;
    for (let i = this.tels.length - 1; i >= 0; i--) {
      const t = this.tels[i];
      if (t.follow && !t.follow.dead) { t.x = t.follow.x; t.y = t.follow.y; }
      t.t -= dt;
      if (t.t > 0) continue;
      this.tels.splice(i, 1);
      if (t.follow && t.follow.dead) continue;
      if (t.dmg) {
        let inside = false;
        if (t.shape === "circle") inside = U.dist(t.x, t.y, P.x, P.y) < t.r + P.r * 0.6;
        else if (t.shape === "line") { const dx = P.x - t.x, dy = P.y - t.y, al = dx * Math.cos(t.ang) + dy * Math.sin(t.ang), pp = Math.abs(-dx * Math.sin(t.ang) + dy * Math.cos(t.ang)); inside = al > -20 && al < t.len && pp < t.w / 2 + P.r * 0.6; }
        else if (t.shape === "cone") { inside = U.dist(t.x, t.y, P.x, P.y) < t.len && Math.abs(U.angDiff(t.ang, U.ang(t.x, t.y, P.x, P.y))) < t.a / 2; }
        if (inside) this.hurtPlayer(t.dmg, { el: t.el, ground: t.shape === "circle" });
        // 表现
        if (t.shape === "circle") this.fx.push({ kind: "burst", x: t.x, y: t.y, r: t.r, t: 0.3, max: 0.3, style: t.style || "dark" });
        else if (t.shape === "line") this.fx.push({ kind: "beam", x: t.x, y: t.y, ang: t.ang, len: t.len, w: t.w, t: 0.25, max: 0.25, style: t.style || "enemy", enemy: 1 });
        else this.fx.push({ kind: "cone", x: t.x, y: t.y, ang: t.ang, len: t.len, a: t.a, t: 0.2, max: 0.2 });
        this.cam.shake = Math.max(this.cam.shake, 3);
      }
      t.onFire && t.onFire(t);
    }
  },
  boltFx(x, y) {
    this.fx.push({ kind: "bolt", x, y, t: 0.25, max: 0.25, seed: Math.random() * 100 });
    this.cam.shake = Math.max(this.cam.shake, 5);
    SFX.play("thunder");
  },

  /* ---------- 飞弹 ---------- */
  updateProjs(dt) {
    const P = this.P;
    for (let i = this.projs.length - 1; i >= 0; i--) {
      const p = this.projs[i];
      if (!p) continue;
      p.life -= dt;
      if (p.homing) {
        const tg = this.nearestFoe(p.x, p.y, 700);
        if (tg) { const a = U.ang(p.x, p.y, tg.x, tg.y), cur = Math.atan2(p.vy, p.vx), na = cur + U.clamp(U.angDiff(cur, a), -5 * dt, 5 * dt); const sp = Math.max(260, Math.hypot(p.vx, p.vy)); p.vx = Math.cos(na) * sp; p.vy = Math.sin(na) * sp; }
      }
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.trailPts) { p.trailPts.push([p.x, p.y]); if (p.trailPts.length > 26) p.trailPts.shift(); }
      if (p.style === "fire" || p.style === "efire") { if (Math.random() < 0.5) this.part(p.x, p.y, U.rf(-30, 30), U.rf(-30, 30), 0.3, "#e57a3a", 4); }
      let dead = p.life <= 0 || p.x < -50 || p.y < -50 || p.x > this.AW + 50 || p.y > this.AH + 50;
      if (p.friendly) {
        if (p.tick) {
          p.tickT -= dt;
          if (p.tickT <= 0) {
            p.tickT = p.tick;
            for (const e of this.foes) if (!e.dead && e.state !== "spawn" && U.dist(p.x, p.y, e.x, e.y) < p.r + e.r) { this.hitFoe(e, p.m, { ...p.hitOpt, ax: p.x, ay: p.y, noStop: true }); if (p.pull) { e.vx += (p.x - e.x) * 2; e.vy += (p.y - e.y) * 2; } }
          }
        } else {
          for (const e of this.foes) {
            if (e.dead || e.state === "spawn" || p.hit.has(e)) continue;
            if (p.grp && (p.grp.get(e) || 0) >= 3) continue;
            if (U.dist(p.x, p.y, e.x, e.y - e.h * 0.3) < p.r + e.r) {
              p.hit.add(e);
              if (p.grp) p.grp.set(e, (p.grp.get(e) || 0) + 1);
              this.hitFoe(e, p.m, { ...p.hitOpt, kb: p.kb, kbAng: Math.atan2(p.vy, p.vx), noStop: p.hit.size > 1 });
              if (p.explode) { this.burstAt(p.x, p.y, p.explode.r, p.explode.m * (p.m / (p.m || 1)), { ...p.hitOpt, noStop: true }); this.fx.push({ kind: "burst", x: p.x, y: p.y, r: p.explode.r, t: 0.3, max: 0.3, style: p.style }); SFX.play("boom"); }
              if (--p.pierce <= 0) { dead = true; break; }
            }
          }
        }
      } else {
        if (U.dist(p.x, p.y, P.x, P.y - 30) < p.r + P.r * 0.7) {
          if (this.hurtPlayer(p.dmg, { el: p.el, src: p.src, ls: p.style === "blood" })) dead = true;
        }
        if ((dead || p.life <= 0) && p.puddle) this.fields.push({ x: p.x, y: p.y, r: 55, t: 3, max: 3, tick: 0, dmg: p.dmg * 0.3, friendly: false, style: "poison" });
      }
      if (dead) {
        this.projs.splice(i, 1);
        if (p.style !== "arrow") for (let k = 0; k < 4; k++) this.part(p.x, p.y, U.rf(-80, 80), U.rf(-80, 80), 0.25, this.projColor(p), 3);
      }
    }
  },
  projColor(p) {
    return { fire: "#e2572b", efire: "#e2572b", ice: "#4aa3c9", eice: "#4aa3c9", bolt: "#2a2622", poison: "#5d9a3a", blood: "#9c1020", thunder: "#8a6ad8", ethunder: "#8a6ad8", gold: "#c2962f", sword: "#2a4a4a", vine: "#5d9a3a", gu: "#c9a22a" }[p.style] || "#333";
  },

  /* ---------- 领域 / 环绕 / 召唤物 ---------- */
  updateFields(dt) {
    const P = this.P;
    for (let i = this.fields.length - 1; i >= 0; i--) {
      const f = this.fields[i];
      f.t -= dt; f.tick -= dt;
      if (f.follow) { f.x = f.follow.x; f.y = f.follow.y; }
      if (f.tick <= 0) {
        f.tick = 0.4;
        if (f.friendly) {
          for (const e of this.foes) if (!e.dead && e.state !== "spawn" && U.dist(f.x, f.y, e.x, e.y) < f.r + e.r * 0.5) {
            this.hitFoe(e, f.m, { ...f.hitOpt, kb: 0, noStop: true });
            if (f.root) e.root = 0.5; if (f.slow) e.chill = 1;
          }
        } else if (U.dist(f.x, f.y, P.x, P.y) < f.r) this.hurtPlayer(f.dmg, { ground: true, el: f.style === "fire" ? "fire" : null });
      }
      if (f.t <= 0) this.fields.splice(i, 1);
    }
  },
  updateOrbits(dt) {
    for (let i = this.orbits.length - 1; i >= 0; i--) {
      const o = this.orbits[i];
      o.t -= dt; o.ang += dt * 4.5;
      for (let k = 0; k < o.n; k++) {
        const a = o.ang + k / o.n * Math.PI * 2, x = o.owner.x + Math.cos(a) * o.r, y = o.owner.y - 30 + Math.sin(a) * o.r * 0.8;
        for (const e of this.foes) {
          if (e.dead || e.state === "spawn") continue;
          const cd = o.cds.get(e) || 0;
          if (cd > this.t) continue;
          if (U.dist(x, y, e.x, e.y - e.h * 0.3) < e.r + 22) { o.cds.set(e, this.t + 0.3); this.hitFoe(e, o.m, { ...o.hitOpt, ax: o.owner.x, ay: o.owner.y, noStop: true, kb: 40 }); }
        }
      }
      if (o.t <= 0) this.orbits.splice(i, 1);
    }
    const P = this.P;
    for (let i = this.clones.length - 1; i >= 0; i--) {
      const c = this.clones[i];
      c.t -= dt;
      const tx = P.x + Math.cos(P.face + Math.PI / 2) * 90 * c.off - Math.cos(P.face) * 30, ty = P.y + Math.sin(P.face + Math.PI / 2) * 90 * c.off - Math.sin(P.face) * 30;
      c.x += (tx - c.x) * Math.min(1, dt * 10); c.y += (ty - c.y) * Math.min(1, dt * 10); c.face = P.face;
      if (c.t <= 0) { this.clones.splice(i, 1); this.fx.push({ kind: "puff", x: c.x, y: c.y, t: 0.4, max: 0.4, r: 40 }); }
    }
  },
  updateMinis(dt) {
    const P = this.P, pet = S.hero.pet;
    for (const m of this.minis) {
      m.t += dt; m.cd -= dt;
      if (m.kind === "pet") {
        if (m.attack) {
          const e = m.attack;
          m.x += (e.x - m.x) * Math.min(1, dt * 12); m.y += (e.y - 30 - m.y) * Math.min(1, dt * 12);
          if (U.dist(m.x, m.y, e.x, e.y - 30) < e.r + 10 || e.dead) {
            if (!e.dead) this.hitFoe(e, 0.35 + (pet ? pet.lv * 0.06 : 0), { el: "wood", kb: 20, noStop: true });
            m.attack = null; m.cd = 1.1;
          }
        } else {
          m.ang += dt * 3;
          const tx = P.x + Math.cos(m.ang) * 50, ty = P.y - 60 + Math.sin(m.ang) * 18;
          m.x += (tx - m.x) * Math.min(1, dt * 6); m.y += (ty - m.y) * Math.min(1, dt * 6);
          if (m.cd <= 0) { const e = this.nearestFoe(P.x, P.y, 450); if (e) m.attack = e; else m.cd = 0.5; }
        }
      }
    }
  },
  updateOrbs(dt) {
    const P = this.P;
    for (let i = this.orbs.length - 1; i >= 0; i--) {
      const o = this.orbs[i];
      o.t += dt;
      if (o.t < 0.45) { o.x += o.vx * dt; o.y += o.vy * dt; o.vy += 500 * dt; o.vx *= 0.96; }
      else {
        const a = U.ang(o.x, o.y, P.x, P.y - 30), sp = 300 + o.t * 900;
        o.x += Math.cos(a) * sp * dt; o.y += Math.sin(a) * sp * dt;
        if (U.dist(o.x, o.y, P.x, P.y - 30) < 24) { this.orbs.splice(i, 1); SFX.play(o.kind === "stone" ? "coin" : "pick"); }
      }
    }
  },
  updateFx(dt) {
    for (let i = this.fx.length - 1; i >= 0; i--) { const f = this.fx[i]; f.t -= dt; if (f.t <= 0) this.fx.splice(i, 1); }
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i];
      p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.92; p.vy *= 0.92;
      if (p.t <= 0) this.parts.splice(i, 1);
    }
    for (let i = this.texts.length - 1; i >= 0; i--) {
      const t = this.texts[i];
      t.t -= dt; t.y -= 50 * dt * (t.t / t.max + 0.3);
      if (t.t <= 0) this.texts.splice(i, 1);
    }
  },
  part(x, y, vx, vy, t, color, size, kind) {
    if (this.parts.length > 700) this.parts.shift();
    this.parts.push({ x, y, vx, vy, t, max: t, color, size, kind });
  },
  hint(s, color) {
    if (this._hintT && this.t - this._hintT < 0.8 && this._hintS === s) return;
    this._hintT = this.t; this._hintS = s;
    this.text(this.P.x, this.P.y - 110, s, color, 18);
  },
  text(x, y, s, color, size = 20, crit) {
    if (this.texts.length > 80) this.texts.shift();
    this.texts.push({ x, y, s: String(s), color, size, t: 0.9, max: 0.9, crit });
  },

  /* ---------- 结束 ---------- */
  finish(win) {
    if (this.ended) return;
    this.ended = true;
    this.endT = win ? 1.6 : 1.8;
    this.endDone = false;
    const P = this.P;
    // 收取掉落
    this.result = { win, loot: this.loot, kills: this.kills, hpLeft: P.hp, mpLeft: P.mp, maxCombo: this.maxCombo, P };
    if (win) { SFX.play("level"); if (!this.cfg.noVictoryBanner) this.showBanner("大 获 全 胜", `斩妖 ${this.kills} · 最高连击 ${this.maxCombo}`, 2); }
    else { SFX.play("fail"); this.showBanner("身 受 重 创", "", 2); this.slow = 0.3; this.slowT = 1.5; }
    this.clones = []; this.orbits = [];
  },
  stop() {
    this.on = false;
    UI.showBattle(false);
  },
};
