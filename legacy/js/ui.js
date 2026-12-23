/* ===== 九阴九阳 · 八荒问道 —— 界面 ===== */
"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const UI = {
  fontBrush: '"Ma Shan Zheng","STXingkai","华文行楷","KaiTi","楷体",serif',
  fontSerif: '"Noto Serif SC","Songti SC","STSong","SimSun","宋体",serif',
  modalStack: 0,
  evToken: null,

  /* ---------- 通用 ---------- */
  toast(msg, type = "") {
    const box = $("#toasts");
    const el = document.createElement("div");
    el.className = "toast " + type; el.innerHTML = msg;
    box.appendChild(el);
    setTimeout(() => el.classList.add("out"), 2600);
    setTimeout(() => el.remove(), 3200);
    while (box.children.length > 4) box.firstChild.remove();
  },
  open(html, cls = "") {
    const m = $("#modal");
    m.className = "modal " + cls;
    $("#modal-body").innerHTML = html;
    $("#modal-wrap").classList.remove("hidden");
    this.token = {};
    return this.token;
  },
  closeModal() {
    $("#modal-wrap").classList.add("hidden");
    $("#modal-body").innerHTML = "";
    this.token = null;
    this.onClose && this.onClose(); this.onClose = null;
  },
  isOpen() { return !$("#modal-wrap").classList.contains("hidden"); },
  q(it) { return D.QUALITY[it.q] || D.QUALITY[0]; },
  bar(v, max, cls, label) {
    const p = U.clamp(max ? v / max * 100 : 0, 0, 100);
    return `<div class="bar ${cls}"><i style="width:${p}%"></i><span>${label || ""}</span></div>`;
  },

  /* ---------- 战斗界面 ---------- */
  showBattle(on) {
    $("#battle-ui").classList.toggle("hidden", !on);
    $("#hud").classList.toggle("hidden", on);
    $("#touch").classList.toggle("hidden", !(on && Game.isTouch));
    if (on && Game.isTouch) this.buildTouch();
  },
  buildTouch() {
    const box = $("#touch-btns");
    const slots = Battle.skillSlots();
    box.innerHTML = slots.filter(s => s.act !== "potmp" && (s.icon && s.name !== "—" || ["atk", "dash", "pot"].includes(s.act))).map(s => `<button class="tb tb-${s.act}" data-act="${s.act}"><b>${s.icon || "·"}</b><em></em><small>${s.name.slice(0, 4)}</small></button>`).join("");
  },
  updateTouch() {
    if (!Game.isTouch || !Battle.on) return;
    const slots = Battle.skillSlots();
    for (const s of slots) {
      const b = $(`.tb-${s.act}`); if (!b) continue;
      const cd = U.clamp(s.cd || 0, 0, 1);
      b.style.setProperty("--cd", (cd * 360) + "deg");
      b.classList.toggle("ready", !!s.ready);
      const em = b.querySelector("em");
      if (em) em.textContent = s.charges != null ? "×" + s.charges : s.count != null ? s.count : "";
    }
  },

  /* ---------- 主界面刷新 ---------- */
  refresh() {
    if (!S || Game.scene !== "world") return;
    const h = S.hero, st = M.stats();
    $("#hud-name").textContent = h.name;
    $("#hud-realm").textContent = M.realmName(h.L);
    $("#hud-layer").textContent = D.LAYER_NAMES[Math.min(h.yin, h.yang)] + (h.yin !== h.yang ? `（阴${h.yin}·阳${h.yang}）` : "");
    $("#hud-date").textContent = M.monthStr();
    const age = Math.floor(h.age), life = st.life;
    const ageEl = $("#hud-age");
    ageEl.textContent = life > 9000 ? `${age} 岁 · 不朽` : `${age} / ${life} 岁`;
    ageEl.classList.toggle("warn", life - h.age < 5);
    $("#hud-stones").textContent = U.fmt(h.stones);
    const r = D.REGIONS[World.regionAt(S.world.x, S.world.y)];
    $("#hud-region").textContent = r.name;
    $("#hud-portrait").src = h.gender === "f" ? "assets/portrait_female.png" : "assets/portrait_male.png";
    const need = M.expNeed(h.L);
    $("#hud-bars").innerHTML =
      this.bar(h.hp, st.maxHp, "hp", `气血 ${Math.ceil(h.hp)}/${st.maxHp}`) +
      this.bar(h.exp, need, "exp", h.L >= D.MAX_L ? "修为圆满" : `修为 ${U.fmt(h.exp)}/${U.fmt(need)}`) +
      this.bar(h.yinQi, M.layerNeed(h.yin), "yin", `阴气 ${U.fmt(h.yinQi)}/${U.fmt(M.layerNeed(h.yin))}`) +
      this.bar(h.yangQi, M.layerNeed(h.yang), "yang", `阳气 ${U.fmt(h.yangQi)}/${U.fmt(M.layerNeed(h.yang))}`);
    const status = [];
    if (h.injury > 0) status.push(`<span class="st-red">负伤 ${h.injury}月</span>`);
    if (h.tox > 0) status.push(`<span class="${h.tox >= 80 ? "st-red" : ""}">丹毒 ${Math.round(h.tox)}</span>`);
    if (Math.abs(h.yin - h.yang) >= 2) status.push(`<span class="st-red">阴阳失衡</span>`);
    else if (h.yin === h.yang && h.yin) status.push(`<span class="st-green">阴阳调和</span>`);
    $("#hud-status").innerHTML = status.join(" · ");
    const bb = $("#btn-break");
    bb.classList.toggle("hidden", !M.canBreak() && !M.canLayer("yin") && !M.canLayer("yang"));
    bb.textContent = M.canBreak() ? `⚡ 突破 ${D.REALMS[M.realmOf(h.L) + 1].name}` : "☯ 神功可冲关";
    // 主线
    const q = Quest.cur();
    $("#quest-box").innerHTML = q ? `<div class="q-ch">第 ${S.quest.main + 1} 章</div><h4>${q.t}</h4><p>${q.d}</p>${q.poi ? `<button class="link" data-act="goto-quest">◎ 前往 ${D.POIS.find(p => p.id === q.poi).name}</button>` : ""}` : `<h4>大道已成</h4><p>九阴九阳，肉身成神。天下之大，任你逍遥。</p>`;
    $("#save-dot").textContent = Store.ok ? "● 已存档" : "● 无法存档";
    $("#save-dot").classList.toggle("bad", !Store.ok);
  },
  renderLog() {
    const box = $("#log-box");
    if (!box || !S) return;
    box.innerHTML = S.log.slice(-40).reverse().map(l => `<div class="log ${l.c || ""}"><em>${l.d}</em>${l.t}</div>`).join("");
  },
  flashRealm(name) {
    const el = $("#realm-flash");
    el.innerHTML = `<span>${name}</span>`;
    el.classList.remove("hidden", "go"); void el.offsetWidth; el.classList.add("go");
    setTimeout(() => el.classList.add("hidden"), 2600);
  },

  /* ---------- 事件弹窗 ---------- */
  event(node) {
    if (!node) return;
    const img = node.img ? (D.EVENT_IMG[node.img] || node.img) : null;
    const tok = this.open(`
      ${img ? `<div class="ev-img" style="background-image:url('${img}')"></div>` : ""}
      <div class="ev-body">
        ${node.title ? `<h2 class="ev-title">${node.title}</h2>` : ""}
        <div class="ev-text">${node.text || ""}</div>
        <div class="ev-opts">${(node.opts || [{ t: "离开" }]).map((o, i) => {
          const ok = !o.cond || o.cond();
          return `<button class="ev-opt" data-i="${i}" ${ok ? "" : "disabled"}>${o.t}</button>`;
        }).join("")}</div>
      </div>`, "event");
    this.curNode = node;
    $$(".ev-opt").forEach(b => b.onclick = () => this.runOpt(node.opts ? node.opts[+b.dataset.i] : null, tok));
  },
  runOpt(o, tok) {
    SFX.play("ui");
    if (!o || !o.f) { this.closeModal(); Game.save(); UI.refresh(); return; }
    const r = o.f();
    if (r && r.fight) {
      this.closeModal();
      Game.fight(r.fight, (win) => {
        const nx = win ? (r.onWin && r.onWin()) : (r.onLose ? r.onLose() : null);
        Quest.check();
        if (nx) UI.event(nx);
        Game.save();
      });
      return;
    }
    if (r) { this.event(r); Game.save(); return; }
    if (this.token === tok) this.closeModal();
    Game.save(); UI.refresh();
  },

  /* ---------- 物品展示 ---------- */
  itemCell(entry, extra = "") {
    if (entry.gear) {
      const it = entry.gear, q = this.q(it);
      return `<div class="cell q${it.q}" ${extra} title="${it.name}"><b style="color:${q.color}">${M.gearIcon(it)}</b><span>${it.name}${it.plus ? " +" + it.plus : ""}</span></div>`;
    }
    const d = M.itemDef(entry.id); if (!d) return "";
    const icon = { pill: "丹", herb: "草", core: "丹", ore: "矿", mat: "宝", gift: "礼", book: "卷" }[d.kind] || "物";
    return `<div class="cell q${d.q}" ${extra} title="${d.name}"><b style="color:${D.QUALITY[d.q].color}">${icon}</b><span>${d.name}</span>${entry.n > 1 ? `<i>${entry.n}</i>` : ""}</div>`;
  },
  gearDetail(it, cmp) {
    const q = this.q(it);
    let html = `<h3 style="color:${q.color}">${it.name}${it.plus ? " +" + it.plus : ""}</h3><div class="muted">${q.name} · ${it.gear === "weapon" ? D.WEAPONS[it.wt].name + "类兵器" : it.gear === "armor" ? "护甲" : "饰品"} · ${D.REALMS[it.tier].name}阶</div><ul class="stat-list">`;
    html += M.gearDesc(it).map(s => `<li>${s}</li>`).join("");
    html += "</ul>";
    if (cmp && cmp !== it) html += `<div class="muted small">当前装备：${cmp.name}${cmp.plus ? " +" + cmp.plus : ""}（${M.gearDesc(cmp).slice(0, 2).join("，")}）</div>`;
    return html;
  },

  /* ---------- 面板 ---------- */
  panel(name, arg) {
    SFX.play("open");
    this["p_" + name](arg);
  },
  tabs(list, cur, act) {
    return `<div class="tabs">${list.map(([k, n]) => `<button class="tab ${k === cur ? "on" : ""}" data-${act}="${k}">${n}</button>`).join("")}</div>`;
  },
  head(title, sub = "") { return `<div class="p-head"><h2>${title}</h2><span>${sub}</span><button class="x" data-close>×</button></div>`; },
  bindClose() { $$("[data-close]").forEach(b => b.onclick = () => { this.closeModal(); UI.refresh(); }); },

  /* 人物 */
  p_char() {
    const h = S.hero, st = M.stats();
    const traits = h.traits.map(id => D.TRAITS.find(t => t.id === id)).filter(Boolean);
    const roots = Object.entries(D.ELEMENTS).map(([k, e]) => `<div class="root"><span style="color:${e.color}">${e.name}</span>${this.bar(h.roots[k], 100, "root", h.roots[k])}</div>`).join("");
    const row = (a, b) => `<div class="kv"><span>${a}</span><b>${b}</b></div>`;
    this.open(`${this.head("人物 · " + U.esc(h.name), M.realmName(h.L))}
      <div class="char-grid">
        <div class="char-left">
          <img class="char-portrait" src="${h.gender === "f" ? "assets/portrait_female.png" : "assets/portrait_male.png"}" alt="">
          <div class="char-realm">${M.realmName(h.L)}</div>
          <div class="muted center">${D.LAYER_NAMES[Math.min(h.yin, h.yang)]} · 阴${h.yin} 阳${h.yang}${h.coreQ ? ` · ${CN_NUM[h.coreQ]}品金丹` : ""}</div>
          <div class="muted center">${h.sect ? D.SECTS[h.sect.id].name + " · " + D.SECT_RANKS[h.sect.rank].name : "散修"}</div>
        </div>
        <div class="char-right">
          <h4>属性</h4>
          <div class="kv-grid">
            ${row("气血", st.maxHp)}${row("真气", st.maxMp)}${row("攻击", st.atk)}${row("防御", st.def)}
            ${row("身法", st.spd)}${row("暴击", st.crit + "%")}${row("暴伤", st.critDmg + "%")}${row("吸血", st.lifesteal + "%")}
            ${row("悟性", st.wis)}${row("气运", st.luck)}${row("道心", st.mind)}${row("减伤", st.dmgRed + "%")}
            ${row("年龄", Math.floor(h.age) + " 岁")}${row("寿元", st.life + " 年")}${row("声望", h.fame)}${row("善恶", h.karma >= 0 ? "善 " + h.karma : "恶 " + -h.karma)}
            ${row("丹毒", Math.round(h.tox))}${row("伤势", h.injury ? h.injury + " 月" : "无")}${row("丹道", "Lv " + h.alchemy.lv)}${row("器道", "Lv " + h.forge.lv)}
          </div>
          <h4>灵根</h4><div class="roots">${roots}</div>
          <h4>先天气运</h4>
          <div class="traits">${traits.map(t => `<div class="trait r${t.r}" style="border-color:${D.TRAIT_RCOLOR[t.r]}"><b style="color:${D.TRAIT_RCOLOR[t.r]}">${t.name}</b><span>${t.desc}</span></div>`).join("")}</div>
        </div>
      </div>`, "wide");
    this.bindClose();
  },

  /* 行囊 */
  bagTab: "all", bagSel: null,
  p_bag(opts = {}) {
    const h = S.hero;
    const tab = this.bagTab;
    const kindOf = e => e.gear ? "gear" : (M.itemDef(e.id) || {}).kind;
    const filt = { all: () => true, gear: e => e.gear, pill: e => kindOf(e) === "pill", mat: e => ["herb", "core", "ore", "mat", "gift"].includes(kindOf(e)), book: e => kindOf(e) === "book" };
    const list = h.bag.map((e, i) => ({ e, i })).filter(x => filt[tab](x.e));
    const eq = ["weapon", "armor", "acc"].map(s => {
      const it = h.equip[s];
      return `<div class="eq-slot" data-eq="${s}">${it ? `<b style="color:${this.q(it).color}">${M.gearIcon(it)}</b><span>${it.name}${it.plus ? " +" + it.plus : ""}</span>` : `<em>${{ weapon: "兵器", armor: "护甲", acc: "饰品" }[s]}</em>`}</div>`;
    }).join("");
    this.open(`${this.head("行囊", `灵石 ${U.fmt(h.stones)}`)}
      <div class="eq-row">${eq}</div>
      ${this.tabs([["all", "全部"], ["gear", "装备"], ["pill", "丹药"], ["mat", "材料"], ["book", "秘籍"]], tab, "bagtab")}
      <div class="bag-grid">${list.map(x => this.itemCell(x.e, `data-idx="${x.i}"`)).join("") || '<div class="empty">空空如也</div>'}</div>
      <div class="bag-detail" id="bag-detail"><div class="muted">选择物品查看详情</div></div>`, "wide");
    this.bindClose();
    $$("[data-bagtab]").forEach(b => b.onclick = () => { this.bagTab = b.dataset.bagtab; this.p_bag(opts); });
    $$(".bag-grid .cell").forEach(c => c.onclick = () => { $$(".bag-grid .cell").forEach(x => x.classList.remove("sel")); c.classList.add("sel"); this.bagDetail(+c.dataset.idx, opts); });
    $$(".eq-slot").forEach(c => c.onclick = () => this.eqDetail(c.dataset.eq));
  },
  eqDetail(slot) {
    const it = S.hero.equip[slot];
    const box = $("#bag-detail");
    if (!it) { box.innerHTML = '<div class="muted">未装备</div>'; return; }
    box.innerHTML = this.gearDetail(it) + `<div class="btns"><button class="btn" id="b-unequip">卸下</button></div>`;
    $("#b-unequip").onclick = () => { S.hero.bag.push({ gear: it, n: 1, id: "gear_" + it.uid }); S.hero.equip[slot] = null; this.p_bag(); Game.save(); };
  },
  bagDetail(idx, opts) {
    const h = S.hero, e = h.bag[idx], box = $("#bag-detail");
    if (!e) return;
    const inCity = Game.inCity();
    if (e.gear) {
      const it = e.gear, cur = h.equip[it.gear];
      const price = Math.round(M.equipPrice(it) * 0.4);
      box.innerHTML = this.gearDetail(it, cur) + `<div class="btns"><button class="btn primary" id="b-equip">装备</button>${inCity ? `<button class="btn" id="b-sell">出售 ${U.fmt(price)}</button>` : ""}<button class="btn ghost" id="b-drop">丢弃</button></div>`;
      $("#b-equip").onclick = () => { h.bag.splice(idx, 1); if (cur) h.bag.push({ gear: cur, n: 1, id: "gear_" + cur.uid }); h.equip[it.gear] = it; SFX.play("pick"); M.fullHealKeepRatio && M.fullHealKeepRatio(); this.p_bag(); Game.save(); };
      if (inCity) $("#b-sell").onclick = () => { h.bag.splice(idx, 1); h.stones += price; SFX.play("coin"); this.p_bag(); Game.save(); };
      $("#b-drop").onclick = () => { h.bag.splice(idx, 1); this.p_bag(); Game.save(); };
      return;
    }
    const d = M.itemDef(e.id), price = Math.round(d.price * 0.4);
    const usable = d.kind === "pill" && d.use || d.kind === "mat" && d.use || d.kind === "book";
    box.innerHTML = `<h3 style="color:${D.QUALITY[d.q].color}">${d.name}</h3><div class="muted">${D.QUALITY[d.q].name} · 持有 ${e.n}</div><p>${d.desc}</p>
      <div class="btns">${usable ? `<button class="btn primary" id="b-use">${d.kind === "book" ? "研读" : "使用"}</button>` : ""}${inCity ? `<button class="btn" id="b-sell">出售 ${U.fmt(price)}</button>${e.n > 1 ? `<button class="btn" id="b-sellall">全部出售</button>` : ""}` : ""}</div>`;
    if (usable) $("#b-use").onclick = () => { Game.useItem(e.id); if (this.isOpen()) this.p_bag(); };
    if (inCity) {
      $("#b-sell").onclick = () => { M.take(e.id, 1); h.stones += price; SFX.play("coin"); this.p_bag(); Game.save(); };
      if (e.n > 1) $("#b-sellall").onclick = () => { const n = e.n; M.take(e.id, n); h.stones += price * n; SFX.play("coin"); this.p_bag(); Game.save(); };
    }
  },

  /* 功法 */
  p_skills() {
    const h = S.hero;
    const typeName = { wuji: "武技", lingji: "灵技", shenfa: "身法", jueji: "绝技", xinfa: "心法", shentong: "神通" };
    const slotRow = (label, type, idx) => {
      const sid = idx != null ? h.slots[type][idx] : h.slots[type];
      const sk = sid ? D.SKILLS[sid] : null;
      let warn = "";
      if (sk && type === "wuji" && sk.wt !== M.weaponType()) warn = `<em class="st-red">兵器不符</em>`;
      if (sk && type === "jueji" && sk.wt !== "any" && sk.wt !== M.weaponType()) warn = `<em class="st-red">兵器不符</em>`;
      return `<div class="sk-slot" data-slot="${type}" data-idx="${idx != null ? idx : ""}"><small>${label}</small><b style="color:${sk ? D.QUALITY[sk.q].color : "#999"}">${sk ? sk.name : type === "wuji" ? M.wujiMoves().sk.name : "空"}</b>${sk ? `<span>${M.masteryName(sid)}</span>` : ""}${warn}</div>`;
    };
    const learned = Object.keys(h.skills).filter(k => D.SKILLS[k]);
    const groups = ["wuji", "lingji", "shenfa", "jueji", "xinfa", "shentong"].map(t => {
      const ls = learned.filter(k => D.SKILLS[k].type === t);
      if (!ls.length) return "";
      return `<h4>${typeName[t]}</h4><div class="sk-list">${ls.map(k => {
        const sk = D.SKILLS[k], lv = M.masteryLv(k), x = h.mastery[k] || 0, nx = [80, 250, 600, 1000][lv];
        return `<div class="sk-item" data-sk="${k}"><b style="color:${D.QUALITY[sk.q].color}">${sk.name}</b>${sk.el ? `<i style="color:${D.ELEMENTS[sk.el].color}">${D.ELEMENTS[sk.el].name}</i>` : ""}${sk.wt && sk.wt !== "any" ? `<i>${D.WEAPONS[sk.wt].name}</i>` : ""}<span>${M.masteryName(k)} ${lv < 3 ? Math.floor(x) + "/" + nx : ""}</span><p>${sk.desc}</p></div>`;
      }).join("")}</div>`;
    }).join("");
    const lrn = h.learning ? `<div class="learning">正在参悟《${D.SKILLS[h.learning.sid].name}》：${h.learning.done}/${h.learning.need} 月 <button class="btn small" id="b-study">闭关参悟一月</button></div>` : "";
    this.open(`${this.head("功法", "点击功法装配，点击槽位卸下")}
      <div class="sk-slots">
        ${slotRow("武技 · 左键", "wuji")}${slotRow("灵技① · 右键", "lingji", 0)}${slotRow("灵技② · F", "lingji", 1)}${slotRow("身法 · 空格", "shenfa")}
        ${slotRow("神通① · E", "shentong", 0)}${slotRow("神通② · R", "shentong", 1)}${slotRow("绝技 · Q", "jueji")}${slotRow("心法 · 被动", "xinfa")}
      </div>${lrn}
      <div class="sk-groups">${groups}</div>`, "wide");
    this.bindClose();
    if (h.learning) $("#b-study").onclick = () => { this.closeModal(); Game.cultivate(1, {}, true); };
    $$(".sk-slot").forEach(s => s.onclick = () => {
      const t = s.dataset.slot, i = s.dataset.idx;
      if (i !== "") h.slots[t][+i] = null; else if (t !== "xinfa") h.slots[t] = null;
      this.p_skills(); Game.save();
    });
    $$(".sk-item").forEach(s => s.onclick = () => {
      const k = s.dataset.sk, sk = D.SKILLS[k], sl = h.slots;
      if (sk.type === "lingji" || sk.type === "shentong") {
        const arr = sl[sk.type];
        if (arr.includes(k)) arr[arr.indexOf(k)] = null;
        else if (!arr[0]) arr[0] = k; else if (!arr[1]) arr[1] = k; else { arr[1] = arr[0]; arr[0] = k; }
      } else sl[sk.type] = sl[sk.type] === k && sk.type !== "xinfa" ? null : k;
      SFX.play("ui"); this.p_skills(); Game.save();
    });
  },

  /* 九阴九阳 */
  p_yinyang() {
    const h = S.hero, cap = M.layerCap();
    const nY = M.layerNeed(h.yin), nG = M.layerNeed(h.yang), diff = Math.abs(h.yin - h.yang);
    const bal = diff >= 2 ? `<span class="st-red">阴阳失衡：全伤害 -${(diff - 1) * 8}%，道心 -${(diff - 1) * 8}，突破时可能走火入魔</span>` : h.yin === h.yang && h.yin ? `<span class="st-green">阴阳调和：全伤害 +${h.yin * 3}%，减伤 +${h.yin}%</span>` : `<span class="muted">阴阳略有偏差（差一层以内无惩罚）</span>`;
    const sts = ["st_qiankun", "st_jiuyang", "st_jiuyin", "st_sanying", "st_guiyi", "st_wangu", "st_xueyi"].map(k => `<div class="st-item ${h.skills[k] ? "on" : ""}"><b>${D.SKILLS[k].name}</b><span>${h.skills[k] ? "已领悟" : D.SKILLS[k].src}</span></div>`).join("");
    this.open(`${this.head("九阴九阳神功", D.LAYER_NAMES[Math.min(h.yin, h.yang)])}
      <div class="yy-wrap">
        <div class="yy-side yin"><h3>阴篇 · 第${CN_NUM[h.yin] || h.yin}层</h3>${this.bar(h.yinQi, nY, "yin", `${U.fmt(h.yinQi)} / ${U.fmt(nY)}`)}<p>每层：防御 +6%，气血 +5%，冰伤 +5%，攻击 3% 几率附带寒气</p><button class="btn ${M.canLayer("yin") ? "primary" : ""}" id="b-yin" ${M.canLayer("yin") ? "" : "disabled"}>${h.yin >= cap ? `境界所限（上限${cap}层）` : "冲击下一层"}</button></div>
        <div class="yy-taiji"><canvas id="yy-cv" width="220" height="220"></canvas></div>
        <div class="yy-side yang"><h3>阳篇 · 第${CN_NUM[h.yang] || h.yang}层</h3>${this.bar(h.yangQi, nG, "yang", `${U.fmt(h.yangQi)} / ${U.fmt(nG)}`)}<p>每层：攻击 +6%，火伤 +5%，攻击 3% 几率附带灼烧</p><button class="btn ${M.canLayer("yang") ? "primary" : ""}" id="b-yang" ${M.canLayer("yang") ? "" : "disabled"}>${h.yang >= cap ? `境界所限（上限${cap}层）` : "冲击下一层"}</button></div>
      </div>
      <div class="yy-bal">${bal}</div>
      <p class="muted small">阴气来源：闭关、玄冰洞等至阴之地、冰属性妖兽、阴元丹、千年寒冰。阳气来源：闭关、地心火脉等至阳之地、火属性妖兽、阳元丹、地心火莲。当前境界「${D.REALMS[M.realmOf(h.L)].name}」最多修至第${cap}层。</p>
      <h4>神通</h4><div class="st-grid">${sts}</div>`, "wide");
    this.bindClose();
    const cv = $("#yy-cv"), g = cv.getContext("2d");
    let tt = 0;
    const draw = () => { if (!document.body.contains(cv)) return; tt += 0.016; g.clearRect(0, 0, 220, 220); Battle.drawTaiji(g, 110, 110, 90 + Math.sin(tt * 2) * 3, 1, tt * 0.4); requestAnimationFrame(draw); };
    draw();
    const up = (k) => {
      if (!M.canLayer(k)) return;
      if (k === "yin") { h.yinQi -= M.layerNeed(h.yin); h.yin++; } else { h.yangQi -= M.layerNeed(h.yang); h.yang++; }
      SFX.play("break");
      Game.log(`九阴九阳神功${k === "yin" ? "阴" : "阳"}篇突破至第${CN_NUM[k === "yin" ? h.yin : h.yang]}层！`, "gold");
      UI.flashRealm(k === "yin" ? `阴篇${CN_NUM[h.yin]}层` : `阳篇${CN_NUM[h.yang]}层`);
      M.checkShentong(); Quest.check(); Game.save(); this.p_yinyang();
    };
    $("#b-yin").onclick = () => up("yin"); $("#b-yang").onclick = () => up("yang");
  },

  /* 人脉 */
  p_people() {
    const known = S.npcs.filter(n => n.rel !== "none" || n.favor !== 0).sort((a, b) => b.favor - a.favor);
    const near = S.npcs.filter(n => !n.dead && Math.abs(n.x - S.world.x) <= 3 && Math.abs(n.y - S.world.y) <= 3);
    const row = n => { const r = NPC.relInfo(n); return `<div class="npc-row ${n.dead ? "dead" : ""}" data-npc="${n.id}"><b style="color:${r.color}">${n.name}</b><span>${n.title || D.REGIONS[n.r].short}</span><span>${M.realmName(n.L)}</span><span style="color:${r.color}">${r.name} ${n.favor}</span>${n.dead ? "<em>已故</em>" : ""}</div>`; };
    this.open(`${this.head("人脉", "")}
      <h4>附近的人</h4>${near.map(row).join("") || '<div class="muted">附近无人</div>'}
      <h4>相识之人</h4>${known.map(row).join("") || '<div class="muted">你在这世上还没有什么熟人。在地图上点击人物可与之交谈。</div>'}`, "");
    this.bindClose();
    $$("[data-npc]").forEach(r => r.onclick = () => { const n = S.npcs.find(x => x.id === r.dataset.npc); if (n && !n.dead) this.p_npc(n); });
  },
  p_npc(n, msg = "") {
    const h = S.hero, r = NPC.relInfo(n);
    const near = Math.abs(n.x - S.world.x) <= 2 && Math.abs(n.y - S.world.y) <= 2;
    const month = Math.floor(S.time / 30);
    const gifts = h.bag.filter(e => !e.gear && M.itemDef(e.id) && M.itemDef(e.id).kind === "gift");
    const canSworn = n.favor >= 60 && ["known", "friend"].includes(n.rel);
    const canLover = n.favor >= 85 && n.gender !== h.gender && ["friend", "known"].includes(n.rel) && !S.npcs.some(x => x.rel === "lover");
    const canMaster = n.favor >= 60 && n.L >= h.L + 3 && !S.npcs.some(x => x.rel === "master") && n.rel !== "lover";
    const acts = near ? [
      ["talk", "交谈", n.talkM !== month],
      ["gift", "赠礼", gifts.length > 0],
      ["spar", "切磋", true],
      ["trade", "交易", true],
      ["learn", "请教（一月）", n.favor >= 30 && n.L > h.L],
      ["friend", n.gender !== h.gender ? "结为知己" : "义结金兰", canSworn],
      ["lover", "结为道侣", canLover],
      ["master", "拜师", canMaster],
      ["kill", "动手夺宝", true],
    ] : [];
    this.open(`${this.head(n.name, n.title || "")}
      <div class="npc-card">
        <img src="${n.gender === "f" ? "assets/portrait_female.png" : "assets/portrait_male.png"}" style="filter:${n.tint ? "sepia(.4) hue-rotate(" + (n.name.charCodeAt(0) % 360) + "deg)" : "none"}">
        <div>
          <div class="kv"><span>境界</span><b>${M.realmName(n.L)}</b></div>
          <div class="kv"><span>年龄</span><b>${Math.floor(n.age)}</b></div>
          <div class="kv"><span>性情</span><b>${n.persona}</b></div>
          <div class="kv"><span>所长</span><b>${D.WEAPONS[n.wt].name}法 · ${D.SKILLS[n.skill] ? D.SKILLS[n.skill].name : "—"}</b></div>
          <div class="kv"><span>关系</span><b style="color:${r.color}">${r.name}</b></div>
          ${this.bar(n.favor + 100, 200, "favor", `好感 ${n.favor}`)}
        </div>
      </div>
      ${msg ? `<div class="npc-say">${msg}</div>` : ""}
      ${near ? "" : '<div class="muted">对方不在附近，无法互动。</div>'}
      <div class="btns wrap">${acts.map(([k, t, ok]) => `<button class="btn" data-na="${k}" ${ok ? "" : "disabled"}>${t}</button>`).join("")}</div>`, "");
    this.bindClose();
    $$("[data-na]").forEach(b => b.onclick = () => Game.npcAct(n, b.dataset.na));
  },

  /* 任务 */
  p_quest() {
    const q = Quest.cur();
    const bs = S.quest.bounties.filter(b => b.taken);
    const st = S.quest.sectTask;
    this.open(`${this.head("任务", "")}
      <h4>主线</h4>${q ? `<div class="quest main"><b>第${S.quest.main + 1}章 · ${q.t}</b><p>${q.d}</p></div>` : '<div class="muted">主线已完成</div>'}
      <div class="muted small">${Quest.MAIN.slice(0, S.quest.main).map((x, i) => `✓ ${i + 1}. ${x.t}`).join("　")}</div>
      <h4>悬赏</h4>${bs.map(b => `<div class="quest">${b.kind === "kill" ? `讨伐 ${D.ENEMIES[b.foe].name} ${b.got}/${b.n}（${D.REGIONS[b.r].short}）` : `收集 ${M.itemDef(b.item).name} ${M.count(b.item)}/${b.n}`} · 赏金 ${U.fmt(b.reward)} <span class="muted">在${D.POIS.find(p => p.id === b.city).name}交付</span></div>`).join("") || '<div class="muted">未接悬赏。各地城镇的悬赏榜可接取。</div>'}
      <h4>宗门任务</h4>${st ? `<div class="quest">${st.desc} ${st.kind === "kill" ? `${st.got}/${st.n}` : `${M.count(st.item)}/${st.n}`} · 贡献 ${st.reward}</div>` : '<div class="muted">无</div>'}`, "");
    this.bindClose();
  },

  /* 系统 */
  p_system() {
    const v = SFX.vol;
    this.open(`${this.head("系统", "九阴九阳 · 八荒问道 v2.0")}
      <h4>声音</h4>
      <label class="range">总音量 <input type="range" min="0" max="1" step="0.05" value="${v.master}" data-vol="master"></label>
      <label class="range">音效 <input type="range" min="0" max="1" step="0.05" value="${v.sfx}" data-vol="sfx"></label>
      <label class="range">音乐 <input type="range" min="0" max="1" step="0.05" value="${v.music}" data-vol="music"></label>
      <h4>存档</h4>
      <div class="btns wrap"><button class="btn" id="b-save">立即存档</button><button class="btn" id="b-export">导出存档</button><button class="btn" id="b-import">导入存档</button><button class="btn ghost" id="b-title">返回标题</button></div>
      <textarea id="save-text" class="hidden" rows="4" placeholder="粘贴存档文本后点击“确认导入”"></textarea>
      <div class="btns"><button class="btn hidden" id="b-import-ok">确认导入</button></div>
      <h4>操作说明</h4>
      <div class="help">
        <p><b>大地图</b>：点击地面移动；点击城镇、宗门、秘境、人物、妖兽、奇遇进行交互；拖动平移，滚轮缩放。快捷键：C 人物 · B 行囊 · K 功法 · Y 神功 · N 人脉 · J 任务 · 空格 闭关。</p>
        <p><b>战斗</b>：WASD 移动 · 鼠标左键/J 武技连招 · 空格/Shift/K 闪避（无敌） · 右键/U 灵技① · F/I 灵技② · E/O 神通① · R/P 神通② · Q/L 绝技（战意满） · 1/H 回春丹 · 2 回气丹 · Esc 暂停。</p>
        <p><b>成长</b>：小境界修为满自动提升；大境界需突破丹药与试炼。九阴九阳神功的阴阳两篇需分别冲关，保持平衡可获得加成，失衡则会降低实力并可能在突破时走火入魔。寿元耗尽则身死道消。</p>
      </div>`, "");
    this.bindClose();
    $$("[data-vol]").forEach(r => r.oninput = () => { SFX.vol[r.dataset.vol] = +r.value; SFX.applyVol(); Store.set(SETTINGS_KEY, { vol: SFX.vol }); });
    $("#b-save").onclick = () => { Game.save(); this.toast("已存档"); };
    $("#b-export").onclick = () => { const t = $("#save-text"); t.classList.remove("hidden"); t.value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); t.select(); try { navigator.clipboard.writeText(t.value); this.toast("存档已复制到剪贴板"); } catch (e) { /* ignore */ } };
    $("#b-import").onclick = () => { $("#save-text").classList.remove("hidden"); $("#save-text").value = ""; $("#b-import-ok").classList.remove("hidden"); };
    $("#b-import-ok").onclick = () => {
      try { const d = JSON.parse(decodeURIComponent(escape(atob($("#save-text").value.trim())))); if (!d.hero || !d.world) throw 0; Store.set(SAVE_KEY, d); location.reload(); }
      catch (e) { this.toast("存档无效", "red"); }
    };
    $("#b-title").onclick = () => { Game.save(); location.reload(); };
  },

  /* ---------- 地点面板 ---------- */
  poiPanel(p, tab) {
    if (p.type === "city") return this.p_city(p, tab);
    if (p.type === "sect") return this.p_sect(p, tab);
    const st = S.world.poi[p.id] || {};
    const h = S.hero;
    let body = `<p>${p.desc}</p>`, btns = [];
    if (p.type === "lair" || p.type === "realm" || p.type === "boss") {
      const foes = (p.foes || []).map(f => D.ENEMIES[f].name).filter((x, i, a) => a.indexOf(x) === i).join("、");
      body += `<div class="kv"><span>推荐境界</span><b>${M.realmName(p.lv)}</b></div><div class="kv"><span>妖物</span><b>${foes}${p.boss ? "、" + D.BOSSES[p.boss].name : ""}</b></div>`;
      if (p.lv > h.L + 1) body += `<div class="st-red">此地凶险，远超你的境界！</div>`;
      if (p.type === "boss") {
        if (st.cleared) body += `<div class="st-green">首领已被你斩杀。仍可进入清剿残余妖物。</div>`;
        btns.push(["fight", st.cleared ? "清剿残余" : `挑战 ${D.BOSSES[p.boss].name}`]);
      } else if (p.type === "realm") {
        if (st.cd > S.time) body += `<div class="muted">秘境已关闭，${Math.ceil((st.cd - S.time) / 30)} 月后重开。</div>`;
        else btns.push(["fight", "进入秘境（四波 + 守关精英）"]);
      } else {
        if (st.cd > S.time) body += `<div class="muted">妖物已被清剿，${Math.ceil((st.cd - S.time) / 30)} 月后重新聚集。</div>`;
        else btns.push(["fight", p.boss && !st.bossDone ? `攻打（${D.BOSSES[p.boss].name}坐镇）` : "进入历练"]);
      }
    }
    if (p.cultivate) { body += `<div class="st-green">宝地：在此闭关${p.cultivate.yin ? "阴气×" + p.cultivate.yin : ""}${p.cultivate.yang ? "阳气×" + p.cultivate.yang : ""}${p.cultivate.exp ? " 修为×" + p.cultivate.exp : ""}</div>`; btns.push(["cult", "在此闭关"]); }
    this.open(`${this.head(p.name, D.REGIONS[p.r].name)}${body}<div class="btns wrap">${btns.map(([k, t]) => `<button class="btn primary" data-pa="${k}">${t}</button>`).join("")}<button class="btn ghost" data-close>离开</button></div>`, "");
    this.bindClose();
    $$("[data-pa]").forEach(b => b.onclick = () => { this.closeModal(); if (b.dataset.pa === "fight") Game.enterPoi(p); else Game.askCultivate({ ...p.cultivate, id: p.id }); });
  },

  p_city(p, tab = "shop") {
    const h = S.hero;
    const svc = p.services;
    const names = { shop: "坊市", alchemy: "丹房", forge: "炼器坊", inn: "客栈", bounty: "悬赏榜", tele: "传送阵" };
    let body = "";
    if (tab === "shop") body = this.shopHtml(p);
    else if (tab === "alchemy") body = this.alchemyHtml();
    else if (tab === "forge") body = this.forgeHtml();
    else if (tab === "inn") {
      const cost = Math.round(15 * Math.pow(1.7, p.r));
      body = `<p>店小二殷勤地迎上来：“客官，打尖还是住店？”</p><div class="btns wrap"><button class="btn primary" id="c-rest">住店歇息（${cost} 灵石，恢复气血、治愈轻伤）</button><button class="btn" id="c-rumor">打听消息（10 灵石）</button><button class="btn" id="c-cult">租用静室闭关</button></div><div id="c-out" class="npc-say hidden"></div>`;
    } else if (tab === "bounty") body = this.bountyHtml(p);
    else if (tab === "tele") {
      const vis = D.POIS.filter(c => c.type === "city" && S.flags.visited && S.flags.visited[c.id] && c.id !== p.id && World.unlocked(c.r));
      body = `<p>传送阵泛着淡淡灵光。可传送至去过的城镇。</p><div class="list">${vis.map(c => { const cost = Math.round(U.dist(p.pos[0], p.pos[1], c.pos[0], c.pos[1]) * 3 * Math.pow(1.5, Math.max(p.r, c.r))); return `<div class="row"><b>${c.name}</b><span>${D.REGIONS[c.r].short}</span><button class="btn small" data-tele="${c.id}" data-cost="${cost}" ${h.stones >= cost ? "" : "disabled"}>${cost} 灵石</button></div>`; }).join("") || '<div class="muted">暂无可传送的城镇。</div>'}</div>`;
    }
    this.open(`${this.head(p.name, D.REGIONS[p.r].name + " · 灵石 " + U.fmt(h.stones))}
      <p class="muted">${p.desc}</p>
      ${this.tabs(svc.map(s => [s, names[s]]), tab, "ctab")}
      <div class="city-body">${body}</div>`, "wide");
    this.bindClose();
    $$("[data-ctab]").forEach(b => b.onclick = () => this.p_city(p, b.dataset.ctab));
    this.bindCity(p, tab);
  },
  shopStock(p) {
    const sh = S.world.shops[p.id];
    const month = Math.floor(S.time / 30);
    if (sh && month - sh.m < 3) return sh.items;
    const t = Math.min(5, p.r), items = [];
    const base = ["p_hp1", "p_mp", "p_cure", "g_wine", "g_jade", "p_exp1"];
    if (t >= 1) base.push("p_hp2", "p_b1", "p_detox", "g_qin");
    if (t >= 2) base.push("p_exp2", "p_b2", "p_yin", "p_yang");
    if (t >= 3) base.push("p_b3", "p_wis", "g_pearl");
    if (t >= 4) base.push("p_b4", "p_life", "p_exp3", "p_root");
    if (t >= 5) base.push("p_b5");
    for (const id of base) items.push({ id, n: id.startsWith("p_b") ? U.ri(1, 2) : U.ri(3, 10) });
    for (let i = 0; i < 3; i++) items.push({ id: U.pick(["h", "c", "o"]) + Math.max(0, t - U.ri(0, 1)), n: U.ri(3, 8) });
    const books = Object.keys(D.SKILLS).filter(k => ["wuji", "lingji", "shenfa", "xinfa", "jueji"].includes(D.SKILLS[k].type) && D.SKILLS[k].q <= t + 1);
    U.shuffle(books).slice(0, 4).forEach(k => items.push({ id: "book_" + k, n: 1 }));
    for (let i = 0; i < 3; i++) { const it = M.genEquip(U.pick(["weapon", "weapon", "armor", "acc"]), t, Math.min(4, M.rollQuality(t, 10))); items.push({ gear: it, n: 1 }); }
    S.world.shops[p.id] = { m: month, items };
    return items;
  },
  priceOf(e) {
    const st = M.stats(), disc = 1 - (st.m.discount || 0) / 100 - (S.hero.fame > 50 ? 0.05 : 0);
    const base = e.gear ? M.equipPrice(e.gear) : M.itemDef(e.id).price;
    return Math.max(1, Math.round(base * disc));
  },
  shopHtml(p) {
    const items = this.shopStock(p);
    return `<div class="shop">${items.map((e, i) => e.n > 0 ? `<div class="shop-row">${this.itemCell(e)}<div class="shop-info">${e.gear ? M.gearDesc(e.gear).slice(0, 3).join("，") : M.itemDef(e.id).desc}</div><button class="btn small" data-buy="${i}" ${S.hero.stones >= this.priceOf(e) ? "" : "disabled"}>${U.fmt(this.priceOf(e))}</button></div>` : "").join("")}</div><p class="muted small">出售物品请在行囊中操作（身处城镇时可出售）。坊市每三月补货。</p>`;
  },
  alchemyHtml() {
    const h = S.hero, st = M.stats();
    return `<p>丹道 Lv${h.alchemy.lv}（经验 ${h.alchemy.xp}/${(h.alchemy.lv + 1) * 3}）。炼丹每次耗时十日。</p><div class="list">${D.RECIPES.map((r, i) => {
      const d = D.ITEMS[r.out];
      const ok = Object.entries(r.need).every(([id, n]) => M.count(id) >= n) && h.alchemy.lv >= r.lv;
      const rate = U.clamp(55 + (h.alchemy.lv - r.lv) * 10 + (st.m.alchemy || 0), 10, 98);
      return `<div class="row ${h.alchemy.lv < r.lv ? "locked" : ""}"><b style="color:${D.QUALITY[d.q].color}">${d.name}×${r.n}</b><span>${Object.entries(r.need).map(([id, n]) => `<i class="${M.count(id) >= n ? "" : "st-red"}">${M.itemDef(id).name}${M.count(id)}/${n}</i>`).join(" ")}</span><span>${h.alchemy.lv < r.lv ? "需丹道Lv" + r.lv : "成功率 " + rate + "%"}</span><button class="btn small" data-alc="${i}" ${ok ? "" : "disabled"}>炼制</button></div>`;
    }).join("")}</div>`;
  },
  forgeHtml() {
    const h = S.hero, st = M.stats();
    const gear = ["weapon", "armor", "acc"].map(s => h.equip[s]).filter(Boolean);
    return `<p>器道 Lv${h.forge.lv}。强化装备属性（每级 +10% 基础属性，上限 +10）。</p><div class="list">${gear.map(it => {
      const ore = "o" + it.tier, n = it.plus + 1, cost = Math.round(M.equipPrice(it) * 0.25 * (it.plus + 1) * (1 - (st.m.forgeCost || 0) / 100));
      const rate = U.clamp(100 - it.plus * 9 + (st.m.forge || 0) + h.forge.lv * 2, 10, 100);
      const ok = it.plus < 10 && M.count(ore) >= n && h.stones >= cost;
      return `<div class="row"><b style="color:${this.q(it).color}">${it.name} +${it.plus}</b><span>${M.itemDef(ore).name} ${M.count(ore)}/${n} · 灵石 ${U.fmt(cost)}</span><span>成功率 ${rate}%</span><button class="btn small" data-forge="${it.gear}" data-cost="${cost}" data-rate="${rate}" ${ok ? "" : "disabled"}>${it.plus >= 10 ? "已满" : "强化"}</button></div>`;
    }).join("") || '<div class="muted">未装备任何物品。</div>'}</div>`;
  },
  bountyHtml(p) {
    const month = Math.floor(S.time / 30);
    let board = S.world.boards[p.id];
    if (!board || month - board.m >= 3) { board = S.world.boards[p.id] = { m: month, list: Quest.genBounties(p.id) }; }
    const mine = S.quest.bounties.filter(b => b.taken && b.city === p.id);
    const done = b => b.kind === "kill" ? b.got >= b.n : M.count(b.item) >= b.n;
    return `<h4>可接悬赏</h4><div class="list">${board.list.filter(b => !b.taken).map(b => `<div class="row"><b>${b.kind === "kill" ? `讨伐 ${D.ENEMIES[b.foe].name}×${b.n}` : `收集 ${M.itemDef(b.item).name}×${b.n}`}</b><span>赏金 ${U.fmt(b.reward)} · 声望 +${b.fame}</span><button class="btn small" data-take="${b.id}">接取</button></div>`).join("") || '<div class="muted">榜上已空，三月后刷新。</div>'}</div>
      <h4>已接悬赏</h4><div class="list">${mine.map(b => `<div class="row"><b>${b.kind === "kill" ? `讨伐 ${D.ENEMIES[b.foe].name} ${b.got}/${b.n}` : `收集 ${M.itemDef(b.item).name} ${M.count(b.item)}/${b.n}`}</b><span>赏金 ${U.fmt(b.reward)}</span><button class="btn small primary" data-turn="${b.id}" ${done(b) ? "" : "disabled"}>交付</button></div>`).join("") || '<div class="muted">无</div>'}</div>`;
  },
  bindCity(p, tab) {
    const h = S.hero;
    $$("[data-buy]").forEach(b => b.onclick = () => {
      const items = this.shopStock(p), e = items[+b.dataset.buy], price = this.priceOf(e);
      if (h.stones < price || e.n <= 0) return;
      h.stones -= price; e.n--;
      if (e.gear) Game.addGear(e.gear); else M.give(e.id, 1, true);
      SFX.play("coin"); this.toast(`购得 ${e.gear ? e.gear.name : M.itemDef(e.id).name}`); Game.save(); this.p_city(p, "shop");
    });
    $$("[data-alc]").forEach(b => b.onclick = () => Game.alchemy(D.RECIPES[+b.dataset.alc], () => this.p_city(p, "alchemy")));
    $$("[data-forge]").forEach(b => b.onclick = () => {
      const it = h.equip[b.dataset.forge], cost = +b.dataset.cost, rate = +b.dataset.rate;
      if (!M.take("o" + it.tier, it.plus + 1)) return;
      h.stones -= cost;
      if (Math.random() * 100 < rate) { it.plus++; SFX.play("level"); this.toast(`${it.name} 强化至 +${it.plus}`, "gold"); }
      else { SFX.play("fail"); this.toast("强化失败，材料损毁", "red"); }
      h.forge.xp++; if (h.forge.xp >= (h.forge.lv + 1) * 3) { h.forge.xp = 0; h.forge.lv++; this.toast(`器道提升至 Lv${h.forge.lv}`, "gold"); }
      Game.save(); this.p_city(p, "forge");
    });
    if (tab === "inn") {
      const cost = Math.round(15 * Math.pow(1.7, p.r));
      $("#c-rest").onclick = () => { if (h.stones < cost) return this.toast("灵石不足", "red"); h.stones -= cost; M.fullHeal(); if (h.injury <= 2) h.injury = 0; Game.advanceDays(3); this.toast("一夜好眠，神清气爽"); Game.save(); this.p_city(p, "inn"); };
      $("#c-rumor").onclick = () => { if (h.stones < 10) return; h.stones -= 10; const o = $("#c-out"); o.classList.remove("hidden"); o.textContent = "“" + NPC.rumor() + "”"; };
      $("#c-cult").onclick = () => { this.closeModal(); Game.askCultivate({ exp: 1.1 }); };
    }
    $$("[data-take]").forEach(b => b.onclick = () => {
      const board = S.world.boards[p.id], bb = board.list.find(x => x.id === b.dataset.take);
      if (S.quest.bounties.filter(x => x.taken).length >= 5) return this.toast("最多同时接取五个悬赏", "red");
      bb.taken = true; S.quest.bounties.push(bb); SFX.play("ui"); Game.save(); this.p_city(p, "bounty");
    });
    $$("[data-turn]").forEach(b => b.onclick = () => {
      const bb = S.quest.bounties.find(x => x.id === b.dataset.turn);
      if (bb.kind === "deliver" && !M.take(bb.item, bb.n)) return;
      S.quest.bounties.splice(S.quest.bounties.indexOf(bb), 1);
      M.addStones(bb.reward); h.fame += bb.fame; SFX.play("coin");
      Game.log(`交付悬赏，获得赏金 ${U.fmt(bb.reward)}，声望 +${bb.fame}`, "gold");
      Game.save(); this.p_city(p, "bounty");
    });
    $$("[data-tele]").forEach(b => b.onclick = () => {
      const c = D.POIS.find(x => x.id === b.dataset.tele), cost = +b.dataset.cost;
      if (h.stones < cost) return;
      h.stones -= cost; this.closeModal();
      Game.teleport(c.pos[0], c.pos[1] + 1);
      Game.advanceDays(2);
      this.toast(`传送至 ${c.name}`);
    });
  },

  p_sect(p, tab = "hall") {
    const h = S.hero, sd = D.SECTS[p.sect], mine = h.sect && h.sect.id === p.sect;
    let body = "";
    if (!h.sect || !mine) {
      body = `<p>${p.desc}（${sd.style}）</p>`;
      if (h.sect && !mine) body += `<p class="st-red">你已是${D.SECTS[h.sect.id].name}弟子，脚踏两条船可是大忌。</p><button class="btn" id="s-leave">叛出原宗门（声望 -20，原宗门成仇）</button>`;
      else body += `<p>入宗后每月领取俸禄，可承接宗门任务获取贡献，兑换宗门秘传功法与丹药；在宗门闭关修炼 +20%。</p><button class="btn primary" id="s-join">拜入${sd.name}</button>`;
    } else {
      const rank = D.SECT_RANKS[h.sect.rank], nx = D.SECT_RANKS[h.sect.rank + 1];
      const tabsH = this.tabs([["hall", "大殿"], ["shop", "宝库"], ["task", "任务"]], tab, "stab");
      if (tab === "hall") {
        body = `${tabsH}<div class="kv"><span>身份</span><b>${rank.name}</b></div><div class="kv"><span>贡献</span><b>${h.sect.contrib}</b></div><div class="kv"><span>月俸</span><b>${Math.round(rank.salary * Math.pow(1.5, p.r))} 灵石</b></div>
          ${nx ? `<p>晋升${nx.name}：累计贡献 ${nx.need}，境界 ${D.REALMS[nx.realm].name}</p><button class="btn" id="s-rank" ${h.sect.total >= nx.need && M.realmOf(h.L) >= nx.realm ? "" : "disabled"}>申请晋升</button>` : ""}
          <div class="btns"><button class="btn primary" id="s-cult">宗门闭关</button><button class="btn ghost" id="s-quit">退出宗门</button></div>`;
      } else if (tab === "shop") {
        body = `${tabsH}<div class="shop">${sd.shop.map(id => { const d = M.itemDef(id), cost = Math.round(d.price / 4); return `<div class="shop-row">${this.itemCell({ id, n: 1 })}<div class="shop-info">${d.desc}</div><button class="btn small" data-sbuy="${id}" data-cost="${cost}" ${h.sect.contrib >= cost ? "" : "disabled"}>${cost} 贡献</button></div>`; }).join("")}</div>`;
      } else {
        const t = S.quest.sectTask;
        const done = t && (t.kind === "kill" ? t.got >= t.n : M.count(t.item) >= t.n);
        body = `${tabsH}${t ? `<div class="quest">${t.desc}：${t.kind === "kill" ? t.got : M.count(t.item)}/${t.n} · 贡献 +${t.reward}</div><button class="btn primary" id="s-turn" ${done ? "" : "disabled"}>交付</button><button class="btn ghost" id="s-drop">放弃</button>` : `<p>执事长老正在分派任务。</p><button class="btn primary" id="s-new">领取任务</button>`}`;
      }
    }
    this.open(`${this.head(sd.name, D.REGIONS[p.r].name)}${body}`, "wide");
    this.bindClose();
    const re = (t) => { Game.save(); this.p_sect(p, t || tab); };
    const b = id => $(id);
    if (b("#s-join")) b("#s-join").onclick = () => { h.sect = { id: p.sect, rank: 0, contrib: 30, total: 30 }; SFX.play("bell"); Game.log(`拜入 <b>${sd.name}</b>，成为外门弟子。`, "gold"); re("hall"); };
    if (b("#s-leave")) b("#s-leave").onclick = () => { Game.log(`你叛出了${D.SECTS[h.sect.id].name}。`, "red"); h.fame = Math.max(0, h.fame - 20); h.sect = null; re("hall"); };
    if (b("#s-quit")) b("#s-quit").onclick = () => { h.sect = null; Game.log(`你退出了${sd.name}。`); re("hall"); };
    if (b("#s-rank")) b("#s-rank").onclick = () => { h.sect.rank++; SFX.play("level"); Game.log(`晋升为${sd.name}${D.SECT_RANKS[h.sect.rank].name}！`, "gold"); re(); };
    if (b("#s-cult")) b("#s-cult").onclick = () => { this.closeModal(); Game.askCultivate({ exp: 1.2 }); };
    $$("[data-stab]").forEach(x => x.onclick = () => this.p_sect(p, x.dataset.stab));
    $$("[data-sbuy]").forEach(x => x.onclick = () => { const c = +x.dataset.cost; if (h.sect.contrib < c) return; h.sect.contrib -= c; M.give(x.dataset.sbuy, 1); SFX.play("coin"); re(); });
    if (b("#s-new")) b("#s-new").onclick = () => {
      const r = D.REGIONS[p.r];
      if (Math.random() < 0.6) { const foe = U.pick(r.enemies), n = U.ri(5, 10); S.quest.sectTask = { kind: "kill", foe, n, got: 0, reward: 20 * n * (p.r + 1), desc: `斩杀${D.ENEMIES[foe].name}` }; }
      else { const item = U.pick(["h", "c"]) + Math.min(5, p.r), n = U.ri(2, 5); S.quest.sectTask = { kind: "deliver", item, n, reward: 25 * n * (p.r + 1), desc: `上缴${M.itemDef(item).name}` }; }
      re();
    };
    if (b("#s-drop")) b("#s-drop").onclick = () => { S.quest.sectTask = null; re(); };
    if (b("#s-turn")) b("#s-turn").onclick = () => { const t = S.quest.sectTask; if (t.kind === "deliver" && !M.take(t.item, t.n)) return; h.sect.contrib += t.reward; h.sect.total = (h.sect.total || 0) + t.reward; S.quest.sectTask = null; SFX.play("coin"); Game.log(`完成宗门任务，贡献 +${t.reward}`, "gold"); re(); };
  },

  /* ---------- 小游戏 ---------- */
  miniGame(kind, cb) {
    const tok = this.open(`<div class="mg"><h2>${kind === "meridian" ? "打通任督二脉" : "阴阳凝丹"}</h2><p class="muted">${kind === "meridian" ? "真气沿经脉运行，在指针经过<b>金色关窍</b>时点击或按空格冲关。五处关窍，冲开三处即可成功。" : "按住 A / D（或左右按钮）调和阴阳，让光点保持在中央的金色区域。坚持十五秒，停留越久，金丹品质越高。"}</p><canvas id="mg-cv" width="420" height="${kind === "meridian" ? 420 : 200}"></canvas><div class="btns">${kind === "core" ? '<button class="btn big" id="mg-l">◀ 阴</button><button class="btn big" id="mg-r">阳 ▶</button>' : '<button class="btn big primary" id="mg-hit">冲 关</button>'}</div><div id="mg-info" class="center"></div></div>`, "mg-modal");
    const cv = $("#mg-cv"), g = cv.getContext("2d");
    let alive = true, last = performance.now();
    const finish = (score) => { alive = false; window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); setTimeout(() => { if (this.token === tok) this.closeModal(); cb(score); }, 900); };
    let kd, ku;
    if (kind === "meridian") {
      const zones = []; for (let i = 0; i < 5; i++) zones.push({ a: Math.PI * 2 * (0.1 + i * 0.18 + Math.random() * 0.06), w: 0.42 - i * 0.04, st: 0 });
      let ang = 0, spd = 2.4, idx = 0, hits = 0;
      const hit = () => {
        if (!alive || idx >= zones.length) return;
        const z = zones[idx]; const d = Math.abs(U.angDiff(z.a, ang));
        if (d < z.w / 2) { z.st = 1; hits++; SFX.play("crit"); } else { z.st = 2; SFX.play("hurt"); }
        idx++; spd += 0.45;
        if (idx >= zones.length) { $("#mg-info").innerHTML = hits >= 3 ? '<b class="st-green">任督二脉，贯通！</b>' : '<b class="st-red">冲关失败……</b>'; finish(hits); }
      };
      kd = e => { if (e.code === "Space") { e.preventDefault(); hit(); } };
      window.addEventListener("keydown", kd);
      $("#mg-hit").onclick = hit; cv.onclick = hit;
      const draw = (now) => {
        if (!document.body.contains(cv)) return;
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (alive) ang = (ang + spd * dt) % (Math.PI * 2);
        g.clearRect(0, 0, 420, 420);
        g.lineWidth = 16; g.strokeStyle = "#d8cfb8"; g.beginPath(); g.arc(210, 210, 160, 0, 7); g.stroke();
        zones.forEach((z, i) => { g.strokeStyle = z.st === 1 ? "#3f8f5a" : z.st === 2 ? "#9c2323" : i === idx ? "#c9912a" : "rgba(201,145,42,0.35)"; g.beginPath(); g.arc(210, 210, 160, z.a - z.w / 2, z.a + z.w / 2); g.stroke(); });
        Battle.drawTaiji(g, 210, 210, 70, 1, now / 1000);
        g.strokeStyle = "#1d1b18"; g.lineWidth = 4; g.beginPath(); g.moveTo(210 + Math.cos(ang) * 120, 210 + Math.sin(ang) * 120); g.lineTo(210 + Math.cos(ang) * 185, 210 + Math.sin(ang) * 185); g.stroke();
        g.fillStyle = "#b0302a"; g.beginPath(); g.arc(210 + Math.cos(ang) * 160, 210 + Math.sin(ang) * 160, 9, 0, 7); g.fill();
        g.fillStyle = "#2a2622"; g.font = `20px ${UI.fontBrush}`; g.textAlign = "center"; g.fillText(`${hits} / 3`, 210, 400);
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    } else {
      let pos = 0, vel = 0, t = 0, inZone = 0, push = 0, drift = 0;
      const L = () => push = -1, R = () => push = 1, N = () => push = 0;
      kd = e => { if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft") L(); if (e.key === "d" || e.key === "D" || e.key === "ArrowRight") R(); };
      ku = e => { if (["a", "A", "d", "D", "ArrowLeft", "ArrowRight"].includes(e.key)) N(); };
      window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
      const bl = $("#mg-l"), br = $("#mg-r");
      for (const [b, f] of [[bl, L], [br, R]]) { b.onpointerdown = f; b.onpointerup = N; b.onpointerleave = N; }
      const draw = (now) => {
        if (!document.body.contains(cv)) return;
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (alive) {
          t += dt;
          drift += U.rf(-3, 3) * dt; drift = U.clamp(drift, -1.6, 1.6);
          vel += (drift * (0.9 + t * 0.06) + push * 2.6) * dt; vel *= 0.985;
          pos = U.clamp(pos + vel * dt, -1, 1);
          if (Math.abs(pos) >= 1) vel *= -0.3;
          if (Math.abs(pos) < 0.22) inZone += dt;
          if (t >= 15) { const pct = inZone / 15, q = U.clamp(Math.ceil(pct * 10) - 1, 0, 9); $("#mg-info").innerHTML = q > 0 ? `<b class="st-green">凝成${CN_NUM[q]}品金丹！</b>` : '<b class="st-red">金丹崩碎……</b>'; finish(q); }
        }
        g.clearRect(0, 0, 420, 200);
        const grd = g.createLinearGradient(20, 0, 400, 0); grd.addColorStop(0, "#2a3a5a"); grd.addColorStop(0.5, "#efe6cf"); grd.addColorStop(1, "#b0302a");
        g.fillStyle = grd; g.fillRect(20, 80, 380, 40);
        g.fillStyle = "rgba(201,145,42,0.5)"; g.fillRect(210 - 0.22 * 190, 76, 0.44 * 190, 48);
        g.fillStyle = "#1d1b18"; g.beginPath(); g.arc(210 + pos * 190, 100, 14, 0, 7); g.fill();
        g.fillStyle = "#f5efe0"; g.beginPath(); g.arc(210 + pos * 190, 100, 5, 0, 7); g.fill();
        g.font = `18px ${UI.fontBrush}`; g.fillStyle = "#2a2622"; g.textAlign = "center";
        g.fillText(`${Math.max(0, 15 - t).toFixed(1)} 息 · 调和 ${(inZone / 15 * 100).toFixed(0)}%`, 210, 40);
        g.fillText("阴", 20, 160); g.fillText("阳", 400, 160);
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }
  },
};
