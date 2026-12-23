/* ===== 九阴九阳 · 八荒问道 —— 战斗绘制 ===== */
"use strict";

Object.assign(Battle, {
  groundCv: null,
  buildGround() {
    const r = this.region, AW = this.AW, AH = this.AH, K = 0.5;
    const c = document.createElement("canvas"); c.width = AW * K; c.height = AH * K;
    const g = c.getContext("2d");
    g.scale(K, K);
    g.fillStyle = r.ground; g.fillRect(0, 0, AW, AH);
    const gi = Assets.img.ground;
    if (gi) {
      const t = document.createElement("canvas"); t.width = t.height = 420;
      const tg = t.getContext("2d"); tg.globalAlpha = 0.28; tg.drawImage(gi, 0, 0, 420, 420);
      g.fillStyle = g.createPattern(t, "repeat"); g.fillRect(0, 0, AW, AH);
    }
    const rnd = U.seeded(Math.floor(Math.random() * 1e9));
    // 水墨晕染
    for (let i = 0; i < 26; i++) {
      const x = rnd() * AW, y = rnd() * AH, rr = 80 + rnd() * 260;
      const gr = g.createRadialGradient(x, y, 0, x, y, rr);
      const tint = r.tint;
      gr.addColorStop(0, this.hexA(tint, 0.14 * rnd())); gr.addColorStop(1, this.hexA(tint, 0));
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill();
    }
    // 地表细节
    const bio = r.biome;
    for (let i = 0; i < 160; i++) {
      const x = rnd() * AW, y = rnd() * AH;
      g.strokeStyle = bio === "volcano" ? "rgba(190,70,30,0.35)" : bio === "snow" ? "rgba(120,150,170,0.3)" : bio === "desert" ? "rgba(150,110,60,0.3)" : bio === "heaven" ? "rgba(140,120,180,0.3)" : "rgba(60,70,50,0.3)";
      g.lineWidth = 1.2;
      g.beginPath();
      if (bio === "volcano") { g.moveTo(x, y); for (let k = 0; k < 4; k++) g.lineTo(x + (rnd() - 0.5) * 60, y + (rnd() - 0.5) * 30); }
      else if (bio === "desert" || bio === "snow") { g.moveTo(x - 30, y); g.quadraticCurveTo(x, y - 10, x + 30, y); }
      else if (bio === "heaven") { g.arc(x, y, 8 + rnd() * 10, 0, Math.PI * 1.5); }
      else { for (let k = 0; k < 4; k++) { g.moveTo(x + k * 4, y); g.lineTo(x + k * 4 + (rnd() - 0.5) * 6, y - 8 - rnd() * 8); } }
      g.stroke();
    }
    // 边界
    const ed = g.createLinearGradient(0, 0, 0, 120);
    ed.addColorStop(0, "rgba(30,26,22,0.55)"); ed.addColorStop(1, "rgba(30,26,22,0)");
    g.fillStyle = ed; g.fillRect(0, 0, AW, 120);
    const eb = g.createLinearGradient(0, AH, 0, AH - 90); eb.addColorStop(0, "rgba(30,26,22,0.5)"); eb.addColorStop(1, "rgba(30,26,22,0)");
    g.fillStyle = eb; g.fillRect(0, AH - 90, AW, 90);
    const el = g.createLinearGradient(0, 0, 90, 0); el.addColorStop(0, "rgba(30,26,22,0.5)"); el.addColorStop(1, "rgba(30,26,22,0)");
    g.fillStyle = el; g.fillRect(0, 0, 90, AH);
    const er = g.createLinearGradient(AW, 0, AW - 90, 0); er.addColorStop(0, "rgba(30,26,22,0.5)"); er.addColorStop(1, "rgba(30,26,22,0)");
    g.fillStyle = er; g.fillRect(AW - 90, 0, 90, AH);
    this.groundCv = c;
    // 岩石
    for (const p of this.props) {
      if (p.kind !== "rock") continue;
      const s = p.r * 2.6, rc = document.createElement("canvas"); rc.width = rc.height = s;
      const rg = rc.getContext("2d"), rr = U.seeded(Math.floor(p.seed * 1000));
      rg.translate(s / 2, s / 2 + p.r * 0.2);
      rg.fillStyle = "rgba(0,0,0,0.18)"; rg.beginPath(); rg.ellipse(0, p.r * 0.55, p.r * 1.1, p.r * 0.35, 0, 0, 7); rg.fill();
      const col = bio === "snow" ? [120, 140, 150] : bio === "volcano" ? [70, 50, 44] : bio === "desert" ? [150, 120, 90] : bio === "heaven" ? [120, 110, 140] : [80, 84, 76];
      const grd = rg.createLinearGradient(0, -p.r, 0, p.r);
      grd.addColorStop(0, `rgba(${col[0] + 60},${col[1] + 60},${col[2] + 60},1)`); grd.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},1)`);
      rg.fillStyle = grd; rg.beginPath();
      const n = 7;
      for (let k = 0; k <= n; k++) { const a = k / n * Math.PI * 2, rad = p.r * (0.75 + rr() * 0.3); rg.lineTo(Math.cos(a) * rad * 1.1, Math.sin(a) * rad * 0.8 - p.r * 0.1); }
      rg.fill();
      rg.strokeStyle = "rgba(30,28,24,0.8)"; rg.lineWidth = 2; rg.stroke();
      rg.strokeStyle = "rgba(30,28,24,0.4)"; rg.lineWidth = 1;
      for (let k = 0; k < 3; k++) { rg.beginPath(); const x0 = (rr() - 0.5) * p.r, y0 = (rr() - 0.7) * p.r * 0.6; rg.moveTo(x0, y0); rg.lineTo(x0 + (rr() - 0.5) * 14, y0 + 12); rg.stroke(); }
      if (bio === "snow") { rg.fillStyle = "rgba(255,255,255,0.85)"; rg.beginPath(); rg.ellipse(0, -p.r * 0.55, p.r * 0.7, p.r * 0.25, 0, 0, 7); rg.fill(); }
      p.cv = rc;
    }
  },
  hexA(hex, a) {
    const v = parseInt(hex.slice(1), 16);
    return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${a})`;
  },

  /* ---------- 主绘制 ---------- */
  render(g, w, h) {
    if (!this.on) return;
    if (!this.groundCv || this.groundCv._for !== this.cfg) { this.buildGround(); this.groundCv._for = this.cfg; }
    const c = this.cam;
    const s = U.clamp(Math.max(Math.min(w / 1180, h / 720), h / this.AH, w / this.AW), 0.42, 1.7) * c.zoom;
    c.s = s;
    const sx = c.shake ? U.rf(-c.shake, c.shake) : 0, sy = c.shake ? U.rf(-c.shake, c.shake) : 0;
    // 视野限制
    const hw = w / 2 / s, hh = h / 2 / s;
    let cx = c.x, cy = c.y;
    if (this.AW > hw * 2) cx = U.clamp(cx, hw, this.AW - hw); else cx = this.AW / 2;
    if (this.AH > hh * 2) cy = U.clamp(cy, hh, this.AH - hh); else cy = this.AH / 2;
    this.view = { cx, cy, s, w, h };
    // 鼠标世界坐标
    this.mouse.wx = (this.mouse.x - w / 2) / s + cx; this.mouse.wy = (this.mouse.y - h / 2) / s + cy;
    g.fillStyle = "#1c1916"; g.fillRect(0, 0, w, h);
    g.save();
    g.translate(w / 2 + sx, h / 2 + sy); g.scale(s, s); g.translate(-cx, -cy);
    g.drawImage(this.groundCv, 0, 0, this.AW, this.AH);
    const T = this.t;
    // 墨迹
    for (const f of this.fx) if (f.kind === "splat") this.drawSplat(g, f);
    // 领域
    for (const f of this.fields) this.drawField(g, f, T);
    // 预警
    for (const t of this.tels) this.drawTel(g, t);
    // 召唤阵等地面特效
    for (const f of this.fx) if (f.kind === "summon" || f.kind === "mark" || f.kind === "taiji" && !f.big || f.kind === "frost") this.drawFx(g, f, T);
    // 实体排序
    const list = [];
    for (const p of this.props) list.push({ y: p.y, d: () => this.drawProp(g, p) });
    for (const e of this.foes) if (!e.dead) list.push({ y: e.y, d: () => this.drawFoe(g, e, T) });
    for (const f of this.fx) if (f.kind === "ghost" || f.kind === "decoy") list.push({ y: f.y, d: () => this.drawFx(g, f, T) });
    for (const cl of this.clones) list.push({ y: cl.y, d: () => this.drawHeroSprite(g, cl.x, cl.y, cl.face, T, 0.45, true) });
    list.push({ y: this.P.y, d: () => this.drawPlayer(g, T) });
    list.sort((a, b) => a.y - b.y);
    for (const o of list) o.d();
    for (const m of this.minis) this.drawMini(g, m, T);
    for (const o of this.orbits) this.drawOrbit(g, o, T);
    for (const p of this.projs) this.drawProj(g, p, T);
    for (const f of this.fx) if (!["splat", "summon", "mark", "frost", "ghost", "decoy"].includes(f.kind) && !(f.kind === "taiji" && !f.big)) this.drawFx(g, f, T);
    for (const e of this.foes) if (e.laser && !e.dead) this.drawLaser(g, e);
    // 粒子
    for (const p of this.parts) {
      const a = p.t / p.max;
      g.globalAlpha = a; g.fillStyle = p.color;
      if (p.kind === "ink") { g.beginPath(); g.ellipse(p.x, p.y, p.size * (0.6 + a * 0.6), p.size * 0.7 * (0.6 + a * 0.6), 0, 0, 7); g.fill(); }
      else g.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size * a + 1, p.size * a + 1);
    }
    g.globalAlpha = 1;
    for (const o of this.orbs) {
      g.fillStyle = o.kind === "stone" ? "#c9a22a" : "#5aa0c8";
      g.beginPath(); g.arc(o.x, o.y, 5, 0, 7); g.fill();
      g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 1.5; g.stroke();
    }
    // 伤害数字
    g.textAlign = "center"; g.textBaseline = "middle";
    for (const t of this.texts) {
      const a = Math.min(1, t.t / t.max * 2), sc = t.crit ? 1 + Math.max(0, (t.t - t.max + 0.15)) * 4 : 1;
      g.globalAlpha = a;
      g.font = `${t.crit ? "bold " : ""}${Math.round(t.size * sc)}px ${UI.fontBrush}`;
      g.lineWidth = 4; g.strokeStyle = "rgba(250,245,232,0.9)"; g.strokeText(t.s, t.x, t.y);
      g.fillStyle = t.color; g.fillText(t.s, t.x, t.y);
    }
    g.globalAlpha = 1;
    g.restore();
    // 全屏特效
    for (const f of this.fx) if (f.kind === "taiji" && f.big) { g.save(); g.translate(w / 2, h / 2); this.drawTaiji(g, 0, 0, Math.max(w, h) * 0.45, f.t / f.max, T); g.restore(); }
    this.drawHud(g, w, h);
  },

  /* ---------- 实体 ---------- */
  drawProp(g, p) {
    if (p.kind === "rock" && p.cv) g.drawImage(p.cv, p.x - p.cv.width / 2, p.y - p.cv.height / 2 - p.r * 0.3);
  },
  drawShadow(g, x, y, r) { g.fillStyle = "rgba(20,16,12,0.22)"; g.beginPath(); g.ellipse(x, y, r, r * 0.34, 0, 0, 7); g.fill(); },
  drawFoe(g, e, T) {
    if (e.hide) return;
    const def = e.def;
    this.drawShadow(g, e.x, e.y, e.r * 1.2);
    let alpha = e.state === "spawn" ? 1 - e.st / 0.6 : 1;
    g.globalAlpha = U.clamp(alpha, 0, 1);
    // 蓄力光
    if (e.state === "windup" || e.state === "aim") {
      g.fillStyle = `rgba(176,48,42,${0.25 + Math.sin(T * 30) * 0.15})`;
      g.beginPath(); g.arc(e.x, e.y - e.h * 0.45, e.r * 1.6, 0, 7); g.fill();
    }
    if (e.elite || e.boss) {
      g.strokeStyle = e.boss ? "rgba(156,35,35,0.6)" : "rgba(201,129,42,0.7)"; g.lineWidth = 3;
      g.beginPath(); g.ellipse(e.x, e.y, e.r * 1.4, e.r * 0.5, 0, 0, 7); g.stroke();
    }
    const bob = e.moving ? Math.abs(Math.sin(e.anim * 10)) * 4 : Math.sin(e.anim * 3) * 1.5;
    const sq = e.state === "windup" ? 1 - 0.1 * (1 - e.st / 0.4) : 1;
    if (def.sp && def.sp.startsWith("p:")) {
      g.save(); g.translate(e.x, e.y - bob);
      if (e.face < 0) g.scale(-1, 1);
      this.drawProc(g, def.sp.slice(2), e.h, def.color || "#555", e.anim, e.flash > 0 ? 2 : 1);
      g.restore();
    } else {
      const spr = e.flash > 0 ? Assets.flash(def.sp, Math.round(e.h), def.tint || null, def.tintA || 0.45) : Assets.sprite(def.sp, Math.round(e.h), def.tint || null, def.tintA || 0.45);
      if (spr) {
        g.save(); g.translate(e.x, e.y + 4 - bob);
        if (e.face > 0) g.scale(-1, 1); // 素材均朝左
        g.scale(1 / sq, sq);
        if (def.mirror) { g.globalAlpha *= 0.85; }
        g.drawImage(spr, -spr.width / 2, -spr.height);
        g.restore();
      }
    }
    g.globalAlpha = 1;
    // 状态
    if (e.freeze > 0) { g.fillStyle = "rgba(160,215,240,0.45)"; g.strokeStyle = "rgba(90,160,200,0.9)"; g.lineWidth = 2; g.beginPath(); g.ellipse(e.x, e.y - e.h * 0.45, e.r * 1.3, e.h * 0.55, 0, 0, 7); g.fill(); g.stroke(); }
    else if (e.chill > 0) { g.fillStyle = "rgba(120,190,230,0.18)"; g.beginPath(); g.arc(e.x, e.y - e.h * 0.4, e.r * 1.2, 0, 7); g.fill(); }
    if (e.burn > 0 && Math.random() < 0.4) this.part(e.x + U.rf(-e.r, e.r), e.y - U.rf(0, e.h * 0.8), 0, -80, 0.4, "#e2572b", 4);
    if (e.root > 0) { g.strokeStyle = "rgba(70,120,40,0.8)"; g.lineWidth = 3; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(e.x, e.y - 6, e.r * (0.8 + k * 0.2), k, k + 2); g.stroke(); } }
    if (e.stun > 0.1 && !e.boss) { g.fillStyle = "#c9a22a"; for (let k = 0; k < 3; k++) { const a = T * 6 + k * 2.1; g.beginPath(); g.arc(e.x + Math.cos(a) * 16, e.y - e.h - 6 + Math.sin(a) * 5, 3, 0, 7); g.fill(); } }
    // 血条
    if (!e.boss && (e.hp < e.maxHp || e.elite)) {
      const bw = Math.max(40, e.r * 2.2), y = e.y - e.h - 10;
      g.fillStyle = "rgba(20,16,12,0.5)"; g.fillRect(e.x - bw / 2 - 1, y - 1, bw + 2, 6);
      g.fillStyle = e.elite ? "#c9812a" : "#9c2323"; g.fillRect(e.x - bw / 2, y, bw * Math.max(0, e.hp / e.maxHp), 4);
      if (e.elite) { g.font = `13px ${UI.fontSerif}`; g.textAlign = "center"; g.fillStyle = "#8a5a1a"; g.fillText(`${e.name}${e.affix ? "【" + e.affix + "】" : ""}`, e.x, y - 10); }
    }
  },
  drawHeroSprite(g, x, y, face, T, alpha = 1, shadow = false, moving = false, flashOn = false) {
    const h = S.hero, key = h.gender === "f" ? "playerF" : "playerM";
    const spr = flashOn ? Assets.flash(key, 100, shadow ? "#111" : null, 0.8) : Assets.sprite(key, 100, shadow ? "#111" : null, 0.8);
    if (!spr) return;
    const bob = moving ? Math.abs(Math.sin(T * 14)) * 5 : Math.sin(T * 3) * 1.5;
    g.save(); g.globalAlpha = alpha; g.translate(x, y + 6 - bob);
    if (Math.cos(face) > 0) g.scale(-1, 1);
    g.drawImage(spr, -spr.width / 2, -spr.height);
    g.restore();
  },
  drawPlayer(g, T) {
    const P = this.P;
    // 残影
    for (const tr of P.trail) { g.globalAlpha = tr.t / 0.3 * 0.35; this.drawHeroSprite(g, tr.x, tr.y, P.face, T, tr.t / 0.3 * 0.35, true); }
    g.globalAlpha = 1;
    this.drawShadow(g, P.x, P.y, 26);
    // 准星
    const a = P.face;
    g.strokeStyle = "rgba(176,48,42,0.55)"; g.lineWidth = 3;
    g.beginPath(); g.ellipse(P.x, P.y, 34, 12, 0, a - 0.4, a + 0.4); g.stroke();
    g.fillStyle = "rgba(176,48,42,0.6)"; g.beginPath(); g.moveTo(P.x + Math.cos(a) * 46, P.y + Math.sin(a) * 16); g.lineTo(P.x + Math.cos(a + 0.2) * 36, P.y + Math.sin(a + 0.2) * 13); g.lineTo(P.x + Math.cos(a - 0.2) * 36, P.y + Math.sin(a - 0.2) * 13); g.fill();
    // 血翼
    if (P.wings > 0) {
      g.save(); g.translate(P.x, P.y - 60);
      const flap = Math.sin(T * 10) * 0.25;
      for (const sd of [-1, 1]) {
        g.save(); g.scale(sd, 1); g.rotate(flap);
        g.fillStyle = "rgba(130,10,24,0.75)"; g.strokeStyle = "rgba(40,0,6,0.9)"; g.lineWidth = 2;
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(50, -60, 110, -40); g.lineTo(90, -20); g.lineTo(100, 0); g.lineTo(76, 6); g.lineTo(80, 26); g.quadraticCurveTo(40, 10, 0, 10); g.closePath(); g.fill(); g.stroke();
        g.restore();
      }
      g.restore();
    }
    const blink = P.inv > 0 && P.dash.t <= 0 && Math.floor(T * 20) % 2 === 0 && P.inv < 0.45;
    const moving = Math.hypot(P.vx, P.vy) > 40;
    // 攻击姿态
    g.save();
    if (P.mv) { const f = 1 - P.mvT / P.mvDur; g.translate(Math.cos(P.face) * Math.sin(f * Math.PI) * 10, 0); }
    this.drawHeroSprite(g, P.x, P.y, P.face, T, blink ? 0.4 : 1, false, moving, P.flash > 0.1);
    g.restore();
    if (P.burn > 0 && Math.random() < 0.4) this.part(P.x + U.rf(-15, 15), P.y - U.rf(10, 80), 0, -80, 0.4, "#e2572b", 4);
    if (P.critNext) { g.strokeStyle = "rgba(196,58,49,0.7)"; g.lineWidth = 2; g.beginPath(); g.arc(P.x, P.y - 50, 44 + Math.sin(T * 10) * 3, 0, 7); g.stroke(); }
  },
  drawMini(g, m, T) {
    if (m.kind === "pet") {
      g.save(); g.translate(m.x, m.y);
      g.fillStyle = "rgba(230,190,60,0.3)"; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill();
      this.drawProc(g, "bug", 26, "#c9a22a", T * 3, 1);
      g.restore();
    }
  },
  drawOrbit(g, o, T) {
    for (let k = 0; k < o.n; k++) {
      const a = o.ang + k / o.n * Math.PI * 2, x = o.owner.x + Math.cos(a) * o.r, y = o.owner.y - 30 + Math.sin(a) * o.r * 0.8;
      g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2);
      this.drawSword(g, 1, o.t < 0.5 ? o.t * 2 : 1);
      g.restore();
    }
  },
  drawSword(g, sc = 1, alpha = 1) {
    g.globalAlpha = alpha;
    g.fillStyle = "rgba(90,160,170,0.35)"; g.beginPath(); g.ellipse(0, 0, 8 * sc, 30 * sc, 0, 0, 7); g.fill();
    g.fillStyle = "#e8f2f2"; g.strokeStyle = "#1e2a2a"; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, -28 * sc); g.lineTo(4 * sc, 12 * sc); g.lineTo(-4 * sc, 12 * sc); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#2a2622"; g.fillRect(-8 * sc, 12 * sc, 16 * sc, 3 * sc); g.fillRect(-2 * sc, 15 * sc, 4 * sc, 9 * sc);
    g.globalAlpha = 1;
  },
  drawLaser(g, e) {
    const a = e.laser.ang;
    g.save(); g.translate(e.x, e.y - 40); g.rotate(a);
    g.fillStyle = "rgba(110,60,200,0.35)"; g.fillRect(0, -26, 1400, 52);
    g.fillStyle = "rgba(200,170,255,0.85)"; g.fillRect(0, -9, 1400, 18);
    g.fillStyle = "#fff"; g.fillRect(0, -3, 1400, 6);
    g.restore();
  },

  /* ---------- 程序化怪物 ---------- */
  drawProc(g, kind, h, color, t, mode) {
    const fl = mode === 2;
    const ink = fl ? "#fff" : "#1d1b18";
    if (kind === "spirit") {
      const r = h * 0.32;
      const gr = g.createRadialGradient(0, -h * 0.5, 2, 0, -h * 0.5, r * 1.8);
      gr.addColorStop(0, fl ? "#fff" : "#fffbe8"); gr.addColorStop(0.35, fl ? "#fff" : color); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(0, -h * 0.5, r * 1.8, 0, 7); g.fill();
      g.fillStyle = fl ? "#fff" : color;
      g.beginPath(); g.moveTo(-r, -h * 0.5); g.quadraticCurveTo(-r * 0.6, -h * 0.05 + Math.sin(t * 6) * 4, 0, 0); g.quadraticCurveTo(r * 0.6, -h * 0.05 + Math.cos(t * 6) * 4, r, -h * 0.5); g.arc(0, -h * 0.5, r, 0, Math.PI, true); g.fill();
      g.fillStyle = ink; g.beginPath(); g.arc(-r * 0.35, -h * 0.55, 3, 0, 7); g.arc(r * 0.35, -h * 0.55, 3, 0, 7); g.fill();
    } else if (kind === "spider") {
      const r = h * 0.3;
      g.strokeStyle = ink; g.lineWidth = 2.5;
      for (let k = 0; k < 4; k++) for (const sd of [-1, 1]) {
        const ph = Math.sin(t * 14 + k * 1.3 + (sd > 0 ? 1 : 0)) * 0.25;
        const a = (-0.9 + k * 0.55 + ph) * 1;
        g.beginPath(); g.moveTo(0, -r * 0.8); g.lineTo(sd * r * 1.3 * Math.cos(a), -r * 0.8 - r * 0.9 * Math.sin(a) + r * 0.4); g.lineTo(sd * r * 1.9 * Math.cos(a), r * 0.1); g.stroke();
      }
      g.fillStyle = fl ? "#fff" : "#2a2a22"; g.beginPath(); g.ellipse(0, -r * 0.8, r * 0.9, r * 0.75, 0, 0, 7); g.fill();
      g.fillStyle = fl ? "#fff" : "#6a8a2a"; g.beginPath(); g.ellipse(r * 0.1, -r * 0.9, r * 0.35, r * 0.25, 0, 0, 7); g.fill();
      g.fillStyle = "#c43a31"; g.beginPath(); g.arc(r * 0.75, -r * 0.9, 2.5, 0, 7); g.arc(r * 0.55, -r * 1.05, 2.5, 0, 7); g.fill();
    } else if (kind === "bug") {
      const r = h * 0.3;
      g.fillStyle = fl ? "#fff" : "rgba(240,230,170,0.6)";
      const fl2 = Math.sin(t * 40) * 0.5;
      g.beginPath(); g.ellipse(-r * 0.4, -r * 1.3, r * 0.9, r * 0.35, -0.6 + fl2, 0, 7); g.fill();
      g.beginPath(); g.ellipse(r * 0.4, -r * 1.3, r * 0.9, r * 0.35, 0.6 - fl2, 0, 7); g.fill();
      g.fillStyle = fl ? "#fff" : color; g.strokeStyle = ink; g.lineWidth = 1.5;
      g.beginPath(); g.ellipse(0, -r, r * 0.6, r * 0.9, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = ink; g.beginPath(); g.arc(r * 0.3, -r * 1.5, 2, 0, 7); g.fill();
    } else if (kind === "bat") {
      const r = h * 0.3, f = Math.sin(t * 18) * 0.6;
      g.fillStyle = fl ? "#fff" : "#2a0a10";
      for (const sd of [-1, 1]) {
        g.save(); g.translate(0, -h * 0.5); g.scale(sd, 1); g.rotate(f);
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 1.2, -r * 1.2, r * 2.2, -r * 0.3); g.lineTo(r * 1.6, 0); g.lineTo(r * 1.4, r * 0.5); g.lineTo(r, r * 0.2); g.lineTo(r * 0.6, r * 0.5); g.closePath(); g.fill();
        g.restore();
      }
      g.beginPath(); g.ellipse(0, -h * 0.5, r * 0.5, r * 0.65, 0, 0, 7); g.fill();
      g.fillStyle = "#e0303a"; g.beginPath(); g.arc(-4, -h * 0.55, 2, 0, 7); g.arc(4, -h * 0.55, 2, 0, 7); g.fill();
    } else if (kind === "scorpion") {
      const r = h * 0.35;
      g.strokeStyle = ink; g.lineWidth = 2;
      for (let k = 0; k < 3; k++) for (const sd of [-1, 1]) { const ph = Math.sin(t * 12 + k) * 4; g.beginPath(); g.moveTo(-r * 0.3 + k * r * 0.4, -r * 0.5); g.lineTo(-r * 0.3 + k * r * 0.4 + ph, -r * 0.5 + sd * r * 0.7); g.stroke(); }
      g.fillStyle = fl ? "#fff" : "#8a5a2a";
      g.beginPath(); g.ellipse(0, -r * 0.5, r * 0.9, r * 0.45, 0, 0, 7); g.fill(); g.stroke();
      // 尾
      g.lineWidth = 6; g.strokeStyle = fl ? "#fff" : "#6a4420";
      g.beginPath(); g.moveTo(-r * 0.8, -r * 0.5); g.quadraticCurveTo(-r * 1.6, -r * 1.6, -r * 0.5, -r * 1.9 + Math.sin(t * 5) * 4); g.stroke();
      g.fillStyle = "#c43a31"; g.beginPath(); g.arc(-r * 0.5, -r * 1.9 + Math.sin(t * 5) * 4, 5, 0, 7); g.fill();
      // 钳
      g.lineWidth = 3; g.strokeStyle = fl ? "#fff" : "#6a4420";
      for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(r * 0.7, -r * 0.5); g.lineTo(r * 1.3, -r * 0.5 + sd * r * 0.4); g.lineTo(r * 1.6, -r * 0.5 + sd * r * 0.15); g.stroke(); }
    }
  },

  /* ---------- 飞弹 ---------- */
  drawProj(g, p, T) {
    const a = Math.atan2(p.vy, p.vx);
    g.save(); g.translate(p.x, p.y);
    const fade = Math.min(1, p.life / 0.15);
    g.globalAlpha = fade;
    switch (p.style) {
      case "sword": g.rotate(a + Math.PI / 2); this.drawSword(g, p.r / 18 + 0.6); break;
      case "qi": case "taiji": {
        g.rotate(a);
        g.fillStyle = p.style === "taiji" ? "rgba(30,30,30,0.55)" : "rgba(40,90,90,0.35)";
        g.beginPath(); g.arc(0, 0, p.r * 1.5, -1.2, 1.2); g.arc(-p.r * 0.6, 0, p.r * 1.2, 1.2, -1.2, true); g.fill();
        g.strokeStyle = p.style === "taiji" ? "#fff" : "#1d2a2a"; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, p.r * 1.5, -1.2, 1.2); g.stroke();
        break;
      }
      case "palm": case "bigpalm": {
        g.rotate(a);
        const r = p.r;
        g.fillStyle = p.style === "bigpalm" ? "rgba(30,30,30,0.28)" : "rgba(60,70,60,0.25)";
        g.beginPath(); g.ellipse(0, 0, r * 0.8, r, 0, 0, 7); g.fill();
        g.strokeStyle = "rgba(30,30,30,0.7)"; g.lineWidth = p.style === "bigpalm" ? 5 : 2.5;
        g.beginPath(); g.ellipse(0, 0, r * 0.5, r * 0.7, 0, 0, 7); g.stroke();
        for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(r * 0.3, k * r * 0.22); g.lineTo(r * 0.85, k * r * 0.3); g.stroke(); }
        break;
      }
      case "bolt": g.rotate(a); g.fillStyle = "#1d1b18"; g.fillRect(-14, -2, 22, 4); g.fillStyle = "rgba(40,40,40,0.25)"; g.fillRect(-30, -1.5, 18, 3); break;
      case "fire": case "efire": {
        const r = p.r;
        const gr = g.createRadialGradient(0, 0, 1, 0, 0, r * 1.8);
        gr.addColorStop(0, "#fff3c0"); gr.addColorStop(0.4, "#f08a2a"); gr.addColorStop(1, "rgba(200,50,20,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * 1.8, 0, 7); g.fill();
        if (p.style === "efire") { g.strokeStyle = "#5a1a0a"; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
        break;
      }
      case "ice": case "eice": {
        g.rotate(a);
        g.fillStyle = "rgba(170,225,245,0.9)"; g.strokeStyle = p.style === "eice" ? "#1a3a5a" : "#3a7aa0"; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(p.r * 1.6, 0); g.lineTo(0, p.r * 0.6); g.lineTo(-p.r * 1.2, 0); g.lineTo(0, -p.r * 0.6); g.closePath(); g.fill(); g.stroke();
        break;
      }
      case "wind": {
        g.strokeStyle = "rgba(60,140,110,0.6)"; g.lineWidth = 3;
        for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(0, -k * 12, p.r * (1 - k * 0.18), p.r * 0.35 * (1 - k * 0.15), 0, T * 10 + k, T * 10 + k + 4.5); g.stroke(); }
        break;
      }
      case "vine": g.rotate(a); g.fillStyle = "#4f8a2a"; g.beginPath(); g.moveTo(p.r * 1.5, 0); g.lineTo(-p.r, p.r * 0.5); g.lineTo(-p.r, -p.r * 0.5); g.closePath(); g.fill(); break;
      case "gu": g.rotate(a + Math.PI / 2); this.drawProc(g, "bug", 26, "#c9a22a", T * 3 + p.x, 1); break;
      case "dragon": {
        g.restore(); g.save();
        const pts = p.trailPts || [];
        g.lineCap = "round";
        for (let i = 1; i < pts.length; i++) {
          const f = i / pts.length;
          g.strokeStyle = `rgba(30,60,60,${f * 0.8})`; g.lineWidth = 50 * f;
          g.beginPath(); g.moveTo(pts[i - 1][0], pts[i - 1][1] + Math.sin(i + T * 10) * 10); g.lineTo(pts[i][0], pts[i][1] + Math.sin(i + 1 + T * 10) * 10); g.stroke();
        }
        g.translate(p.x, p.y); g.rotate(a);
        g.fillStyle = "#1d2a2a"; g.beginPath(); g.moveTo(70, 0); g.lineTo(10, 34); g.lineTo(-20, 20); g.lineTo(-20, -20); g.lineTo(10, -34); g.closePath(); g.fill();
        g.fillStyle = "#c43a31"; g.beginPath(); g.arc(28, -12, 5, 0, 7); g.fill();
        g.strokeStyle = "#1d2a2a"; g.lineWidth = 4; g.beginPath(); g.moveTo(10, -30); g.quadraticCurveTo(-10, -60, -40, -50); g.moveTo(10, 30); g.quadraticCurveTo(-10, 60, -40, 50); g.stroke();
        break;
      }
      case "arrow": g.rotate(a); g.strokeStyle = "#2a2018"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-18, 0); g.lineTo(12, 0); g.stroke(); g.fillStyle = "#9c2323"; g.beginPath(); g.moveTo(16, 0); g.lineTo(8, -5); g.lineTo(8, 5); g.fill(); break;
      default: {
        // 敌方弹幕：高对比度
        const col = { poison: "#6aa03a", blood: "#b01830", dark: "#5a3a8a", ethunder: "#8a6ad8", epalm: "#3a3530", esword: "#3a5a6a", eqi: "#3a5a5a", gold: "#c2962f", thunder: "#8a6ad8" }[p.style] || "#5a3a8a";
        const r = p.r;
        g.fillStyle = this.hexA(col, 0.28); g.beginPath(); g.arc(0, 0, r * 1.7, 0, 7); g.fill();
        g.fillStyle = col; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
        g.fillStyle = "rgba(255,250,235,0.85)"; g.beginPath(); g.arc(-r * 0.25, -r * 0.25, r * 0.4, 0, 7); g.fill();
        if (p.style === "esword") { g.rotate(a + Math.PI / 2); this.drawSword(g, 0.6); }
      }
    }
    g.restore();
    g.globalAlpha = 1;
  },

  /* ---------- 地面 ---------- */
  drawField(g, f, T) {
    const a = Math.min(1, f.t / 0.4) * Math.min(1, (f.max - f.t) / 0.2 + 0.2);
    const col = { fire: [226, 87, 43], ice: [74, 163, 201], poison: [93, 154, 58], vine: [70, 120, 40] }[f.style] || [60, 50, 80];
    const gr = g.createRadialGradient(f.x, f.y, f.r * 0.2, f.x, f.y, f.r);
    gr.addColorStop(0, `rgba(${col},${0.35 * a})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.beginPath(); g.ellipse(f.x, f.y, f.r, f.r * 0.75, 0, 0, 7); g.fill();
    if (!f.friendly && f.r >= 60) { g.strokeStyle = `rgba(${col},${0.6 * a})`; g.lineWidth = 2; g.setLineDash([6, 6]); g.beginPath(); g.ellipse(f.x, f.y, f.r, f.r * 0.75, 0, 0, 7); g.stroke(); g.setLineDash([]); }
    if (Math.random() < 0.3) this.part(f.x + U.rf(-f.r, f.r) * 0.7, f.y + U.rf(-f.r, f.r) * 0.5, 0, f.style === "ice" ? 10 : -50, 0.6, `rgb(${col})`, 4);
    if (f.style === "vine") { g.strokeStyle = `rgba(60,100,30,${0.7 * a})`; g.lineWidth = 3; for (let k = 0; k < 6; k++) { const aa = k + T; g.beginPath(); g.moveTo(f.x + Math.cos(aa) * f.r * 0.3, f.y + Math.sin(aa) * f.r * 0.2); g.quadraticCurveTo(f.x + Math.cos(aa + 1) * f.r * 0.9, f.y + Math.sin(aa + 1) * f.r * 0.6, f.x + Math.cos(aa + 2) * f.r * 0.6, f.y + Math.sin(aa + 2) * f.r * 0.4); g.stroke(); } }
  },
  drawTel(g, t) {
    const prog = 1 - t.t / t.max;
    const red = t.visual ? "rgba(176,48,42," : "rgba(196,40,36,";
    g.save();
    if (t.shape === "circle") {
      g.fillStyle = red + (t.visual ? 0.06 : 0.12) + ")"; g.beginPath(); g.ellipse(t.x, t.y, t.r, t.r * 0.8, 0, 0, 7); g.fill();
      g.fillStyle = red + "0.28)"; g.beginPath(); g.ellipse(t.x, t.y, t.r * prog, t.r * 0.8 * prog, 0, 0, 7); g.fill();
      g.strokeStyle = red + "0.8)"; g.lineWidth = 2.5; g.beginPath(); g.ellipse(t.x, t.y, t.r, t.r * 0.8, 0, 0, 7); g.stroke();
      if (t.fall) { const hh = (1 - prog) * 500; g.fillStyle = "#3a2018"; g.beginPath(); g.arc(t.x, t.y - hh, 14 + prog * 10, 0, 7); g.fill(); g.fillStyle = "rgba(240,120,40,0.6)"; g.beginPath(); g.arc(t.x, t.y - hh, 24 + prog * 10, 0, 7); g.fill(); }
      if (t.style === "thunder") { g.strokeStyle = `rgba(138,106,216,${prog})`; g.lineWidth = 2; g.beginPath(); g.moveTo(t.x, t.y - 400); g.lineTo(t.x, t.y); g.stroke(); }
    } else if (t.shape === "line") {
      g.translate(t.x, t.y); g.rotate(t.ang);
      g.fillStyle = red + (t.visual ? 0.1 : 0.14) + ")"; g.fillRect(0, -t.w / 2, t.len, t.w);
      g.fillStyle = red + "0.3)"; g.fillRect(0, -t.w / 2, t.len * prog, t.w);
      g.strokeStyle = red + "0.7)"; g.lineWidth = 2; g.strokeRect(0, -t.w / 2, t.len, t.w);
    } else if (t.shape === "cone") {
      g.translate(t.x, t.y);
      g.fillStyle = red + "0.14)"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, t.len, t.ang - t.a / 2, t.ang + t.a / 2); g.closePath(); g.fill();
      g.fillStyle = red + "0.3)"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, t.len * prog, t.ang - t.a / 2, t.ang + t.a / 2); g.closePath(); g.fill();
      g.strokeStyle = red + "0.7)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, t.len, t.ang - t.a / 2, t.ang + t.a / 2); g.closePath(); g.stroke();
    }
    g.restore();
  },
  drawSplat(g, f) {
    const a = Math.min(1, f.t / 1.5) * 0.35;
    const r = U.seeded(Math.floor(f.seed * 100));
    g.fillStyle = `rgba(20,18,16,${a})`;
    g.beginPath(); g.ellipse(f.x, f.y, f.r, f.r * 0.45, 0, 0, 7); g.fill();
    for (let k = 0; k < 7; k++) { const aa = r() * 7, d = f.r * (0.8 + r() * 0.9); g.beginPath(); g.ellipse(f.x + Math.cos(aa) * d, f.y + Math.sin(aa) * d * 0.45, 3 + r() * 6, 2 + r() * 3, 0, 0, 7); g.fill(); }
  },
  drawTaiji(g, x, y, r, a, T) {
    g.save(); g.translate(x, y); g.rotate(T * 2); g.globalAlpha = Math.min(1, a * 2) * 0.75;
    g.fillStyle = "#f5efe0"; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    g.fillStyle = "#1a1714"; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); g.arc(0, r / 2, r / 2, Math.PI / 2, -Math.PI / 2, true); g.arc(0, -r / 2, r / 2, Math.PI / 2, -Math.PI / 2); g.fill();
    g.fillStyle = "#f5efe0"; g.beginPath(); g.arc(0, r / 2, r / 7, 0, 7); g.fill();
    g.fillStyle = "#1a1714"; g.beginPath(); g.arc(0, -r / 2, r / 7, 0, 7); g.fill();
    g.strokeStyle = "#1a1714"; g.lineWidth = Math.max(2, r / 40); g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
    g.restore();
  },

  /* ---------- 特效 ---------- */
  drawFx(g, f, T) {
    const k = f.t / f.max, p = 1 - k;
    const elc = f.el && D.ELEMENTS[f.el] ? D.ELEMENTS[f.el].color : null;
    g.save();
    switch (f.kind) {
      case "arc": {
        g.translate(f.x, f.y - 36);
        const span = f.a, start = f.ang - span / 2, end = f.ang + span / 2;
        const sweep = Math.min(1, p * 2.4);
        const s0 = f.flip ? end - span * sweep : start, s1 = f.flip ? end : start + span * sweep;
        const r = f.r;
        g.globalAlpha = f.clone ? 0.35 * k : k;
        g.fillStyle = f.enemy ? "rgba(140,30,30,0.5)" : elc ? this.hexA(elc, 0.55) : "rgba(20,20,18,0.72)";
        g.beginPath(); g.arc(0, 0, r, s0, s1); g.arc(0, 0, r * (f.heavy ? 0.45 : 0.62), s1, s0, true); g.closePath(); g.fill();
        g.strokeStyle = f.enemy ? "rgba(255,200,200,0.8)" : "rgba(255,252,240,0.9)"; g.lineWidth = f.heavy ? 4 : 2.5;
        g.beginPath(); g.arc(0, 0, r * 0.95, s0, s1); g.stroke();
        if (Assets.img.slash && !f.enemy && f.heavy) { g.globalAlpha = 0.5 * k; g.rotate(f.ang); g.drawImage(Assets.img.slash, -r * 0.2, -r, r * 1.3, r * 2); }
        break;
      }
      case "thrust": case "beam": {
        g.translate(f.x, f.y - 36); g.rotate(f.ang);
        const wv = f.w * (f.kind === "beam" ? (0.4 + k * 0.6) : 1);
        const col = f.enemy ? "rgba(156,35,35," : f.style === "gold" ? "rgba(194,150,47," : f.style === "blood" ? "rgba(156,16,32," : elc ? this.hexA(elc, 1).replace(",1)", ",") : "rgba(20,20,18,";
        g.globalAlpha = f.clone ? 0.35 : 1;
        g.fillStyle = col + (0.6 * k) + ")";
        g.beginPath(); g.moveTo(0, -wv / 2); g.lineTo(f.len * (f.kind === "beam" ? 1 : Math.min(1, p * 3)), 0); g.lineTo(0, wv / 2); g.closePath(); g.fill();
        if (f.kind === "beam") { g.fillStyle = col + (0.5 * k) + ")"; g.fillRect(0, -wv / 2, f.len, wv); g.fillStyle = `rgba(255,255,255,${0.8 * k})`; g.fillRect(0, -wv / 6, f.len, wv / 3); }
        g.strokeStyle = `rgba(255,252,240,${0.8 * k})`; g.lineWidth = 2; g.beginPath(); g.moveTo(10, 0); g.lineTo(f.len * Math.min(1, p * 3), 0); g.stroke();
        if (f.big) { g.fillStyle = `rgba(20,20,18,${0.3 * k})`; g.fillRect(0, -f.w / 2, f.len, f.w); }
        break;
      }
      case "spin": {
        g.translate(f.x, f.y - 30); g.rotate(p * 8);
        g.globalAlpha = (f.clone ? 0.35 : 1) * k;
        g.strokeStyle = elc || "#1d1b18"; g.lineWidth = 18 * k + 4;
        g.beginPath(); g.arc(0, 0, f.r * 0.8, 0, Math.PI * 1.6); g.stroke();
        g.strokeStyle = "rgba(255,252,240,0.8)"; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, f.r * 0.9, 0, Math.PI * 1.6); g.stroke();
        break;
      }
      case "burst": {
        const r = f.r * (0.5 + p * 0.6);
        const cols = { fire: ["255,230,160", "226,87,43"], ice: ["230,250,255", "74,163,201"], thunder: ["245,235,255", "138,106,216"], rock: ["200,180,150", "90,70,50"], poison: ["200,240,160", "93,154,58"], gold: ["255,245,200", "194,150,47"], sword: ["240,250,250", "40,80,90"], dark: ["220,200,240", "70,40,100"], blood: ["255,200,200", "156,16,32"], ink: ["120,120,120", "20,20,18"] };
        const [c1, c2] = cols[f.style] || cols[f.el] || ["240,240,230", "30,30,28"];
        const gr = g.createRadialGradient(f.x, f.y - 20, 0, f.x, f.y - 20, r);
        gr.addColorStop(0, `rgba(${c1},${0.8 * k})`); gr.addColorStop(0.6, `rgba(${c2},${0.45 * k})`); gr.addColorStop(1, `rgba(${c2},0)`);
        g.fillStyle = gr; g.beginPath(); g.ellipse(f.x, f.y - 20, r, r * 0.8, 0, 0, 7); g.fill();
        g.strokeStyle = `rgba(${c2},${0.8 * k})`; g.lineWidth = 3; g.beginPath(); g.ellipse(f.x, f.y, r, r * 0.6, 0, 0, 7); g.stroke();
        break;
      }
      case "ring": {
        g.strokeStyle = f.color; g.globalAlpha = k; g.lineWidth = 4 * k + 1;
        g.beginPath(); g.ellipse(f.x, f.y - 20, f.r * (0.3 + p), f.r * (0.3 + p) * 0.7, 0, 0, 7); g.stroke();
        break;
      }
      case "mark": {
        g.strokeStyle = f.color; g.globalAlpha = 0.6; g.lineWidth = 2;
        g.beginPath(); g.ellipse(f.x, f.y, f.r, f.r * 0.7, 0, 0, 7); g.stroke();
        g.globalAlpha = 0.25; g.fillStyle = f.color; g.beginPath(); g.ellipse(f.x, f.y, f.r * p, f.r * 0.7 * p, 0, 0, 7); g.fill();
        break;
      }
      case "fall": {
        const hh = k * 520;
        g.translate(f.x, f.y - hh);
        if (f.style === "fire") { g.fillStyle = "rgba(240,120,40,0.8)"; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); g.fillStyle = "rgba(240,120,40,0.3)"; g.fillRect(-8, -60, 16, 60); }
        else { g.rotate(Math.PI); this.drawSword(g, 1.4); }
        break;
      }
      case "claw": {
        g.translate(f.x, f.y); g.rotate(f.ang + Math.PI / 2); g.globalAlpha = k;
        g.strokeStyle = "#8a1a1a"; g.lineWidth = 4;
        for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 12 - 10, -24); g.lineTo(i * 12 + 10, 24); g.stroke(); }
        break;
      }
      case "line": {
        g.globalAlpha = k; g.strokeStyle = f.color; g.lineWidth = (f.w || 3) * k + 1;
        g.beginPath(); g.moveTo(f.x, f.y);
        if (f.zig) { for (let i = 1; i < 6; i++) { const t = i / 6; g.lineTo(U.lerp(f.x, f.x2, t) + U.rf(-12, 12), U.lerp(f.y, f.y2, t) + U.rf(-12, 12)); } }
        g.lineTo(f.x2, f.y2); g.stroke();
        break;
      }
      case "bolt": {
        const r = U.seeded(Math.floor(f.seed * 1000 + T * 30));
        g.globalAlpha = k; g.strokeStyle = "#f4ecff"; g.lineWidth = 5;
        g.shadowColor = "#8a6ad8"; g.shadowBlur = 20;
        g.beginPath(); let x = f.x + (r() - 0.5) * 80, y = f.y - 700; g.moveTo(x, y);
        while (y < f.y - 20) { y += 40 + r() * 40; x += (r() - 0.5) * 50; g.lineTo(x, Math.min(y, f.y - 20)); }
        g.lineTo(f.x, f.y - 20); g.stroke();
        g.lineWidth = 2; g.strokeStyle = "#8a6ad8"; g.stroke();
        g.shadowBlur = 0;
        g.fillStyle = `rgba(200,180,255,${0.5 * k})`; g.beginPath(); g.ellipse(f.x, f.y, 70, 30, 0, 0, 7); g.fill();
        break;
      }
      case "taiji": this.drawTaiji(g, f.x, f.y - 30, f.r * (0.6 + p * 0.4), k, T); break;
      case "frost": {
        const r = f.r * (0.2 + p * 0.8);
        g.globalAlpha = k;
        g.fillStyle = "rgba(170,225,245,0.35)"; g.beginPath(); g.ellipse(f.x, f.y, r, r * 0.7, 0, 0, 7); g.fill();
        g.strokeStyle = "rgba(90,170,210,0.9)"; g.lineWidth = 3; g.stroke();
        for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(f.x + Math.cos(a) * r * 0.6, f.y + Math.sin(a) * r * 0.42); g.lineTo(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r * 0.7); g.stroke(); }
        break;
      }
      case "puff": {
        g.globalAlpha = k * 0.6; g.fillStyle = "#2a2622";
        for (let i = 0; i < 6; i++) { const a = i / 6 * 7; g.beginPath(); g.arc(f.x + Math.cos(a) * f.r * p, f.y - 30 + Math.sin(a) * f.r * p * 0.6, f.r * 0.4 * k + 4, 0, 7); g.fill(); }
        break;
      }
      case "summon": {
        g.translate(f.x, f.y); g.scale(1, 0.55); g.rotate(T * 3);
        g.globalAlpha = Math.min(1, k * 2) * 0.8; g.strokeStyle = f.color; g.lineWidth = 3;
        g.beginPath(); g.arc(0, 0, f.r * (0.5 + p * 0.5), 0, 7); g.stroke();
        for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * f.r * 0.8, Math.sin(a) * f.r * 0.8); g.lineTo(Math.cos(a + 2.1) * f.r * 0.8, Math.sin(a + 2.1) * f.r * 0.8); g.stroke(); }
        break;
      }
      case "ghost": {
        const e = f.e, def = e.def;
        const spr = def.sp && !def.sp.startsWith("p:") ? Assets.sprite(def.sp, Math.round(e.h), "#301010", 0.7) : null;
        if (spr) { g.globalAlpha = k * 0.4; g.translate(f.x, f.y + 4); g.drawImage(spr, -spr.width / 2, -spr.height); }
        break;
      }
      case "decoy": this.drawHeroSprite(g, f.x, f.y, 0, T, 0.4 * k + 0.2, true); break;
      case "fist": {
        g.globalAlpha = k; g.fillStyle = "rgba(30,28,24,0.8)";
        g.beginPath(); g.arc(f.x, f.y, 18 * (1 + p), 0, 7); g.fill();
        g.strokeStyle = "rgba(255,250,230,0.8)"; g.lineWidth = 2; g.stroke();
        break;
      }
      case "cone": {
        g.globalAlpha = k * 0.5; g.fillStyle = "#8a1a1a";
        g.beginPath(); g.moveTo(f.x, f.y); g.arc(f.x, f.y, f.len, f.ang - f.a / 2, f.ang + f.a / 2); g.closePath(); g.fill();
        break;
      }
    }
    g.restore();
  },

  /* ---------- 界面 ---------- */
  drawHud(g, w, h) {
    const P = this.P, hero = S.hero, mob = Game.isTouch;
    const sc = U.clamp(Math.min(w / 1280, h / 760) * 1.1, 0.62, 1.2);
    g.save(); g.scale(sc, sc);
    const W = w / sc, H = h / sc;
    // 低血量
    if (P.hp < P.maxHp * 0.3) {
      const a = 0.25 + Math.sin(this.t * 6) * 0.1;
      const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
      vg.addColorStop(0, "rgba(140,10,10,0)"); vg.addColorStop(1, `rgba(140,10,10,${a})`);
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
    }
    // 左上：状态
    const x0 = 18, y0 = 16;
    g.fillStyle = "rgba(248,242,228,0.88)"; g.strokeStyle = "rgba(40,30,20,0.4)"; g.lineWidth = 1;
    this.rrect(g, x0, y0, 330, 104, 6); g.fill(); g.stroke();
    g.font = `20px ${UI.fontBrush}`; g.fillStyle = "#2a2622"; g.textAlign = "left"; g.textBaseline = "alphabetic";
    g.fillText(hero.name, x0 + 14, y0 + 28);
    g.font = `14px ${UI.fontSerif}`; g.fillStyle = "#9c2323"; g.fillText(M.realmName(hero.L) + "  " + D.LAYER_NAMES[Math.min(hero.yin, hero.yang)], x0 + 14 + g.measureText(hero.name).width * 1.5 + 10, y0 + 27);
    const bar = (y, v, max, col, label) => {
      g.fillStyle = "rgba(40,30,20,0.18)"; g.fillRect(x0 + 14, y, 250, 12);
      g.fillStyle = col; g.fillRect(x0 + 14, y, 250 * U.clamp(v / max, 0, 1), 12);
      g.strokeStyle = "rgba(40,30,20,0.4)"; g.strokeRect(x0 + 14, y, 250, 12);
      g.font = `12px ${UI.fontSerif}`; g.fillStyle = "#2a2622"; g.fillText(label, x0 + 272, y + 11);
    };
    bar(y0 + 40, P.hp, P.maxHp, "#a8332b", `${Math.ceil(P.hp)}`);
    bar(y0 + 58, P.mp, P.maxMp, "#3a6f98", `${Math.floor(P.mp)}`);
    bar(y0 + 76, P.rage, 100, P.rage >= 100 ? `hsl(${40 + Math.sin(this.t * 8) * 10},80%,50%)` : "#c9912a", P.rage >= 100 ? "战意满" : "战意");
    // 顶部：首领或波次
    const boss = this.boss && !this.boss.dead ? this.boss : null;
    const narrow = W < 900, topY = narrow ? 150 : 0;
    if (boss) {
      const bw = narrow ? W - 40 : Math.min(620, W - 460), bx = W / 2 - bw / 2, by = 28 + topY;
      g.font = `24px ${UI.fontBrush}`; g.textAlign = "center"; g.fillStyle = "#f5efe0"; g.strokeStyle = "rgba(20,16,12,0.8)"; g.lineWidth = 4;
      g.strokeText(boss.def.name, W / 2, by); g.fillText(boss.def.name, W / 2, by);
      g.fillStyle = "rgba(20,16,12,0.65)"; g.fillRect(bx - 2, by + 8, bw + 4, 18);
      g.fillStyle = "#7a1c1c"; g.fillRect(bx, by + 10, bw * Math.max(0, boss.hp / boss.maxHp), 14);
      g.fillStyle = "rgba(255,255,255,0.15)"; g.fillRect(bx, by + 10, bw * Math.max(0, boss.hp / boss.maxHp), 5);
      g.strokeStyle = "rgba(245,239,224,0.9)"; g.lineWidth = 1; g.beginPath(); g.moveTo(bx + bw * 0.55, by + 8); g.lineTo(bx + bw * 0.55, by + 26); g.moveTo(bx + bw * 0.25, by + 8); g.lineTo(bx + bw * 0.25, by + 26); g.stroke();
      g.font = `13px ${UI.fontSerif}`; g.fillStyle = "#f5efe0"; g.fillText(`${boss.def.title} · ${M.realmName(boss.lv)}`, W / 2, by + 44);
    } else if (this.cfg.trial === "thunder") {
      g.font = `26px ${UI.fontBrush}`; g.textAlign = "center"; g.fillStyle = "#f0e8ff"; g.strokeStyle = "#301a50"; g.lineWidth = 4;
      const s = `第${CN_NUM[Math.min(9, this.wave + 1)]}重雷劫 · ${Math.max(0, this.trialT || 0).toFixed(1)}`;
      g.strokeText(s, W / 2, 40 + topY); g.fillText(s, W / 2, 40 + topY);
    } else if (this.cfg.waves) {
      g.font = `20px ${UI.fontBrush}`; g.textAlign = "center"; g.fillStyle = "#f5efe0"; g.strokeStyle = "rgba(20,16,12,0.7)"; g.lineWidth = 4;
      const s = `${this.cfg.title || ""}  ${Math.min(this.wave + 1, this.cfg.waves.length)} / ${this.cfg.waves.length}`;
      g.strokeText(s, W / 2, 36 + topY); g.fillText(s, W / 2, 36 + topY);
      g.font = `13px ${UI.fontSerif}`; const left = this.foes.filter(e => !e.dead).length; g.strokeText(`余敌 ${left}`, W / 2, 56 + topY); g.fillText(`余敌 ${left}`, W / 2, 56 + topY);
    }
    // 连击
    if (this.combo >= 3) {
      const a = Math.min(1, this.comboT);
      g.globalAlpha = a; g.textAlign = "right";
      g.font = `${40 + Math.min(30, this.combo / 2)}px ${UI.fontBrush}`; g.fillStyle = this.combo >= 50 ? "#c43a31" : this.combo >= 20 ? "#c9812a" : "#2a2622";
      g.strokeStyle = "rgba(250,245,232,0.9)"; g.lineWidth = 5;
      g.strokeText(this.combo, W - 40, 150); g.fillText(this.combo, W - 40, 150);
      g.font = `18px ${UI.fontBrush}`; g.strokeText("连 击", W - 40, 176); g.fillText("连 击", W - 40, 176);
      g.globalAlpha = 1;
    }
    // 屏外敌人指示
    const v = this.view;
    if (v) for (const e of this.foes) {
      if (e.dead) continue;
      const sx = (e.x - v.cx) * v.s + v.w / 2, sy = (e.y - v.cy) * v.s + v.h / 2;
      if (sx > 0 && sx < v.w && sy > 0 && sy < v.h) continue;
      const a = Math.atan2(sy - v.h / 2, sx - v.w / 2);
      const ex = U.clamp(sx, 30, v.w - 30) / sc, ey = U.clamp(sy, 30, v.h - 30) / sc;
      g.save(); g.translate(ex, ey); g.rotate(a);
      g.fillStyle = e.boss ? "#c43a31" : "rgba(156,35,35,0.7)";
      g.beginPath(); g.moveTo(14, 0); g.lineTo(-6, -9); g.lineTo(-6, 9); g.fill();
      g.restore();
    }
    // 技能栏（键鼠）
    if (!mob) this.drawSkillBar(g, W, H);
    // 横幅
    if (this.banner) {
      const b = this.banner, a = Math.min(1, b.t / 0.3, (b.max - b.t) / 0.2 + 0.2);
      g.globalAlpha = a; g.textAlign = "center";
      const by = H * 0.3;
      const grd = g.createLinearGradient(W / 2 - 300, 0, W / 2 + 300, 0);
      grd.addColorStop(0, "rgba(20,16,12,0)"); grd.addColorStop(0.5, "rgba(20,16,12,0.55)"); grd.addColorStop(1, "rgba(20,16,12,0)");
      g.fillStyle = grd; g.fillRect(W / 2 - 300, by - 50, 600, b.sub ? 96 : 76);
      g.font = `52px ${UI.fontBrush}`; g.fillStyle = "#f5efe0"; g.fillText(b.text, W / 2, by + 6);
      if (b.sub) { g.font = `16px ${UI.fontSerif}`; g.fillStyle = "#e0c9a0"; g.fillText(b.sub, W / 2, by + 36); }
      g.globalAlpha = 1;
    }
    // 教程提示
    if (this.cfg.tutorial && this.t < 30) {
      g.textAlign = "center"; g.font = `16px ${UI.fontSerif}`;
      const tip = Game.isTouch ? "左侧拖动移动 · 右侧按钮出招 / 闪避" : "WASD 移动 · 鼠标左键/J 攻击 · 空格/K 闪避（无敌） · 右键/U 灵技";
      g.fillStyle = "rgba(20,16,12,0.6)"; const tw = g.measureText(tip).width + 30; g.fillRect(W / 2 - tw / 2, H - 150, tw, 30);
      g.fillStyle = "#f5efe0"; g.fillText(tip, W / 2, H - 130);
    }
    g.restore();
  },
  rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); },
  skillSlots() {
    const P = this.P, h = S.hero;
    const cd = (sid, key) => sid ? P.cds[key] / (D.SKILLS[sid].cd * (key[0] === "s" ? (1 - P.st.stCdr / 100) : (1 - P.st.cdr / 100))) : 0;
    const w = M.wujiMoves();
    return [
      { key: "左键", kb: "J", name: w.sk.name.replace(/[《》]/g, "").slice(0, 2), icon: D.WEAPONS[M.weaponType()].icon, cd: 0, act: "atk" },
      { key: "空格", kb: "K", name: "闪避", icon: "遁", cd: P.dash.charges > 0 ? 0 : P.dash.cdT / P.dash.cd, charges: P.dash.charges, act: "dash" },
      { key: "右键", kb: "U", name: h.slots.lingji[0] ? D.SKILLS[h.slots.lingji[0]].name : "—", icon: h.slots.lingji[0] ? D.SKILLS[h.slots.lingji[0]].name[0] : "", cd: cd(h.slots.lingji[0], "l0"), mp: h.slots.lingji[0] ? D.SKILLS[h.slots.lingji[0]].cost : 0, act: "l0", el: h.slots.lingji[0] && D.SKILLS[h.slots.lingji[0]].el },
      { key: "F", kb: "I", name: h.slots.lingji[1] ? D.SKILLS[h.slots.lingji[1]].name : "—", icon: h.slots.lingji[1] ? D.SKILLS[h.slots.lingji[1]].name[0] : "", cd: cd(h.slots.lingji[1], "l1"), mp: h.slots.lingji[1] ? D.SKILLS[h.slots.lingji[1]].cost : 0, act: "l1", el: h.slots.lingji[1] && D.SKILLS[h.slots.lingji[1]].el },
      { key: "E", kb: "O", name: h.slots.shentong[0] ? D.SKILLS[h.slots.shentong[0]].name : "—", icon: h.slots.shentong[0] ? D.SKILLS[h.slots.shentong[0]].name[0] : "", cd: cd(h.slots.shentong[0], "s0"), mp: h.slots.shentong[0] ? D.SKILLS[h.slots.shentong[0]].cost : 0, act: "s0", st: 1 },
      { key: "R", kb: "P", name: h.slots.shentong[1] ? D.SKILLS[h.slots.shentong[1]].name : "—", icon: h.slots.shentong[1] ? D.SKILLS[h.slots.shentong[1]].name[0] : "", cd: cd(h.slots.shentong[1], "s1"), mp: h.slots.shentong[1] ? D.SKILLS[h.slots.shentong[1]].cost : 0, act: "s1", st: 1 },
      { key: "Q", kb: "L", name: h.slots.jueji ? D.SKILLS[h.slots.jueji].name : "—", icon: h.slots.jueji ? "绝" : "", cd: 1 - P.rage / 100, ult: 1, ready: P.rage >= 100, act: "ult" },
      { key: "1", kb: "H", name: "回春丹", icon: "丹", cd: P.potCd / 1.2, count: M.count("p_hp1") + M.count("p_hp2"), act: "pot" },
      { key: "2", kb: "", name: "回气丹", icon: "气", cd: P.potCd / 1.2, count: M.count("p_mp"), act: "potmp" },
    ];
  },
  drawSkillBar(g, W, H) {
    const slots = this.skillSlots(), P = this.P;
    const sz = 58, gap = 8, tot = slots.length * (sz + gap) - gap;
    let x = W / 2 - tot / 2; const y = H - sz - 22;
    for (const s of slots) {
      g.fillStyle = s.ult && s.ready ? `rgba(201,145,42,${0.8 + Math.sin(this.t * 8) * 0.2})` : "rgba(248,242,228,0.9)";
      g.strokeStyle = s.st ? "#3d4f7a" : s.ult ? "#9c2323" : "rgba(40,30,20,0.6)"; g.lineWidth = 2;
      this.rrect(g, x, y, sz, sz, 6); g.fill(); g.stroke();
      if (s.icon) {
        g.font = `28px ${UI.fontBrush}`; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillStyle = s.el ? D.ELEMENTS[s.el].color : s.st ? "#3d4f7a" : "#2a2622";
        g.fillText(s.icon, x + sz / 2, y + sz / 2 + 1);
      }
      if (s.cd > 0.001) {
        g.fillStyle = "rgba(20,16,12,0.55)";
        g.beginPath(); g.moveTo(x + sz / 2, y + sz / 2); g.arc(x + sz / 2, y + sz / 2, sz * 0.72, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * U.clamp(s.cd, 0, 1)); g.closePath();
        g.save(); this.rrect(g, x, y, sz, sz, 6); g.clip(); g.fill(); g.restore();
      }
      if (s.mp && P.mp < s.mp) { g.fillStyle = "rgba(58,111,152,0.35)"; this.rrect(g, x, y, sz, sz, 6); g.fill(); }
      g.textBaseline = "alphabetic";
      g.font = `11px ${UI.fontSerif}`; g.textAlign = "left"; g.fillStyle = "rgba(40,30,20,0.8)"; g.fillText(s.key, x + 4, y + 13);
      if (s.charges != null) { g.textAlign = "right"; g.fillStyle = "#2f6b5e"; g.fillText("×" + s.charges, x + sz - 4, y + sz - 5); }
      if (s.count != null) { g.textAlign = "right"; g.fillStyle = s.count ? "#2f6b5e" : "#9c2323"; g.fillText(s.count, x + sz - 4, y + sz - 5); }
      g.textAlign = "center"; g.font = `11px ${UI.fontSerif}`; g.fillStyle = "rgba(250,245,232,0.95)";
      g.strokeStyle = "rgba(20,16,12,0.7)"; g.lineWidth = 3; g.strokeText(s.name.slice(0, 5), x + sz / 2, y + sz + 14); g.fillText(s.name.slice(0, 5), x + sz / 2, y + sz + 14);
      x += sz + gap;
    }
  },
});
