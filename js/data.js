/* ===== 九阴九阳 · 八荒问道 —— 静态数据 ===== */
"use strict";

const D = {};

/* ---------- 境界：古武入道，阴阳成神 ---------- */
D.REALMS = [
  { name: "后天", stages: ["三流", "二流", "一流"], life: 60, pill: null, trial: null, desc: "凡俗武者，锤炼筋骨，内力初生。" },
  { name: "先天", stages: ["初期", "中期", "后期"], life: 120, pill: "p_b1", trial: "meridian", desc: "打通任督二脉，后天返先天，真气生生不息。" },
  { name: "宗师", stages: ["初期", "中期", "后期"], life: 200, pill: "p_b2", trial: "heart", desc: "武道宗师，以意御气，气可外放伤人于十丈。" },
  { name: "金丹", stages: ["初期", "中期", "后期"], life: 350, pill: "p_b3", trial: "core", desc: "阴阳相济凝结金丹，自此踏入修真之门。" },
  { name: "元婴", stages: ["初期", "中期", "后期"], life: 600, pill: "p_b4", trial: "demon", desc: "丹破婴成，元神不灭，可夺舍重生。" },
  { name: "化神", stages: ["初期", "中期", "后期"], life: 1000, pill: "p_b5", trial: "thunder", desc: "历九重雷劫，元婴化神，一念山河动。" },
  { name: "天神", stages: ["大圆满"], life: 99999, pill: null, trial: "final", desc: "九阴九阳，阴阳归一，破碎虚空，肉身成神。" },
];
D.MAX_L = 18;
// 九阴九阳神功每一境界可修到的层数上限
D.LAYER_CAP = [2, 3, 4, 6, 7, 9, 9];
D.LAYER_NAMES = ["未入门", "一阴一阳", "二阴二阳", "三阴三阳", "四阴四阳", "五阴五阳", "六阴六阳", "七阴七阳", "八阴八阳", "九阴九阳"];

/* ---------- 灵根 / 元素 ---------- */
D.ELEMENTS = {
  fire: { name: "火", color: "#d2512f", desc: "灼烧：持续伤害" },
  ice: { name: "冰", color: "#4aa3c9", desc: "寒气：减速，积满冻结" },
  thunder: { name: "雷", color: "#8a6ad8", desc: "雷殛：连锁与麻痹" },
  wind: { name: "风", color: "#3aa37f", desc: "风压：强力击退，攻速更快" },
  metal: { name: "金", color: "#c2962f", desc: "破甲：降低防御" },
  wood: { name: "木", color: "#5d9a3a", desc: "生机：缠绕敌人，回复气血" },
};
D.WEAPONS = {
  sword: { name: "剑", icon: "剑" }, blade: { name: "刀", icon: "刀" }, spear: { name: "枪", icon: "枪" },
  fist: { name: "拳", icon: "拳" }, palm: { name: "掌", icon: "掌" }, finger: { name: "指", icon: "指" },
};

/* ---------- 品质 ---------- */
D.QUALITY = [
  { name: "凡品", color: "#7d7a70", mult: 1 },
  { name: "灵品", color: "#3f8f5a", mult: 1.25 },
  { name: "宝品", color: "#3a6fb0", mult: 1.55 },
  { name: "玄品", color: "#8a4fb8", mult: 1.9 },
  { name: "地品", color: "#c9812a", mult: 2.35 },
  { name: "天品", color: "#c43a31", mult: 3 },
];

/* ---------- 先天气运 ---------- */
// r: 稀有度 1-5；m: 属性修正；flag: 特殊效果
D.TRAITS = [
  { id: "t_yang", r: 5, name: "九阳之体", desc: "阳气修炼 +60%，火系伤害 +25%，但阴气修炼 -20%", m: { yangPct: 60, yinPct: -20, fire: 25 } },
  { id: "t_yin", r: 5, name: "九阴之体", desc: "阴气修炼 +60%，冰系伤害 +25%，但阳气修炼 -20%", m: { yinPct: 60, yangPct: -20, ice: 25 } },
  { id: "t_taiji", r: 5, name: "阴阳道体", desc: "阴阳二气修炼各 +35%，神通冷却 -15%", m: { yinPct: 35, yangPct: 35, stCdr: 15 } },
  { id: "t_swordbone", r: 4, name: "天生剑骨", desc: "剑类伤害 +30%，剑法领悟加快", m: { w_sword: 30, learn_sword: 50 } },
  { id: "t_titan", r: 4, name: "蛮荒战体", desc: "气血 +30%，防御 +15%", m: { hpPct: 30, defPct: 15 } },
  { id: "t_genius", r: 4, name: "绝世悟性", desc: "悟性 +25，修炼速度 +20%", m: { wis: 25, expPct: 20 } },
  { id: "t_fortune", r: 4, name: "天命之子", desc: "气运 +30，奇遇更易获得好结果", m: { luck: 30 } },
  { id: "t_ancestor", r: 4, name: "先祖庇佑", desc: "传承之力更盛：九阴九阳修炼 +25%，道心 +15", m: { yinPct: 25, yangPct: 25, mind: 15 } },
  { id: "t_alchemy", r: 3, name: "丹道奇才", desc: "炼丹成功率 +20%，丹药效果 +20%", m: { alchemy: 20, potion: 20 } },
  { id: "t_forge", r: 3, name: "神匠之手", desc: "炼器成功率 +20%，强化花费 -30%", m: { forge: 20, forgeCost: 30 } },
  { id: "t_wind", r: 3, name: "身轻如燕", desc: "身法 +15%，多一次闪避", m: { spdPct: 15, dash: 1 } },
  { id: "t_crit", r: 3, name: "一击必杀", desc: "暴击率 +8%，暴击伤害 +30%", m: { crit: 8, critDmg: 30 } },
  { id: "t_rage", r: 3, name: "战意沸腾", desc: "战意获取 +40%", m: { rage: 40 } },
  { id: "t_vampire", r: 3, name: "嗜血狂魔", desc: "攻击吸血 3%，但道心 -10", m: { lifesteal: 3, mind: -10 } },
  { id: "t_rich", r: 3, name: "富甲一方", desc: "开局灵石 +600，灵石收益 +20%", m: { stonePct: 20 }, flag: { stones: 600 } },
  { id: "t_charm", r: 3, name: "倾城之貌", desc: "与他人结交好感获得 +50%", m: { favor: 50 } },
  { id: "t_longlife", r: 3, name: "龟息长生", desc: "寿元 +20 年", m: { life: 20 } },
  { id: "t_heart", r: 3, name: "道心通明", desc: "道心 +25，心魔、走火入魔几率大减", m: { mind: 25 } },
  { id: "t_thunder", r: 3, name: "雷灵之躯", desc: "雷系伤害 +30%，雷劫伤害 -30%", m: { thunder: 30, tribRed: 30 } },
  { id: "t_blade", r: 3, name: "刀狂", desc: "刀类伤害 +25%，重击击退更远", m: { w_blade: 25 } },
  { id: "t_spear", r: 3, name: "龙胆", desc: "枪类伤害 +25%，暴击 +3%", m: { w_spear: 25, crit: 3 } },
  { id: "t_fist", r: 3, name: "铁拳", desc: "拳掌伤害 +20%，气血 +10%", m: { w_fist: 20, w_palm: 20, hpPct: 10 } },
  { id: "t_finger", r: 3, name: "玲珑指", desc: "指法伤害 +25%，真气 +20%", m: { w_finger: 25, mpPct: 20 } },
  { id: "t_luck2", r: 2, name: "福星高照", desc: "气运 +12，掉落 +15%", m: { luck: 12, dropPct: 15 } },
  { id: "t_smart", r: 2, name: "过目不忘", desc: "悟性 +12", m: { wis: 12 } },
  { id: "t_strong", r: 2, name: "天生神力", desc: "攻击 +10%", m: { atkPct: 10 } },
  { id: "t_tough", r: 2, name: "铜皮铁骨", desc: "防御 +12%", m: { defPct: 12 } },
  { id: "t_healthy", r: 2, name: "气血充盈", desc: "气血 +15%", m: { hpPct: 15 } },
  { id: "t_qi", r: 2, name: "丹田宽广", desc: "真气 +25%，真气恢复更快", m: { mpPct: 25, mpRegen: 30 } },
  { id: "t_merchant", r: 2, name: "巧舌如簧", desc: "商铺购买 -15%", m: { discount: 15 } },
  { id: "t_herb", r: 2, name: "识药", desc: "采药收获 +50%", m: { herb: 50 } },
  { id: "t_ambush", r: 1, name: "警觉", desc: "战斗开始获得 2 秒无敌，受到伤害 -5%", m: { dmgRed: 5 }, flag: { startGuard: 1 } },
  { id: "t_diligent", r: 1, name: "勤勉", desc: "闭关修炼 +10%", m: { closedPct: 10 } },
  { id: "t_frugal", r: 1, name: "节俭", desc: "开局灵石 +150", flag: { stones: 150 } },
  { id: "t_early", r: 1, name: "早慧", desc: "悟性 +6，但寿元 -5 年", m: { wis: 6, life: -5 } },
  { id: "t_lucky", r: 1, name: "小有福缘", desc: "气运 +6", m: { luck: 6 } },
  { id: "t_nimble", r: 1, name: "手脚麻利", desc: "身法 +6%", m: { spdPct: 6 } },
  { id: "t_hardy", r: 1, name: "耐打", desc: "气血 +6%", m: { hpPct: 6 } },
  // 负面
  { id: "t_short", r: 0, name: "天妒英才", desc: "寿元 -15 年，但修炼 +25%", m: { life: -15, expPct: 25 } },
  { id: "t_lonely", r: 0, name: "天煞孤星", desc: "结交好感 -40%，但攻击 +15%", m: { favor: -40, atkPct: 15 } },
  { id: "t_hunted", r: 0, name: "仇家遍地", desc: "游历中劫修更常出没，击败获得更多灵石", m: { stonePct: 30 }, flag: { hunted: 1 } },
];
D.TRAIT_RCOLOR = ["#6b5e57", "#3f8f5a", "#3a6fb0", "#8a4fb8", "#c9812a", "#c43a31"];

/* ---------- 功法 ---------- */
/* 招式 kind：arc 扇形 / thrust 突刺 / spin 回旋 / proj 飞弹 / ring 环射 / burst 定点爆发 /
   strike 天雷锁敌 / orbit 环绕 / beam 光束 / rain 落雨 / dashstrike 突进 / heal 回复 / field 领域 */
D.BASIC_WUJI = {
  sword: { name: "基础剑法", moves: [
    { k: "arc", r: 118, a: 120, m: 1.0, t: 0.22, lunge: 26, kb: 70 },
    { k: "arc", r: 118, a: 120, m: 1.0, t: 0.22, lunge: 26, kb: 70, flip: 1 },
    { k: "thrust", len: 170, w: 46, m: 1.5, t: 0.3, lunge: 60, kb: 200, fx: "heavy" },
  ] },
  blade: { name: "基础刀法", moves: [
    { k: "arc", r: 135, a: 160, m: 1.35, t: 0.32, lunge: 20, kb: 140, fx: "heavy" },
    { k: "arc", r: 135, a: 160, m: 1.35, t: 0.32, lunge: 20, kb: 140, flip: 1, fx: "heavy" },
    { k: "spin", r: 150, m: 2.1, t: 0.45, kb: 260, fx: "heavy" },
  ] },
  spear: { name: "基础枪法", moves: [
    { k: "thrust", len: 210, w: 40, m: 1.05, t: 0.25, lunge: 30, kb: 90 },
    { k: "thrust", len: 210, w: 40, m: 1.05, t: 0.25, lunge: 30, kb: 90 },
    { k: "arc", r: 190, a: 210, m: 1.5, t: 0.36, lunge: 0, kb: 220, fx: "heavy" },
  ] },
  fist: { name: "基础拳法", moves: [
    { k: "arc", r: 90, a: 70, m: 0.55, t: 0.12, lunge: 18, kb: 30 },
    { k: "arc", r: 90, a: 70, m: 0.55, t: 0.12, lunge: 18, kb: 30, flip: 1 },
    { k: "arc", r: 90, a: 70, m: 0.6, t: 0.12, lunge: 18, kb: 30 },
    { k: "arc", r: 90, a: 70, m: 0.6, t: 0.12, lunge: 18, kb: 30, flip: 1 },
    { k: "burst", at: 60, r: 110, m: 1.5, t: 0.3, kb: 260, fx: "heavy" },
  ] },
  palm: { name: "基础掌法", moves: [
    { k: "proj", n: 1, spread: 0, spd: 520, m: 1.0, life: 0.45, size: 34, pierce: 3, style: "palm", t: 0.28 },
    { k: "proj", n: 1, spread: 0, spd: 520, m: 1.0, life: 0.45, size: 34, pierce: 3, style: "palm", t: 0.28 },
    { k: "proj", n: 1, spread: 0, spd: 460, m: 2.0, life: 0.6, size: 60, pierce: 8, style: "palm", t: 0.42, kb: 260 },
  ] },
  finger: { name: "基础指法", moves: [
    { k: "proj", n: 1, spread: 0, spd: 900, m: 0.6, life: 0.5, size: 10, pierce: 1, style: "bolt", t: 0.14 },
    { k: "proj", n: 1, spread: 0, spd: 900, m: 0.6, life: 0.5, size: 10, pierce: 1, style: "bolt", t: 0.14 },
    { k: "proj", n: 3, spread: 22, spd: 900, m: 0.6, life: 0.5, size: 10, pierce: 1, style: "bolt", t: 0.24 },
  ] },
};

D.SKILLS = {
  /* ===== 武技（需对应兵器）===== */
  w_qingfeng: { type: "wuji", wt: "sword", q: 1, name: "青锋剑法", el: "metal", desc: "三式剑招，第三式斩出贯穿剑气。", moves: [
    { k: "arc", r: 125, a: 120, m: 1.05, t: 0.21, lunge: 30, kb: 70 },
    { k: "arc", r: 125, a: 120, m: 1.05, t: 0.21, lunge: 30, kb: 70, flip: 1 },
    { k: "thrust", len: 170, w: 46, m: 1.3, t: 0.3, lunge: 60, kb: 200, fx: "heavy", also: { k: "proj", n: 1, spd: 760, m: 1.2, life: 0.6, size: 40, pierce: 9, style: "sword" } },
  ] },
  w_liuyun: { type: "wuji", wt: "sword", q: 3, name: "流云剑诀", el: "wind", desc: "五式连环，剑随身走，末式剑气三分。", moves: [
    { k: "arc", r: 130, a: 130, m: 0.95, t: 0.17, lunge: 40, kb: 60 },
    { k: "arc", r: 130, a: 130, m: 0.95, t: 0.17, lunge: 40, kb: 60, flip: 1 },
    { k: "thrust", len: 190, w: 44, m: 1.1, t: 0.2, lunge: 90, kb: 90 },
    { k: "spin", r: 140, m: 1.3, t: 0.26, kb: 120 },
    { k: "arc", r: 140, a: 140, m: 1.3, t: 0.32, lunge: 30, kb: 220, fx: "heavy", also: { k: "proj", n: 3, spread: 28, spd: 800, m: 1.0, life: 0.6, size: 36, pierce: 9, style: "sword" } },
  ] },
  w_kuangdao: { type: "wuji", wt: "blade", q: 1, name: "狂风刀法", el: "wind", desc: "刀势如狂风，第三式旋身斩飞刀罡。", moves: [
    { k: "arc", r: 145, a: 170, m: 1.4, t: 0.3, lunge: 26, kb: 160, fx: "heavy" },
    { k: "arc", r: 145, a: 170, m: 1.4, t: 0.3, lunge: 26, kb: 160, flip: 1, fx: "heavy" },
    { k: "spin", r: 165, m: 2.1, t: 0.42, kb: 280, fx: "heavy", also: { k: "ring", n: 8, spd: 420, m: 0.7, life: 0.5, size: 26, style: "qi" } },
  ] },
  w_duanyue: { type: "wuji", wt: "blade", q: 3, name: "断岳刀诀", el: "metal", desc: "大开大合，末式一刀斩出地裂。", moves: [
    { k: "arc", r: 155, a: 180, m: 1.6, t: 0.3, lunge: 30, kb: 170, fx: "heavy" },
    { k: "arc", r: 155, a: 180, m: 1.6, t: 0.3, lunge: 30, kb: 170, flip: 1, fx: "heavy" },
    { k: "thrust", len: 320, w: 70, m: 2.8, t: 0.5, lunge: 20, kb: 300, fx: "heavy", shake: 10 },
  ] },
  w_youlong: { type: "wuji", wt: "spear", q: 1, name: "游龙枪法", el: "wind", desc: "枪出如龙，第三式横扫后带出枪芒。", moves: [
    { k: "thrust", len: 225, w: 40, m: 1.1, t: 0.23, lunge: 40, kb: 100 },
    { k: "thrust", len: 225, w: 40, m: 1.1, t: 0.23, lunge: 40, kb: 100 },
    { k: "arc", r: 200, a: 220, m: 1.5, t: 0.34, kb: 230, fx: "heavy", also: { k: "proj", n: 1, spd: 700, m: 1.1, life: 0.7, size: 30, pierce: 9, style: "qi" } },
  ] },
  w_bawang: { type: "wuji", wt: "spear", q: 3, name: "霸王枪", el: "fire", desc: "枪挑八方，末式连刺七枪。", moves: [
    { k: "thrust", len: 240, w: 44, m: 1.2, t: 0.22, lunge: 50, kb: 110 },
    { k: "arc", r: 210, a: 240, m: 1.4, t: 0.3, kb: 200 },
    { k: "thrust", len: 240, w: 44, m: 1.2, t: 0.22, lunge: 50, kb: 110 },
    { k: "thrust", len: 280, w: 60, m: 0.7, t: 0.5, lunge: 20, kb: 60, hits: 7, fx: "heavy" },
  ] },
  w_benglei: { type: "wuji", wt: "fist", q: 1, name: "崩雷拳", el: "thunder", desc: "拳挟雷音，第五拳震出雷环。", moves: [
    { k: "arc", r: 95, a: 75, m: 0.6, t: 0.11, lunge: 22, kb: 30 },
    { k: "arc", r: 95, a: 75, m: 0.6, t: 0.11, lunge: 22, kb: 30, flip: 1 },
    { k: "arc", r: 95, a: 75, m: 0.65, t: 0.11, lunge: 22, kb: 30 },
    { k: "arc", r: 95, a: 75, m: 0.65, t: 0.11, lunge: 22, kb: 30, flip: 1 },
    { k: "burst", at: 50, r: 150, m: 1.9, t: 0.3, kb: 300, fx: "heavy", style: "thunder" },
  ] },
  w_luohan: { type: "wuji", wt: "fist", q: 3, name: "伏魔金刚拳", el: "metal", desc: "佛门硬功，拳拳到肉，末式金刚降魔。", moves: [
    { k: "arc", r: 100, a: 80, m: 0.7, t: 0.1, lunge: 26, kb: 40 },
    { k: "arc", r: 100, a: 80, m: 0.7, t: 0.1, lunge: 26, kb: 40, flip: 1 },
    { k: "arc", r: 100, a: 80, m: 0.7, t: 0.1, lunge: 26, kb: 40 },
    { k: "arc", r: 100, a: 80, m: 0.75, t: 0.1, lunge: 26, kb: 40, flip: 1 },
    { k: "arc", r: 100, a: 80, m: 0.75, t: 0.1, lunge: 26, kb: 40 },
    { k: "burst", at: 70, r: 170, m: 2.6, t: 0.36, kb: 340, fx: "heavy", style: "gold", shake: 12 },
  ] },
  w_paishan: { type: "wuji", wt: "palm", q: 1, name: "排云掌", el: "wind", desc: "掌风如云，第三掌三道掌风齐出。", moves: [
    { k: "proj", n: 1, spd: 560, m: 1.05, life: 0.45, size: 38, pierce: 4, style: "palm", t: 0.26 },
    { k: "proj", n: 1, spd: 560, m: 1.05, life: 0.45, size: 38, pierce: 4, style: "palm", t: 0.26 },
    { k: "proj", n: 3, spread: 30, spd: 500, m: 1.4, life: 0.6, size: 52, pierce: 8, style: "palm", t: 0.4, kb: 240 },
  ] },
  w_lieyang: { type: "wuji", wt: "palm", q: 3, name: "九阳烈焰掌", el: "fire", desc: "《九阴九阳》阳篇掌法，掌落烈焰炸裂。", moves: [
    { k: "proj", n: 1, spd: 580, m: 1.2, life: 0.45, size: 42, pierce: 3, style: "fire", t: 0.25, explode: { r: 80, m: 0.6 } },
    { k: "proj", n: 1, spd: 580, m: 1.2, life: 0.45, size: 42, pierce: 3, style: "fire", t: 0.25, explode: { r: 80, m: 0.6 } },
    { k: "proj", n: 1, spd: 480, m: 2.4, life: 0.6, size: 72, pierce: 9, style: "fire", t: 0.42, kb: 280, explode: { r: 150, m: 1.2 } },
  ] },
  w_pojun: { type: "wuji", wt: "finger", q: 1, name: "破军指", el: "metal", desc: "指力凝如钢针，第三式五指齐发。", moves: [
    { k: "proj", n: 1, spd: 1000, m: 0.65, life: 0.5, size: 11, pierce: 2, style: "bolt", t: 0.13 },
    { k: "proj", n: 1, spd: 1000, m: 0.65, life: 0.5, size: 11, pierce: 2, style: "bolt", t: 0.13 },
    { k: "proj", n: 5, spread: 36, spd: 1000, m: 0.6, life: 0.5, size: 11, pierce: 2, style: "bolt", t: 0.22 },
  ] },
  w_xuanbing: { type: "wuji", wt: "finger", q: 3, name: "九阴玄冰指", el: "ice", desc: "《九阴九阳》阴篇指法，寒气透骨，冻结经脉。", moves: [
    { k: "proj", n: 2, spread: 8, spd: 950, m: 0.6, life: 0.55, size: 12, pierce: 3, style: "ice", t: 0.12 },
    { k: "proj", n: 2, spread: 8, spd: 950, m: 0.6, life: 0.55, size: 12, pierce: 3, style: "ice", t: 0.12 },
    { k: "proj", n: 2, spread: 8, spd: 950, m: 0.6, life: 0.55, size: 12, pierce: 3, style: "ice", t: 0.12 },
    { k: "beam", len: 520, w: 30, m: 2.0, t: 0.35, style: "ice" },
  ] },

  /* ===== 灵技 ===== */
  l_fireball: { type: "lingji", q: 1, name: "烈火诀", el: "fire", cost: 18, cd: 3.5, desc: "掷出炸裂的火球。", cast: [{ k: "proj", n: 1, spd: 620, m: 2.4, life: 0.9, size: 34, pierce: 1, style: "fire", explode: { r: 120, m: 1.4 } }] },
  l_iceshard: { type: "lingji", q: 1, name: "寒冰诀", el: "ice", cost: 20, cd: 4.5, desc: "周身迸射十二道冰棱。", cast: [{ k: "ring", n: 12, spd: 560, m: 1.1, life: 0.7, size: 16, pierce: 2, style: "ice" }] },
  l_thunder: { type: "lingji", q: 2, name: "掌心雷", el: "thunder", cost: 24, cd: 5, desc: "召落天雷，锁定附近五名敌人。", cast: [{ k: "strike", n: 5, m: 2.3, r: 70, delay: 0.25, range: 520 }] },
  l_windblade: { type: "lingji", q: 2, name: "回风剑阵", el: "wind", cost: 26, cd: 9, desc: "四柄飞剑环身，持续绞杀。", cast: [{ k: "orbit", n: 4, r: 110, m: 0.55, dur: 6, style: "sword" }] },
  l_goldbeam: { type: "lingji", q: 2, name: "金光咒", el: "metal", cost: 22, cd: 5, desc: "射出贯穿一切的金光。", cast: [{ k: "beam", len: 700, w: 44, m: 3.0, style: "gold" }] },
  l_vine: { type: "lingji", q: 2, name: "青藤缚", el: "wood", cost: 24, cd: 8, desc: "藤蔓缠绕一片敌人，并回复 8% 气血。", cast: [{ k: "field", at: 200, r: 150, m: 0.35, dur: 3, style: "vine", root: 1 }, { k: "heal", pct: 8 }] },
  l_swordrain: { type: "lingji", q: 4, name: "万剑归宗", el: "metal", cost: 45, cd: 10, desc: "万剑自天而落，覆盖大片区域。", cast: [{ k: "rain", n: 18, at: 220, area: 190, r: 55, m: 1.3, delay: 0.35, style: "sword" }] },
  l_firestorm: { type: "lingji", q: 4, name: "焚天火雨", el: "fire", cost: 45, cd: 10, desc: "火流星坠落，大地燃烧。", cast: [{ k: "rain", n: 12, at: 220, area: 200, r: 80, m: 1.6, delay: 0.5, style: "fire" }, { k: "field", at: 220, r: 170, m: 0.3, dur: 4, style: "fire" }] },
  l_blizzard: { type: "lingji", q: 4, name: "玄冰风暴", el: "ice", cost: 42, cd: 10, desc: "极寒风暴随身，冻结敌人。", cast: [{ k: "field", at: 0, r: 200, m: 0.45, dur: 5, style: "ice", follow: 1, slow: 1 }] },
  l_chainlight: { type: "lingji", q: 3, name: "九天雷引", el: "thunder", cost: 35, cd: 7, desc: "雷光连锁十次弹射。", cast: [{ k: "strike", n: 10, m: 1.7, r: 60, delay: 0.1, range: 620, chain: 1 }] },
  l_tornado: { type: "lingji", q: 3, name: "青冥旋风", el: "wind", cost: 30, cd: 6, desc: "放出吞噬敌人的旋风。", cast: [{ k: "proj", n: 1, spd: 240, m: 0.5, life: 2.4, size: 70, pierce: 999, style: "wind", tick: 0.15, pull: 1 }] },
  l_lifebloom: { type: "lingji", q: 3, name: "长生木灵", el: "wood", cost: 30, cd: 12, desc: "回复 25% 气血，并在周围生出毒藤。", cast: [{ k: "heal", pct: 25 }, { k: "ring", n: 10, spd: 300, m: 0.9, life: 0.9, size: 18, pierce: 3, style: "vine" }] },

  /* ===== 身法 ===== */
  s_taxue: { type: "shenfa", q: 1, name: "踏雪无痕", desc: "闪避次数 +1，距离更远。", dash: { dist: 210, cd: 0.62, charges: 2 } },
  s_huanying: { type: "shenfa", q: 2, name: "流光幻影", desc: "闪避时留下幻影吸引敌人，一秒后炸裂。", dash: { dist: 200, cd: 0.7, charges: 2, clone: 1 } },
  s_leidun: { type: "shenfa", q: 3, name: "雷遁", desc: "化雷而行，对路径上敌人造成雷伤。", dash: { dist: 240, cd: 0.7, charges: 2, trail: "thunder", m: 1.2 } },
  s_suodi: { type: "shenfa", q: 3, name: "缩地成寸", desc: "闪避距离极远，三次闪避。", dash: { dist: 300, cd: 0.8, charges: 3 } },
  s_fengshen: { type: "shenfa", q: 4, name: "风神步", desc: "三次闪避，冷却极短，闪避后下一击必暴。", dash: { dist: 230, cd: 0.45, charges: 3, critNext: 1 } },

  /* ===== 绝技（战意满时释放）===== */
  j_feixian: { type: "jueji", wt: "sword", q: 3, name: "天外飞仙", desc: "时间凝滞，剑光穿梭连斩八名敌人。", ult: "chain", m: 6, n: 8 },
  j_badao: { type: "jueji", wt: "blade", q: 3, name: "霸刀·断岳", desc: "蓄力劈出横贯战场的巨型刀罡。", ult: "slam", m: 9 },
  j_longyin: { type: "jueji", wt: "spear", q: 3, name: "龙吟破阵", desc: "枪化蛟龙，螺旋贯穿前方。", ult: "dragon", m: 7 },
  j_baili: { type: "jueji", wt: "fist", q: 3, name: "崩山百裂拳", desc: "瞬息打出数十拳，拳影如山。", ult: "barrage", m: 0.55, n: 30 },
  j_paishan: { type: "jueji", wt: "palm", q: 3, name: "排山倒海", desc: "巨掌横推，扫荡前方一切。", ult: "wave", m: 7 },
  j_tiangang: { type: "jueji", wt: "finger", q: 3, name: "天罡三指", desc: "三道指芒横扫战场。", ult: "sweep", m: 3.2 },
  j_nuyi: { type: "jueji", wt: "any", q: 1, name: "怒海狂澜", desc: "任意兵器可用：以身为中心震荡四方。", ult: "nova", m: 5 },

  /* ===== 心法 ===== */
  x_tuna: { type: "xinfa", q: 0, name: "吐纳术", desc: "最基础的吐纳法门。修炼 +10%。", m: { expPct: 10 } },
  x_changchun: { type: "xinfa", q: 2, name: "长春功", desc: "气血 +18%，战斗中缓慢回复气血。", m: { hpPct: 18, regen: 0.6 } },
  x_zixia: { type: "xinfa", q: 2, name: "紫霞神功", desc: "真气 +30%，暴击 +5%，修炼 +10%。", m: { mpPct: 30, crit: 5, expPct: 10 } },
  x_jingang: { type: "xinfa", q: 2, name: "金刚不坏诀", desc: "防御 +25%，受到伤害 -8%。", m: { defPct: 25, dmgRed: 8 } },
  x_taixu: { type: "xinfa", q: 3, name: "太虚剑意", desc: "剑类伤害 +30%，暴击伤害 +20%。", m: { w_sword: 30, critDmg: 20 } },
  x_lihuo: { type: "xinfa", q: 3, name: "离火真诀", desc: "火系伤害 +30%，阳气修炼 +30%。", m: { fire: 30, yangPct: 30 } },
  x_xuanbing: { type: "xinfa", q: 3, name: "玄冰真经", desc: "冰系伤害 +30%，阴气修炼 +30%。", m: { ice: 30, yinPct: 30 } },
  x_tianlei: { type: "xinfa", q: 3, name: "天雷正法", desc: "雷系伤害 +30%，雷劫伤害 -25%。", m: { thunder: 30, tribRed: 25 } },
  x_kuangzhan: { type: "xinfa", q: 3, name: "狂战诀", desc: "攻击 +18%，战意获取 +30%。", m: { atkPct: 18, rage: 30 } },
  x_taishang: { type: "xinfa", q: 5, name: "太上忘情录", desc: "修炼 +35%，道心 +20，全伤害 +12%。", m: { expPct: 35, mind: 20, dmgPct: 12 } },

  /* ===== 神通（九阴九阳与奇缘）===== */
  st_qiankun: { type: "shentong", q: 4, name: "乾坤挪移", desc: "瞬移至准星处，将周围敌方弹幕尽数挪移反击。", cd: 10, cost: 20, src: "三阴三阳解锁" },
  st_jiuyang: { type: "shentong", q: 4, name: "九阳焚天", desc: "阳气外放，烈焰新星并留下火海。", cd: 14, cost: 30, src: "阳篇四层解锁" },
  st_jiuyin: { type: "shentong", q: 4, name: "九阴玄冰", desc: "阴气凝霜，冻结周围全部敌人 2.5 秒。", cd: 14, cost: 30, src: "阴篇四层解锁" },
  st_sanying: { type: "shentong", q: 5, name: "三影分身", desc: "化出两道影身，随你出招 10 秒。", cd: 24, cost: 40, src: "五阴五阳解锁" },
  st_xueyi: { type: "shentong", q: 5, name: "血翼", desc: "背生血翼 8 秒：身法 +50%，吸血 15%，免疫地面伤害。", cd: 28, cost: 35, src: "击败血族亲王后领悟" },
  st_wangu: { type: "shentong", q: 5, name: "万蛊噬心", desc: "金蚕蛊母放出蛊群，追咬敌人 6 秒。", cd: 18, cost: 30, src: "九黎蛊池试炼获得" },
  st_guiyi: { type: "shentong", q: 5, name: "阴阳归一", desc: "太极图覆盖全场，造成巨额伤害并回复气血。", cd: 45, cost: 60, src: "九阴九阳圆满" },
};

/* ---------- 物品 ---------- */
D.ITEMS = {
  // 丹药
  p_hp1: { kind: "pill", q: 0, name: "回春丹", price: 30, desc: "战斗中回复 35% 气血。", use: { heal: 35 } },
  p_hp2: { kind: "pill", q: 2, name: "大还丹", price: 260, desc: "战斗中回复 65% 气血。", use: { heal: 65 } },
  p_mp: { kind: "pill", q: 0, name: "回气丹", price: 35, desc: "战斗中回复 60% 真气。", use: { mana: 60 } },
  p_exp1: { kind: "pill", q: 1, name: "聚气丹", price: 120, desc: "增加当前境界所需修为的 10%。丹毒 +15。", use: { exp: 10, tox: 15 } },
  p_exp2: { kind: "pill", q: 2, name: "培元丹", price: 600, desc: "增加当前境界所需修为的 18%。丹毒 +20。", use: { exp: 18, tox: 20 } },
  p_exp3: { kind: "pill", q: 4, name: "九转玄丹", price: 4000, desc: "增加当前境界所需修为的 30%。丹毒 +25。", use: { exp: 30, tox: 25 } },
  p_b1: { kind: "pill", q: 2, name: "淬脉丹", price: 800, desc: "冲击任督二脉所需，突破先天必备。", brk: 1 },
  p_b2: { kind: "pill", q: 3, name: "凝神丹", price: 3000, desc: "凝练神意，突破宗师必备。", brk: 2 },
  p_b3: { kind: "pill", q: 3, name: "结金丹", price: 12000, desc: "阴阳相济结金丹，突破金丹必备。", brk: 3 },
  p_b4: { kind: "pill", q: 4, name: "化婴丹", price: 50000, desc: "破丹成婴，突破元婴必备。", brk: 4 },
  p_b5: { kind: "pill", q: 5, name: "通神丹", price: 200000, desc: "引动天劫，突破化神必备。", brk: 5 },
  p_yin: { kind: "pill", q: 2, name: "阴元丹", price: 400, desc: "增加阴气（本层所需的 20%）。", use: { yin: 20, tox: 10 } },
  p_yang: { kind: "pill", q: 2, name: "阳元丹", price: 400, desc: "增加阳气（本层所需的 20%）。", use: { yang: 20, tox: 10 } },
  p_life: { kind: "pill", q: 4, name: "延寿丹", price: 8000, desc: "寿元 +10 年（每个大境界限服一枚）。", use: { life: 10 } },
  p_wis: { kind: "pill", q: 3, name: "悟道丹", price: 3000, desc: "悟性 +3（最多服用五枚）。", use: { wis: 3 } },
  p_cure: { kind: "pill", q: 1, name: "疗伤丹", price: 150, desc: "立即治愈伤势。", use: { cure: 1 } },
  p_detox: { kind: "pill", q: 1, name: "清心丹", price: 200, desc: "丹毒 -50，道心 +2。", use: { detox: 50, mind: 2 } },
  p_root: { kind: "pill", q: 4, name: "洗灵丹", price: 6000, desc: "随机提升一项灵根 10 点。", use: { root: 10 } },
  // 灵草
  h0: { kind: "herb", q: 0, name: "青灵草", price: 12, desc: "最常见的灵草。" },
  h1: { kind: "herb", q: 1, name: "血参", price: 40, desc: "补益气血的灵参。" },
  h2: { kind: "herb", q: 2, name: "火灵芝", price: 150, desc: "生于火脉，蕴含阳气。" },
  h3: { kind: "herb", q: 3, name: "天山雪莲", price: 500, desc: "生于绝寒之地，蕴含阴气。" },
  h4: { kind: "herb", q: 4, name: "龙血草", price: 2000, desc: "传说以龙血浇灌而生。" },
  h5: { kind: "herb", q: 5, name: "九叶仙芝", price: 8000, desc: "仙家灵植，万年一见。" },
  // 妖丹
  c0: { kind: "core", q: 0, name: "一阶妖丹", price: 20, desc: "低阶妖兽内丹。" },
  c1: { kind: "core", q: 1, name: "二阶妖丹", price: 80, desc: "先天妖兽内丹。" },
  c2: { kind: "core", q: 2, name: "三阶妖丹", price: 300, desc: "宗师级妖兽内丹。" },
  c3: { kind: "core", q: 3, name: "四阶妖丹", price: 1200, desc: "金丹级妖兽内丹。" },
  c4: { kind: "core", q: 4, name: "五阶妖丹", price: 5000, desc: "元婴级妖兽内丹。" },
  c5: { kind: "core", q: 5, name: "六阶妖丹", price: 20000, desc: "化神级妖兽内丹。" },
  // 矿石
  o0: { kind: "ore", q: 0, name: "玄铁", price: 15, desc: "炼器常用金属。" },
  o1: { kind: "ore", q: 1, name: "赤铜", price: 60, desc: "炼器材料。" },
  o2: { kind: "ore", q: 2, name: "精金", price: 240, desc: "炼器材料。" },
  o3: { kind: "ore", q: 3, name: "万年寒铁", price: 900, desc: "炼器材料。" },
  o4: { kind: "ore", q: 4, name: "星辰铁", price: 3600, desc: "炼器材料。" },
  o5: { kind: "ore", q: 5, name: "天外陨铁", price: 14000, desc: "炼器材料。" },
  // 奇物
  m_ice: { kind: "mat", q: 4, name: "千年寒冰", price: 5000, desc: "至阴之物，炼化可得大量阴气。", use: { yin: 80 } },
  m_fire: { kind: "mat", q: 4, name: "地心火莲", price: 5000, desc: "至阳之物，炼化可得大量阳气。", use: { yang: 80 } },
  m_blood: { kind: "mat", q: 3, name: "血魂晶", price: 1500, desc: "血族的精血结晶。可炼化修为。", use: { exp: 12 } },
  m_scroll: { kind: "mat", q: 1, name: "藏宝图残片", price: 100, desc: "集齐三片可前往宝藏所在（使用时合成）。", use: { map: 1 } },
  // 礼物
  g_wine: { kind: "gift", q: 0, name: "桃花酿", price: 40, desc: "赠人美酒，好感 +8。", gift: 8 },
  g_jade: { kind: "gift", q: 1, name: "羊脂玉佩", price: 150, desc: "温润玉佩，好感 +18。", gift: 18 },
  g_qin: { kind: "gift", q: 2, name: "焦尾古琴", price: 600, desc: "名琴，好感 +35。", gift: 35 },
  g_pearl: { kind: "gift", q: 3, name: "南海明珠", price: 2000, desc: "稀世明珠，好感 +60。", gift: 60 },
};

// 功法秘籍作为物品：book_<skillId>
D.bookPrice = q => [150, 500, 1600, 5000, 16000, 50000][q];

/* ---------- 装备 ---------- */
D.EQUIP_NAMES = {
  sword: ["铁剑", "青钢剑", "秋水剑", "赤霄剑", "玄冥剑", "斩仙剑"],
  blade: ["朴刀", "雁翎刀", "鬼头大刀", "赤焰刀", "玄冰刀", "开天刀"],
  spear: ["白蜡枪", "梨花枪", "虎头湛金枪", "赤龙枪", "寒星枪", "破天神枪"],
  fist: ["铁拳套", "精钢拳套", "虎爪拳套", "赤炎拳套", "玄武拳套", "镇岳神拳"],
  palm: ["铁扇", "折枝扇", "寒玉扇", "离火扇", "阴阳扇", "乾坤扇"],
  finger: ["铁指环", "玉指环", "灵犀指环", "赤阳指环", "玄阴指环", "太虚指环"],
  armor: ["粗布衣", "皮甲", "玄铁软甲", "云锦法袍", "龙鳞甲", "天蚕仙衣"],
  acc: ["木簪", "青玉佩", "灵犀佩", "乾坤镯", "阴阳鱼佩", "混元珠"],
};
D.AFFIXES = [
  { k: "atkPct", name: "攻击", v: [4, 12], pct: 1 },
  { k: "hpPct", name: "气血", v: [5, 14], pct: 1 },
  { k: "defPct", name: "防御", v: [5, 14], pct: 1 },
  { k: "crit", name: "暴击率", v: [2, 6], pct: 1 },
  { k: "critDmg", name: "暴击伤害", v: [8, 25], pct: 1 },
  { k: "spdPct", name: "身法", v: [3, 8], pct: 1 },
  { k: "lifesteal", name: "吸血", v: [1, 3], pct: 1 },
  { k: "cdr", name: "灵技冷却", v: [4, 10], pct: 1 },
  { k: "rage", name: "战意获取", v: [8, 20], pct: 1 },
  { k: "mpPct", name: "真气", v: [8, 20], pct: 1 },
  { k: "fire", name: "火系伤害", v: [6, 16], pct: 1 },
  { k: "ice", name: "冰系伤害", v: [6, 16], pct: 1 },
  { k: "thunder", name: "雷系伤害", v: [6, 16], pct: 1 },
  { k: "bossDmg", name: "首领伤害", v: [6, 16], pct: 1 },
  { k: "expPct", name: "修炼速度", v: [3, 8], pct: 1 },
  { k: "dmgRed", name: "减伤", v: [2, 5], pct: 1 },
];

/* ---------- 敌人 ---------- */
// sp: 精灵键或 "p:类型" 程序化绘制；h 高度；ai 行为；hp/atk/def 倍率；el 元素
D.ENEMIES = {
  wolf: { name: "野狼", sp: "wolf", h: 70, ai: "melee", hp: 0.8, atk: 0.9, spd: 170, exp: 1 },
  tiger: { name: "花斑虎", sp: "tiger", h: 90, ai: "charger", hp: 1.5, atk: 1.2, spd: 140, exp: 1.6 },
  snake: { name: "青竹蛇", sp: "snake", h: 76, ai: "ranged", hp: 0.8, atk: 0.9, spd: 90, exp: 1.2, el: "wood", shot: "poison" },
  bandit: { name: "黑风寨山贼", sp: "playerM", tint: "#3a2a22", h: 84, ai: "human", hp: 1, atk: 1, spd: 150, exp: 1.2, wt: "blade", stone: 2 },
  archer: { name: "山贼弩手", sp: "playerM", tint: "#4d3b24", h: 82, ai: "ranged", hp: 0.7, atk: 0.9, spd: 120, exp: 1.2, shot: "arrow", stone: 2 },
  guard: { name: "杨家护院", sp: "playerM", tint: "#2c3e50", h: 84, ai: "human", hp: 1, atk: 1, spd: 150, exp: 1, wt: "sword", stone: 1 },
  ape: { name: "山魈", sp: "boss", tint: "#5b4630", h: 92, ai: "melee", hp: 2.2, atk: 1.4, spd: 120, exp: 2 },
  // 苗疆
  spider: { name: "毒蛛", sp: "p:spider", h: 50, ai: "swarm", hp: 0.5, atk: 0.7, spd: 190, exp: 0.6, el: "wood" },
  gu: { name: "噬心蛊", sp: "p:bug", h: 36, ai: "swarm", hp: 0.35, atk: 0.6, spd: 220, exp: 0.4, el: "wood" },
  wushen: { name: "巫神教徒", sp: "playerF", tint: "#3d2f4f", h: 84, ai: "caster", hp: 0.9, atk: 1.1, spd: 110, exp: 1.4, el: "wood", stone: 3 },
  python: { name: "瘴气毒蟒", sp: "snake", tint: "#4f7a2a", h: 100, ai: "ranged", hp: 1.6, atk: 1.1, spd: 90, exp: 1.8, el: "wood", shot: "poison3" },
  corpse: { name: "尸蛊傀儡", sp: "boss", tint: "#3f5a3a", h: 100, ai: "melee", hp: 2.6, atk: 1.3, spd: 85, exp: 2, split: "gu" },
  // 火域
  firewolf: { name: "赤焰狼", sp: "wolf", tint: "#b8331c", h: 74, ai: "melee", hp: 0.9, atk: 1, spd: 190, exp: 1.1, el: "fire" },
  firetiger: { name: "炎纹虎", sp: "tiger", tint: "#c2461f", h: 96, ai: "charger", hp: 1.6, atk: 1.3, spd: 150, exp: 1.8, el: "fire", trail: "fire" },
  firespirit: { name: "火灵", sp: "p:spirit", color: "#e2572b", h: 54, ai: "ranged", hp: 0.7, atk: 1.1, spd: 130, exp: 1.2, el: "fire", shot: "fire3" },
  fentian: { name: "焚天谷叛徒", sp: "playerM", tint: "#8a2d1c", h: 84, ai: "human", hp: 1.1, atk: 1.1, spd: 160, exp: 1.5, wt: "palm", el: "fire", stone: 4 },
  lavagolem: { name: "熔岩傀儡", sp: "boss", tint: "#9c2f12", h: 108, ai: "melee", hp: 3, atk: 1.5, spd: 80, exp: 2.4, el: "fire", deathBoom: 1 },
  // 冰原
  snowwolf: { name: "雪原狼", sp: "wolf", tint: "#cfe3ee", h: 74, ai: "melee", hp: 0.9, atk: 1, spd: 200, exp: 1.1, el: "ice", tintA: 0.55 },
  icespirit: { name: "冰魄", sp: "p:spirit", color: "#62b6dc", h: 54, ai: "ranged", hp: 0.8, atk: 1, spd: 120, exp: 1.2, el: "ice", shot: "ice5" },
  icebear: { name: "玄冰巨熊", sp: "boss", tint: "#9fc6d9", h: 112, ai: "charger", hp: 3, atk: 1.5, spd: 120, exp: 2.4, el: "ice", tintA: 0.6 },
  icepalace: { name: "冰宫叛徒", sp: "playerF", tint: "#6f9fb8", h: 84, ai: "human", hp: 1.1, atk: 1.1, spd: 170, exp: 1.5, wt: "finger", el: "ice", stone: 4 },
  // 血原
  bat: { name: "血蝠", sp: "p:bat", h: 44, ai: "swarm", hp: 0.45, atk: 0.8, spd: 250, exp: 0.5, lifesteal: 1 },
  vampire: { name: "血族侍从", sp: "playerM", tint: "#5a0f1a", h: 86, ai: "human", hp: 1.2, atk: 1.2, spd: 185, exp: 1.6, wt: "finger", lifesteal: 1, stone: 5 },
  scorpion: { name: "沙蝎", sp: "p:scorpion", h: 60, ai: "charger", hp: 1.3, atk: 1.2, spd: 150, exp: 1.4, el: "metal" },
  werewolf: { name: "月狼人", sp: "wolf", tint: "#2a1b24", h: 96, ai: "charger", hp: 2, atk: 1.4, spd: 200, exp: 2 },
  // 九天
  soldier: { name: "天兵", sp: "playerM", tint: "#b89434", h: 88, ai: "human", hp: 1.3, atk: 1.2, spd: 170, exp: 1.6, wt: "spear", el: "metal", stone: 6 },
  thunderling: { name: "雷灵", sp: "p:spirit", color: "#8e6ee0", h: 56, ai: "ranged", hp: 0.8, atk: 1.2, spd: 150, exp: 1.3, el: "thunder", shot: "thunder" },
  demon: { name: "天魔傀儡", sp: "boss", tint: "#2b1840", h: 110, ai: "melee", hp: 3.2, atk: 1.6, spd: 100, exp: 2.6, el: "thunder" },
  demonguard: { name: "魔将", sp: "playerM", tint: "#261133", h: 92, ai: "human", hp: 2.2, atk: 1.4, spd: 180, exp: 2.4, wt: "blade", stone: 10 },
  // 特殊
  thunderspirit: { name: "劫雷之灵", sp: "p:spirit", color: "#b69cff", h: 60, ai: "ranged", hp: 1, atk: 1.3, spd: 170, exp: 1, el: "thunder", shot: "thunder" },
};

/* ---------- 首领 ---------- */
// pat: 招式轮换；phases: 半血/三成血狂暴
D.BOSSES = {
  b_elder: { name: "杨家大长老·杨天雄", title: "家族夺权者", sp: "playerM", tint: "#1b1b28", h: 104, hp: 9, atk: 1.6, spd: 160, human: 1, wt: "palm", pat: ["palmWave", "dashCombo", "ring", "summon"], summon: "guard", el: "metal" },
  b_yanglie: { name: "杨家少主·杨烈", title: "嫡系天骄", sp: "playerM", tint: "#3b2230", h: 96, hp: 7, atk: 1.4, spd: 190, human: 1, wt: "sword", pat: ["dashCombo", "swordFan", "dashCombo", "spiral"], el: "metal" },
  b_heifeng: { name: "黑风寨主·熊霸", title: "绿林悍匪", sp: "boss", tint: "#3a2a1a", h: 120, hp: 5.5, atk: 1.5, spd: 130, pat: ["charge", "slam", "charge", "summon"], summon: "bandit" },
  b_wushen: { name: "巫神教主·乌蚩", title: "万蛊之主", sp: "playerF", tint: "#2a1a3d", h: 108, hp: 10, atk: 1.6, spd: 140, human: 1, wt: "finger", pat: ["poisonRain", "summon", "spiral", "circles", "summon"], summon: "gu", el: "wood" },
  b_qilin: { name: "火麒麟", title: "焚天神兽", sp: "tiger", tint: "#d0461a", tintA: 0.5, h: 150, hp: 12, atk: 1.7, spd: 170, pat: ["charge", "fireNova", "meteor", "charge", "spiral"], el: "fire", trail: "fire" },
  b_icepython: { name: "冰冻巨蟒", title: "寒潭之主", sp: "snake", tint: "#8fd0ee", tintA: 0.55, h: 170, hp: 13, atk: 1.7, spd: 110, pat: ["iceBreath", "circles", "ring", "laser", "summon"], summon: "icespirit", el: "ice" },
  b_vampire: { name: "血族亲王·维克多", title: "该隐后裔", sp: "playerM", tint: "#6d0b18", tintA: 0.55, h: 108, hp: 13, atk: 1.8, spd: 220, human: 1, wt: "finger", pat: ["blink", "batSwarm", "spiral", "blink", "bloodLaser"], summon: "bat", lifesteal: 1 },
  b_tianmo: { name: "天魔·玄冥", title: "万劫之源", sp: "boss", tint: "#1a0b2e", tintA: 0.55, h: 170, hp: 16, atk: 2, spd: 150, pat: ["laser", "meteor", "spiral", "blink", "circles", "summon", "ring"], summon: "demonguard", el: "thunder", final: 1 },
  b_demon: { name: "心魔", title: "心中之贼", mirror: 1, sp: "playerM", tint: "#101010", tintA: 0.6, h: 96, hp: 6, atk: 1.3, spd: 200, human: 1, pat: ["dashCombo", "blink", "swordFan", "ring"] },
};

/* ---------- 地域 ---------- */
D.REGIONS = [
  { id: 0, name: "江南·永安州", short: "江南", realm: 0, center: [24, 66], biome: "plain", lv: [0, 3], ground: "#e9e1cc", tint: "#6f8f6a",
    enemies: ["wolf", "tiger", "snake", "bandit", "archer", "ape"], desc: "烟雨江南，杨家世代盘踞于此。" },
  { id: 1, name: "苗疆·十万大山", short: "苗疆", realm: 1, center: [72, 70], biome: "jungle", lv: [3, 6], ground: "#dfe0c3", tint: "#4f7a4a",
    enemies: ["spider", "gu", "wushen", "python", "corpse"], desc: "瘴气弥漫，九黎圣族与巫神教世代相争。" },
  { id: 2, name: "南荒·赤炎火域", short: "火域", realm: 2, center: [120, 64], biome: "volcano", lv: [6, 9], ground: "#ead6c0", tint: "#b0532c",
    enemies: ["firewolf", "firetiger", "firespirit", "fentian", "lavagolem"], desc: "地火翻涌，至阳之地。九阳之气于此最盛。" },
  { id: 3, name: "北冥·万里冰原", short: "冰原", realm: 3, center: [120, 20], biome: "snow", lv: [9, 12], ground: "#eef1f1", tint: "#6f9fb8",
    enemies: ["snowwolf", "icespirit", "icebear", "icepalace"], desc: "终年飞雪的极阴之地，传说寒潭中有巨蟒盘踞。" },
  { id: 4, name: "西漠·血月荒原", short: "血原", realm: 4, center: [72, 22], biome: "desert", lv: [12, 15], ground: "#ecdcc0", tint: "#8a3a2c",
    enemies: ["bat", "vampire", "scorpion", "werewolf"], desc: "血月当空，来自西方的血族在此建起古堡。" },
  { id: 5, name: "九天·天门遗境", short: "九天", realm: 5, center: [24, 20], biome: "heaven", lv: [15, 18], ground: "#ece8f0", tint: "#6a5a9a",
    enemies: ["soldier", "thunderling", "demon", "demonguard"], desc: "悬空仙山与破碎天门，天魔在此窥伺人间。" },
];

/* ---------- 固定地点 ---------- */
// type: city 城镇 / sect 宗门 / lair 妖巢(可重复) / boss 首领 / realm 秘境 / land 宝地 / story 剧情
D.POIS = [
  // 江南
  { id: "cliff", r: 0, type: "story", name: "落魂崖", pos: [12, 76], icon: "崖", desc: "你坠崖之处。崖底石洞中留有先祖遗骨。可在此闭关。", cultivate: { exp: 1.3 } },
  { id: "yongan", r: 0, type: "city", name: "永安城", pos: [26, 64], icon: "城", services: ["shop", "alchemy", "forge", "inn", "bounty", "tele"], desc: "江南第一大城，商旅辐辏。" },
  { id: "yangjia", r: 0, type: "story", name: "杨家庄", pos: [38, 56], icon: "庄", desc: "你的家族所在。门口的石狮子依旧，人心却早已变了。" },
  { id: "qingyun", r: 0, type: "sect", name: "青云剑宗", pos: [16, 52], icon: "宗", sect: "qingyun", desc: "江南剑道第一宗门。" },
  { id: "heifeng", r: 0, type: "lair", name: "黑风寨", pos: [40, 74], icon: "寨", foes: ["bandit", "archer", "bandit"], waves: 3, lv: 2, boss: "b_heifeng", desc: "盘踞山岭的悍匪。" },
  { id: "langya", r: 0, type: "lair", name: "狼牙谷", pos: [10, 62], icon: "兽", foes: ["wolf", "wolf", "tiger"], waves: 2, lv: 0, desc: "狼群出没的山谷，适合初学者磨炼。" },
  { id: "jianzhong", r: 0, type: "realm", name: "古剑冢", pos: [32, 80], icon: "秘", lv: 2, foes: ["guard", "ape", "snake"], desc: "上古剑修埋剑之地，剑意犹存。" },
  // 苗疆
  { id: "jiuli", r: 1, type: "city", name: "九黎寨", pos: [68, 72], icon: "寨", services: ["shop", "alchemy", "inn", "bounty", "tele"], desc: "九黎圣族世居的吊脚楼群。" },
  { id: "jiulisect", r: 1, type: "sect", name: "九黎圣族", pos: [62, 64], icon: "宗", sect: "jiuli", desc: "蚩尤后裔，精通蛊术。" },
  { id: "wangu", r: 1, type: "boss", name: "万蛊窟", pos: [84, 78], icon: "窟", boss: "b_wushen", lv: 7, foes: ["gu", "spider", "wushen"], desc: "巫神教总坛，万蛊之源。" },
  { id: "zhangdu", r: 1, type: "lair", name: "瘴毒林", pos: [58, 80], icon: "兽", foes: ["spider", "python", "gu"], waves: 3, lv: 4, desc: "瘴气弥漫，毒物横行。" },
  { id: "gushen", r: 1, type: "realm", name: "蛊神遗迹", pos: [80, 62], icon: "秘", lv: 5, foes: ["corpse", "wushen", "gu"], desc: "上古蛊神陨落之处。" },
  // 火域
  { id: "chiyan", r: 2, type: "city", name: "赤炎城", pos: [116, 70], icon: "城", services: ["shop", "alchemy", "forge", "inn", "bounty", "tele"], desc: "建于火山脚下的石城，以炼器闻名。" },
  { id: "fentiangu", r: 2, type: "sect", name: "焚天谷", pos: [106, 60], icon: "宗", sect: "fentian", desc: "修炼火之道的宗门。" },
  { id: "qilin", r: 2, type: "boss", name: "麒麟火山", pos: [128, 56], icon: "山", boss: "b_qilin", lv: 8, foes: ["firewolf", "firespirit"], desc: "火麒麟栖身之所。" },
  { id: "huomai", r: 2, type: "land", name: "地心火脉", pos: [122, 78], icon: "阳", desc: "至阳之地。在此闭关可汲取大量阳气。", cultivate: { yang: 3, exp: 1.1 } },
  { id: "rongyan", r: 2, type: "lair", name: "熔岩窟", pos: [110, 76], icon: "兽", foes: ["firewolf", "lavagolem", "firespirit"], waves: 3, lv: 7, desc: "岩浆横流的地窟。" },
  { id: "yandi", r: 2, type: "realm", name: "炎帝陵", pos: [132, 70], icon: "秘", lv: 8, foes: ["fentian", "lavagolem", "firetiger"], desc: "上古炎帝陵寝。" },
  // 冰原
  { id: "beiming", r: 3, type: "city", name: "北冥城", pos: [116, 24], icon: "城", services: ["shop", "alchemy", "inn", "bounty", "tele"], desc: "冰原上唯一的城池，冰雕玉砌。" },
  { id: "binggong", r: 3, type: "sect", name: "冰宫", pos: [128, 14], icon: "宗", sect: "binggong", desc: "修炼寒冰真气的隐世宗门。" },
  { id: "hantan", r: 3, type: "boss", name: "冰蟒寒潭", pos: [104, 12], icon: "潭", boss: "b_icepython", lv: 11, foes: ["icespirit", "snowwolf"], desc: "冰冻巨蟒沉睡于此。潭底有千年寒冰。" },
  { id: "xuanbing", r: 3, type: "land", name: "玄冰洞", pos: [132, 28], icon: "阴", desc: "至阴之地。在此闭关可汲取大量阴气。", cultivate: { yin: 3, exp: 1.1 } },
  { id: "xueyuan", r: 3, type: "lair", name: "雪狼原", pos: [108, 30], icon: "兽", foes: ["snowwolf", "snowwolf", "icebear"], waves: 3, lv: 10, desc: "狼嚎终夜不绝。" },
  { id: "bingfeng", r: 3, type: "realm", name: "冰封仙府", pos: [124, 36], icon: "秘", lv: 11, foes: ["icepalace", "icebear", "icespirit"], desc: "被冰封的上古仙人洞府。" },
  // 血原
  { id: "xueyue", r: 4, type: "city", name: "血月城", pos: [74, 26], icon: "城", services: ["shop", "alchemy", "forge", "inn", "bounty", "tele"], desc: "东西商路交汇之城，夜里常有人失踪。" },
  { id: "dadao", r: 4, type: "sect", name: "大漠刀宗", pos: [62, 30], icon: "宗", sect: "dadao", desc: "镇守大漠、对抗血族的刀客宗门。" },
  { id: "gubao", r: 4, type: "boss", name: "血族古堡", pos: [84, 14], icon: "堡", boss: "b_vampire", lv: 14, foes: ["vampire", "bat", "werewolf"], desc: "黑色古堡，血月之下，蝙蝠成群。" },
  { id: "liusha", r: 4, type: "lair", name: "流沙地宫", pos: [60, 16], icon: "兽", foes: ["scorpion", "werewolf", "bat"], waves: 3, lv: 13, desc: "流沙之下埋着古国宫殿。" },
  { id: "shahai", r: 4, type: "realm", name: "沙海遗城", pos: [82, 32], icon: "秘", lv: 14, foes: ["vampire", "scorpion", "werewolf"], desc: "被风沙吞没的古城。" },
  // 九天
  { id: "tianmenguan", r: 5, type: "city", name: "天门关", pos: [28, 24], icon: "关", services: ["shop", "alchemy", "forge", "inn", "tele"], desc: "人间最后一座关隘，其上便是天门。" },
  { id: "tiandao", r: 5, type: "sect", name: "天道宫", pos: [14, 30], icon: "宗", sect: "tiandao", desc: "守护天门的古老宗门。" },
  { id: "leichi", r: 5, type: "lair", name: "雷池", pos: [36, 12], icon: "雷", foes: ["thunderling", "soldier", "thunderling"], waves: 3, lv: 16, desc: "天雷汇聚之池。" },
  { id: "tianmo", r: 5, type: "boss", name: "天魔殿", pos: [14, 10], icon: "魔", boss: "b_tianmo", lv: 18, foes: ["demon", "demonguard"], desc: "天门之后，天魔盘踞的殿宇。" },
  { id: "taigu", r: 5, type: "realm", name: "太古战场", pos: [30, 36], icon: "秘", lv: 17, foes: ["soldier", "demon", "demonguard"], desc: "神魔大战的遗迹。" },
];

/* ---------- 宗门 ---------- */
D.SECTS = {
  qingyun: { name: "青云剑宗", r: 0, style: "剑道正宗", shop: ["book_w_qingfeng", "book_w_liuyun", "book_x_taixu", "book_j_feixian", "book_s_taxue", "p_b1", "p_exp1", "p_hp1"] },
  jiuli: { name: "九黎圣族", r: 1, style: "蛊毒与指法", shop: ["book_w_pojun", "book_l_vine", "book_l_lifebloom", "book_x_changchun", "book_j_tiangang", "p_b1", "p_b2", "p_exp1", "p_cure"] },
  fentian: { name: "焚天谷", r: 2, style: "离火与掌刀", shop: ["book_w_lieyang", "book_w_kuangdao", "book_l_fireball", "book_l_firestorm", "book_x_lihuo", "book_j_paishan", "p_yang", "p_b2", "p_b3"] },
  binggong: { name: "冰宫", r: 3, style: "玄冰与身法", shop: ["book_w_xuanbing", "book_l_iceshard", "book_l_blizzard", "book_x_xuanbing", "book_s_fengshen", "p_yin", "p_b3", "p_b4"] },
  dadao: { name: "大漠刀宗", r: 4, style: "刀枪硬功", shop: ["book_w_duanyue", "book_w_bawang", "book_j_badao", "book_j_longyin", "book_x_kuangzhan", "book_x_jingang", "p_b4", "p_exp2"] },
  tiandao: { name: "天道宫", r: 5, style: "雷法与天道", shop: ["book_l_thunder", "book_l_chainlight", "book_x_tianlei", "book_x_taishang", "book_s_leidun", "p_b5", "p_exp3", "p_life"] },
};
D.SECT_RANKS = [
  { name: "外门弟子", need: 0, realm: 0, salary: 30 },
  { name: "内门弟子", need: 300, realm: 1, salary: 120 },
  { name: "真传弟子", need: 1500, realm: 2, salary: 500 },
  { name: "长老", need: 6000, realm: 3, salary: 2000 },
  { name: "太上长老", need: 20000, realm: 5, salary: 8000 },
];

/* ---------- 炼丹 ---------- */
D.RECIPES = [
  { out: "p_hp1", n: 3, need: { h0: 2 }, lv: 0 },
  { out: "p_mp", n: 3, need: { h0: 2, c0: 1 }, lv: 0 },
  { out: "p_cure", n: 2, need: { h1: 1, h0: 2 }, lv: 1 },
  { out: "p_exp1", n: 2, need: { h1: 2, c0: 2 }, lv: 1 },
  { out: "p_b1", n: 1, need: { h1: 3, c1: 2 }, lv: 2 },
  { out: "p_hp2", n: 2, need: { h2: 1, h1: 2 }, lv: 2 },
  { out: "p_detox", n: 2, need: { h1: 2, h3: 1 }, lv: 3 },
  { out: "p_yang", n: 2, need: { h2: 3, c2: 1 }, lv: 3 },
  { out: "p_yin", n: 2, need: { h3: 3, c2: 1 }, lv: 3 },
  { out: "p_exp2", n: 2, need: { h2: 2, h3: 1, c2: 2 }, lv: 4 },
  { out: "p_b2", n: 1, need: { h2: 3, c2: 3 }, lv: 4 },
  { out: "p_b3", n: 1, need: { h3: 3, h2: 3, c3: 2 }, lv: 5 },
  { out: "p_wis", n: 1, need: { h3: 2, h4: 1 }, lv: 6 },
  { out: "p_b4", n: 1, need: { h4: 3, c4: 2 }, lv: 7 },
  { out: "p_exp3", n: 1, need: { h4: 2, h5: 1, c4: 1 }, lv: 8 },
  { out: "p_life", n: 1, need: { h5: 1, h4: 2 }, lv: 8 },
  { out: "p_b5", n: 1, need: { h5: 3, c5: 2 }, lv: 9 },
];

/* ---------- 姓名 ---------- */
D.SURNAMES = "李王张刘陈杨赵黄周吴徐孙胡朱高林何郭马罗梁宋郑谢韩唐冯于董萧程曹袁邓许傅沈曾彭吕苏卢蒋蔡贾丁魏薛叶阎余潘杜戴夏钟汪田任姜范方石姚谭廖邹熊金陆郝孔白崔康毛邱秦江史顾侯邵孟龙万段雷钱汤尹黎易常武乔贺赖龚文慕容上官欧阳司马南宫".split("");
D.SURNAMES2 = ["慕容", "上官", "欧阳", "司马", "南宫", "东方", "独孤", "令狐", "诸葛", "公孙"];
D.GIVEN_M = "风云天行玄青羽墨寒川尘霄逸辰轩凌昊然远岳峰剑鸣恒泽宇清浩然朗晨星河渊景铭承锋啸林".split("");
D.GIVEN_F = "月雪灵瑶婉清若兰芷馨霜语柔烟云梦琴诗韵紫萱璃洛凝嫣岚依宁茵婷黛薇芸媛".split("");
D.PERSONAS = ["豪爽", "阴险", "正直", "温和", "高傲", "贪财", "痴情", "好战", "淡泊", "狡黠"];

/* ---------- 奇遇插画 ---------- */
D.EVENT_IMG = { beast: "assets/event_beast.png", cave: "assets/event_cave.png", elder: "assets/event_elder.png", herb: "assets/event_herb.png", ruin: "assets/event_ruin.png", bg: "assets/bg_main.png" };
