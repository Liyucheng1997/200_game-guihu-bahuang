/* ===== 九阴九阳 · 八荒问道 —— 奇遇 / 剧情 / 破境试炼 ===== */
"use strict";

const Ev = {
  /* ---------- 工具 ---------- */
  reward(r) {
    const h = S.hero, out = [];
    if (r.exp) { const need = M.expNeed(h.L); const v = M.addExp(need * r.exp / 100); out.push(`修为 +${U.fmt(v)}`); }
    if (r.stones) { if (r.stones > 0) { const v = M.addStones(r.stones); out.push(`灵石 +${U.fmt(v)}`); } else { const v = Math.min(h.stones, -r.stones); h.stones -= v; out.push(`灵石 -${U.fmt(v)}`); } }
    if (r.items) for (const id in r.items) { M.give(id, r.items[id], true); const d = M.itemDef(id); out.push(`<span style="color:${D.QUALITY[d.q].color}">${d.name}</span>×${r.items[id]}`); }
    if (r.gear) { const [slot, tier, qb] = r.gear; const it = M.genEquip(slot, tier, M.rollQuality(tier, qb || 0)); Game.addGear(it); out.push(`<span style="color:${D.QUALITY[it.q].color}">${it.name}</span>`); }
    if (r.yin) { const v = M.addQi("yin", M.layerNeed(h.yin) * r.yin / 100); out.push(`阴气 +${v}`); }
    if (r.yang) { const v = M.addQi("yang", M.layerNeed(h.yang) * r.yang / 100); out.push(`阳气 +${v}`); }
    if (r.mind) { h.mindBase += r.mind; out.push(`道心 ${r.mind > 0 ? "+" : ""}${r.mind}`); }
    if (r.wis) { h.wisBase += r.wis; out.push(`悟性 +${r.wis}`); }
    if (r.luck) { h.luckBase += r.luck; out.push(`气运 ${r.luck > 0 ? "+" : ""}${r.luck}`); }
    if (r.karma) { h.karma += r.karma; out.push(r.karma > 0 ? `善缘 +${r.karma}` : `恶业 +${-r.karma}`); }
    if (r.life) { h.lifeBonus += r.life; out.push(`寿元 ${r.life > 0 ? "+" : ""}${r.life} 年`); }
    if (r.injury) { h.injury = Math.max(h.injury, r.injury); out.push(`<span style="color:#9c2323">负伤 ${r.injury} 月</span>`); }
    if (r.hp) { const st = M.stats(); h.hp = U.clamp(h.hp + st.maxHp * r.hp / 100, 1, st.maxHp); out.push(r.hp > 0 ? "气血恢复" : `<span style="color:#9c2323">气血 -${-r.hp}%</span>`); }
    if (r.fame) { h.fame += r.fame; out.push(`声望 +${r.fame}`); }
    if (r.root) { const k = U.pick(Object.keys(D.ELEMENTS)); h.roots[k] = Math.min(100, h.roots[k] + r.root); out.push(`${D.ELEMENTS[k].name}灵根 +${r.root}`); }
    if (r.days) { Game.advanceDays(r.days); out.push(`耗时 ${r.days >= 30 ? Math.round(r.days / 30) + " 月" : r.days + " 日"}`); }
    M.checkShentong();
    UI.refresh();
    return out.length ? `<div class="ev-reward">${out.join(" · ")}</div>` : "";
  },
  node(title, text, opts, img) { return { title, text, opts, img }; },
  end(text, rw) { return { text: text + (rw ? Ev.reward(rw) : ""), opts: [{ t: "离开" }] }; },
  // 开战后回到事件
  fight(cfg, onWin, onLose) {
    return { fight: cfg, onWin, onLose };
  },
  tier() { return Math.min(5, D.REGIONS[World.regionAt(S.world.x, S.world.y)].id); },
  rlv() { const r = D.REGIONS[World.regionAt(S.world.x, S.world.y)]; return U.clamp(Math.max(r.lv[0], S.hero.L - 1) + U.ri(0, 1), r.lv[0], r.lv[1]); },
  foes(n, lvAdj = 0, pool) {
    const r = D.REGIONS[World.regionAt(S.world.x, S.world.y)];
    const out = []; const lv = this.rlv() + lvAdj;
    for (let i = 0; i < n; i++) out.push({ id: U.pick(pool || r.enemies), lv: Math.max(0, lv), elite: i === 0 && n >= 4 && Math.random() < 0.5 });
    return out;
  },
  check(stat, dc) { const st = M.stats(); const v = { wis: st.wis, luck: st.luck, mind: st.mind }[stat]; return Math.random() * 100 < U.clamp(50 + (v - dc) * 1.5, 8, 95); },

  /* ---------- 随机奇遇 ---------- */
  LIST: [
    { id: "herb", kind: "herb", w: 14, img: "herb", start() {
      const t = Ev.tier(), rare = Math.random() < 0.2 + M.stats().luck / 300;
      const hid = "h" + Math.min(5, t + (rare ? 1 : 0)), name = M.itemDef(hid).name;
      return Ev.node("山间灵草", `你在岩缝间发现一株${rare ? "灵光氤氲的" : ""}<b>${name}</b>，药香扑鼻。四周的草丛里似乎有什么东西在窸窣作响……`, [
        { t: "小心采摘", f: () => Math.random() < 0.35 ? Ev.fight({ title: "护草妖兽", waves: [Ev.foes(3)] }, () => Ev.end(`赶走妖兽后，你将${name}收入囊中。`, { items: { [hid]: 2 + (M.stats().m.herb ? 1 : 0) } })) : Ev.end(`你屏息凝神，完整地采下了${name}。`, { items: { [hid]: 1 + (M.stats().m.herb ? 1 : 0) } }) },
        { t: "连根移栽（耗时十日）", f: () => Ev.end("你仔细挖出根须，又在附近寻到几株伴生灵草。", { items: { [hid]: 2, ["h" + Math.max(0, t - 1)]: 2 }, days: 10 }) },
        { t: "离开" },
      ]);
    } },
    { id: "elder", kind: "event", w: 8, img: "elder", start() {
      return Ev.node("饥寒老者", "路边一位白发老者倚树而坐，衣衫褴褛，气息微弱，却有一双清澈得出奇的眼睛。", [
        { t: "赠他干粮与丹药（回春丹×1）", cond: () => M.count("p_hp1") > 0, f: () => { M.take("p_hp1", 1); if (Math.random() < 0.55 + S.hero.karma / 200) { const tier = Math.min(5, Ev.tier() + 1); const pool = Object.keys(D.SKILLS).filter(k => ["wuji", "lingji", "shenfa", "xinfa"].includes(D.SKILLS[k].type) && D.SKILLS[k].q <= tier + 1 && D.SKILLS[k].q >= 1); const sid = U.pick(pool); return Ev.end(`老者服下丹药，朗声大笑，气势陡然如渊如岳：“小友心性不错。这卷功法，便赠你了。”话音未落，人已不见。`, { items: { ["book_" + sid]: 1 }, karma: 5 }); } return Ev.end("老者道了声谢，拄杖远去。你心中一片澄明。", { karma: 3, mind: 2 }); } },
        { t: "陪他说说话", f: () => Ev.end("老者讲起许多年前的江湖旧事。你听得入神，隐约有所领悟。", { exp: 6, days: 3 }) },
        { t: "视而不见" },
      ]);
    } },
    { id: "ruin", kind: "event", w: 9, img: "ruin", start() {
      return Ev.node("古修遗迹", "半截石碑斜插在荒草中，碑后是一座坍塌大半的古殿。殿门上刻着残缺的禁制符文，仍在微微发光。", [
        { t: "参悟符文（悟性）", f: () => Ev.check("wis", 30) ? Ev.end("你看出禁制的破绽，悄无声息地进入内殿，在蒲团下找到一只玉匣。", { gear: ["acc", Ev.tier(), 15], exp: 5 }) : Ev.end("符文晦涩难懂，你看得头昏脑涨，只好作罢。", { days: 5 }) },
        { t: "强行破阵", f: () => Ev.fight({ title: "遗迹守卫", waves: [Ev.foes(3), Ev.foes(3, 1)] }, () => Ev.end("守卫散作尘土，殿中宝光一闪。", { gear: ["weapon", Ev.tier(), 20], stones: 60 * Math.pow(1.6, Ev.tier()) })) },
        { t: "离开" },
      ]);
    } },
    { id: "cave", kind: "event", w: 7, img: "cave", start() {
      return Ev.node("前人洞府", "藤蔓掩映下，一道石门半开。洞内石床上端坐着一具枯骨，身前放着一只储物袋。", [
        { t: "取走储物袋", f: () => Ev.end("袋中灵石与丹药不少。只是离开时，你总觉得背后有目光。", { stones: 80 * Math.pow(1.7, Ev.tier()), items: { p_exp1: 1, ["c" + Ev.tier()]: 2 }, karma: -2 }) },
        { t: "安葬遗骨，再取遗物", f: () => Math.random() < 0.5 ? Ev.end("你将枯骨安葬。石床下竟有一处暗格，是前辈留给有缘人的传承！", { exp: 15, items: { ["book_" + U.pick(["x_changchun", "x_zixia", "x_jingang", "s_taxue", "l_fireball", "l_iceshard"])]: 1 }, karma: 5 }) : Ev.end("你恭敬安葬了前辈。储物袋中留着些许灵石。", { stones: 60 * Math.pow(1.7, Ev.tier()), karma: 5, mind: 2 }) },
        { t: "在此闭关（三月）", f: () => Ev.end("洞府灵气充沛，三月苦修，收获颇丰。", { exp: 22, days: 90, yin: 8, yang: 8 }) },
      ]);
    } },
    { id: "robber", kind: "danger", w: 10, img: "beast", start() {
      const toll = Math.max(20, Math.round(S.hero.stones * 0.15));
      return Ev.node("劫修拦路", `几名黑衣修士从林中闪出，为首一人狞笑：“此路是我开！留下 ${toll} 灵石，饶你不死。”`, [
        { t: "拔刀相向", f: () => Ev.fight({ title: "劫修", waves: [Ev.foes(3, 0, ["bandit", "archer", "bandit"].map(x => D.REGIONS[Ev.tier()].enemies.find(e => D.ENEMIES[e].ai === "human") || x)), Ev.foes(2, 1, [D.REGIONS[Ev.tier()].enemies.find(e => D.ENEMIES[e].ai === "human") || "bandit"])] }, () => Ev.end("劫修四散奔逃，丢下了一地财物。", { stones: toll * 2, karma: 2, gear: Math.random() < 0.4 ? ["weapon", Ev.tier(), 5] : null })) },
        { t: `交出灵石（${toll}）`, f: () => Ev.end("你忍气吞声交出灵石。劫修们大笑而去。", { stones: -toll, mind: -2 }) },
        { t: "施展身法逃走", f: () => Math.random() < 0.6 ? Ev.end("你身形一晃，已在数十丈外。") : Ev.fight({ title: "劫修", waves: [Ev.foes(4)] }, () => Ev.end("逃跑不成，只好一战。好在你赢了。", { stones: toll })) },
      ]);
    } },
    { id: "caravan", kind: "danger", w: 8, img: "beast", start() {
      return Ev.node("商队遇袭", "远处传来惨叫，一支商队正被妖兽围攻，护卫死伤惨重。", [
        { t: "出手相助", f: () => Ev.fight({ title: "救援商队", waves: [Ev.foes(4), Ev.foes(4, 1)] }, () => Ev.end("商队首领千恩万谢，奉上重金。你的侠名在此地传开。", { stones: 120 * Math.pow(1.6, Ev.tier()), fame: 3, karma: 6, items: { p_hp1: 2 } })) },
        { t: "趁乱捡走货物", f: () => Ev.end("你顺走几箱货物。良心隐隐作痛。", { stones: 90 * Math.pow(1.6, Ev.tier()), karma: -8, mind: -3 }) },
        { t: "绕道而行" },
      ]);
    } },
    { id: "meteor", kind: "event", w: 5, img: "ruin", start() {
      const t = Ev.tier();
      return Ev.node("天外陨石", "一道火光划破天际，轰然坠落在不远处的山坳，砸出一个冒烟的大坑。", [
        { t: "前去挖掘", f: () => Ev.end("坑底嵌着几块泛着星光的矿石。", { items: { ["o" + Math.min(5, t + (Math.random() < 0.3 ? 1 : 0))]: U.ri(2, 4) }, days: 3 }) },
        { t: "吸收残留星力", f: () => Ev.end("星力入体，经脉一阵灼痛，随即通畅无比。", { exp: 8, yang: 10, hp: -20 }) },
      ]);
    } },
    { id: "chess", kind: "event", w: 5, img: "elder", start() {
      return Ev.node("仙人棋局", "松下石台，两位老者对弈。棋盘上黑白交缠，竟隐隐透出阴阳流转之意。", [
        { t: "静心观棋（悟性）", f: () => Ev.check("wis", 35) ? Ev.end("一局终了，你恍然大悟：阴极生阳，阳极生阴！", { wis: 2, yin: 15, yang: 15, days: 7 }) : Ev.end("你看了七天七夜，只觉得眼花缭乱。", { exp: 4, days: 7 }) },
        { t: "出言指点", f: () => Ev.check("luck", 25) ? Ev.end("你随口一句，竟解了死局。执黑老者抚须大笑，赠你一枚丹药。", { items: { p_wis: 1 } }) : Ev.fight({ title: "观棋不语", waves: [[{ id: D.REGIONS[Ev.tier()].enemies.find(e => D.ENEMIES[e].ai === "human") || "bandit", lv: Ev.rlv() + 2, elite: true }]] }, () => Ev.end("老者收手：“后生可畏。”丢给你一袋灵石。", { stones: 100 * Math.pow(1.6, Ev.tier()) })) },
        { t: "离开" },
      ]);
    } },
    { id: "spring", kind: "event", w: 6, img: "herb", start() {
      return Ev.node("山中灵泉", "一汪泉水自石缝涌出，氤氲着淡淡灵雾，四周草木格外葱郁。", [
        { t: "沐浴灵泉", f: () => { S.hero.injury = 0; return Ev.end("泉水洗去一身疲惫，伤势痊愈。", { hp: 100, exp: 5, days: 2 }); } },
        { t: "取泉水培育灵草", f: () => Ev.end("你用泉水浇灌附近灵草，收获颇丰。", { items: { ["h" + Ev.tier()]: 3 }, days: 10 }) },
      ]);
    } },
    { id: "madman", kind: "event", w: 5, img: "elder", start() {
      return Ev.node("走火入魔的修士", "一名修士倒在路边，七窍渗血，真气在体内乱窜。他看见你，艰难地伸出手：“救……救我……”", [
        { t: "以疗伤丹救治", cond: () => M.count("p_cure") > 0, f: () => { M.take("p_cure", 1); return Ev.end("修士转危为安，感激涕零，将随身宝物相赠。", { gear: [U.pick(["weapon", "armor", "acc"]), Ev.tier(), 10], karma: 6 }); } },
        { t: "以真气为他疏导经脉", f: () => Ev.check("mind", 45) ? Ev.end("你稳住心神，将他乱窜的真气引归丹田。二人真气交融，你亦有所得。", { exp: 10, karma: 5, mind: 2 }) : Ev.end("对方真气暴乱，反冲入你的经脉！", { injury: 2, hp: -30, karma: 3 }) },
        { t: "夺他储物袋", f: () => Ev.end("你冷眼取走他的储物袋。修士眼中的光渐渐熄灭。", { stones: 150 * Math.pow(1.6, Ev.tier()), karma: -15, mind: -5 }) },
      ]);
    } },
    { id: "merchant", kind: "event", w: 6, img: "elder", start() {
      const t = Ev.tier();
      const pool = Object.keys(D.SKILLS).filter(k => ["wuji", "lingji", "shenfa", "xinfa", "jueji"].includes(D.SKILLS[k].type) && D.SKILLS[k].q <= t + 2 && D.SKILLS[k].q >= 1);
      const sid = U.pick(pool), price = Math.round(D.bookPrice(D.SKILLS[sid].q) * 0.6);
      const pill = U.pick(["p_exp1", "p_exp2", "p_yin", "p_yang", "p_wis", "p_b" + Math.max(1, Math.min(5, t + 1))]), pp = Math.round(D.ITEMS[pill].price * 0.7);
      return Ev.node("神秘行商", "一个戴斗笠的行商拦住你，掀开背篓：“客官，好东西，便宜卖。”", [
        { t: `买《${D.SKILLS[sid].name}》（${U.fmt(price)} 灵石）`, cond: () => S.hero.stones >= price, f: () => { S.hero.stones -= price; return Ev.end("行商嘿嘿一笑，把秘籍塞进你怀里。", { items: { ["book_" + sid]: 1 } }); } },
        { t: `买${D.ITEMS[pill].name}（${U.fmt(pp)} 灵石）`, cond: () => S.hero.stones >= pp, f: () => { S.hero.stones -= pp; return Ev.end("一手交钱，一手交货。", { items: { [pill]: 1 } }); } },
        { t: "不买" },
      ]);
    } },
    { id: "drunk", kind: "event", w: 5, img: "elder", start() {
      const wt = M.weaponType();
      const book = Object.keys(D.SKILLS).find(k => D.SKILLS[k].type === "wuji" && D.SKILLS[k].wt === wt && !M.hasSkill(k) && M.count("book_" + k) === 0);
      return Ev.node("醉客", "酒肆门口，一个邋遢汉子抱着空酒坛，醉眼朦胧地盯着你的兵器：“好兵器……可惜，可惜，使得不对。”", [
        { t: "请他喝酒（30 灵石）", cond: () => S.hero.stones >= 30, f: () => { S.hero.stones -= 30; return book ? Ev.end("汉子一口气喝完三坛，随手比划了几招——正是你梦寐以求的招式！", { items: { ["book_" + book]: 1 } }) : Ev.end("汉子喝完便呼呼大睡。你在他的剑痕里看出了一些门道。", { exp: 8 }); } },
        { t: "向他讨教", f: () => Ev.fight({ title: "醉客切磋", spar: true, waves: [[{ id: "b_demon", lv: S.hero.L + 1, boss: true, def: { ...NPC.duelDef({ name: "醉客", gender: "m", wt, L: S.hero.L + 1, persona: "豪爽", r: Ev.tier(), tint: "#4a3a2a" }), hp: 2.5 } }]] }, () => Ev.end("醉客酒醒了一半：“好小子！”他将一身心得倾囊相授。", { exp: 18 }), () => Ev.end("醉客三两下便把你撂倒，打着酒嗝走了。你却从中学到不少。", { exp: 6 })) },
        { t: "离开" },
      ]);
    } },
    { id: "fox", kind: "event", w: 4, img: "herb", start() {
      return Ev.node("林中美人", "月色下，一位白衣女子跌坐林间，泪眼婆娑：“公子，我迷路了……能送我一程吗？”她身后的影子，似乎多出了几条尾巴。", [
        { t: "送她一程", f: () => Ev.check("mind", 55) ? Ev.end("走了不远，你忽然停步，冷冷道：“狐仙，玩够了吗？”女子咯咯一笑，化作白狐遁去，留下一颗内丹。", { items: { ["c" + Math.min(5, Ev.tier() + 1)]: 1 }, mind: 3 }) : Ev.fight({ title: "狐妖", waves: [Ev.foes(4, 1)] }, () => Ev.end("你被魅惑心神，险些着了道！好在最后清醒过来，斩杀了一群妖物。", { exp: 6 })) },
        { t: "识破妖氛（道心）", f: () => Ev.check("mind", 40) ? Ev.end("你一眼看穿幻象。白狐拜服，献上一枚灵果。", { exp: 10, luck: 1 }) : Ev.end("你怔怔看着她，许久才回过神来，女子早已不见，你的储物袋也轻了几分。", { stones: -Math.round(S.hero.stones * 0.1) }) },
      ]);
    } },
    { id: "battlefield", kind: "danger", w: 5, img: "ruin", start() {
      return Ev.node("古战场", "残破的兵刃与白骨遍布荒原，阴风怒号，隐约有厮杀之声。此地阴气浓郁得化不开。", [
        { t: "吸纳阴气（道心）", f: () => Ev.check("mind", 45) ? Ev.end("阴气如潮水般涌入经脉，你的阴篇功力大进。", { yin: 45, days: 15 }) : Ev.fight({ title: "战场怨灵", waves: [Ev.foes(4, 1)] }, () => Ev.end("怨灵作祟，好在你斩破了它们。阴气也吸收了不少。", { yin: 25 })) },
        { t: "超度亡魂", f: () => Ev.end("你焚香祷告，战场上的阴霾似乎淡了几分。", { karma: 6, mind: 3, days: 3 }) },
        { t: "离开" },
      ]);
    } },
    { id: "sunfire", kind: "event", w: 5, img: "cave", start() {
      return Ev.node("烈阳火泉", "一眼泉水竟是赤红色，热浪扑面，泉眼处跳动着金色的火苗。", [
        { t: "在泉边打坐吐纳", f: () => Ev.end("至阳之气冲入周身，你的阳篇功力大进。", { yang: 45, days: 15 }) },
        { t: "以火泉淬炼兵器", cond: () => S.hero.equip.weapon, f: () => { const w = S.hero.equip.weapon; if (w.plus < 10 && Math.random() < 0.7) { w.plus++; return Ev.end(`${w.name} 淬火成功，强化至 +${w.plus}！`); } return Ev.end("火势太猛，兵器险些被烧坏。你急忙撤手。", { hp: -15 }); } },
      ]);
    } },
    { id: "chest", kind: "event", w: 6, img: "ruin", start() {
      return Ev.node("机关宝箱", "山洞深处放着一只青铜宝箱，箱体刻满机关纹路，箱盖缝隙透出宝光。", [
        { t: "直接打开", f: () => Math.random() < 0.5 ? Ev.end("箱中宝光大盛！", { gear: [U.pick(["weapon", "armor", "acc"]), Ev.tier(), 12] }) : Ev.end("咔嚓——毒针激射而出！", { hp: -35, injury: 1 }) },
        { t: "仔细拆解机关（悟性）", f: () => Ev.check("wis", 30) ? Ev.end("你拆除了所有机关，安然取宝。", { gear: [U.pick(["weapon", "armor", "acc"]), Ev.tier(), 18], days: 5 }) : Ev.end("机关太复杂，你只拆开了一半。", { stones: 50 * Math.pow(1.6, Ev.tier()), days: 5 }) },
      ]);
    } },
    { id: "treasuremap", kind: "event", w: 4, img: "ruin", start() {
      return Ev.node("残破地图", "一具骸骨手里攥着半张羊皮纸，上面画着山川脉络，一角标着朱砂红点。", [
        { t: "收下", f: () => Ev.end("你收好了藏宝图残片。集齐三片或许能找到宝藏。", { items: { m_scroll: 1 } }) },
      ]);
    } },
    { id: "demonwhisper", kind: "event", w: 4, img: "cave", start() {
      return Ev.node("心魔低语", "夜深人静，你打坐时忽听耳边有人低语：“何必苦修？放下那些虚伪的道义，力量唾手可得……”", [
        { t: "坚守本心", f: () => Ev.check("mind", 40) ? Ev.end("你默念心诀，心魔消散。道心更加坚定。", { mind: 5 }) : Ev.end("心魔纠缠一夜，你心力交瘁。", { mind: 1, hp: -20 }) },
        { t: "顺从心魔", f: () => Ev.end("一股阴冷的力量流遍四肢百骸……你变强了，却也失去了一些东西。", { exp: 20, mind: -10, karma: -5 }) },
      ]);
    } },
    { id: "lifetrade", kind: "event", w: 3, img: "elder", start() {
      return Ev.node("以寿换功", "一个披着黑袍的老妪拦住你：“小娃娃，老身可助你修为大进，只要你十年寿元……”她干枯的手指在你眉心一点，你感到了真实的诱惑。", [
        { t: "以十年寿元交换", f: () => Ev.end("一股庞大的修为灌入体内，你的鬓角却多了几缕白发。", { life: -10, exp: 55 }) },
        { t: "拒绝", f: () => Ev.end("老妪冷笑一声，化作黑烟散去。", { mind: 2 }) },
      ]);
    } },
    { id: "cub", kind: "event", w: 4, img: "beast", start() {
      return Ev.node("受伤的幼兽", "一只灵兽幼崽腿上中了捕兽夹，正哀哀鸣叫。附近传来猎妖人的脚步声。", [
        { t: "救下放生", f: () => Ev.end("幼兽舔了舔你的手，钻入山林。当夜，一株灵草出现在你的营地旁。", { karma: 6, luck: 1, items: { ["h" + Ev.tier()]: 1 } }) },
        { t: "卖给猎妖人", f: () => Ev.end("猎妖人丢给你一袋灵石。", { stones: 80 * Math.pow(1.6, Ev.tier()), karma: -4 }) },
      ]);
    } },
    { id: "rift", kind: "danger", w: 6, img: "cave", start() {
      return Ev.node("空间裂缝", "空中裂开一道漆黑的缝隙，妖气翻涌，似乎连通着某处小秘境。", [
        { t: "进入裂缝", f: () => Ev.fight({ title: "裂缝秘境", waves: [Ev.foes(4, 1), Ev.foes(4, 1), Ev.foes(3, 2)] }, () => Ev.end("秘境深处堆着前人遗落的宝物。", { gear: [U.pick(["weapon", "armor", "acc"]), Ev.tier(), 25], items: { ["c" + Ev.tier()]: 3 }, stones: 100 * Math.pow(1.6, Ev.tier()) })) },
        { t: "离开" },
      ]);
    } },
    { id: "thunderwood", kind: "event", w: 4, img: "herb", start() {
      return Ev.node("雷击古木", "一株千年古木被天雷劈开，焦黑的树心中残存着跳动的雷光。", [
        { t: "以手触碰雷光", f: () => Math.random() < 0.6 ? (S.hero.roots.thunder = Math.min(100, S.hero.roots.thunder + 6), Ev.end("雷光入体，酥麻过后，你对雷之道有了新的感悟（雷灵根 +6）。", { exp: 4 })) : Ev.end("你被电得浑身焦黑！", { hp: -30 }) },
        { t: "取雷击木", f: () => Ev.end("雷击木可换不少灵石。", { stones: 60 * Math.pow(1.6, Ev.tier()) }) },
      ]);
    } },
    // 地域专属
    { id: "gupo", kind: "event", w: 8, region: [1], img: "elder", start() {
      return Ev.node("苗寨蛊婆", "竹楼下坐着一位满脸皱纹的蛊婆，腕上缠着一条碧绿小蛇。“外乡人，想学蛊，还是想死？”", [
        { t: "花 400 灵石求教", cond: () => S.hero.stones >= 400, f: () => { S.hero.stones -= 400; return Ev.end("蛊婆收下灵石，传你一门以木灵驭蛊的法门。", { items: { book_l_vine: 1 } }); } },
        { t: "请她解蛊（若中蛊）", f: () => { S.hero.injury = 0; return Ev.end("蛊婆在你手腕上一划，黑血流出。“好了，走吧。”", { hp: 30 }); } },
        { t: "离开" },
      ]);
    } },
    { id: "frozen", kind: "event", w: 8, region: [3], img: "cave", start() {
      return Ev.node("冰封修士", "冰川中封着一名女修，面容如生，手中紧握一卷玉简。冰层上的纹路显示，她已在此沉睡百年。", [
        { t: "以阳气融冰（阳篇≥2）", cond: () => S.hero.yang >= 2, f: () => Ev.end("冰层融化，女修化作点点光芒消散，只留下玉简与一缕寒气。", { items: { ["book_" + U.pick(["w_xuanbing", "l_blizzard", "x_xuanbing", "l_iceshard"])]: 1 }, yin: 20 }) },
        { t: "吸纳冰川阴气", f: () => Ev.end("刺骨寒气涌入丹田。", { yin: 35, days: 10 }) },
      ]);
    } },
    { id: "firefruit", kind: "herb", w: 8, region: [2], img: "herb", start() {
      return Ev.node("火灵果", "岩浆河畔，一株赤红灵果树结着三枚火灵果，果皮下流淌着熔金般的光。", [
        { t: "摘下服用", f: () => Ev.end("火灵果入腹，如吞下一轮烈日。", { yang: 40, hp: -10 }) },
        { t: "摘下收好", f: () => Ev.end("你小心地摘下火灵果与果树下的火灵芝。", { items: { h2: 3 } }) },
      ]);
    } },
    { id: "bloodhunt", kind: "danger", w: 9, region: [4], img: "beast", start() {
      return Ev.node("血色商队", "一支商队的驼铃声戛然而止。沙丘后，几个苍白的身影正俯身在倒地的商人身上……", [
        { t: "斩杀血族", f: () => Ev.fight({ title: "血族猎杀", waves: [Ev.foes(4, 0, ["vampire", "bat", "bat", "bat"]), Ev.foes(3, 1, ["vampire", "werewolf"])] }, () => Ev.end("你救下幸存的商人，从血族身上搜出了血魂晶。", { items: { m_blood: 2 }, karma: 6, fame: 3 })) },
        { t: "悄悄离开" },
      ]);
    } },
    { id: "heavenremnant", kind: "danger", w: 8, region: [5], img: "ruin", start() {
      return Ev.node("天兵残魂", "云海中浮现一队金甲天兵的虚影，为首的天将持戟而立：“凡人，欲登天门，先过此关！”", [
        { t: "接受试炼", f: () => Ev.fight({ title: "天将试炼", waves: [Ev.foes(4, 0, ["soldier", "thunderling"]), [{ id: "demonguard", lv: Ev.rlv() + 1, elite: true }, { id: "soldier", lv: Ev.rlv() }]] }, () => Ev.end("天将收戟而笑：“善。”一道金光落入你手中。", { gear: [U.pick(["weapon", "armor", "acc"]), 5, 30] })) },
        { t: "离开" },
      ]);
    } },
  ],
  pickRandom(kindWanted) {
    const r = World.regionAt(S.world.x, S.world.y);
    const pool = this.LIST.filter(e => (!e.region || e.region.includes(r)) && (!kindWanted || e.kind === kindWanted));
    return U.weighted(pool);
  },
  get(id) { return this.LIST.find(e => e.id === id); },
};

/* ---------- 剧情 ---------- */
const Story = {
  prologue() {
    const h = S.hero, sur = h.name[0];
    const nodes = [
      { title: "序章 · 命丧黄泉", img: "bg", text: `永安州，${sur}家。<br><br>你是${sur}家家主流落在外的私生子，${h.age}岁才被接回家族。老家主暴病而亡，大长老<b>${sur}天雄</b>一脉趁机夺权。<br><br>今夜，大长老之子<b>${sur}烈</b>带着家丁，将你堵在了落魂崖边。`, opts: [{ t: "拔刀迎敌", f: () => Ev.fight({ title: "落魂崖", tutorial: true, noLose: true, intro: "落魂崖", introSub: "击退追杀你的家丁", waves: [[{ id: "guard", lv: 0 }, { id: "guard", lv: 0 }], [{ id: "guard", lv: 0 }, { id: "guard", lv: 0 }, { id: "guard", lv: 1 }]] }, () => nodes[1], () => nodes[1]) }] },
      { title: "崖边", img: "bg", text: `家丁横七竖八地倒下。你喘息未定，一道阴冷的掌风已经印在你的胸口——<br><br>“杂种，就凭你也配姓${sur}？”${sur}天雄负手而立，眼中尽是轻蔑。<br><br>你口吐鲜血，身体向后倒去。崖下是万丈深渊，云雾翻涌。`, opts: [{ t: "……", f: () => nodes[2] }] },
      { title: "崖底 · 先祖传承", img: "cave", text: `不知过了多久，你在刺骨的寒意与灼热中醒来。断骨正在一寸寸愈合。<br><br>身下的石台上，刻着八个古篆：<b>“九阴九阳，逆天改命。”</b>一具盘坐的枯骨，是${sur}家失踪三百年的先祖。<br><br>石壁上留着一篇心法——古武绝学<b>《九阴九阳神功》</b>。阴阳二气在你破碎的经脉中交汇、重塑……`, opts: [{ t: "运转神功", f: () => { h.yin = 1; h.yang = 1; M.fullHeal(); return nodes[3]; } }] },
      { title: "一阴一阳", img: "cave", text: `神功初成<b>一阴一阳</b>。你的经脉被先祖残留的内力彻底改造，隐约感到一阴一阳两股气在丹田中缓缓流转。<br><br>先祖遗骨旁的兵器架上，摆着六件兵器。<br><br>先祖残念在你脑海中响起：“后人，选一件趁手的吧。阴阳可调和，兵器却各有所长。”`, opts: [
        { t: "剑 · 攻守兼备，连招流畅", f: () => Story.pickWeapon("sword") },
        { t: "刀 · 大开大合，重击范围大", f: () => Story.pickWeapon("blade") },
        { t: "枪 · 攻击距离最长", f: () => Story.pickWeapon("spear") },
        { t: "拳 · 出手极快，五连击", f: () => Story.pickWeapon("fist") },
        { t: "掌 · 掌风可远程穿透", f: () => Story.pickWeapon("palm") },
        { t: "指 · 远程指力，连射", f: () => Story.pickWeapon("finger") },
      ] },
    ];
    this.nodes = nodes;
    UI.event(nodes[0]);
  },
  pickWeapon(wt) {
    const it = M.genEquip("weapon", 0, 1, wt);
    S.hero.equip.weapon = it;
    M.give("p_hp1", 3, true); M.give("p_mp", 2, true);
    M.fullHeal();
    S.flags.prologue = 1;
    Game.log(`你在崖底得到先祖传承《九阴九阳神功》，并取走了 <b>${it.name}</b>。`, "gold");
    Game.log(`【主线】${Quest.cur().t}：${Quest.cur().d}`, "gold");
    Game.save();
    return { title: "逆天改命", img: "cave", text: `你握紧${it.name}，望向崖顶的方向。<br><br>“${S.hero.name[0]}天雄，${S.hero.name[0]}烈……终有一日，我会回来。”<br><br><span class="muted">提示：点击地图移动；点击地点交互。左下角可闭关修炼、查看人物与行囊。境界不足的地域被封印，需提升境界方可进入。</span>`, opts: [{ t: "踏上仙途" }] };
  },

  show(node) { UI.event(node); return true; },
  // 到达剧情地点
  poi(p) {
    const h = S.hero, sur = h.name[0], qi = S.quest.main;
    if (p.id === "cliff") { UI.poiPanel(p); return true; }
    if (p.id === "yangjia") {
      if (S.flags.boss_yanglie) return Story.show({ title: "杨家庄", img: "bg", text: `${sur}家众人见你到来，纷纷躬身行礼。新任家主将家族宝库的钥匙交予你：“家族上下，唯你马首是瞻。”`, opts: [
        { t: "领取家族供奉（每年一次）", cond: () => (S.flags.clanYear || -1) < Math.floor(S.time / 360), f: () => { S.flags.clanYear = Math.floor(S.time / 360); return Ev.end("家族供奉如数奉上。", { stones: 200 * Math.pow(1.8, M.realmOf(h.L)), items: { p_hp1: 3 } }); } },
        { t: "在家族密室闭关", f: () => { UI.closeModal(); Game.cultivate(1, { exp: 1.2 }); } },
        { t: "离开" }] });
      if (qi < 6) return Story.show({ title: "杨家庄", img: "bg", text: `庄门紧闭，护院森严。你远远望见${sur}烈在门楼上饮酒作乐。以你现在的实力，贸然闯入无异于送死。<br><br><span class="muted">（完成主线「后天返先天」后可前来）</span>`, opts: [{ t: "离开" }] });
      return Story.show({ title: "杨家之变", img: "bg", text: `你一脚踢开庄门。满院家丁惊愕回头。<br><br>${sur}烈缓缓起身，拔剑冷笑：“命还真硬。今日便让你再死一次！”`, opts: [{ t: "决战", f: () => Ev.fight({ title: "杨家庄", boss: true, region: 0, waves: [[{ id: "guard", lv: 3 }, { id: "guard", lv: 3 }, { id: "guard", lv: 4 }], [{ id: "b_yanglie", lv: 5, boss: true }]] }, () => { S.flags.boss_yanglie = 1; S.world.poi.yangjia = { cleared: 1 }; return { title: "真相", img: "bg", text: `${sur}烈倒在血泊中。${sur}天雄现身，却不出手，只是阴恻恻地笑了：“好，好……你以为赢了？”<br><br>他袖中黑气翻涌，竟化作一道黑烟遁向南方——那是苗疆的方向。<br><br>族中长老们纷纷跪倒，承认了你的身份。你在${sur}烈身上搜出一封密信，落款是<b>巫神教</b>。`, opts: [{ t: "追往苗疆" }] }; }) }, { t: "暂且退去" }] });
    }
    if (p.id === "jiuli" && qi === 7 && !S.flags.gu_trial) {
      return Story.show({ title: "九黎寨", img: "herb", text: "你刚踏入九黎寨，便见寨门火光冲天——巫神教徒正在攻寨！<br><br>一名蓝衣少女手执银铃，独自挡在寨门前，铃声所至，万蛊齐鸣。她就是九黎圣女<b>蓝月</b>。", opts: [{ t: "出手相助", f: () => Ev.fight({ title: "九黎寨之战", region: 1, waves: [[{ id: "wushen", lv: 4 }, { id: "gu", lv: 3 }, { id: "gu", lv: 3 }, { id: "spider", lv: 3 }], [{ id: "wushen", lv: 4 }, { id: "wushen", lv: 4 }, { id: "corpse", lv: 4, elite: true }]] }, () => ({ title: "蛊池试炼", img: "cave", text: "击退巫神教后，蓝月向你盈盈一拜：“多谢恩公。我族圣物金蚕蛊母，千年来无人能驯服。恩公身负阴阳二气，或许可以一试——只是蛊池凶险，九死一生。”", opts: [{ t: "进入蛊池", f: () => Ev.fight({ title: "蛊池", region: 1, waves: [[{ id: "gu", lv: 4 }, { id: "gu", lv: 4 }, { id: "gu", lv: 4 }, { id: "gu", lv: 4 }, { id: "spider", lv: 4 }], [{ id: "gu", lv: 5 }, { id: "gu", lv: 5 }, { id: "spider", lv: 5 }, { id: "spider", lv: 5 }, { id: "python", lv: 5, elite: true }]] }, () => { S.flags.gu_trial = 1; S.hero.pet = { lv: 1, xp: 0 }; S.hero.skills.st_wangu = 1; const sl = S.hero.slots.shentong; if (!sl[0]) sl[0] = "st_wangu"; else if (!sl[1]) sl[1] = "st_wangu"; const ly = S.npcs.find(n => n.story === "lanyue"); if (ly) { NPC.addFavor(ly, 40); ly.rel = "friend"; } return { title: "金蚕蛊母", img: "cave", text: "万蛊退散，一只通体金黄的蚕蛊落在你的掌心，与你心神相连。<br><br>获得灵宠<b>金蚕蛊母</b>（战斗中自动攻击），领悟神通<b>万蛊噬心</b>。<br><br>蓝月眼中闪过一丝异彩：“巫神教主乌蚩就在万蛊窟。你若要去，九黎全族愿为后盾。”", opts: [{ t: "多谢圣女" }] }; }) }] }) ) }] });
    }
    return null;
  },
};

/* ---------- 破境试炼 ---------- */
const Trial = {
  start() {
    const h = S.hero;
    const next = M.realmOf(h.L) + 1, rd = D.REALMS[next];
    if (!M.canBreak()) return;
    if (rd.pill && M.count(rd.pill) <= 0) { UI.toast(`需要 ${D.ITEMS[rd.pill].name}`, "red"); return; }
    const st = M.stats(), diff = Math.abs(h.yin - h.yang);
    const risk = diff >= 2 ? U.clamp(0.2 * (diff - 1) - st.mind / 600, 0.05, 0.8) : 0;
    UI.event({ title: `冲击${rd.name}`, img: "cave", text: `${rd.desc}<br><br>突破需消耗 <b>${rd.pill ? D.ITEMS[rd.pill].name : "无"}</b>。<br>试炼：<b>${{ meridian: "打通任督二脉", heart: "心境试炼", core: "阴阳凝丹", demon: "斩心魔", thunder: "九重雷劫" }[rd.trial]}</b>。${risk ? `<br><br><span style="color:#9c2323">警告：阴阳失衡（阴${h.yin}·阳${h.yang}），有 ${Math.round(risk * 100)}% 几率走火入魔！</span>` : ""}`, opts: [
      { t: "开始突破", f: () => {
        if (rd.pill) M.take(rd.pill, 1);
        if (Math.random() < risk) { UI.closeModal(); return this.fail("阴阳二气在经脉中激烈冲撞，你走火入魔了！"); }
        UI.closeModal();
        this["t_" + rd.trial]();
      } },
      { t: "再准备一下" },
    ] });
  },
  success() {
    const h = S.hero;
    h.L++; h.exp = 0;
    M.fullHeal();
    const r = D.REALMS[M.realmOf(h.L)];
    SFX.play("break");
    Game.log(`<b>突破成功！晋升 ${M.realmName(h.L)}，寿元增至 ${M.stats().life} 年。</b>`, "gold");
    UI.flashRealm(r.name);
    M.checkShentong();
    Quest.check();
    World.buildLock();
    Game.save();
    UI.refresh();
  },
  fail(msg) {
    const h = S.hero;
    h.exp = Math.floor(h.exp * 0.7);
    h.injury = Math.max(h.injury, 3);
    h.mindBase = Math.max(0, h.mindBase - 2);
    SFX.play("fail");
    Game.log(`突破失败：${msg} 修为损失三成，负伤三月。`, "red");
    UI.event({ title: "突破失败", img: "cave", text: `${msg}<br><br>修为损失三成，身负重伤（三个月内实力下降）。丹药已消耗。`, opts: [{ t: "从头再来" }] });
    Game.save(); UI.refresh();
  },
  /* 任督二脉：时机判定 */
  t_meridian() {
    UI.miniGame("meridian", (score) => score >= 3 ? this.success() : this.fail("真气在任脉关窍处溃散。"));
  },
  /* 心境：问心 + 心魔 */
  t_heart() {
    const qs = [
      { q: "心中第一问：若大仇得报之日，仇人跪地求饶，其幼子在旁啼哭，你当如何？", a: [["斩草除根", -1], ["放过幼子，只诛首恶", 2], ["一并饶恕", 1]] },
      { q: "心中第二问：道途与情义，只能择其一。", a: [["道途", 0], ["情义", 1], ["我偏要两全", 2]] },
      { q: "心中第三问：你修行，是为了什么？", a: [["天下无敌", 0], ["守护所爱之人", 2], ["逍遥自在", 1]] },
    ];
    let score = 0, i = 0;
    const ask = () => {
      if (i >= qs.length) {
        S.hero.mindBase += score;
        return Ev.fight({ title: "心魔", boss: true, trialFight: true, waves: [[{ id: "b_demon", lv: S.hero.L, boss: true }]] }, () => { this.success(); return null; }, () => { this.fail("心魔占据上风，你心神失守。"); return null; });
      }
      const q = qs[i++];
      return { title: "心境试炼", img: "cave", text: q.q, opts: q.a.map(([t, v]) => ({ t, f: () => { score += v; return ask(); } })) };
    };
    UI.event(ask());
  },
  /* 凝丹：阴阳平衡 */
  t_core() {
    UI.miniGame("core", (q) => {
      if (q <= 0) return this.fail("阴阳失衡，金丹崩碎。");
      S.hero.coreQ = q;
      Game.log(`凝成 <b>${CN_NUM[q]}品金丹</b>！（攻击与气血 +${q * 3}%）`, "gold");
      this.success();
    });
  },
  /* 元婴：心魔劫 */
  t_demon() {
    UI.event({ title: "元婴心魔劫", img: "cave", text: "金丹碎裂，元婴初生的刹那，一个与你一模一样的身影从识海中走出。它拥有你全部的记忆、你全部的武功，以及你所有的不甘与恨意。", opts: [{ t: "斩！", f: () => Ev.fight({ title: "心魔劫", boss: true, trialFight: true, waves: [[{ id: "b_demon", lv: S.hero.L + 1, boss: true, hpMul: 1.6, atkMul: 1.1 }]] }, () => { this.success(); return null; }, () => { this.fail("心魔反噬，元婴溃散。"); return null; }) }] });
  },
  /* 化神：雷劫 */
  t_thunder() {
    UI.event({ title: "九重雷劫", img: "bg", text: "天地变色，劫云如墨，方圆百里的雷霆都向你汇聚而来。<br><br>撑过九重雷劫，便可元婴化神。", opts: [{ t: "迎劫", f: () => Ev.fight({ title: "雷劫", trial: "thunder", trialFight: true, lv: S.hero.L + 1, region: 5, waves: [] }, () => { this.success(); return null; }, () => { this.fail("你被第" + CN_NUM[Math.min(9, Battle.wave + 1)] + "重雷劫劈落。"); return null; }) }] });
  },
};
