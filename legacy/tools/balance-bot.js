/* 平衡性测试机器人：在浏览器控制台注入后，用 test() 以固定境界与装备模拟战斗。
   用法：const s=document.createElement('script');s.src='tools/balance-bot.js';document.body.append(s);
   然后 BalanceBot.newHero(); BalanceBot.run(); */
"use strict";
window.BalanceBot = {
  step() {
    const P = Battle.P; Battle.keys = {};
    for (const t of Battle.tels) {
      if (!t.dmg) continue;
      let inside = false;
      if (t.shape === "circle") inside = Math.hypot(P.x - t.x, P.y - t.y) < t.r + 20;
      else if (t.shape === "line") { const dx = P.x - t.x, dy = P.y - t.y, al = dx * Math.cos(t.ang) + dy * Math.sin(t.ang), pp = Math.abs(-dx * Math.sin(t.ang) + dy * Math.cos(t.ang)); inside = al > -20 && al < t.len && pp < t.w / 2 + 20; }
      if (inside && t.t < 0.35 && Math.random() < this.dodge) { Battle.keys.w = 1; Battle.press("dash"); return; }
    }
    const e = Battle.nearestFoe(P.x, P.y); if (!e) return;
    const d = Math.hypot(e.x - P.x, e.y - P.y), reach = ["palm", "finger"].includes(M.weaponType()) ? 300 : 110;
    if (d > reach) { if (e.x > P.x + 20) Battle.keys.d = 1; if (e.x < P.x - 20) Battle.keys.a = 1; if (e.y > P.y + 20) Battle.keys.s = 1; if (e.y < P.y - 20) Battle.keys.w = 1; }
    else Battle.press("atk");
    if (P.hp < P.maxHp * 0.35) Battle.press("pot");
    if (P.rage >= 100) Battle.press("ult");
    if (Math.random() < 0.2) { Battle.press("l0"); Battle.press("l1"); Battle.press("s0"); Battle.press("s1"); }
  },
  dodge: 0.5,
  sim(sec) {
    for (let i = 0; i < sec * 60; i++) { if (Game.scene !== "battle") break; if (i % 4 === 0) this.step(); Battle.update(1 / 60); }
    return { t: +Battle.t.toFixed(1), hpPct: Math.round(Battle.P.hp / Battle.P.maxHp * 100), kills: Battle.kills, win: !!(Battle.result && Battle.result.win), timeout: Game.scene === "battle" };
  },
  setup(L, wt = "sword", q = 2) {
    const h = S.hero, r = M.realmOf(L);
    h.L = L; h.yin = h.yang = Math.min(D.LAYER_CAP[r], r * 2 + 1);
    const tier = Math.min(5, r);
    h.equip.weapon = M.genEquip("weapon", tier, q, wt); h.equip.armor = M.genEquip("armor", tier, q); h.equip.acc = M.genEquip("acc", tier, q);
    for (const k of ["l_fireball", "j_nuyi"]) h.skills[k] = 1;
    h.slots.lingji[0] = "l_fireball"; h.slots.jueji = "j_nuyi";
    M.checkShentong(); M.fullHeal(); h.bag = h.bag.filter(e => e.id !== "p_hp1"); M.give("p_hp1", 5, true);
  },
  test(L, waves, region, extra = {}) {
    this.setup(L, extra.wt);
    Game.fight({ title: "测试", waves, region, ...extra }, () => {});
    const r = this.sim(extra.sec || 200);
    if (Game.scene === "battle") { Battle.finish(false); Battle.endT = 0; Battle.update(0.1); }
    if (UI.isOpen()) UI.closeModal();
    return r;
  },
  newHero() { Game.showCreate(); Game.create.picked = ["t_smart"]; Game.newGame(); UI.closeModal(); S.flags.prologue = 1; },
  run() {
    const out = {};
    const pack = (ids, lv) => ids.map(id => ({ id, lv }));
    D.REGIONS.forEach(r => {
      const L = r.lv[0] + 1;
      out[r.short + "·群妖 L" + L] = this.test(L, [pack(r.enemies.slice(0, 4), L), pack(r.enemies.slice(-4), L)], r.id);
    });
    const bosses = [["b_heifeng", 3, 2, 0], ["b_yanglie", 5, 3, 0], ["b_wushen", 5, 6, 1], ["b_qilin", 8, 8, 2], ["b_icepython", 11, 11, 3], ["b_vampire", 14, 14, 4], ["b_tianmo", 18, 17, 5]];
    for (const [b, lv, L, r] of bosses) out[b + " L" + L] = this.test(L, [[{ id: b, lv, boss: true }]], r, { boss: true, big: true, sec: 240 });
    return out;
  },
};
