/* ===== 九阴九阳 · 八荒问道 —— 主控 ===== */
"use strict";

const Game = {
  scene: "loading", W: 0, H: 0, dpr: 1, cv: null, ctx: null, t: 0, last: 0,
  isTouch: false, miniT: 0, touchT: 0, lastRegion: -1,

  /* ---------- 启动 ---------- */
  init() {
    this.cv = $("#cv"); this.ctx = this.cv.getContext("2d");
    this.isTouch = matchMedia("(pointer: coarse)").matches || "ontouchstart" in window && navigator.maxTouchPoints > 0;
    document.body.classList.toggle("touch", this.isTouch);
    const set = Store.get(SETTINGS_KEY); if (set && set.vol) Object.assign(SFX.vol, set.vol);
    this.resize(); addEventListener("resize", () => this.resize());
    this.bindInput();
    this.bindHud();
    Assets.load(() => { $("#loading").classList.add("hidden"); this.showTitle(); });
    const tick = () => { const p = Assets.total ? Assets.loaded / Assets.total : 0; $("#load-bar i").style.width = (p * 100) + "%"; if (this.scene === "loading") requestAnimationFrame(tick); };
    tick();
    requestAnimationFrame(t => this.frame(t));
    document.addEventListener("visibilitychange", () => { if (document.hidden && this.scene === "battle") this.pauseBattle(true); });
    addEventListener("blur", () => { if (this.scene === "battle") this.pauseBattle(true); Battle.keys = {}; Battle.mouse.down = false; });
  },
  resize() {
    this.dpr = Math.min(2, devicePixelRatio || 1);
    this.W = innerWidth; this.H = innerHeight;
    this.cv.width = Math.round(this.W * this.dpr); this.cv.height = Math.round(this.H * this.dpr);
    this.cv.style.width = this.W + "px"; this.cv.style.height = this.H + "px";
    const mm = $("#minimap"); if (mm) { mm.width = 210; mm.height = 135; }
  },
  frame(now) {
    const dt = Math.min(0.1, (now - (this.last || now)) / 1000); this.last = now; this.t += dt;
    const g = this.ctx;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.scene === "world" && S) {
      World.update(dt);
      World.render(g, this.W, this.H, this.t);
      this.miniT -= dt;
      if (this.miniT <= 0) { this.miniT = 0.4; World.renderMini($("#minimap")); }
    } else if (this.scene === "battle") {
      Battle.update(dt);
      Battle.render(g, this.W, this.H);
      this.touchT -= dt; if (this.touchT <= 0) { this.touchT = 0.1; UI.updateTouch(); }
    } else {
      this.drawTitleBg(g, dt);
    }
    requestAnimationFrame(t => this.frame(t));
  },
  inkDrops: [],
  drawTitleBg(g, dt) {
    const w = this.W, h = this.H;
    g.clearRect(0, 0, w, h);
    if (this.inkDrops.length < 40 && Math.random() < 0.3) this.inkDrops.push({ x: Math.random() * w, y: h + 20, r: U.rf(2, 6), v: U.rf(10, 40), a: U.rf(0.1, 0.4) });
    for (const d of this.inkDrops) { d.y -= d.v * dt; d.x += Math.sin(this.t + d.r) * 10 * dt; g.fillStyle = `rgba(30,26,22,${d.a})`; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill(); }
    this.inkDrops = this.inkDrops.filter(d => d.y > -20);
  },
  canAct() { return this.scene === "world" && !UI.isOpen() && !this.busy; },

  /* ---------- 标题 / 捏人 ---------- */
  showTitle() {
    this.scene = "title";
    $("#title-screen").classList.remove("hidden");
    const has = !!Store.get(SAVE_KEY);
    $("#t-continue").classList.toggle("hidden", !has);
    const lg = Store.get(LEGACY_KEY);
    $("#t-legacy").innerHTML = lg && lg.lives && lg.lives.length ? `轮回 ${lg.lives.length} 世 · 传承点 ${lg.pts}<br>${lg.lives.slice(-3).reverse().map(l => `${U.esc(l.name)}：${l.realm}，${l.reason}`).join("<br>")}` : "";
    const start = () => { SFX.resume(); SFX.playMusic("title"); removeEventListener("pointerdown", start); };
    addEventListener("pointerdown", start);
  },
  create: null,
  showCreate() {
    SFX.resume(); SFX.play("open");
    $("#title-screen").classList.add("hidden");
    $("#create-screen").classList.remove("hidden");
    this.scene = "create";
    const lg = Store.get(LEGACY_KEY) || { pts: 0 };
    const bonus = Math.floor(lg.pts / 10);
    this.create = { gender: "m", roots: this.rollRoots(), rootRolls: 3 + bonus, traitRolls: 2 + bonus, draw: [], picked: [], legacy: lg.pts };
    this.create.draw = this.drawTraits();
    $("#c-name").value = "杨" + U.pick(["风", "云", "玄", "逸", "尘", "霄"]);
    this.renderCreate();
  },
  rollRoots() {
    const r = {}; const ks = Object.keys(D.ELEMENTS);
    for (const k of ks) r[k] = U.ri(5, 40);
    r[U.pick(ks)] = U.ri(55, 90);
    if (Math.random() < 0.3) r[U.pick(ks)] = U.ri(45, 75);
    return r;
  },
  drawTraits() {
    const pool = D.TRAITS.map(t => ({ ...t, w: [6, 18, 14, 8, 3, 1][t.r] }));
    const out = [];
    while (out.length < 6) { const t = U.weighted(pool); if (!out.includes(t.id)) out.push(t.id); }
    return out;
  },
  renderCreate() {
    const c = this.create;
    $$(".c-gender").forEach(b => b.classList.toggle("on", b.dataset.g === c.gender));
    $("#c-portrait").src = c.gender === "f" ? "assets/portrait_female.png" : "assets/portrait_male.png";
    $("#c-roots").innerHTML = Object.entries(D.ELEMENTS).map(([k, e]) => `<div class="root"><span style="color:${e.color}">${e.name}</span>${UI.bar(c.roots[k], 100, "root", c.roots[k])}</div>`).join("");
    $("#c-reroot").textContent = `重洗灵根（${c.rootRolls}）`; $("#c-reroot").disabled = c.rootRolls <= 0;
    $("#c-retrait").textContent = `重抽气运（${c.traitRolls}）`; $("#c-retrait").disabled = c.traitRolls <= 0;
    $("#c-traits").innerHTML = c.draw.map(id => { const t = D.TRAITS.find(x => x.id === id); return `<div class="trait pick r${t.r} ${c.picked.includes(id) ? "on" : ""}" data-t="${id}" style="border-color:${D.TRAIT_RCOLOR[t.r]}"><b style="color:${D.TRAIT_RCOLOR[t.r]}">${t.name}</b><span>${t.desc}</span></div>`; }).join("");
    $("#c-picked").textContent = `已选 ${c.picked.length} / 3`;
    $$("#c-traits .trait").forEach(el => el.onclick = () => {
      const id = el.dataset.t, i = c.picked.indexOf(id);
      if (i >= 0) c.picked.splice(i, 1); else if (c.picked.length < 3) c.picked.push(id);
      SFX.play("ui"); this.renderCreate();
    });
    $("#c-legacy").textContent = c.legacy ? `前世传承：额外重抽 ${Math.floor(c.legacy / 10)} 次 · 初始灵石 +${c.legacy * 20}` : "";
  },
  newGame() {
    const c = this.create;
    const name = ($("#c-name").value || "").trim().slice(0, 8) || "杨风";
    const seed = Math.floor(Math.random() * 1e9);
    S = {
      v: 1, seed, time: 0,
      hero: M.newHero({ name, gender: c.gender, roots: c.roots, traits: c.picked }),
      world: { x: 13, y: 76, facing: 1, explored: "0".repeat(World.W * World.H), poi: {}, dyn: [], mobs: [], shops: {}, boards: {} },
      npcs: [], quest: { main: 0, bounties: [], sectTask: null },
      flags: { visited: {}, buffs: [] }, log: [], stats: { kills: 0, bosses: 0 },
    };
    S.hero.stones += (c.legacy || 0) * 20;
    World.gen(seed);
    if (!World.passable(S.world.x, S.world.y)) { S.world.x = 12; S.world.y = 76; }
    M.fullHeal();
    NPC.generate().forEach(n => S.npcs.push(n));
    World.reveal(S.world.x, S.world.y, 7);
    World.buildTextures();
    for (let i = 0; i < 4; i++) this.spawnMob();
    for (let i = 0; i < 3; i++) this.spawnDyn();
    $("#create-screen").classList.add("hidden");
    this.enterWorld();
    Story.prologue();
  },
  loadGame() {
    const d = Store.get(SAVE_KEY);
    if (!d) return;
    S = d;
    S.flags = S.flags || {}; S.flags.visited = S.flags.visited || {}; S.flags.buffs = S.flags.buffs || [];
    S.world.shops = S.world.shops || {}; S.world.boards = S.world.boards || {};
    World.gen(S.seed);
    World.buildTextures();
    $("#title-screen").classList.add("hidden");
    this.enterWorld();
    SFX.resume();
    this.log("你从修炼中醒来。", "muted");
  },
  enterWorld() {
    this.scene = "world";
    World.heroPx = 0;
    if (this.W < 700) World.cam.zoom = 0.72;
    World.centerOn(S.world.x, S.world.y, true);
    $("#hud").classList.remove("hidden");
    SFX.playMusic("world");
    UI.refresh(); UI.renderLog();
    this.lastRegion = World.regionAt(S.world.x, S.world.y);
  },

  /* ---------- 存档 ---------- */
  save() { if (!S || this.dead) return; Store.set(SAVE_KEY, S); UI.refresh(); },
  log(t, c = "") {
    if (!S) return;
    S.log.push({ t, c, d: M.monthStr() });
    if (S.log.length > 80) S.log.splice(0, S.log.length - 80);
    UI.renderLog();
  },

  /* ---------- 输入 ---------- */
  bindInput() {
    const cv = this.cv;
    const keyMap = { j: "atk", k: "dash", " ": "dash", shift: "dash", u: "l0", f: "l1", i: "l1", e: "s0", o: "s0", r: "s1", p: "s1", q: "ult", l: "ult", 1: "pot", h: "pot", 2: "potmp" };
    addEventListener("keydown", e => {
      const k = e.key.toLowerCase();
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (this.scene === "battle") {
        if (k === "escape") { this.pauseBattle(!Battle.paused); return; }
        Battle.keys[k] = true;
        if (k === "j") Battle.keys.attackHeld = true;
        if (keyMap[k] && !e.repeat) Battle.press(keyMap[k]);
        if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) e.preventDefault();
        return;
      }
      if (this.scene !== "world") return;
      if (k === "escape") {
        const cls = $("#modal").classList;
        if (UI.isOpen()) { if (!cls.contains("event") && !cls.contains("mg-modal") && !cls.contains("result-modal")) { UI.closeModal(); UI.refresh(); } }
        else UI.panel("system");
        return;
      }
      if (UI.isOpen() || this.busy) return;
      const m = { c: "char", b: "bag", k: "skills", y: "yinyang", n: "people", j: "quest" }[k];
      if (m) UI.panel(m);
      if (k === " ") { e.preventDefault(); this.askCultivate(); }
    });
    addEventListener("keyup", e => { const k = e.key.toLowerCase(); Battle.keys[k] = false; if (k === "j") Battle.keys.attackHeld = false; });
    // 鼠标
    cv.addEventListener("contextmenu", e => e.preventDefault());
    cv.addEventListener("pointerdown", e => {
      SFX.resume();
      if (this.scene === "battle") {
        if (e.pointerType === "touch") return;
        Battle.mouse.x = e.clientX; Battle.mouse.y = e.clientY; Battle.mouse.last = Battle.t;
        if (e.button === 0) { Battle.mouse.down = true; Battle.press("atk"); }
        if (e.button === 2) Battle.press("l0");
        return;
      }
      if (this.scene !== "world") return;
      World.drag = { x: e.clientX, y: e.clientY, cx: World.cam.x, cy: World.cam.y, moved: false, id: e.pointerId };
    });
    addEventListener("pointermove", e => {
      if (this.scene === "battle") { if (e.pointerType !== "touch") { Battle.mouse.x = e.clientX; Battle.mouse.y = e.clientY; Battle.mouse.last = Battle.t; } return; }
      if (this.scene !== "world" || !S) return;
      const d = World.drag;
      if (d && d.id === e.pointerId) {
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (Math.hypot(dx, dy) > 8) d.moved = true;
        if (d.moved) { const z = World.cam.zoom; World.cam.x = World.cam.tx = d.cx - dx / z; World.cam.y = World.cam.ty = d.cy - dy / z; }
      }
      if (e.target === cv) this.hover(e.clientX, e.clientY); else { World.hover = null; $("#tip").classList.add("hidden"); }
    });
    addEventListener("pointerup", e => {
      if (this.scene === "battle") { if (e.button === 0) Battle.mouse.down = false; return; }
      const d = World.drag; World.drag = null;
      if (this.scene !== "world" || !d || d.id !== e.pointerId) return;
      if (!d.moved && e.target === cv) {
        const [tx, ty] = World.screenToTile(e.clientX, e.clientY, this.W, this.H);
        this.clickTile(tx, ty);
      }
    });
    cv.addEventListener("wheel", e => {
      if (this.scene !== "world") return;
      e.preventDefault();
      World.cam.zoom = U.clamp(World.cam.zoom * (e.deltaY > 0 ? 0.9 : 1.1), 0.4, 1.6);
    }, { passive: false });
    // 触屏战斗
    const joy = $("#joy"), knob = $("#joy-knob");
    joy.addEventListener("pointerdown", e => { e.preventDefault(); const t = Battle.touch; t.active = true; t.used = true; t.id = e.pointerId; t.sx = e.clientX; t.sy = e.clientY; t.dx = t.dy = 0; joy.setPointerCapture(e.pointerId); knob.style.left = e.clientX + "px"; knob.style.top = e.clientY + "px"; knob.classList.remove("hidden"); });
    joy.addEventListener("pointermove", e => { const t = Battle.touch; if (!t.active || e.pointerId !== t.id) return; let dx = e.clientX - t.sx, dy = e.clientY - t.sy; const l = Math.hypot(dx, dy); const mx = 55; if (l > mx) { dx = dx / l * mx; dy = dy / l * mx; } t.dx = dx / mx; t.dy = dy / mx; knob.style.transform = `translate(${dx}px,${dy}px)`; });
    const jend = e => { const t = Battle.touch; if (e.pointerId !== t.id) return; t.active = false; t.dx = t.dy = 0; knob.style.transform = ""; knob.classList.add("hidden"); };
    joy.addEventListener("pointerup", jend); joy.addEventListener("pointercancel", jend);
    $("#touch-btns").addEventListener("pointerdown", e => {
      const b = e.target.closest("[data-act]"); if (!b) return; e.preventDefault();
      Battle.touch.used = true;
      if (b.dataset.act === "atk") Battle.keys.attackHeld = true;
      Battle.press(b.dataset.act);
    });
    const tbEnd = e => { const b = e.target.closest("[data-act]"); if (b && b.dataset.act === "atk") Battle.keys.attackHeld = false; };
    $("#touch-btns").addEventListener("pointerup", tbEnd); $("#touch-btns").addEventListener("pointercancel", tbEnd); $("#touch-btns").addEventListener("pointerleave", () => Battle.keys.attackHeld = false);
  },
  bindHud() {
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-act]");
      if (!b || b.closest("#touch-btns")) return;
      SFX.resume();
      const a = b.dataset.act;
      if (a === "new") return this.showCreate();
      if (a === "continue") return this.loadGame();
      if (a === "c-start") { if (this.create.picked.length < 1) return UI.toast("请至少选择一项先天气运", "red"); return this.newGame(); }
      if (a === "c-back") { $("#create-screen").classList.add("hidden"); return this.showTitle(); }
      if (a === "c-reroot") { if (this.create.rootRolls-- > 0) { this.create.roots = this.rollRoots(); SFX.play("ui"); } return this.renderCreate(); }
      if (a === "c-retrait") { if (this.create.traitRolls-- > 0) { this.create.draw = this.drawTraits(); this.create.picked = []; SFX.play("ui"); } return this.renderCreate(); }
      if (a === "c-gender") { this.create.gender = b.dataset.g; return this.renderCreate(); }
      if (a === "c-rand") { $("#c-name").value = NPC.genName(this.create.gender); return; }
      if (a === "resume") return this.pauseBattle(false);
      if (a === "pause") return this.pauseBattle(true);
      if (a === "flee") return this.flee();
      if (this.scene !== "world" || this.busy) return;
      if (a === "goto-quest") { UI.closeModal(); const t = Quest.target(); if (t) this.gotoTile(t[0], t[1], { type: "poi", ref: D.POIS.find(p => p.pos[0] === t[0] && p.pos[1] === t[1]) }); return; }
      if (UI.isOpen() && !b.closest("#modal")) return;
      if (a === "cult") return this.askCultivate();
      if (a === "break") return M.canBreak() ? Trial.start() : UI.panel("yinyang");
      if (a === "zin") { World.cam.zoom = Math.min(1.6, World.cam.zoom * 1.2); return; }
      if (a === "zout") { World.cam.zoom = Math.max(0.4, World.cam.zoom / 1.2); return; }
      if (a === "home") { World.centerOn(S.world.x, S.world.y); return; }
      if (["char", "bag", "skills", "yinyang", "people", "quest", "system"].includes(a)) UI.panel(a);
    });
    $("#modal-wrap").addEventListener("pointerdown", e => { if (e.target.id === "modal-wrap" && !$("#modal").classList.contains("event") && !$("#modal").classList.contains("mg-modal")) { UI.closeModal(); UI.refresh(); } });
    $("#minimap").addEventListener("click", e => {
      const r = e.target.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * World.W, y = (e.clientY - r.top) / r.height * World.H;
      World.cam.tx = x * World.TS; World.cam.ty = y * World.TS;
    });
  },
  hover(sx, sy) {
    const [tx, ty] = World.screenToTile(sx, sy, this.W, this.H);
    World.hover = [tx, ty];
    const tip = $("#tip");
    if (!World.inb(tx, ty) || !World.isExplored(tx, ty)) { tip.classList.add("hidden"); return; }
    const ent = this.entityAt(tx, ty);
    let html = "";
    if (ent) {
      if (ent.type === "poi") html = `<b>${ent.ref.name}</b><br><span>${ent.ref.desc}</span>`;
      else if (ent.type === "npc") { const n = ent.ref, r = NPC.relInfo(n); html = `<b style="color:${r.color}">${n.name}</b> ${n.title || ""}<br>${M.realmName(n.L)} · ${n.persona} · ${r.name}（${n.favor}）`; }
      else if (ent.type === "mob") { const m = ent.ref; html = `<b>${m.elite ? "精英·" : ""}${D.ENEMIES[m.foes[0]].name}等 ${m.foes.length} 只</b><br>${M.realmName(m.lv)}${m.lv > S.hero.L + 1 ? ' · <span class="st-red">危险</span>' : ""}`; }
      else if (ent.type === "dyn") html = `<b>${ent.ref.kind === "herb" ? "灵草" : ent.ref.kind === "danger" ? "险地" : "奇遇"}</b><br>点击前往探查`;
    } else {
      const r = D.REGIONS[World.regionAt(tx, ty)], t = World.terrain(tx, ty);
      html = `${r.short} · ${World.road[World.idx(tx, ty)] ? "官道" : T_NAME[t] || ""}${!World.unlocked(r.id) ? ' · <span class="st-red">封印</span>' : ""}`;
    }
    tip.innerHTML = html; tip.classList.remove("hidden");
    tip.style.left = Math.min(this.W - 260, sx + 16) + "px"; tip.style.top = Math.min(this.H - 80, sy + 16) + "px";
  },

  /* ---------- 地图交互 ---------- */
  entityAt(x, y) {
    const w = S.world;
    const dyn = w.dyn.find(e => e.x === x && e.y === y); if (dyn) return { type: "dyn", ref: dyn, x, y };
    const mob = w.mobs.find(m => m.x === x && m.y === y); if (mob) return { type: "mob", ref: mob, x, y };
    const npc = S.npcs.find(n => !n.dead && n.x === x && n.y === y); if (npc) return { type: "npc", ref: npc, x, y };
    const poi = D.POIS.find(p => Math.abs(p.pos[0] - x) <= 0 && Math.abs(p.pos[1] - y) <= 0) || D.POIS.find(p => Math.abs(p.pos[0] - x) <= 1 && Math.abs(p.pos[1] - y) <= 1 && (p.type === "city" || p.type === "sect"));
    if (poi && (World.isExplored(poi.pos[0], poi.pos[1]) || poi.type === "city")) return { type: "poi", ref: poi, x: poi.pos[0], y: poi.pos[1] };
    return null;
  },
  clickTile(tx, ty) {
    if (!this.canAct() || !World.inb(tx, ty)) return;
    const ent = World.isExplored(tx, ty) ? this.entityAt(tx, ty) : null;
    if (ent) { this.gotoTile(ent.x, ent.y, ent); return; }
    this.gotoTile(tx, ty, null);
  },
  gotoTile(tx, ty, ent) {
    const w = S.world;
    if (ent && Math.max(Math.abs(ent.x - w.x), Math.abs(ent.y - w.y)) <= 1) { World.path = []; this.onArrive(ent); return; }
    let p = World.findPath(tx, ty);
    if (!p && ent) { // 目标格不可达时，走到相邻格
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1], [1, 1], [-1, 1]]) { p = World.findPath(tx + dx, ty + dy); if (p) break; }
    }
    if (!p) {
      const r = World.regionAt(tx, ty);
      if (!World.unlocked(r)) UI.toast(`${D.REGIONS[r].short}被封印——需 ${D.REALMS[D.REGIONS[r].realm].name} 境界`, "red");
      else UI.toast("此处无法抵达", "red");
      return;
    }
    World.path = p; World.stepT = 0;
    World.pendingTarget = ent;
    if (!World.drag) World.centerOn(w.x, w.y);
  },
  onStep(x, y, last) {
    const h = S.hero, st = M.stats();
    this.advanceDays(1);
    if (this.dead) return true;
    h.hp = Math.min(st.maxHp, h.hp + st.maxHp * 0.04);
    h.mp = Math.min(st.maxMp, h.mp + st.maxMp * 0.1);
    const r = World.regionAt(x, y);
    if (r !== this.lastRegion) { this.lastRegion = r; UI.toast(`进入 ${D.REGIONS[r].name}`, "gold"); this.log(`进入${D.REGIONS[r].name}。${D.REGIONS[r].desc}`); UI.refresh(); }
    // 城镇
    for (const p of D.POIS) if (p.type === "city" && Math.abs(p.pos[0] - x) <= 1 && Math.abs(p.pos[1] - y) <= 1 && !S.flags.visited[p.id]) { S.flags.visited[p.id] = 1; this.log(`初至${p.name}。`); }
    // 妖兽追击
    for (const m of S.world.mobs) {
      const d = Math.max(Math.abs(m.x - x), Math.abs(m.y - y));
      if (d <= 5 && d > 1 && Math.random() < 0.45 && m.lv <= h.L + 3) {
        const nx = m.x + Math.sign(x - m.x), ny = m.y + Math.sign(y - m.y);
        if (World.passable(nx, ny) && World.regionAt(nx, ny) === m.r) { m.x = nx; m.y = ny; }
      }
    }
    const mob = S.world.mobs.find(m => Math.max(Math.abs(m.x - x), Math.abs(m.y - y)) <= 1);
    if (mob) { World.path = []; World.pendingTarget = null; this.fightMob(mob); return true; }
    const dyn = S.world.dyn.find(e => e.x === x && e.y === y);
    if (dyn) { World.path = []; World.pendingTarget = null; this.runDyn(dyn); return true; }
    // 仇家伏击
    if (S.flags.ambush) {
      const n = S.npcs.find(x => x.id === S.flags.ambush); S.flags.ambush = null;
      if (n && !n.dead) { World.path = []; UI.event({ title: "仇家寻仇", img: "beast", text: `${n.name}拦在路中央，冷笑道：“冤家路窄！”`, opts: [{ t: "迎战", f: () => Ev.fight({ title: "仇杀", boss: true, waves: [[{ id: "npc", lv: n.L, boss: true, def: NPC.duelDef(n) }]] }, () => { n.dead = true; return Ev.end(`${n.name}倒在你的剑下，恩怨了结。`, { stones: 150 * Math.pow(1.7, M.realmOf(n.L)), karma: -2 }); }) }] }); return true; }
    }
    // 野外随机遭遇
    if (!World.road[World.idx(x, y)] && Math.random() < (h.traits.includes("t_hunted") ? 0.02 : 0.009)) {
      World.path = []; World.pendingTarget = null;
      const ev = Ev.pickRandom(Math.random() < 0.5 ? "danger" : null);
      UI.event(ev.start());
      return true;
    }
    return false;
  },
  onArrive(t) {
    if (!t) return;
    if (t.type === "poi") return this.interactPoi(t.ref);
    if (t.type === "npc") return UI.p_npc(t.ref);
    if (t.type === "mob") return this.fightMob(t.ref);
    if (t.type === "dyn") return this.runDyn(t.ref);
  },
  interactPoi(p) {
    S.flags["visit_" + p.id] = 1;
    if (p.type === "city") S.flags.visited[p.id] = 1;
    Quest.check();
    if (Story.poi(p)) return;
    UI.poiPanel(p);
  },
  runDyn(e) {
    S.world.dyn.splice(S.world.dyn.indexOf(e), 1);
    const ev = Ev.get(e.ev) || Ev.pickRandom();
    UI.event(ev.start());
  },
  inCity() { return D.POIS.some(p => p.type === "city" && Math.abs(p.pos[0] - S.world.x) <= 1 && Math.abs(p.pos[1] - S.world.y) <= 1); },
  teleport(x, y) {
    S.world.x = x; S.world.y = y; World.path = []; World.heroPx = 0;
    if (!World.passable(x, y)) S.world.y--;
    World.reveal(S.world.x, S.world.y, 6); World.centerOn(S.world.x, S.world.y, true);
    this.save();
  },
  addGear(it) { S.hero.bag.push({ gear: it, n: 1, id: "gear_" + it.uid }); },

  /* ---------- 时间 ---------- */
  advanceDays(n) {
    for (let i = 0; i < n; i++) {
      S.time++;
      if (S.time % 30 === 0) { this.monthTick(); if (this.dead) return; }
    }
  },
  monthTick() {
    const h = S.hero, st = M.stats();
    h.age += 1 / 12;
    h.tox = Math.max(0, h.tox - 6);
    if (h.injury > 0) h.injury--;
    // 功法参悟
    if (h.learning) {
      h.learning.done++;
      if (h.learning.done >= h.learning.need) {
        const sid = h.learning.sid; h.skills[sid] = 1; h.learning = null;
        const sk = D.SKILLS[sid];
        this.log(`参悟完成，习得<b>${sk.name}</b>！`, "gold"); UI.toast(`习得 ${sk.name}`, "gold");
        const sl = h.slots;
        if (sk.type === "lingji") { if (!sl.lingji[0]) sl.lingji[0] = sid; else if (!sl.lingji[1]) sl.lingji[1] = sid; }
        else if (sk.type === "wuji" && sk.wt === M.weaponType() && !sl.wuji) sl.wuji = sid;
        else if (sk.type === "jueji" && !sl.jueji && (sk.wt === "any" || sk.wt === M.weaponType())) sl.jueji = sid;
        else if (sk.type === "shenfa" && !sl.shenfa) sl.shenfa = sid;
      }
    }
    // 宗门俸禄
    if (h.sect) { const s = Math.round(D.SECT_RANKS[h.sect.rank].salary * Math.pow(1.5, D.SECTS[h.sect.id].r)); h.stones += s; }
    NPC.monthTick();
    // 奇遇与妖兽
    S.world.dyn = S.world.dyn.filter(e => e.exp > S.time);
    if (S.world.dyn.length < 7) { this.spawnDyn(); if (Math.random() < 0.5) this.spawnDyn(); }
    S.world.mobs = S.world.mobs.filter(m => m.exp > S.time && Math.hypot(m.x - S.world.x, m.y - S.world.y) < 40);
    if (S.world.mobs.length < 9) { this.spawnMob(); if (Math.random() < 0.6) this.spawnMob(); }
    // 寿元
    const left = st.life - h.age;
    if (left <= 0) { this.gameOver("寿元耗尽，坐化于" + D.REGIONS[World.regionAt(S.world.x, S.world.y)].short); return; }
    if (left < 5 && Math.floor(left * 12) % 12 === 0) { this.log(`寿元将尽，只剩约 ${Math.ceil(left)} 年！`, "red"); UI.toast(`寿元仅余 ${Math.ceil(left)} 年`, "red"); }
    if (S.time % 90 === 0) this.save();
  },
  randTileNear(minD, maxD, needUnlocked = true) {
    for (let k = 0; k < 40; k++) {
      const a = Math.random() * 7, d = U.rf(minD, maxD);
      const x = Math.round(S.world.x + Math.cos(a) * d), y = Math.round(S.world.y + Math.sin(a) * d);
      if (!World.inb(x, y) || !World.passable(x, y)) continue;
      if (needUnlocked && !World.unlocked(World.regionAt(x, y))) continue;
      if (D.POIS.some(p => Math.abs(p.pos[0] - x) <= 1 && Math.abs(p.pos[1] - y) <= 1)) continue;
      if (S.world.dyn.some(e => e.x === x && e.y === y) || S.world.mobs.some(m => m.x === x && m.y === y)) continue;
      return [x, y];
    }
    return null;
  },
  spawnDyn() {
    const p = this.randTileNear(4, 16); if (!p) return;
    const save = S.world.x, savey = S.world.y;
    S.world.x = p[0]; S.world.y = p[1];
    const ev = Ev.pickRandom();
    S.world.x = save; S.world.y = savey;
    S.world.dyn.push({ id: U.uid(), x: p[0], y: p[1], ev: ev.id, kind: ev.kind, exp: S.time + 30 * U.ri(3, 6) });
  },
  spawnMob() {
    const p = this.randTileNear(6, 18); if (!p) return;
    const r = D.REGIONS[World.regionAt(p[0], p[1])], h = S.hero;
    const lv = U.clamp(h.L + U.ri(-1, 1), r.lv[0], r.lv[1]);
    const elite = Math.random() < 0.18;
    const n = U.ri(3, 5), foes = [];
    const main = U.pick(r.enemies);
    for (let i = 0; i < n; i++) foes.push(Math.random() < 0.6 ? main : U.pick(r.enemies));
    S.world.mobs.push({ id: U.uid(), x: p[0], y: p[1], r: r.id, foes, lv, elite, exp: S.time + 30 * U.ri(4, 8) });
  },

  /* ---------- 战斗 ---------- */
  fight(cfg, cb) {
    this.scene = "battle";
    World.path = []; World.pendingTarget = null;
    $("#tip").classList.add("hidden");
    $("#pause").classList.add("hidden");
    const region = cfg.region != null ? cfg.region : World.regionAt(S.world.x, S.world.y);
    Battle.start({ ...cfg, region, onEnd: res => this.endFight(res, cfg, cb) });
  },
  fightMob(m) {
    S.world.mobs.splice(S.world.mobs.indexOf(m), 1);
    const half = Math.ceil(m.foes.length / 2);
    const waves = [m.foes.slice(0, half + 1).map((id, i) => ({ id, lv: m.lv, elite: m.elite && i === 0 }))];
    if (m.foes.length > 3) waves.push(m.foes.slice(half).map(id => ({ id, lv: m.lv })));
    this.fight({ title: D.ENEMIES[m.foes[0]].name + "群", waves, region: m.r });
  },
  enterPoi(p) {
    const st = S.world.poi[p.id] = S.world.poi[p.id] || {};
    const h = S.hero, r = D.REGIONS[p.r];
    const lv = p.type === "boss" && !st.cleared ? p.lv : U.clamp(Math.max(p.lv, h.L - 1), p.lv, r.lv[1] + 1);
    const wave = (n, lvAdj = 0, eliteFirst) => Array.from({ length: n }, (_, i) => ({ id: U.pick(p.foes), lv: lv + lvAdj, elite: eliteFirst && i === 0 }));
    let waves = [], title = p.name, boss = false;
    if (p.type === "lair") {
      for (let i = 0; i < (p.waves || 2); i++) waves.push(wave(3 + i, 0, i === (p.waves || 2) - 1 && Math.random() < 0.6));
      if (p.boss && !st.bossDone) { waves.push([{ id: p.boss, lv: lv + 1, boss: true }]); boss = true; }
    } else if (p.type === "realm") {
      for (let i = 0; i < 4; i++) waves.push(wave(3 + i, i >> 1));
      waves.push([{ id: U.pick(p.foes), lv: lv + 2, elite: true }, { id: U.pick(p.foes), lv: lv + 2, elite: true }]);
    } else if (p.type === "boss") {
      waves.push(wave(4));
      if (!st.cleared) {
        if (p.id === "wangu") waves.push([{ id: "b_wushen", lv: p.lv, boss: true }], [{ id: "b_elder", lv: p.lv, boss: true, hpMul: 0.8 }]);
        else waves.push([{ id: p.boss, lv: p.lv, boss: true }]);
        boss = true;
      } else waves.push(wave(5, 1, true));
    }
    this.fight({ title, waves, region: p.r, boss, big: boss }, (win) => {
      if (!win) return;
      if (p.type === "lair") { st.cd = S.time + 60; if (p.boss && !st.bossDone) { st.bossDone = 1; S.flags["boss_" + p.id] = 1; } S.flags["clear_" + p.id] = 1; }
      if (p.type === "realm") {
        st.cd = S.time + 180;
        const t = Math.min(5, p.r);
        const books = Object.keys(D.SKILLS).filter(k => ["wuji", "lingji", "shenfa", "xinfa", "jueji"].includes(D.SKILLS[k].type) && D.SKILLS[k].q >= 2 && D.SKILLS[k].q <= t + 2);
        UI.event({ title: p.name + " · 秘境宝库", img: "ruin", text: "秘境深处，一座古老的宝库缓缓开启。" + Ev.reward({ gear: [U.pick(["weapon", "armor", "acc"]), t, 30], items: Math.random() < 0.6 ? { ["book_" + U.pick(books)]: 1 } : { ["h" + t]: 3 }, stones: 200 * Math.pow(1.7, t) }), opts: [{ t: "满载而归" }] });
      }
      if (p.type === "boss" && !st.cleared) {
        st.cleared = 1; S.flags["boss_" + p.id] = 1; S.stats.bosses++;
        const special = {
          wangu: { text: `巫神教主乌蚩化作一滩黑水。大长老${h.name[0]}天雄跪地求饶，却在你靠近时狞笑着自碎心脉：“天魔……天魔大人会替我报仇的！”他的尸身中飘出一缕黑气，没入天际。`, rw: { items: { p_b3: 1 } } },
          qilin: { text: "火麒麟轰然倒地，化作漫天火光。火山口深处，一朵金红色的莲花静静绽放——地心火莲。", rw: { items: { m_fire: 1 } } },
          hantan: { text: "冰冻巨蟒沉入寒潭，潭水渐渐平息。潭底冰层中，封存着一块散发幽蓝光芒的千年寒冰。", rw: { items: { m_ice: 1 } } },
          gubao: { text: "血族亲王化作一群蝙蝠四散，最终在晨光中燃尽。他留下的血色晶核融入你的背脊——你领悟了神通<b>血翼</b>！", rw: {}, fn: () => { h.skills.st_xueyi = 1; const sl = h.slots.shentong; if (!sl[0]) sl[0] = "st_xueyi"; else if (!sl[1]) sl[1] = "st_xueyi"; } },
          tianmo: { text: "天魔·玄冥发出不甘的嘶吼，在阴阳归一的光芒中灰飞烟灭。<br><br>天门洞开，仙乐自九天之上倾泻而下。", rw: {} },
        }[p.id];
        if (special) { special.fn && special.fn(); UI.event({ title: "首领伏诛", img: "ruin", text: special.text + Ev.reward(special.rw), opts: [{ t: "继续" }] }); }
      }
      Quest.check();
    });
  },
  endFight(res, cfg, cb) {
    Battle.stop();
    this.scene = "world";
    SFX.playMusic("world");
    const h = S.hero, L = res.loot, win = res.win, st = M.stats();
    const f = win ? 1 : 0.5;
    const lines = [];
    const expV = M.addExp(L.exp * f, true);
    if (expV) lines.push(`修为 +${U.fmt(expV)}`);
    const sv = M.addStones(L.stones * f);
    if (sv) lines.push(`灵石 +${U.fmt(sv)}`);
    if (L.yin) lines.push(`阴气 +${M.addQi("yin", L.yin * f)}`);
    if (L.yang) lines.push(`阳气 +${M.addQi("yang", L.yang * f)}`);
    const got = [];
    if (win) {
      for (const id in L.items) { M.give(id, L.items[id], true); const d = M.itemDef(id); got.push(`<span style="color:${D.QUALITY[d.q].color}">${d.name}×${L.items[id]}</span>`); }
      for (const it of L.gear) { this.addGear(it); got.push(`<span style="color:${D.QUALITY[it.q].color}">${it.name}</span>`); }
      h.hp = U.clamp(res.hpLeft, 1, st.maxHp); h.mp = res.mpLeft;
      if (h.pet) { h.pet.xp += res.kills; if (h.pet.xp >= (h.pet.lv + 1) * 30) { h.pet.xp = 0; h.pet.lv++; this.log(`金蚕蛊母成长至 ${h.pet.lv} 级。`, "green"); } }
    } else if (!cfg.spar && !cfg.trialFight && !cfg.noLose) {
      const lost = Math.floor(h.stones * 0.1);
      h.stones -= lost; h.injury = Math.max(h.injury, 2); h.hp = st.maxHp * 0.3;
      lines.push(`<span class="st-red">重伤：失落灵石 ${U.fmt(lost)}，负伤两月</span>`);
      this.log("战败负伤，狼狈逃离。", "red");
    } else h.hp = Math.max(h.hp, st.maxHp * 0.5);
    const mast = Object.entries(L.mastery).filter(([k, v]) => v >= 1).map(([k, v]) => `${D.SKILLS[k].name} +${Math.floor(v)}`);
    S.stats.kills += res.kills;
    const lvBefore = h.L;
    // 小境界晋升
    M.addExp(0);
    this.save();
    const html = `<div class="result ${win ? "win" : "lose"}">
      <h2>${win ? "大获全胜" : cfg.spar ? "技不如人" : "败退"}</h2>
      <div class="muted">斩敌 ${res.kills} · 最高连击 ${res.maxCombo}</div>
      <div class="res-lines">${lines.map(l => `<div>${l}</div>`).join("")}</div>
      ${got.length ? `<h4>战利品</h4><div class="res-items">${got.join("　")}</div>` : ""}
      ${mast.length ? `<h4>功法熟练</h4><div class="muted">${mast.join("　")}</div>` : ""}
      ${M.canBreak() ? '<div class="st-green">修为已满，可尝试突破大境界！</div>' : ""}
      <div class="btns"><button class="btn primary" id="res-ok">继续</button></div></div>`;
    if (cfg.skipResult) { cb && cb(win); UI.refresh(); return; }
    UI.open(html, "result-modal");
    $("#res-ok").onclick = () => { UI.closeModal(); UI.refresh(); Quest.check(); cb && cb(win); };
    UI.refresh();
    if (h.L > lvBefore) SFX.play("level");
  },
  pauseBattle(on) {
    if (this.scene !== "battle" || Battle.ended) return;
    Battle.paused = on;
    $("#pause").classList.toggle("hidden", !on);
  },
  flee() {
    if (this.scene !== "battle" || Battle.ended) return;
    const cfg = Battle.cfg;
    if (cfg.trialFight || cfg.noLose || cfg.final) { UI.toast("此战无法退缩！", "red"); return; }
    $("#pause").classList.add("hidden"); Battle.paused = false;
    Battle.loot.items = {}; Battle.loot.gear = [];
    Battle.finish(false);
  },

  /* ---------- 修炼 ---------- */
  askCultivate(loc = null) {
    if (!loc) {
      const here = D.POIS.find(p => p.cultivate && Math.abs(p.pos[0] - S.world.x) <= 1 && Math.abs(p.pos[1] - S.world.y) <= 1);
      if (here) loc = { ...here.cultivate, id: here.id };
      else if (S.hero.sect && D.POIS.some(p => p.type === "sect" && p.sect === S.hero.sect.id && Math.abs(p.pos[0] - S.world.x) <= 1 && Math.abs(p.pos[1] - S.world.y) <= 1)) loc = { exp: 1.2 };
      else loc = {};
    }
    const h = S.hero;
    const rate = this.cultRate(loc);
    const place = loc.id ? D.POIS.find(p => p.id === loc.id).name : loc.exp > 1 ? "静室" : "荒野";
    UI.event({ title: "闭关修炼", img: "cave", text: `于<b>${place}</b>闭关。每月约得修为 <b>${U.fmt(rate.exp)}</b>，阴气 <b>${rate.yin}</b>，阳气 <b>${rate.yang}</b>。${h.learning ? `<br>同时参悟《${D.SKILLS[h.learning.sid].name}》（${h.learning.done}/${h.learning.need}）。` : ""}${M.canBreak() ? '<br><span class="st-red">修为已满，需先突破大境界，闭关只能积累阴阳二气。</span>' : ""}<br><span class="muted">寿元：${Math.floor(h.age)} / ${M.stats().life} 岁</span>`, opts: [
      { t: "闭关一月", f: () => { UI.closeModal(); this.cultivate(1, loc); } },
      { t: "闭关三月", f: () => { UI.closeModal(); this.cultivate(3, loc); } },
      { t: "闭关一年", f: () => { UI.closeModal(); this.cultivate(12, loc); } },
      { t: "作罢" },
    ] });
  },
  cultRate(loc) {
    const h = S.hero, st = M.stats();
    const base = 0.095 / (1 + h.L * 0.12);
    let exp = M.expNeed(h.L) * base * (1 + st.wis / 120) * (loc.exp || 1) * (1 + (st.m.closedPct || 0) / 100) * (h.injury > 0 ? 0.6 : 1);
    exp *= 1 + (st.m.expPct || 0) / 100;
    const yin = Math.round(M.layerNeed(h.yin) * 0.055 * (loc.yin || (loc.yang ? 0.4 : 1)) * (1 + (st.m.yinPct || 0) / 100));
    const yang = Math.round(M.layerNeed(h.yang) * 0.055 * (loc.yang || (loc.yin ? 0.4 : 1)) * (1 + (st.m.yangPct || 0) / 100));
    return { exp: Math.round(exp), yin, yang, rawExp: M.expNeed(h.L) * base * (1 + st.wis / 120) * (loc.exp || 1) * (1 + (st.m.closedPct || 0) / 100) * (h.injury > 0 ? 0.6 : 1) };
  },
  cultivate(months, loc = {}) {
    const h = S.hero;
    let totExp = 0, totYin = 0, totYang = 0;
    const L0 = h.L;
    this.busy = true;
    for (let i = 0; i < months; i++) {
      const r = this.cultRate(loc);
      totExp += M.addExp(r.rawExp, true);
      totYin += M.addQi("yin", M.layerNeed(h.yin) * 0.055 * (loc.yin || (loc.yang ? 0.4 : 1)));
      totYang += M.addQi("yang", M.layerNeed(h.yang) * 0.055 * (loc.yang || (loc.yin ? 0.4 : 1)));
      this.advanceDays(30);
      if (this.dead) { this.busy = false; return; }
    }
    this.busy = false;
    M.fullHeal();
    S.flags.cultivated = 1;
    if (loc.id) S.flags["cult_" + loc.id] = 1;
    if (h.L > L0) { SFX.play("level"); UI.toast(`境界提升：${M.realmName(h.L)}`, "gold"); }
    this.log(`闭关${months}月，修为 +${U.fmt(totExp)}，阴气 +${totYin}，阳气 +${totYang}${h.L > L0 ? `，晋升<b>${M.realmName(h.L)}</b>` : ""}。`, h.L > L0 ? "gold" : "");
    UI.toast(`出关：修为 +${U.fmt(totExp)}`);
    if (M.canBreak()) UI.toast("修为已满，可突破大境界！", "gold");
    if (M.canLayer("yin") || M.canLayer("yang")) UI.toast("九阴九阳神功可冲击下一层！", "gold");
    Quest.check();
    this.save(); UI.refresh();
    // 心魔侵扰
    if (months >= 3 && Math.random() < 0.12 * months / 12 + (M.stats().mind < 30 ? 0.1 : 0)) UI.event(Ev.get("demonwhisper").start());
  },

  /* ---------- 物品 ---------- */
  useItem(id) {
    const h = S.hero, d = M.itemDef(id), st = M.stats();
    if (!d || M.count(id) <= 0) return;
    if (d.kind === "book") {
      const sid = d.skill, sk = D.SKILLS[sid];
      if (h.skills[sid]) return UI.toast("你已掌握此功法", "red");
      if (h.learning) return UI.toast(`正在参悟《${D.SKILLS[h.learning.sid].name}》`, "red");
      if (sk.q > M.realmOf(h.L) + 2) return UI.toast("境界不足，难以参悟", "red");
      M.take(id, 1);
      h.learning = { sid, need: M.learnMonths(sid), done: 0 };
      UI.toast(`开始参悟《${sk.name}》，需 ${h.learning.need} 月`, "gold");
      this.log(`开始参悟《${sk.name}》（需 ${h.learning.need} 月，游历、闭关时自动推进）。`);
      this.save(); return;
    }
    if (d.brk) return UI.toast("突破时自动使用", "");
    const u = d.use; if (!u) return;
    if (u.tox && h.tox + u.tox > 100) return UI.toast("丹毒积累过多，服用会伤及根基！", "red");
    if (u.life) { const r = M.realmOf(h.L); if (h.lifePills[r]) return UI.toast("本境界已服用过延寿丹", "red"); h.lifePills[r] = 1; }
    if (u.wis && h.wisPills >= 5) return UI.toast("悟道丹对你已无效果", "red");
    if (u.map) { if (M.count(id) < 3) return UI.toast("需集齐三片残图", "red"); M.take(id, 3); UI.event({ title: "藏宝图", img: "ruin", text: "三片残图拼合，标注的位置就在附近山中。你循图挖掘，得到一口檀木箱。" + Ev.reward({ gear: [U.pick(["weapon", "armor", "acc"]), Ev.tier(), 40], stones: 300 * Math.pow(1.7, Ev.tier()) }), opts: [{ t: "好" }] }); this.save(); return; }
    M.take(id, 1);
    const out = [];
    if (u.heal) { h.hp = Math.min(st.maxHp, h.hp + st.maxHp * u.heal / 100); out.push("气血恢复"); }
    if (u.mana) { h.mp = st.maxMp; out.push("真气恢复"); }
    if (u.exp) { if (M.canBreak()) { out.push("修为已满，药力散去大半"); } else out.push(`修为 +${U.fmt(M.addExp(M.expNeed(h.L) * u.exp / 100 * (1 + (st.m.potion || 0) / 100)))}`); }
    if (u.yin) out.push(`阴气 +${M.addQi("yin", M.layerNeed(h.yin) * u.yin / 100)}`);
    if (u.yang) out.push(`阳气 +${M.addQi("yang", M.layerNeed(h.yang) * u.yang / 100)}`);
    if (u.life) { h.lifeBonus += u.life; out.push(`寿元 +${u.life}`); }
    if (u.wis) { h.wisBase += u.wis; h.wisPills++; out.push(`悟性 +${u.wis}`); }
    if (u.cure) { h.injury = 0; out.push("伤势痊愈"); }
    if (u.detox) { h.tox = Math.max(0, h.tox - u.detox); h.mindBase += u.mind || 0; out.push("丹毒消退"); }
    if (u.root) { const k = U.pick(Object.keys(D.ELEMENTS)); h.roots[k] = Math.min(100, h.roots[k] + u.root); out.push(`${D.ELEMENTS[k].name}灵根 +${u.root}`); }
    if (u.tox) h.tox += u.tox;
    SFX.play("pick");
    UI.toast(`服用${d.name}：${out.join("，")}`);
    Quest.check();
    this.save(); UI.refresh();
  },
  alchemy(rec, back) {
    const h = S.hero, st = M.stats();
    for (const [id, n] of Object.entries(rec.need)) if (M.count(id) < n) return;
    for (const [id, n] of Object.entries(rec.need)) M.take(id, n);
    this.advanceDays(10);
    const rate = U.clamp(55 + (h.alchemy.lv - rec.lv) * 10 + (st.m.alchemy || 0), 10, 98);
    if (Math.random() * 100 < rate) {
      const n = rec.n + (Math.random() < 0.15 ? 1 : 0);
      M.give(rec.out, n, true); SFX.play("level");
      UI.toast(`炼成 ${D.ITEMS[rec.out].name}×${n}`, "gold");
      h.alchemy.xp += 1 + rec.lv;
    } else { SFX.play("fail"); UI.toast("炸炉了……", "red"); h.alchemy.xp += 1; }
    if (h.alchemy.xp >= (h.alchemy.lv + 1) * 3) { h.alchemy.xp = 0; h.alchemy.lv++; UI.toast(`丹道提升至 Lv${h.alchemy.lv}`, "gold"); }
    this.save(); back && back();
  },

  /* ---------- 人物互动 ---------- */
  npcAct(n, act) {
    const h = S.hero, month = Math.floor(S.time / 30);
    const tier = Math.min(5, M.realmOf(n.L));
    if (act === "talk") {
      n.talkM = month;
      const v = NPC.addFavor(n, n.persona === "高傲" ? 1 : U.ri(3, 6));
      const line = U.pick(NPC.lines[n.persona] || ["……"]);
      SFX.play("ui");
      return UI.p_npc(n, `“${line}”<br><span class="muted">${Math.random() < 0.6 ? "闲谈间，" + n.name + "提起：" + NPC.rumor() : ""}</span><br><span class="st-green">好感 +${v}</span>`);
    }
    if (act === "gift") {
      const gifts = h.bag.filter(e => !e.gear && M.itemDef(e.id) && M.itemDef(e.id).kind === "gift");
      UI.open(`${UI.head("赠礼 · " + n.name)}<div class="bag-grid">${gifts.map(e => UI.itemCell(e, `data-gift="${e.id}"`)).join("")}</div>`, "");
      UI.bindClose();
      $$("[data-gift]").forEach(c => c.onclick = () => {
        const d = M.itemDef(c.dataset.gift); M.take(c.dataset.gift, 1);
        let v = d.gift * (n.persona === "贪财" ? 1.5 : n.persona === "高傲" ? 0.6 : 1);
        v = NPC.addFavor(n, Math.round(v)); SFX.play("coin"); this.save();
        UI.p_npc(n, `${n.name}收下了${d.name}。<span class="st-green">好感 +${v}</span>`);
      });
      return;
    }
    if (act === "spar") {
      UI.closeModal();
      return this.fight({ title: "切磋", spar: true, boss: true, waves: [[{ id: "npc", lv: n.L, boss: true, def: { ...NPC.duelDef(n), hp: 2.2 } }]] }, (win) => {
        const v = NPC.addFavor(n, win ? (n.persona === "好战" ? 12 : 6) : 3);
        if (win) M.addExp(M.expNeed(h.L) * 0.05 * (1 + Math.max(0, n.L - h.L)));
        UI.p_npc(n, win ? `${n.name}抱拳：“佩服！”<span class="st-green">好感 +${v}</span>` : `${n.name}收招笑道：“承让了。”<span class="st-green">好感 +${v}</span>`);
      });
    }
    if (act === "trade") {
      const rnd = U.seeded((n.id.charCodeAt(0) * 999 + month) | 0);
      const pool = ["p_hp1", "p_exp1", "h" + tier, "c" + tier, "o" + tier, "p_yin", "p_yang", "g_jade"];
      const items = [0, 1, 2].map(i => pool[Math.floor(rnd() * pool.length)]);
      if (D.SKILLS[n.skill]) items.push("book_" + n.skill);
      const disc = 1.2 - Math.max(0, n.favor) / 250;
      UI.open(`${UI.head("交易 · " + n.name)}<div class="shop">${items.map((id, i) => { const d = M.itemDef(id), pr = Math.round(d.price * disc); return `<div class="shop-row">${UI.itemCell({ id, n: 1 })}<div class="shop-info">${d.desc}</div><button class="btn small" data-nb="${id}" data-pr="${pr}" ${h.stones >= pr ? "" : "disabled"}>${U.fmt(pr)}</button></div>`; }).join("")}</div><button class="btn ghost" id="n-back">返回</button>`, "");
      UI.bindClose();
      $("#n-back").onclick = () => UI.p_npc(n);
      $$("[data-nb]").forEach(b => b.onclick = () => { const pr = +b.dataset.pr; if (h.stones < pr) return; h.stones -= pr; M.give(b.dataset.nb, 1); SFX.play("coin"); b.disabled = true; this.save(); });
      return;
    }
    if (act === "learn") {
      this.advanceDays(30);
      const v = M.addExp(M.expNeed(h.L) * 0.06 * (n.L - h.L + 1));
      const f = NPC.addFavor(n, -2);
      return UI.p_npc(n, `${n.name}指点你一月，你获益良多。修为 +${U.fmt(v)}（好感 ${f}）`);
    }
    if (act === "friend") { n.rel = n.gender !== h.gender ? "friend" : "sworn"; SFX.play("bell"); this.log(`与${n.name}${n.rel === "sworn" ? "义结金兰" : "结为知己"}。`, "gold"); this.save(); return UI.p_npc(n, n.rel === "sworn" ? "二人焚香叩首，结为异姓兄弟姐妹。" : "从此天涯海角，多了一位知己。"); }
    if (act === "lover") {
      n.rel = "lover"; S.flags.buffs = S.flags.buffs.filter(b => b.id !== "lover"); S.flags.buffs.push({ id: "lover", m: { expPct: 12, hpPct: 8, mind: 10 } });
      SFX.play("bell"); this.log(`与<b>${n.name}</b>结为道侣！（修炼 +12%，气血 +8%，道心 +10）`, "gold"); this.save();
      return UI.p_npc(n, "月下盟誓，结为道侣，从此大道同行。");
    }
    if (act === "master") {
      n.rel = "master"; S.flags.buffs.push({ id: "master", m: { wis: 8 } });
      if (D.SKILLS[n.skill]) M.give("book_" + n.skill, 1, true);
      SFX.play("bell"); this.log(`拜<b>${n.name}</b>为师！（悟性 +8，获赠《${D.SKILLS[n.skill] ? D.SKILLS[n.skill].name : ""}》）`, "gold"); this.save();
      return UI.p_npc(n, "你行三跪九叩之礼，正式拜入门下。");
    }
    if (act === "kill") {
      UI.event({ title: "动手", text: `你真要对${n.name}动手？此举必定招致恶名。`, opts: [
        { t: "动手！", f: () => Ev.fight({ title: "生死之战", boss: true, waves: [[{ id: "npc", lv: n.L, boss: true, def: NPC.duelDef(n) }]] }, () => {
          n.dead = true;
          for (const o of S.npcs) if (!o.dead && o.rel === "friend" && Math.random() < 0.3) NPC.addFavor(o, -15);
          const rw = { stones: 150 * Math.pow(1.7, tier), karma: -20, gear: [U.pick(["weapon", "armor", "acc"]), tier, 10] };
          if (D.SKILLS[n.skill] && Math.random() < 0.5) rw.items = { ["book_" + n.skill]: 1 };
          this.log(`你击杀了${n.name}。`, "red");
          return Ev.end(`${n.name}倒在血泊之中。你搜走了他的储物袋。`, rw);
        }, () => { n.rel = "enemy"; n.favor = -60; return Ev.end(`你不敌${n.name}，狼狈逃走。从此你们结下了死仇。`); }) },
        { t: "算了" }] });
    }
  },

  /* ---------- 结局 ---------- */
  ending() {
    const h = S.hero;
    h.L = D.MAX_L; h.exp = 0;
    S.flags.ended = 1;
    this.addLegacy("飞升成神");
    SFX.play("break");
    UI.flashRealm("天神");
    UI.event({ title: "终章 · 九阴九阳", img: "bg", text: `九阴九阳，阴阳归一。<br><br>${U.esc(h.name)}，${Math.floor(h.age)}岁，自落魂崖底的一具残躯，至今日肉身成神。<br><br>那些曾经轻视你、追杀你的人早已化作尘土；那些与你并肩的人，仍在人间等你归来。<br><br>天门之上，仙光万丈。你回头看了一眼这片山河——<br><br><b>此身已证大道，何处不是逍遥。</b><br><br><span class="muted">恭喜通关！你可以继续在八荒游历，或开启新的轮回（已获得传承点）。</span>`, opts: [{ t: "继续逍遥" }, { t: "轮回转世", f: () => { Store.del(SAVE_KEY); location.reload(); } }] });
    this.save();
  },
  addLegacy(reason) {
    const h = S.hero, lg = Store.get(LEGACY_KEY) || { pts: 0, lives: [] };
    const pts = M.realmOf(h.L) * 12 + h.L * 2 + S.stats.bosses * 6 + Math.floor(h.fame / 10) + h.yin + h.yang;
    lg.pts += pts; lg.lives = lg.lives || [];
    lg.lives.push({ name: h.name, realm: M.realmName(h.L), reason, age: Math.floor(h.age) });
    Store.set(LEGACY_KEY, lg);
    return pts;
  },
  gameOver(reason) {
    if (this.dead) return;
    this.dead = true;
    const h = S.hero;
    const pts = this.addLegacy(reason);
    Store.del(SAVE_KEY);
    SFX.playMusic("sad");
    UI.event({ title: "身死道消", img: "bg", text: `${U.esc(h.name)}，${reason}，享年 ${Math.floor(h.age)} 岁。<br><br>生平：${M.realmName(h.L)} · ${D.LAYER_NAMES[Math.min(h.yin, h.yang)]} · 斩妖 ${S.stats.kills} · 诛杀首领 ${S.stats.bosses}<br><br>一缕残魂入轮回。获得传承点 <b>${pts}</b>（下一世可额外重抽灵根与气运、增加初始灵石）。`, opts: [{ t: "入轮回", f: () => { location.reload(); } }] });
  },
};

addEventListener("load", () => Game.init());
