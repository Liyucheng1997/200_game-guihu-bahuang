/* ===== 九阴九阳 · 八荒问道 —— 角色 / 物品 / 成长规则 ===== */
"use strict";

let S = null; // 当前存档
const SAVE_KEY = "jyjy_save_v1";
const LEGACY_KEY = "jyjy_legacy_v1";
const SETTINGS_KEY = "jyjy_settings_v1";

const M = {
  /* ---------- 境界 ---------- */
  realmOf(L) { return Math.min(6, Math.floor(L / 3)); },
  stageOf(L) { return L >= 18 ? 0 : L % 3; },
  realmName(L) {
    const r = D.REALMS[M.realmOf(L)];
    return r.name + (r.stages[M.stageOf(L)] || "");
  },
  expNeed(L) { return Math.floor(100 * Math.pow(1.62, L)); },
  layerNeed(n) { return Math.floor(80 * Math.pow(1.85, n)); }, // 从 n 层到 n+1 层
  layerCap() { return D.LAYER_CAP[M.realmOf(S.hero.L)]; },

  /* ---------- 新角色 ---------- */
  newHero(opt) {
    const h = {
      name: opt.name, gender: opt.gender, age: 16, L: 0, exp: 0,
      roots: opt.roots, traits: opt.traits.slice(),
      wisBase: 20, luckBase: 10, mindBase: 50, karma: 0,
      yin: 0, yang: 0, yinQi: 0, yangQi: 0,
      hp: 1, mp: 1, tox: 0, injury: 0, coreQ: 0,
      stones: 120, lifeBonus: 0, lifePills: {}, wisPills: 0,
      skills: { x_tuna: 1 }, mastery: {}, learning: null,
      slots: { wuji: null, lingji: [null, null], shenfa: null, jueji: null, xinfa: "x_tuna", shentong: [null, null] },
      equip: { weapon: null, armor: null, acc: null },
      bag: [],
      alchemy: { lv: 0, xp: 0 }, forge: { lv: 0, xp: 0 },
      sect: null,
      pet: null,
      fame: 0,
    };
    for (const tid of h.traits) {
      const t = D.TRAITS.find(x => x.id === tid);
      if (t && t.flag && t.flag.stones) h.stones += t.flag.stones;
    }
    return h;
  },

  /* ---------- 属性修正汇总 ---------- */
  mods() {
    const h = S.hero, m = {};
    const add = (src) => { if (!src) return; for (const k in src) m[k] = (m[k] || 0) + src[k]; };
    for (const tid of h.traits) { const t = D.TRAITS.find(x => x.id === tid); if (t) add(t.m); }
    if (h.slots.xinfa && D.SKILLS[h.slots.xinfa]) {
      const x = D.SKILLS[h.slots.xinfa], ms = M.masteryMult(h.slots.xinfa);
      const mm = {}; for (const k in x.m) mm[k] = x.m[k] * ms; add(mm);
    }
    for (const slot of ["weapon", "armor", "acc"]) {
      const it = h.equip[slot]; if (!it) continue;
      for (const a of it.affix || []) m[a.k] = (m[a.k] || 0) + a.v;
    }
    // 阴阳
    m.atkPct = (m.atkPct || 0) + h.yang * 6;
    m.fire = (m.fire || 0) + h.yang * 5;
    m.defPct = (m.defPct || 0) + h.yin * 6;
    m.hpPct = (m.hpPct || 0) + h.yin * 5;
    m.ice = (m.ice || 0) + h.yin * 5;
    const diff = Math.abs(h.yin - h.yang);
    if (diff >= 2) { m.dmgPct = (m.dmgPct || 0) - (diff - 1) * 8; m.mind = (m.mind || 0) - (diff - 1) * 8; }
    else if (h.yin === h.yang && h.yin > 0) { m.dmgPct = (m.dmgPct || 0) + h.yin * 3; m.dmgRed = (m.dmgRed || 0) + h.yin; }
    // 金丹品质
    if (h.coreQ) { m.atkPct = (m.atkPct || 0) + h.coreQ * 3; m.hpPct = (m.hpPct || 0) + h.coreQ * 3; }
    if (S.flags && S.flags.buffs) for (const b of S.flags.buffs) add(b.m);
    return m;
  },

  stats() {
    const h = S.hero, m = M.mods(), L = h.L;
    const eq = { atk: 0, hp: 0, def: 0 };
    for (const slot of ["weapon", "armor", "acc"]) {
      const it = h.equip[slot]; if (!it) continue;
      const pm = 1 + (it.plus || 0) * 0.1;
      eq.atk += (it.atk || 0) * pm; eq.hp += (it.hp || 0) * pm; eq.def += (it.def || 0) * pm;
    }
    const st = {};
    st.maxHp = Math.round((150 * Math.pow(1.33, L) + eq.hp) * (1 + (m.hpPct || 0) / 100));
    st.maxMp = Math.round((80 * Math.pow(1.18, L)) * (1 + (m.mpPct || 0) / 100));
    st.atk = Math.round((15 * Math.pow(1.31, L) + eq.atk) * (1 + (m.atkPct || 0) / 100));
    st.def = Math.round((6 * Math.pow(1.31, L) + eq.def) * (1 + (m.defPct || 0) / 100));
    st.spd = Math.round(250 * (1 + (m.spdPct || 0) / 100) * (1 + M.realmOf(L) * 0.03));
    st.crit = U.clamp(5 + (m.crit || 0), 0, 80);
    st.critDmg = 150 + (m.critDmg || 0);
    st.wis = h.wisBase + (m.wis || 0);
    st.luck = h.luckBase + (m.luck || 0);
    st.mind = U.clamp(h.mindBase + (m.mind || 0), 0, 150);
    st.life = D.REALMS[M.realmOf(L)].life + (m.life || 0) + h.lifeBonus;
    st.lifesteal = m.lifesteal || 0;
    st.cdr = Math.min(40, m.cdr || 0);
    st.rage = m.rage || 0;
    st.dmgPct = m.dmgPct || 0;
    st.dmgRed = Math.min(60, m.dmgRed || 0);
    st.regen = m.regen || 0;
    st.mpRegen = 4 + (m.mpRegen || 0) / 10;
    st.dash = m.dash || 0;
    st.bossDmg = m.bossDmg || 0;
    st.potion = m.potion || 0;
    st.stCdr = m.stCdr || 0;
    st.m = m;
    return st;
  },

  elemMult(el, st) {
    if (!el) return 1;
    return 1 + (S.hero.roots[el] || 0) / 200 + ((st.m[el] || 0) / 100);
  },

  /* ---------- 修为 ---------- */
  addExp(v, silent) {
    const h = S.hero;
    if (h.L >= D.MAX_L) return 0;
    const st = M.stats();
    v = Math.floor(v * (1 + (st.m.expPct || 0) / 100));
    h.exp += v;
    let ups = 0;
    // 小境界自动晋升；大境界需突破
    while (h.L < D.MAX_L && h.exp >= M.expNeed(h.L)) {
      const nextRealm = M.realmOf(h.L + 1) !== M.realmOf(h.L);
      if (nextRealm) { h.exp = Math.min(h.exp, M.expNeed(h.L)); break; }
      h.exp -= M.expNeed(h.L);
      h.L++; ups++;
    }
    if (ups && !silent) {
      SFX.play("level");
      UI.toast(`境界提升：${M.realmName(h.L)}`, "gold");
      Game.log(`修为精进，晋升 <b>${M.realmName(h.L)}</b>。`, "gold");
      M.fullHeal();
    }
    return v;
  },
  canBreak() {
    const h = S.hero;
    if (h.L >= D.MAX_L) return false;
    return M.realmOf(h.L + 1) !== M.realmOf(h.L) && h.exp >= M.expNeed(h.L);
  },
  fullHeal() { const st = M.stats(); S.hero.hp = st.maxHp; S.hero.mp = st.maxMp; },

  /* 阴阳二气 */
  addQi(kind, v) {
    const h = S.hero, st = M.stats();
    const pct = kind === "yin" ? (st.m.yinPct || 0) : (st.m.yangPct || 0);
    v = Math.floor(v * (1 + pct / 100));
    if (kind === "yin") h.yinQi += v; else h.yangQi += v;
    return v;
  },
  canLayer(kind) {
    const h = S.hero, lv = kind === "yin" ? h.yin : h.yang, qi = kind === "yin" ? h.yinQi : h.yangQi;
    if (lv >= M.layerCap()) return false;
    return qi >= M.layerNeed(lv);
  },

  /* ---------- 物品 ---------- */
  itemDef(id) {
    if (id.startsWith("book_")) {
      const sid = id.slice(5), sk = D.SKILLS[sid];
      if (!sk) return null;
      const tn = { wuji: "武技", lingji: "灵技", shenfa: "身法", jueji: "绝技", xinfa: "心法", shentong: "神通" }[sk.type];
      return { kind: "book", q: sk.q, name: "《" + sk.name + "》", price: D.bookPrice(sk.q), desc: `${tn}秘籍：${sk.desc}`, skill: sid };
    }
    return D.ITEMS[id];
  },
  count(id) { let n = 0; for (const it of S.hero.bag) if (it.id === id) n += it.n; return n; },
  give(id, n = 1, silent) {
    const def = M.itemDef(id); if (!def) return;
    const ex = S.hero.bag.find(x => x.id === id);
    if (ex) ex.n += n; else S.hero.bag.push({ id, n });
    if (!silent) Game.log(`获得 <span style="color:${D.QUALITY[def.q].color}">${def.name}</span> ×${n}`);
  },
  take(id, n = 1) {
    const ex = S.hero.bag.find(x => x.id === id);
    if (!ex || ex.n < n) return false;
    ex.n -= n;
    if (ex.n <= 0) S.hero.bag.splice(S.hero.bag.indexOf(ex), 1);
    return true;
  },
  addStones(v) {
    const st = M.stats();
    v = Math.floor(v * (1 + (st.m.stonePct || 0) / 100));
    S.hero.stones += v;
    return v;
  },

  /* 装备生成 */
  genEquip(slot, tier, q, wt) {
    tier = U.clamp(tier, 0, 5);
    if (q == null) q = M.rollQuality(tier);
    const it = { uid: U.uid(), gear: slot, tier, q, plus: 0, affix: [] };
    const qm = D.QUALITY[q].mult, tm = Math.pow(2.25, tier);
    if (slot === "weapon") {
      it.wt = wt || U.pick(Object.keys(D.WEAPONS));
      it.name = D.EQUIP_NAMES[it.wt][tier];
      it.atk = Math.round(6 * tm * qm * U.rf(0.92, 1.08));
    } else if (slot === "armor") {
      it.name = D.EQUIP_NAMES.armor[tier];
      it.hp = Math.round(50 * tm * qm * U.rf(0.92, 1.08));
      it.def = Math.round(3.5 * tm * qm * U.rf(0.92, 1.08));
    } else {
      it.name = D.EQUIP_NAMES.acc[tier];
      it.hp = Math.round(20 * tm * qm);
      it.atk = Math.round(2.5 * tm * qm);
    }
    const nAff = [0, 1, 2, 2, 3, 4][q];
    const pool = U.shuffle(D.AFFIXES.slice());
    for (let i = 0; i < nAff; i++) {
      const a = pool[i];
      const v = Math.round(U.rf(a.v[0], a.v[1]) * (1 + tier * 0.12) * (0.8 + q * 0.1));
      it.affix.push({ k: a.k, v, name: a.name });
    }
    const pre = ["", "精制", "灵韵", "玄光", "地煞", "天罡"][q];
    it.name = pre + it.name;
    return it;
  },
  rollQuality(tier, bonus = 0) {
    const luck = S ? M.stats().luck : 10;
    const r = Math.random() * 100 - luck * 0.25 - bonus;
    if (r < 1.5) return 5; if (r < 6) return 4; if (r < 16) return 3; if (r < 38) return 2; if (r < 70) return 1; return 0;
  },
  equipPrice(it) { return Math.round((it.atk || 0) * 4 + (it.hp || 0) * 0.6 + (it.def || 0) * 4 + 10) * (1 + it.q * 0.5) * (1 + (it.plus || 0) * 0.2); },
  gearIcon(it) {
    if (it.gear === "weapon") return D.WEAPONS[it.wt].icon;
    return it.gear === "armor" ? "甲" : "佩";
  },
  gearDesc(it) {
    const out = [];
    const pm = 1 + (it.plus || 0) * 0.1;
    if (it.atk) out.push(`攻击 +${Math.round(it.atk * pm)}`);
    if (it.hp) out.push(`气血 +${Math.round(it.hp * pm)}`);
    if (it.def) out.push(`防御 +${Math.round(it.def * pm)}`);
    for (const a of it.affix) out.push(`${a.name} +${a.v}%`);
    return out;
  },

  /* ---------- 功法 ---------- */
  masteryMult(sid) {
    const lv = M.masteryLv(sid);
    return [1, 1.15, 1.32, 1.55][lv];
  },
  masteryLv(sid) {
    const x = S.hero.mastery[sid] || 0;
    return x >= 600 ? 3 : x >= 250 ? 2 : x >= 80 ? 1 : 0;
  },
  masteryName(sid) { return ["入门", "小成", "大成", "圆满"][M.masteryLv(sid)]; },
  learnMonths(sid) {
    const sk = D.SKILLS[sid], st = M.stats();
    let base = [1, 1, 2, 3, 4, 6][sk.q];
    if (sk.wt === "sword" && st.m.learn_sword) base *= 0.5;
    return Math.max(1, Math.round(base * (1 - Math.min(0.6, st.wis / 150))));
  },
  hasSkill(sid) { return !!S.hero.skills[sid]; },
  weaponType() { const w = S.hero.equip.weapon; return w ? w.wt : "fist"; },
  wujiMoves() {
    const h = S.hero, wt = M.weaponType();
    const sid = h.slots.wuji;
    if (sid && D.SKILLS[sid] && D.SKILLS[sid].wt === wt) return { sid, sk: D.SKILLS[sid], moves: D.SKILLS[sid].moves };
    return { sid: null, sk: D.BASIC_WUJI[wt], moves: D.BASIC_WUJI[wt].moves };
  },
  // 神通解锁规则
  checkShentong() {
    const h = S.hero, got = [];
    const unlock = (id) => { if (!h.skills[id]) { h.skills[id] = 1; got.push(id); } };
    if (h.yin >= 3 && h.yang >= 3) unlock("st_qiankun");
    if (h.yang >= 4) unlock("st_jiuyang");
    if (h.yin >= 4) unlock("st_jiuyin");
    if (h.yin >= 5 && h.yang >= 5) unlock("st_sanying");
    if (h.yin >= 9 && h.yang >= 9) unlock("st_guiyi");
    for (const id of got) {
      UI.toast(`领悟神通【${D.SKILLS[id].name}】`, "gold");
      Game.log(`九阴九阳神功精进，领悟神通 <b>${D.SKILLS[id].name}</b>！`, "gold");
      const sl = h.slots.shentong;
      if (!sl[0]) sl[0] = id; else if (!sl[1]) sl[1] = id;
    }
  },

  /* ---------- 时间 ---------- */
  dateStr(day = S.time) {
    const y = Math.floor(day / 360) + 1, mo = Math.floor((day % 360) / 30) + 1, d = day % 30 + 1;
    return `第${y}年${mo}月${d}日`;
  },
  monthStr(day = S.time) {
    const y = Math.floor(day / 360) + 1, mo = Math.floor((day % 360) / 30) + 1;
    return `第${y}年 ${mo}月`;
  },
};
