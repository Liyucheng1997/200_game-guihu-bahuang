/* ===== 凡尘仙途 · 游戏逻辑 ===== */
"use strict";

/* ---------- 静态数据 ---------- */

const REALMS = [
  { name: "练气", layers: 9, life: 100,   base: 30 },
  { name: "筑基", layers: 3, life: 200,   base: 400 },
  { name: "金丹", layers: 3, life: 500,   base: 2000 },
  { name: "元婴", layers: 3, life: 1000,  base: 9000 },
  { name: "化神", layers: 3, life: 2000,  base: 40000 },
  { name: "合体", layers: 3, life: 5000,  base: 160000 },
  { name: "大乘", layers: 3, life: 8000,  base: 600000 },
  { name: "渡劫", layers: 1, life: 10000, base: 2000000 },
];
const CN_NUM = ["一","二","三","四","五","六","七","八","九"];
const STAGE3 = ["初期","中期","后期"];
// 大境界突破基础成功率（突破到 REALMS[i] 时查 i；末位是渡劫飞升）
const BREAK_RATE = [1, 0.80, 0.65, 0.50, 0.40, 0.32, 0.25, 0.20, 0.15];

const TECHS = [
  { name: "基础吐纳诀", mult: 1.0, desc: "仙门入门功法，中正平和。" },
  { name: "青木长生功", mult: 1.3, desc: "木行生生不息，修炼绵长。" },
  { name: "紫霄雷诀",   mult: 1.6, desc: "引九天雷霆淬体炼气。" },
  { name: "太虚剑典",   mult: 2.0, desc: "剑修至典，以剑入道。" },
  { name: "混沌无极经", mult: 2.6, desc: "传说中的无上经文，直指大道。" },
];

const PILLS = {
  juqi:    { name: "聚气丹", icon: "assets/icon_pill.png",  desc: "服用后增加当前境界所需修为的两成。", price: r => 40 * (r + 1) * (r + 1) },
  pojing:  { name: "破境丹", icon: "assets/icon_pill.png",  desc: "突破大境界时自动服用，成功率提高两成。", price: r => 120 * (r + 1) * (r + 1) },
  huichun: { name: "回春丹", icon: "assets/icon_pill.png",  desc: "服用后恢复五成气血。", price: r => 30 * (r + 1) * (r + 1) },
  yanshou: { name: "延寿丹", icon: "assets/icon_pill.png",  desc: "服用后寿元增加三十年。", price: r => 400 * (r + 1) * (r + 1) },
};

const LINGGEN = [
  { name: "天灵根", mult: 2.0, w: 3,  desc: "万中无一" },
  { name: "双灵根", mult: 1.5, w: 15, desc: "资质上佳" },
  { name: "三灵根", mult: 1.2, w: 30, desc: "资质中上" },
  { name: "四灵根", mult: 1.0, w: 32, desc: "资质平平" },
  { name: "五灵根", mult: 0.8, w: 20, desc: "杂灵根" },
];
const WUXING_EL = ["金","木","水","火","土"];

const SAVE_KEY = "xiuxian_save_v1";
const META_KEY = "xiuxian_meta_v1";

/* ---------- 工具 ---------- */

const $ = id => document.getElementById(id);
const rnd = () => Math.random();
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function fmt(n) {
  n = Math.floor(n);
  if (n >= 1e8) return (n / 1e8).toFixed(2).replace(/\.?0+$/, "") + "亿";
  if (n >= 1e4) return (n / 1e4).toFixed(1).replace(/\.0$/, "") + "万";
  return String(n);
}

function weightedPick(list) {
  const total = list.reduce((s, x) => s + x.w, 0);
  let roll = rnd() * total;
  for (const x of list) { roll -= x.w; if (roll <= 0) return x; }
  return list[list.length - 1];
}

/* ---------- 存档 ---------- */

let S = null; // 当前局状态

function meta() {
  try { return JSON.parse(localStorage.getItem(META_KEY)) || { inherit: 0 }; }
  catch { return { inherit: 0 }; }
}
function saveMeta(m) { localStorage.setItem(META_KEY, JSON.stringify(m)); }
function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); }
function loadSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)); }
  catch { return null; }
}

/* ---------- 数值 ---------- */

function expNeed(st = S) {
  return Math.floor(REALMS[st.realm].base * Math.pow(1.5, st.layer - 1));
}
function lifeMax(st = S) { return REALMS[st.realm].life + st.lifeBonus; }
function hpMax(st = S) {
  return 100 * (st.realm + 1) * (st.realm + 1) + (st.layer - 1) * 20 * (st.realm + 1);
}
function power(st = S) {
  const treasure = st.treasures.reduce((s, t) => s + t.power, 0);
  return Math.floor(
    (st.realm * st.realm * 90 + st.realm * 60 + st.layer * 12 + st.wuxing * 5 + treasure) *
    (0.5 + 0.5 * st.hp / hpMax(st))
  );
}
function realmText(st = S) {
  const r = REALMS[st.realm];
  if (st.realm === 0) return r.name + CN_NUM[st.layer - 1] + "层";
  if (r.layers === 1) return r.name + "期";
  return r.name + STAGE3[st.layer - 1];
}
function cultGain() {
  const base = 35 * (1 + S.realm * S.realm);
  return base * S.aptitude * TECHS[S.tech].mult * (0.8 + rnd() * 0.4);
}

/* ---------- 日志 ---------- */

function log(msg, cls = "") {
  const el = document.createElement("p");
  if (cls) el.className = cls;
  const y = Math.floor(S.ageMonths / 12), m = S.ageMonths % 12;
  el.innerHTML = `<span class="t">【${y}岁${m ? m + "月" : ""}】</span>${msg}`;
  const box = $("log");
  box.appendChild(el);
  while (box.children.length > 120) box.removeChild(box.firstChild);
  box.scrollTop = box.scrollHeight;
}

/* ---------- 图片兜底 ---------- */

function bindMissing(img) {
  img.onerror = () => img.classList.add("missing");
  img.onload = () => img.classList.remove("missing");
}
function setImg(img, src) {
  if (!src) { img.classList.add("missing"); img.removeAttribute("src"); return; }
  img.classList.remove("missing");
  img.src = src;
}

/* ---------- 渲染 ---------- */

function render() {
  $("p-name").textContent = S.name;
  $("p-realm").textContent = realmText();
  setImg($("p-portrait"), S.gender === "f" ? "assets/portrait_female.png" : "assets/portrait_male.png");

  const need = expNeed();
  $("t-exp").textContent = `${fmt(S.exp)} / ${fmt(need)}`;
  $("b-exp").style.width = clamp(S.exp / need * 100, 0, 100) + "%";
  $("t-hp").textContent = `${fmt(S.hp)} / ${fmt(hpMax())}`;
  $("b-hp").style.width = clamp(S.hp / hpMax() * 100, 0, 100) + "%";
  const age = S.ageMonths / 12, lm = lifeMax();
  $("t-life").textContent = `${Math.floor(age)}岁 / ${lm}`;
  $("b-life").style.width = clamp(age / lm * 100, 0, 100) + "%";

  $("s-linggen").textContent = `${S.linggenEl}·${S.linggen}`;
  $("s-wuxing").textContent = S.wuxing;
  $("s-power").textContent = fmt(power());
  $("s-tech").textContent = TECHS[S.tech].name;
  $("s-stone").textContent = fmt(S.stones);

  $("act-breakthrough").disabled = S.exp < need;
}

function setScene(img, caption) {
  setImg($("scene-img"), img);
  $("scene-caption").textContent = caption || "";
}

/* ---------- 时间与死亡 ---------- */

function passMonths(n) {
  S.ageMonths += n;
  // 每月缓慢回血
  S.hp = clamp(S.hp + hpMax() * 0.02 * n, 0, hpMax());
  if (S.ageMonths / 12 >= lifeMax()) { die(); return false; }
  return true;
}

function die() {
  const m = meta();
  m.inherit = Math.min((m.inherit || 0) + 1, 5);
  saveMeta(m);
  localStorage.removeItem(SAVE_KEY);
  showModal({
    title: "身死道消",
    img: "assets/bg_main.png",
    body: `寿元耗尽，<span class="hl">${S.name}</span>坐化于洞府之中，一生止步于<span class="hl">${realmText()}</span>。<br>
      道消身殒，真灵不灭。来世带着一缕道韵转生，悟性 +1（当前传承 +${m.inherit}）。`,
    choices: [{ text: "重入轮回", fn: () => { location.reload(); } }],
    noClose: true,
  });
}

function ascend() {
  localStorage.removeItem(SAVE_KEY);
  showModal({
    title: "羽化飞升",
    img: "assets/bg_main.png",
    body: `九重雷劫尽数散去，天门自云海中缓缓开启。<br>
      <span class="hl">${S.name}</span>白日飞升，位列仙班，凡尘之路就此圆满。<br><br>
      享年 ${Math.floor(S.ageMonths / 12)} 岁 · 战力 ${fmt(power())} · 灵石 ${fmt(S.stones)}`,
    choices: [{ text: "再入凡尘", fn: () => { location.reload(); } }],
    noClose: true,
  });
}

/* ---------- 弹窗 ---------- */

function showModal({ title, body, img, choices, noClose }) {
  $("m-title").textContent = title;
  $("m-body").innerHTML = body || "";
  const art = $("m-art");
  if (img) { art.classList.remove("empty"); setImg($("m-img"), img); }
  else art.classList.add("empty");
  const box = $("m-choices");
  box.innerHTML = "";
  (choices && choices.length ? choices : [{ text: "确 定" }]).forEach(c => {
    const b = document.createElement("button");
    b.className = "btn" + (c.cls ? " " + c.cls : "");
    b.textContent = c.text;
    b.onclick = () => {
      if (!c.keepOpen) closeModal();
      if (c.fn) c.fn();
    };
    box.appendChild(b);
  });
  $("modal").classList.remove("hidden");
  if (noClose) $("modal").dataset.noclose = "1"; else delete $("modal").dataset.noclose;
}
function closeModal() { $("modal").classList.add("hidden"); }

/* ---------- 行动：修炼 ---------- */

function doCultivate(sessions, label) {
  let gained = 0, epiphany = 0;
  for (let i = 0; i < sessions; i++) {
    if (!passMonths(3)) return;
    let g = cultGain();
    if (rnd() < 0.02 + S.wuxing * 0.003) { g *= 5; epiphany++; }
    gained += g;
  }
  S.exp += Math.floor(gained);
  const cap = expNeed() * 3; // 修为溢出上限，鼓励突破
  if (S.exp > cap) S.exp = cap;
  setScene("assets/bg_main.png", label + "，吐纳灵气……");
  log(`${label}，修为增长 <b>${fmt(gained)}</b>。` + (epiphany ? ` 期间<span class="gold">顿悟 ${epiphany} 次</span>，进境神速！` : ""), epiphany ? "gold" : "good");
  if (S.exp >= expNeed()) log("修为已圆满，可尝试<b>境界突破</b>。", "gold");
  render(); save();
}

/* ---------- 行动：突破 ---------- */

function doBreakthrough() {
  const need = expNeed();
  if (S.exp < need) return;

  const r = REALMS[S.realm];
  const isMajor = S.layer >= r.layers; // 大境界突破
  if (!passMonths(isMajor ? 12 : 3)) return;
  let rate, usedPill = false;

  if (!isMajor) {
    rate = 0.90 + S.wuxing * 0.005;
  } else {
    rate = BREAK_RATE[S.realm + 1] + S.wuxing * 0.02;
    if (S.pills.pojing > 0) { S.pills.pojing--; usedPill = true; rate += 0.20; }
  }
  rate = clamp(rate, 0.05, 0.98);

  const ok = rnd() < rate;
  const pillNote = usedPill ? "服下一枚<b>破境丹</b>，" : "";

  if (ok) {
    S.exp -= need;
    if (!isMajor) {
      S.layer++;
      log(`${pillNote}闭关三月冲击瓶颈，成功突破至<span class="gold">${realmText()}</span>！`, "gold");
    } else if (S.realm === REALMS.length - 1) {
      ascend(); return;
    } else {
      S.realm++; S.layer = 1;
      S.hp = hpMax();
      log(`${pillNote}天地灵气如潮汐涌来——成功突破大境界，晋升<span class="gold">${realmText()}</span>！寿元大增。`, "gold");
      showModal({
        title: "突破 · " + realmText(),
        img: "assets/bg_main.png",
        body: `丹田气旋轰然凝实，气息一路攀升。<br><span class="hl">${S.name}</span>晋升<span class="hl">${realmText()}</span>，寿元上限增至 <span class="hl">${lifeMax()}</span> 年。`,
      });
    }
  } else {
    S.exp = Math.floor(S.exp * 0.8);
    S.hp = Math.max(1, Math.floor(S.hp * 0.6));
    log(`${pillNote}冲击${isMajor ? "大境界" : "瓶颈"}失败，气血翻涌受了内伤，修为折损两成。`, "bad");
  }
  render(); save();
}

/* ---------- 行动：探索（奇遇） ---------- */

const EXPLORE_EVENTS = [
  { w: 25, fn: evStones },
  { w: 15, fn: evHerb },
  { w: 8,  fn: evElder },
  { w: 20, fn: evBeast },
  { w: 12, fn: evCave },
  { w: 10, fn: evRuin },
  { w: 10, fn: evNothing },
];

function doExplore() {
  if (!passMonths(6)) return;
  weightedPick(EXPLORE_EVENTS).fn();
  render(); save();
}

function stoneGain() { return ri(8, 20) * (S.realm + 1) * (S.realm + 1); }

function evStones() {
  const n = stoneGain();
  S.stones += n;
  setScene("assets/bg_main.png", "山野间有灵气逸散……");
  const flavor = pick([
    "你在溪涧底摸到一枚枚温润的灵石",
    "你发现一处废弃的小型灵石矿脉",
    "一位赶路的商队修士以灵石酬谢你指路之恩",
  ]);
  log(`${flavor}，获得灵石 <b>${fmt(n)}</b>。`, "good");
}

function evHerb() {
  setScene("assets/event_herb.png", "灵药谷 · 仙草吐纳灵光");
  const kinds = ["juqi", "huichun", "pojing"];
  const k = pick(kinds), n = ri(1, 2);
  S.pills[k] += n;
  log(`你误入一处灵药谷，采得药草炼成 <b>${PILLS[k].name}×${n}</b>。`, "good");
}

function evElder() {
  setScene("assets/event_elder.png", "松下老者 · 仙风道骨");
  const nextTech = S.tech + 1;
  if (nextTech < TECHS.length && rnd() < 0.6) {
    showModal({
      title: "神秘老者",
      img: "assets/event_elder.png",
      body: `松树下一位白须老者含笑看你：“小友与老夫有缘。”他抬手将一卷玉简按在你眉心——<br>
        你习得上乘功法<span class="hl">《${TECHS[nextTech].name}》</span>！（修炼速度 ×${TECHS[nextTech].mult}）`,
    });
    S.tech = nextTech;
    log(`奇遇老者，习得功法<span class="gold">《${TECHS[nextTech].name}》</span>！`, "gold");
  } else if (rnd() < 0.5) {
    S.wuxing++;
    showModal({
      title: "神秘老者",
      img: "assets/event_elder.png",
      body: "老者与你坐而论道三日。临别时你只觉灵台清明，<span class='hl'>悟性 +1</span>。",
    });
    log("与老者论道三日，<span class='gold'>悟性 +1</span>。", "gold");
  } else {
    S.pills.yanshou++;
    showModal({
      title: "神秘老者",
      img: "assets/event_elder.png",
      body: "老者赠你一枚<span class='hl'>延寿丹</span>，转身没入云雾之中。",
    });
    log("老者赠予<b>延寿丹×1</b>。", "good");
  }
}

function evBeast() {
  const p = power();
  const beastPower = Math.floor(p * (0.7 + rnd() * 0.8));
  const strong = beastPower > p;
  setScene("assets/event_beast.png", "妖兽拦路 · 杀气凛然");
  showModal({
    title: "妖兽拦路",
    img: "assets/event_beast.png",
    body: `林间腥风大作，一头妖兽拦住去路，双目凶光灼灼。<br>
      观其气息，${strong ? "隐隐<span class='hl'>压过你一头</span>" : "似乎<span class='hl'>不及你</span>"}。（你的战力 ${fmt(p)}）`,
    choices: [
      { text: "拔剑迎战", cls: "danger", fn: () => fightBeast(beastPower) },
      { text: "遁走", fn: () => {
        if (rnd() < 0.7) { log("你施展遁术悄然离去，有惊无险。", "sys"); }
        else {
          S.hp = Math.max(1, Math.floor(S.hp - hpMax() * 0.2));
          log("遁走时被妖兽抓伤后背，气血受损。", "bad");
        }
        render(); save();
      } },
    ],
  });
}

function fightBeast(beastPower) {
  const myRoll = power() * (0.8 + rnd() * 0.4);
  if (myRoll >= beastPower) {
    const n = stoneGain() * 2;
    S.stones += n;
    let extra = "";
    if (rnd() < 0.5) {
      const g = Math.floor(expNeed() * 0.15);
      S.exp += g;
      extra = `吞服妖丹精气，修为 +${fmt(g)}。`;
    }
    S.hp = Math.max(1, Math.floor(S.hp - hpMax() * 0.15));
    log(`一番苦战斩杀妖兽！拾得灵石 <b>${fmt(n)}</b>。${extra}`, "gold");
  } else {
    S.hp = Math.floor(S.hp - hpMax() * (0.4 + rnd() * 0.3));
    if (S.hp <= 0) {
      S.hp = Math.max(1, Math.floor(hpMax() * 0.05));
      S.exp = Math.floor(S.exp * 0.85);
      log("不敌妖兽，重伤濒死之际拼死遁走，修为折损。", "bad");
    } else {
      log("不敌妖兽，负伤而逃。", "bad");
    }
  }
  render(); save();
}

function evCave() {
  setScene("assets/event_cave.png", "无名洞府 · 灵光隐现");
  showModal({
    title: "无名洞府",
    img: "assets/event_cave.png",
    body: "崖壁藤蔓后露出一处洞府，禁制早已失效，深处灵光隐现。是否入内探查？",
    choices: [
      { text: "入内探查", cls: "danger", fn: () => {
        const roll = rnd();
        if (roll < 0.35) {
          const n = stoneGain() * 3;
          S.stones += n;
          log(`洞府中寻得前人遗留的储物袋，灵石 <b>+${fmt(n)}</b>！`, "gold");
        } else if (roll < 0.55 && S.tech + 1 < TECHS.length) {
          S.tech++;
          log(`石壁上刻着一部功法，你参悟数月，习得<span class="gold">《${TECHS[S.tech].name}》</span>！`, "gold");
        } else if (roll < 0.75 && !S.treasures.some(t => t.name === "青锋飞剑")) {
          S.treasures.push({ name: "青锋飞剑", power: 150 * (S.realm + 1) });
          log(`洞府深处一柄<span class="gold">青锋飞剑</span>认你为主，战力大增！`, "gold");
        } else if (roll < 0.85) {
          const g = Math.floor(expNeed() * 0.3);
          S.exp += g;
          log(`蒲团上残留的道韵令你入定七日，修为 <b>+${fmt(g)}</b>。`, "good");
        } else {
          S.hp = Math.max(1, Math.floor(S.hp - hpMax() * 0.35));
          log("触发了残存的护府禁制，被雷光击伤！", "bad");
        }
        render(); save();
      } },
      { text: "谨慎离开", fn: () => { log("你按下好奇心，转身离去。", "sys"); } },
    ],
  });
}

function evRuin() {
  setScene("assets/event_ruin.png", "上古遗迹 · 断壁残垣");
  showModal({
    title: "上古遗迹",
    img: "assets/event_ruin.png",
    body: "云雾散处，一片上古遗迹静卧荒野，断裂的石柱上道纹明灭。此地机缘与凶险并存。",
    choices: [
      { text: "深入遗迹", cls: "danger", fn: () => {
        const roll = rnd();
        if (roll < 0.25 && S.tech + 1 < TECHS.length) {
          S.tech++;
          log(`残殿古碑中封存着<span class="gold">《${TECHS[S.tech].name}》</span>，你叩首三拜，得传承！`, "gold");
        } else if (roll < 0.5) {
          const g = Math.floor(expNeed() * 0.6);
          S.exp += g;
          log(`你在遗迹中悟得上古道韵，修为暴涨 <b>+${fmt(g)}</b>！`, "gold");
        } else if (roll < 0.7) {
          const n = stoneGain() * 5;
          S.stones += n;
          S.pills.pojing++;
          log(`遗迹宝库尚存一角：灵石 <b>+${fmt(n)}</b>，<b>破境丹×1</b>！`, "gold");
        } else {
          S.exp = Math.floor(S.exp * 0.8);
          S.hp = Math.max(1, Math.floor(S.hp - hpMax() * 0.4));
          log("遗迹深处心魔弥漫，你仓皇退出，修为折损、气血大伤。", "bad");
        }
        render(); save();
      } },
      { text: "绕道而行", fn: () => { log("你感到一丝心悸，选择绕道而行。", "sys"); } },
    ],
  });
}

function evNothing() {
  setScene("assets/bg_main.png", "山川如画，云卷云舒。");
  const g = Math.floor(expNeed() * 0.03);
  S.exp += g;
  log(pick([
    "此行无甚收获，但见山川壮阔，心境略有精进",
    "你在山巅静坐观霞半月，若有所悟",
    "路遇同门切磋一场，互有进益",
  ]) + `，修为 +${fmt(g)}。`, "sys");
}

/* ---------- 坊市 / 背包 / 功法 ---------- */

function openShop() {
  const r = S.realm;
  const rows = Object.entries(PILLS).map(([k, p]) => {
    const cost = p.price(r);
    return `<div class="item-row">
      <img class="item-icon" src="${p.icon}" onerror="this.classList.add('missing')">
      <div class="item-info"><b>${p.name}</b><small>${p.desc}</small></div>
      <button class="btn small" data-buy="${k}" data-cost="${cost}">${fmt(cost)} 灵石</button>
    </div>`;
  }).join("");
  showModal({
    title: "坊 市",
    body: `<p style="text-align:center;margin-bottom:6px">囊中灵石：<span class="hl" id="shop-stones">${fmt(S.stones)}</span></p>${rows}`,
    choices: [{ text: "离开坊市" }],
  });
  $("m-body").querySelectorAll("[data-buy]").forEach(btn => {
    btn.onclick = () => {
      const k = btn.dataset.buy, cost = +btn.dataset.cost;
      if (S.stones < cost) { log("灵石不足，买不起" + PILLS[k].name + "。", "bad"); return; }
      S.stones -= cost;
      S.pills[k]++;
      $("shop-stones").textContent = fmt(S.stones);
      log(`于坊市购得 <b>${PILLS[k].name}×1</b>。`, "good");
      render(); save();
    };
  });
}

function openBag() {
  const rows = [];
  for (const [k, p] of Object.entries(PILLS)) {
    if (S.pills[k] <= 0) continue;
    const usable = k !== "pojing";
    rows.push(`<div class="item-row">
      <img class="item-icon" src="${p.icon}" onerror="this.classList.add('missing')">
      <div class="item-info"><b>${p.name} ×${S.pills[k]}</b><small>${p.desc}</small></div>
      ${usable ? `<button class="btn small" data-use="${k}">服 用</button>` : `<span style="font-size:12px;color:var(--ink-light)">突破时自动服用</span>`}
    </div>`);
  }
  for (const t of S.treasures) {
    rows.push(`<div class="item-row">
      <img class="item-icon" src="assets/icon_sword.png" onerror="this.classList.add('missing')">
      <div class="item-info"><b>${t.name}</b><small>法宝 · 战力 +${fmt(t.power)}（已生效）</small></div>
    </div>`);
  }
  showModal({
    title: "背 包",
    body: rows.length ? rows.join("") : "<p style='text-align:center'>空空如也，两袖清风。</p>",
    choices: [{ text: "收起背包" }],
  });
  $("m-body").querySelectorAll("[data-use]").forEach(btn => {
    btn.onclick = () => {
      const k = btn.dataset.use;
      if (S.pills[k] <= 0) return;
      S.pills[k]--;
      if (k === "juqi") {
        const g = Math.floor(expNeed() * 0.2);
        S.exp += g;
        log(`服用<b>聚气丹</b>，修为 +${fmt(g)}。`, "good");
      } else if (k === "huichun") {
        S.hp = clamp(S.hp + hpMax() * 0.5, 0, hpMax());
        log("服用<b>回春丹</b>，气血恢复五成。", "good");
      } else if (k === "yanshou") {
        S.lifeBonus += 30;
        log("服用<b>延寿丹</b>，寿元 +30 年。", "gold");
      }
      render(); save(); openBag();
    };
  });
}

function openTechs() {
  const rows = TECHS.map((t, i) => {
    const owned = i <= S.tech;
    const cur = i === S.tech;
    return `<div class="item-row">
      <img class="item-icon" src="assets/icon_book.png" onerror="this.classList.add('missing')">
      <div class="item-info"><b>《${t.name}》${cur ? " ·（当前）" : ""}</b>
        <small>${owned ? t.desc + `（修炼速度 ×${t.mult}）` : "未曾得见 —— 于奇遇中寻觅"}</small></div>
    </div>`;
  }).join("");
  showModal({ title: "功 法", body: rows, choices: [{ text: "合上书卷" }] });
}

/* ---------- 角色创建 ---------- */

let creationRoll = null;
let creationGender = "m";

function rollTalent() {
  const lg = weightedPick(LINGGEN);
  const els = [...WUXING_EL].sort(() => rnd() - 0.5)
    .slice(0, lg.name === "天灵根" ? 1 : lg.name === "双灵根" ? 2 : lg.name === "三灵根" ? 3 : lg.name === "四灵根" ? 4 : 5);
  const wux = ri(3, 8) + (meta().inherit || 0);
  creationRoll = { linggen: lg.name, mult: lg.mult, els: els.join(""), wuxing: wux, desc: lg.desc };
  $("c-roll").innerHTML =
    `灵根：<b>${creationRoll.els} · ${lg.name}</b>（${lg.desc}，修炼速度 ×${lg.mult}）<br>` +
    `悟性：<b>${wux}</b>（影响突破成功率与顿悟）`;
}

function startGame() {
  const name = $("c-name").value.trim() || "无名散修";
  S = {
    name, gender: creationGender,
    realm: 0, layer: 1, exp: 0,
    ageMonths: 16 * 12,
    hp: 100, lifeBonus: 0,
    aptitude: creationRoll.mult,
    linggen: creationRoll.linggen, linggenEl: creationRoll.els,
    wuxing: creationRoll.wuxing,
    tech: 0,
    stones: 50,
    pills: { juqi: 1, pojing: 0, huichun: 1, yanshou: 0 },
    treasures: [],
  };
  S.hp = hpMax(S);
  $("creation").classList.add("hidden");
  $("game").classList.remove("hidden");
  setScene("assets/bg_main.png", "青山云海之间，仙途自此始。");
  log(`${name}拜入仙门，测得<b>${S.linggenEl}·${S.linggen}</b>，自此踏上修行之路。`, "gold");
  log("点击「打坐修炼」积累修为，修为圆满后可「境界突破」；「外出探索」可遇奇缘，亦有凶险。", "sys");
  render(); save();
}

/* ---------- 初始化 ---------- */

function bindActions() {
  $("act-cultivate").onclick = () => doCultivate(1, "打坐三月");
  $("act-seclude3").onclick = () => doCultivate(12, "闭关三年");
  $("act-seclude10").onclick = () => doCultivate(40, "闭关十年");
  $("act-explore").onclick = doExplore;
  $("act-breakthrough").onclick = doBreakthrough;
  $("btn-bag").onclick = openBag;
  $("btn-techs").onclick = openTechs;
  $("btn-shop").onclick = openShop;
  $("btn-reset").onclick = () => {
    showModal({
      title: "重入轮回",
      body: "自散修为、重入轮回？当前进度将被抹去（传承悟性保留）。",
      choices: [
        { text: "决意重来", cls: "danger", fn: () => { localStorage.removeItem(SAVE_KEY); location.reload(); } },
        { text: "再想想" },
      ],
    });
  };
  $("modal").onclick = e => {
    if (e.target === $("modal") && !$("modal").dataset.noclose) closeModal();
  };
}

function bindCreation() {
  $("c-male").onclick = () => { creationGender = "m"; $("c-male").classList.add("active"); $("c-female").classList.remove("active"); };
  $("c-female").onclick = () => { creationGender = "f"; $("c-female").classList.add("active"); $("c-male").classList.remove("active"); };
  $("c-reroll").onclick = rollTalent;
  $("c-start").onclick = startGame;
  const inh = meta().inherit || 0;
  if (inh > 0) $("c-inherit").textContent = `☯ 前世道韵犹存：悟性 +${inh}`;
  rollTalent();
}

function init() {
  // 主背景图存在则启用
  const probe = new Image();
  probe.onload = () => document.body.classList.add("has-bg");
  probe.src = "assets/bg_main.png";

  bindMissing($("p-portrait"));
  bindMissing($("scene-img"));
  bindMissing($("m-img"));

  bindActions();

  const old = loadSave();
  if (old && old.name) {
    S = old;
    $("creation").classList.add("hidden");
    $("game").classList.remove("hidden");
    setScene("assets/bg_main.png", "青山依旧，修行不辍。");
    log("读取存档成功，继续修行。", "sys");
    render();
  } else {
    bindCreation();
  }
}

init();
