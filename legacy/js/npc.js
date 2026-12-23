/* ===== 九阴九阳 · 八荒问道 —— 人物关系 / 主线任务 ===== */
"use strict";

const NPC = {
  REL: {
    none: { name: "陌生", color: "#4a4238" },
    known: { name: "相识", color: "#2f5d55" },
    friend: { name: "好友", color: "#2f6b3e" },
    sworn: { name: "结拜", color: "#8a5a1a" },
    lover: { name: "道侣", color: "#b0306a" },
    master: { name: "师父", color: "#3d4f7a" },
    enemy: { name: "仇敌", color: "#9c2323" },
  },
  relInfo(n) {
    const r = this.REL[n.rel] || this.REL.none;
    return r;
  },
  genName(g) {
    const sn = Math.random() < 0.12 ? U.pick(D.SURNAMES2) : U.pick(D.SURNAMES.filter(s => s.length === 1));
    const pool = g === "f" ? D.GIVEN_F : D.GIVEN_M;
    return sn + U.pick(pool) + (Math.random() < 0.6 ? U.pick(pool) : "");
  },
  generate() {
    const list = [];
    const special = [
      { name: "蓝月", gender: "f", r: 1, L: 4, persona: "温和", story: "lanyue", title: "九黎圣女", wt: "finger", tint: "#2a3a6a" },
      { name: "叶清霜", gender: "f", r: 3, L: 10, persona: "高傲", story: "qingshuang", title: "冰宫圣女", wt: "sword", tint: "#6f9fb8" },
      { name: "楚狂歌", gender: "m", r: 2, L: 7, persona: "豪爽", story: "kuangge", title: "焚天谷狂徒", wt: "blade", tint: "#8a2d1c" },
      { name: "杨婉儿", gender: "f", r: 0, L: 1, persona: "温和", story: "waner", title: "杨家旁支", wt: "palm", tint: null },
      { name: "独孤剑南", gender: "m", r: 0, L: 5, persona: "淡泊", story: "jiannan", title: "青云剑宗长老", wt: "sword", tint: "#2c3e50" },
    ];
    for (const sp of special) list.push(this.make(sp));
    for (const r of D.REGIONS) {
      for (let i = 0; i < 6; i++) {
        const gender = Math.random() < 0.45 ? "f" : "m";
        list.push(this.make({ name: this.genName(gender), gender, r: r.id, L: U.clamp(U.ri(r.lv[0], r.lv[1] + 1), 0, 17), persona: U.pick(D.PERSONAS) }));
      }
    }
    return list;
  },
  make(o) {
    const pois = D.POIS.filter(p => p.r === o.r);
    const home = U.pick(pois);
    const n = {
      id: U.uid(), name: o.name, gender: o.gender, r: o.r, L: o.L, exp: 0, persona: o.persona,
      age: 18 + U.ri(0, 40), favor: 0, rel: "none", x: home.pos[0] + U.ri(-2, 2), y: home.pos[1] + U.ri(-2, 2),
      wt: o.wt || U.pick(Object.keys(D.WEAPONS)), tint: o.tint !== undefined ? o.tint : U.pick([null, "#2c3e50", "#4a2c2c", "#2c4a3a", "#3d2f4f", "#5a4a2a"]),
      story: o.story || null, title: o.title || null, talkM: -1, giftM: -1, dead: false,
      skill: U.pick(Object.keys(D.SKILLS).filter(k => ["wuji", "lingji", "shenfa", "xinfa"].includes(D.SKILLS[k].type) && D.SKILLS[k].q <= Math.min(5, 1 + Math.floor(o.L / 3)))),
    };
    const t = { x: n.x, y: n.y };
    if (!World.grid || !World.passable(t.x, t.y)) { n.x = home.pos[0]; n.y = home.pos[1] + 1; }
    return n;
  },
  life(n) { return D.REALMS[M.realmOf(n.L)].life; },
  monthTick() {
    for (const n of S.npcs) {
      if (n.dead) continue;
      n.age += 1 / 12;
      // 修炼
      if (n.L < 17 && Math.random() < 0.06 / (1 + n.L * 0.15)) {
        n.L++;
        if (M.realmOf(n.L) !== M.realmOf(n.L - 1) && (n.rel !== "none" || Math.random() < 0.3)) Game.log(`【传闻】${n.name} 突破至 <b>${M.realmName(n.L)}</b>。`, "muted");
      }
      // 寿终
      if (n.age > this.life(n) && !n.story) {
        n.dead = true;
        if (n.rel !== "none") Game.log(`【噩耗】${n.name} 寿元耗尽，坐化于${D.REGIONS[n.r].short}。`, "red");
        continue;
      }
      if (!n.story && Math.random() < 0.003) { n.dead = true; if (n.rel !== "none") Game.log(`【噩耗】${n.name} 在历练中陨落。`, "red"); continue; }
      // 走动
      if (Math.random() < 0.5) {
        const pois = D.POIS.filter(p => p.r === n.r);
        const p = U.pick(pois);
        const nx = p.pos[0] + U.ri(-3, 3), ny = p.pos[1] + U.ri(-3, 3);
        if (World.passable(nx, ny)) { n.x = nx; n.y = ny; }
      }
      // 关系事件
      if ((n.rel === "friend" || n.rel === "sworn" || n.rel === "lover" || n.rel === "master") && Math.random() < 0.08) {
        const tier = Math.min(5, Math.floor(n.L / 3));
        const gift = U.pick(["p_hp1", "p_exp1", "h" + tier, "c" + tier, "p_mp"]);
        M.give(gift, 1, true);
        Game.log(`${n.name}（${this.REL[n.rel].name}）托人送来 ${M.itemDef(gift).name}。`, "green");
      }
      if (n.rel === "enemy" && Math.random() < 0.06 && M.realmOf(n.L) >= M.realmOf(S.hero.L) - 1) {
        S.flags.ambush = n.id;
      }
    }
    // 补充新人
    const alive = S.npcs.filter(n => !n.dead).length;
    if (alive < 34 && Math.random() < 0.3) {
      const r = U.pick(D.REGIONS.filter(r => World.unlocked(r.id)));
      const gender = Math.random() < 0.45 ? "f" : "m";
      S.npcs.push(this.make({ name: this.genName(gender), gender, r: r.id, L: U.ri(r.lv[0], r.lv[1]), persona: U.pick(D.PERSONAS) }));
    }
  },
  addFavor(n, v) {
    const st = M.stats();
    if (v > 0) v = Math.round(v * (1 + (st.m.favor || 0) / 100));
    n.favor = U.clamp(n.favor + v, -100, 100);
    if (n.favor <= -40 && n.rel !== "enemy") { n.rel = "enemy"; Game.log(`${n.name} 与你结下仇怨！`, "red"); }
    else if (n.rel === "none" && n.favor >= 10) n.rel = "known";
    return v;
  },
  lines: {
    豪爽: ["哈哈，好酒要与好友共饮！", "江湖路远，多个朋友多条路。"],
    阴险: ["嘿嘿……道友这身家当，不错嘛。", "天下熙熙，皆为利来。"],
    正直: ["除魔卫道，乃我辈本分。", "若遇不平事，某必拔刀相助。"],
    温和: ["道友一路辛苦，喝口茶歇歇吧。", "修行之路漫长，莫要急躁。"],
    高傲: ["哼，你也配与我说话？", "凡夫俗子，何足道哉。"],
    贪财: ["灵石，灵石才是硬道理。", "有什么好东西，要不要换一换？"],
    痴情: ["不知她此刻身在何方……", "修仙千年，不如与心上人共看一场雪。"],
    好战: ["来！与我打一场！", "不战何以证道？"],
    淡泊: ["大道无情，随缘便好。", "山中岁月长，何必争朝夕。"],
    狡黠: ["消息嘛，要看你拿什么来换。", "我知道一处好地方……不过嘛。"],
  },
  rumor() {
    const opts = [
      () => { const p = U.pick(D.POIS.filter(p => p.type === "realm" && World.unlocked(p.r))); return `听说${p.name}近来有宝光冲天，许多修士前去探宝。`; },
      () => { const r = U.pick(D.REGIONS.filter(r => World.unlocked(r.id))); return `${r.short}一带近来妖兽作乱，城里悬赏榜上赏金不低。`; },
      () => "传说九阴九阳神功练至大成，可肉身成神。不过那不过是传说罢了……",
      () => "冰原深处的寒潭里，有条巨蟒守着千年寒冰，至阴至寒。",
      () => "火域的地心火脉之中，据说孕育着地心火莲。",
      () => "血月城夜里总有人失踪，据说是西方来的“血族”作祟。",
      () => "天门之后，据说封印着上古天魔。",
      () => "闭关时服用丹药太多会积攒丹毒，得用清心丹化解。",
      () => "突破大境界时若阴阳失衡，很容易走火入魔。",
    ];
    return U.pick(opts)();
  },
  duelDef(n) {
    const pats = { sword: ["dashCombo", "swordFan", "blink"], blade: ["charge", "slam", "dashCombo"], spear: ["dashCombo", "charge", "swordFan"], fist: ["blink", "slam", "dashCombo"], palm: ["palmWave", "blink", "ring"], finger: ["spiral", "blink", "swordFan"] };
    const pat = pats[n.wt].slice(); if (n.L >= 6) pat.push("ring"); if (n.L >= 12) pat.push("circles");
    return { name: n.name, title: `${n.title || D.REGIONS[n.r].short + "修士"} · ${n.persona}`, sp: n.gender === "f" ? "playerF" : "playerM", tint: n.tint || "#303030", tintA: 0.35, h: 96, hp: 3.6, atk: 1.15, spd: 200, human: 1, wt: n.wt, pat, el: null };
  },
};

/* ---------- 主线 ---------- */
const Quest = {
  MAIN: [
    { t: "崖底传承", d: "你坠崖未死，于崖底石洞得先祖遗骨与《九阴九阳神功》。先在落魂崖闭关修炼一次，熟悉神功运转。", poi: "cliff", done: () => S.flags.cultivated, rw: { items: { p_hp1: 3 } } },
    { t: "初试锋芒", d: "伤势初愈，前往狼牙谷磨炼身手。", poi: "langya", done: () => S.flags.clear_langya, rw: { stones: 150, gear: ["weapon", 0, 1] } },
    { t: "永安风云", d: "前往永安城打探消息，顺便补给丹药。", poi: "yongan", done: () => S.flags.visit_yongan, rw: { stones: 80 } },
    { t: "锤炼筋骨", d: "修为达到后天一流。（闭关、战斗、丹药皆可增进修为；也可拜入青云剑宗）", done: () => S.hero.L >= 2, rw: { items: { p_exp1: 2 } } },
    { t: "黑风寨", d: "城中传言，杨家大长老暗中勾结黑风寨，劫掠商旅以敛财。前去剿灭黑风寨，查明真相。", poi: "heifeng", done: () => S.flags.boss_heifeng, rw: { stones: 400, items: { book_w_kuangdao: 1 } } },
    { t: "后天返先天", d: "寨主临死前招供：大长老修炼邪功，意图夺取整个杨家。你需要更强的力量——收集淬脉丹，突破先天之境。", done: () => S.hero.L >= 3, rw: { items: { p_hp1: 5, p_mp: 3 } } },
    { t: "杨家之变", d: "回到杨家庄，揭穿大长老一脉的阴谋。", poi: "yangjia", done: () => S.flags.boss_yanglie, rw: { stones: 1200, items: { p_life: 1 } } },
    { t: "九黎圣女", d: "大长老遁入苗疆，与巫神教沆瀣一气。前往九黎寨，寻求九黎圣族的帮助。", poi: "jiuli", done: () => S.flags.gu_trial, rw: {} },
    { t: "宗师之境", d: "巫神教主是宗师强者。突破宗师之境，方有一战之力。", done: () => S.hero.L >= 6, rw: { items: { p_exp2: 1 } } },
    { t: "万蛊窟", d: "直捣巫神教总坛万蛊窟，斩杀巫神教主，擒拿大长老。", poi: "wangu", done: () => S.flags.boss_wangu, rw: { stones: 5000, items: { p_b3: 1 } } },
    { t: "火域寻阳", d: "大长老死前狂笑：“天魔大人不会放过你！”——你的阳篇功力尚浅。前往南荒火域，在地心火脉闭关汲取阳气。", poi: "huomai", done: () => S.flags.cult_huomai, rw: { items: { p_yang: 2 } } },
    { t: "麒麟之火", d: "击败麒麟火山中的火麒麟，夺取地心火莲。", poi: "qilin", done: () => S.flags.boss_qilin, rw: { items: { m_fire: 1 } } },
    { t: "阴阳结丹", d: "阴阳相济，凝结金丹。", done: () => S.hero.L >= 9, rw: { items: { p_exp2: 2 } } },
    { t: "北冥寒潭", d: "前往北冥冰原，击败寒潭中的冰冻巨蟒，取得千年寒冰。", poi: "hantan", done: () => S.flags.boss_hantan, rw: { items: { m_ice: 1 } } },
    { t: "元婴之劫", d: "斩破心魔，凝成元婴。", done: () => S.hero.L >= 12, rw: { items: { p_exp3: 1 } } },
    { t: "血月之谜", d: "西漠血月城怪事频发。血族亲王受天魔之命，在荒原血祭生灵。前往血族古堡，终结这场血祭。", poi: "gubao", done: () => S.flags.boss_gubao, rw: { stones: 60000 } },
    { t: "九重雷劫", d: "渡过九重雷劫，化神成功。", done: () => S.hero.L >= 15, rw: { items: { p_life: 1 } } },
    { t: "九阴九阳", d: "将九阴九阳神功修至第九层大圆满（阴阳各九层）。", done: () => S.hero.yin >= 9 && S.hero.yang >= 9, rw: {} },
    { t: "天门决战", d: "登临天门，于天魔殿诛灭天魔·玄冥，了结一切因果。", poi: "tianmo", done: () => S.flags.boss_tianmo, rw: {} },
  ],
  cur() { return this.MAIN[S.quest.main] || null; },
  target() {
    if (!S) return null;
    const q = this.cur();
    if (!q || !q.poi) return null;
    const p = D.POIS.find(p => p.id === q.poi);
    return p ? p.pos : null;
  },
  check() {
    let changed = false;
    for (let guard = 0; guard < 30; guard++) {
      const q = this.cur();
      if (!q || !q.done()) break;
      S.quest.main++;
      changed = true;
      const rw = this.giveReward(q.rw);
      Game.log(`<b>【主线完成】${q.t}</b>${rw ? "，获得 " + rw : ""}`, "gold");
      UI.toast(`主线完成：${q.t}`, "gold");
      SFX.play("bell");
      const nq = this.cur();
      if (nq) Game.log(`【新主线】${nq.t}：${nq.d}`, "gold");
      else Game.ending();
    }
    if (changed) UI.refresh();
  },
  giveReward(rw) {
    if (!rw) return "";
    const out = [];
    if (rw.stones) { const v = M.addStones(rw.stones); out.push(`灵石 ${v}`); }
    if (rw.items) for (const id in rw.items) { M.give(id, rw.items[id], true); out.push(`${M.itemDef(id).name}×${rw.items[id]}`); }
    if (rw.gear) { const [slot, tier, q] = rw.gear; const it = M.genEquip(slot, tier, q); S.hero.bag.push({ gear: it, n: 1, id: "gear_" + it.uid }); out.push(`<span style="color:${D.QUALITY[it.q].color}">${it.name}</span>`); }
    return out.join("、");
  },

  /* ---------- 悬赏 ---------- */
  genBounties(cityId) {
    const city = D.POIS.find(p => p.id === cityId);
    const r = D.REGIONS[city.r];
    const out = [];
    for (let i = 0; i < 3; i++) {
      const tier = Math.min(5, city.r);
      if (Math.random() < 0.6) {
        const foe = U.pick(r.enemies), n = U.ri(4, 10);
        out.push({ id: U.uid(), kind: "kill", foe, n, got: 0, r: r.id, city: cityId, reward: Math.round(n * 12 * Math.pow(1.5, r.lv[0])), fame: 2 + r.id, taken: false });
      } else {
        const item = U.pick(["h" + tier, "c" + tier, "o" + tier]), n = U.ri(2, 5);
        out.push({ id: U.uid(), kind: "deliver", item, n, r: r.id, city: cityId, reward: Math.round(M.itemDef(item).price * n * 1.8), fame: 1 + r.id, taken: false });
      }
    }
    return out;
  },
  onKill(foeId) {
    for (const b of S.quest.bounties) if (b.taken && b.kind === "kill" && b.foe === foeId && b.got < b.n) b.got++;
    const st = S.quest.sectTask;
    if (st && st.kind === "kill" && st.got < st.n && (!st.foe || st.foe === foeId)) st.got++;
  },
};
