/* 凡尘仙途 · 持久化游历与 ARPG 战斗桥接。无需构建，可离线运行。 */
"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const SAVE = "xiuxian_campaign_v2";
  const MAX_REALM = 12;
  const PATHS = {
    sword: { name: "剑修", skill: "三才剑阵", desc: "三道穿透剑气，适合走位拉扯与集中输出。" },
    thunder: { name: "雷修", skill: "紫霄雷落", desc: "引雷轰击附近敌人，范围 310，造成 320% 攻击伤害。" },
    wood: { name: "木修", skill: "青木长生", desc: "恢复 18% 最大气血，释放藤刃；受到伤害降低 15%。" }
  };
  const PLACES = [
    { id: "town", name: "河洛镇", x: 18, y: 68, icon: "◇", tag: "人间烟火", desc: "行商云集的山间小镇。买丹、炼丹、出售灵草，为远行备好行囊。", image: "event_elder", action: "进入坊市", min: 0 },
    { id: "forest", name: "青竹林", x: 35, y: 56, icon: "⚔", tag: "练气初期 · 2 波", desc: "竹影深处有妖狼出没。适合初入仙途的散修试剑，赢取灵石与法宝。", image: "event_beast", action: "入林历练", min: 0, waves: 2, scale: .85, reward: 45 },
    { id: "sect", name: "青云宗", x: 49, y: 36, icon: "◇", tag: "仙门问道", desc: "叩问山门，拜入青云宗。斩妖积累贡献，换取心法与破境灵丹。", image: "event_cave", action: "拜访宗门", min: 0 },
    { id: "herb", name: "灵草谷", x: 62, y: 72, icon: "✧", tag: "采药 · 随机奇遇", desc: "循药香而行，采集炼丹灵草。山中偶遇隐士与古碑，抉择自有因果。", image: "event_herb", action: "寻访奇遇", min: 0 },
    { id: "boss", name: "落日谷", x: 73, y: 26, icon: "⚔", tag: "练气九层 · 妖王", desc: "赤霄妖王盘踞之地。击败妖王必得妖丹，可用于跨越筑基天堑。", image: "event_beast", action: "挑战妖王", min: 6, waves: 3, scale: 2.1, reward: 180 },
    { id: "ruin", name: "玄天秘境", x: 83, y: 58, icon: "✧", tag: "筑基初期 · 3 波", desc: "古修洞府重现人间。穿越毒雾与兽群，获取高阶法宝和结丹所需妖丹。", image: "event_ruin", action: "踏入秘境", min: 9, waves: 3, scale: 4.5, reward: 280 }
  ];
  const PERKS = {
    edge: { name: "剑心通明", desc: "所有攻击伤害永久提升 20%。" },
    body: { name: "不灭道躯", desc: "最大气血永久提升 30%，立即恢复气血。" },
    step: { name: "踏风而行", desc: "移动速度永久提升 20%，受到伤害降低 10%。" }
  };
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function fresh() {
    return { version: 2, name: "无名散修", gender: "m", path: "sword", realm: 0, exp: 0, hp: 120, mp: 100,
      stones: 160, herbs: 0, pills: 3, cores: 0, breakPills: 0, month: 0, kills: 0, cultivated: 0,
      sect: false, contribution: 0, commission: 0, quest: 0, bossWins: 0, ruinWins: 0, tech: 0,
      weapon: 0, gear: [], nextGear: 1, perks: [], pendingPerk: false, pendingEvent: null,
      inBattle: false, selected: "forest", logs: [{ month: 0, text: "携一柄青锋，踏入永宁州。先去青竹林试剑，或点击道号选择你的流派。" }] };
  }
  let storageWarning = "";
  function load() {
    try {
      const raw = localStorage.getItem(SAVE);
      if (!raw) return fresh();
      const s = JSON.parse(raw), base = fresh();
      if (!s || s.version !== 2) throw new Error("存档版本不匹配");
      for (const k of Object.keys(base)) if (typeof base[k] === "number" && (!Number.isFinite(s[k]) || s[k] < 0)) throw new Error("存档数值损坏");
      if (!Number.isInteger(s.realm) || s.realm > MAX_REALM || !PATHS[s.path] || !Array.isArray(s.gear) || !Array.isArray(s.perks) || !Array.isArray(s.logs)) throw new Error("存档结构损坏");
      if (s.gear.some(g => !Number.isInteger(g.id) || !Number.isFinite(g.atk) || g.atk < 0 || typeof g.name !== "string")) throw new Error("法宝数据损坏");
      if (s.perks.some(p => !PERKS[p]) || s.logs.some(l => typeof l.text !== "string" || !Number.isFinite(l.month))) throw new Error("见闻数据损坏");
      if (typeof s.name !== "string" || !["m", "f"].includes(s.gender)) throw new Error("人物数据损坏");
      if (s.pendingEvent && (![0, 1, 2].includes(s.pendingEvent.kind) || typeof s.pendingEvent.lucky !== "boolean")) throw new Error("奇遇数据损坏");
      return { ...base, ...s, selected: PLACES.some(p => p.id === s.selected) ? s.selected : "forest" };
    } catch {
      storageWarning = "旧存档无法读取，已建立新旅程；如有旧数据，已尝试保留备份。";
      try { const raw = localStorage.getItem(SAVE); if (raw) localStorage.setItem(SAVE + "_backup_" + Date.now(), raw); } catch { /* 存储被禁用时继续内存游玩 */ }
      return fresh();
    }
  }
  let S = load();
  let fight = null;
  let choiceHandlers = [];
  let healCd = 0;
  const scenes = {};
  for (const [key, file] of Object.entries({ forest: "event_herb", boss: "event_beast", ruin: "event_ruin" })) {
    const im = new Image(); im.onload = () => { scenes[key] = im; }; im.src = `assets/${file}.png`;
  }
  const hpMax = () => Math.floor(120 * Math.pow(1.15, S.realm) * (1 + .3 * S.perks.filter(p => p === "body").length));
  const equipped = () => S.gear.find(g => g.id === S.weapon);
  const attackBase = () => (14 + (equipped()?.atk || 0)) * (1 + S.tech * .12) * (1 + .2 * S.perks.filter(p => p === "edge").length);
  const attack = () => Math.floor(attackBase() * Math.pow(1.18, S.realm));
  const need = () => expNeed(S.realm);
  const capped = () => S.realm >= MAX_REALM;
  const addExp = n => { if (!capped()) S.exp = Math.min(need(), S.exp + n); };
  const date = month => `第${Math.floor(month / 12) + 1}年 ${month % 12 + 1}月`;
  function log(text) { S.logs.unshift({ month: S.month, text }); S.logs = S.logs.slice(0, 45); }
  function save() {
    try { localStorage.setItem(SAVE, JSON.stringify(S)); $("save-state").textContent = "● 已存档"; }
    catch { $("save-state").textContent = "○ 无法存档"; storageWarning = "浏览器未允许保存，本次进度仅在当前页面保留。请通过玩法指南导出存档。"; }
  }
  function commit() { save(); render(); }
  function show(title, html, choices = []) {
    choiceHandlers = choices;
    $("modal-content").innerHTML = `<h2 id="modal-title">${esc(title)}</h2>${html}${choices.length ? `<div class="choices">${choices.map((c, i) => `<button class="choice" data-choice="${i}" ${c.disabled ? "disabled" : ""}><strong>${esc(c.label)}</strong><small>${esc(c.desc || "")}</small></button>`).join("")}</div>` : ""}`;
    if (!$("modal").open) $("modal").showModal();
  }
  function close() { $("modal").close(); }
  function notice(title, text) { show(title, `<p>${esc(text)}</p>`, [{ label: "继续游历", run: close }]); }
  function meter(label, value, max, cls) {
    return `<div class="meter-row"><span>${label}</span><span>${Math.ceil(value)} / ${max}</span></div><div class="meter ${cls}"><i style="width:${clamp(value / max * 100, 0, 100)}%"></i></div>`;
  }
  function questData() {
    return [
      { title: "初涉仙途", desc: "道途始于足下。修习吐纳，再到青竹林磨炼剑锋。", checks: [[S.cultivated > 0, "完成一次闭关修炼"], [S.kills >= 5, `斩杀妖兽 ${Math.min(S.kills, 5)} / 5`]], reward: "灵石 ×80 · 回春丹 ×2" },
      { title: "叩问仙门", desc: "拜入青云宗，备齐道基。落日谷的妖王守着破境机缘。", checks: [[S.sect, "加入青云宗"], [S.bossWins > 0, "击败赤霄妖王"]], reward: "破境丹 ×1 · 灵石 ×150" },
      { title: "逆天改命", desc: "凝聚道基，选择天命。玄天秘境的古老传承正等待有缘人。", checks: [[S.realm >= 9, "突破至筑基境"], [S.ruinWins > 0, "通关玄天秘境"]], reward: "破境丹 ×1 · 灵石 ×300" },
      { title: "金丹问世", desc: "再入秘境寻妖丹，修至筑基后期，以两枚妖丹凝结金丹。", checks: [[S.realm >= 12, "突破至金丹初期"]], reward: "永宁州篇通关 · 灵石 ×500" }
    ][S.quest];
  }
  function render() {
    $("calendar").textContent = date(S.month);
    $("hero-name").textContent = S.name;
    $("portrait").src = `assets/portrait_${S.gender === "f" ? "female" : "male"}.png`;
    $("realm").textContent = REALM_NAMES[S.realm];
    $("path-label").textContent = `${PATHS[S.path].name} · ${S.sect ? "青云宗弟子" : "逍遥散修"}`;
    $("meters").innerHTML = meter(capped() ? "修为 · 本卷圆满" : "修为", capped() ? need() : S.exp, need(), "exp") + meter("气血", S.hp, hpMax(), "hp") + meter("灵力", S.mp, 100, "mp");
    document.querySelector('[data-action="cultivate"]').disabled = capped();
    $("stats").innerHTML = [["攻击", attack()], ["灵石", S.stones], ["灵草", S.herbs], ["妖丹", S.cores]].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join("");
    $("break-button").textContent = S.pendingPerk ? "选择逆天改命" : capped() ? "本卷境界圆满" : S.exp >= need() ? "道基已满 · 突破 ↗" : "尝试突破";
    $("break-button").disabled = capped() && !S.pendingPerk;
    $("map-nodes").innerHTML = PLACES.map(p => `<button class="map-node ${S.selected === p.id ? "selected" : ""} ${S.realm < p.min ? "locked" : ""}" data-place="${p.id}" style="left:${p.x}%;top:${p.y}%" aria-pressed="${S.selected === p.id}" aria-label="${p.name}，${p.tag}${S.realm < p.min ? "，未解锁" : ""}"><span class="node-icon"><b>${S.realm < p.min ? "◇" : p.icon}</b></span><strong>${p.name}</strong><small>${S.realm < p.min ? REALM_NAMES[p.min] + "解锁" : p.id === S.selected ? "当前所选" : p.tag.split(" · ")[0]}</small></button>`).join("");
    const p = PLACES.find(p => p.id === S.selected);
    $("destination").innerHTML = `<img class="location-art" src="assets/${p.image}.png" alt="${p.name}"><div class="destination-info"><span class="tag">${p.tag}</span><h3>${p.name}</h3><p>${p.desc}</p></div><button class="primary" data-action="travel" ${S.realm < p.min ? "disabled" : ""}>${S.realm < p.min ? "境界未至" : p.action + " →"}</button>`;
    const q = questData();
    $("main-quest").innerHTML = q ? `<span class="quest-number">CHAPTER 0${S.quest + 1}</span><h4>${q.title}</h4><p>${q.desc}</p><ul class="checklist">${q.checks.map(([done, t]) => `<li class="${done ? "done" : ""}">${done ? "✓" : "○"} ${t}</li>`).join("")}</ul><div class="reward">任务奖励<br>${q.reward}</div><button class="secondary full" data-action="claim" ${q.checks.every(c => c[0]) ? "" : "disabled"}>领取奖励</button>` : `<span class="quest-number">CHAPTER COMPLETE</span><h4>山河仍有归途</h4><p>永宁州篇已通关。可继续探索、收集法宝，或前往无尽试炼挑战身手。</p><div class="reward">道心不灭，仙途未尽。</div>`;
    const progress = Math.min(S.commission, 10);
    $("commission").innerHTML = `<h4 class="commission-title">肃清山野</h4><p>${S.sect ? "替青云宗斩杀十只妖兽，领取灵石与宗门贡献。可重复完成。" : "拜入青云宗后开启斩妖委托，贡献可换破境丹与心法。"}</p><div class="progress-text"><span>斩妖进度</span><span>${progress} / 10</span></div><div class="meter"><i style="width:${progress * 10}%"></i></div><button class="secondary full" data-action="commission" ${S.sect && progress >= 10 ? "" : "disabled"}>领取 · 80 灵石 / 30 贡献</button>`;
    $("journal").innerHTML = S.logs.slice(0, 8).map(l => `<p><time>${date(l.month)}</time><span>${esc(l.text)}</span></p>`).join("");
  }
  function cultivate() {
    if (S.pendingPerk) return choosePerk();
    if (capped()) return notice("本卷圆满", "已达本卷最高境界金丹初期，可继续游历与收集法宝。");
    if (S.exp >= need()) return breakthrough();
    const cost = 12 + S.realm * 4;
    if (S.stones < cost) return notice("灵石不足", `本次闭关需要 ${cost} 灵石。可在青竹林历练，或采集灵草后到河洛镇出售。`);
    S.stones -= cost; S.month++; S.cultivated++;
    const gain = Math.min(need() - S.exp, Math.ceil(need() * .35)); addExp(gain);
    S.hp = Math.min(hpMax(), S.hp + hpMax() * .15); S.mp = 100;
    log(`闭关一月，修为 +${gain}，消耗 ${cost} 灵石${S.exp >= need() ? "。修为圆满，可尝试突破。" : "。"}`); commit();
  }
  function breakthrough() {
    if (S.pendingPerk) return choosePerk();
    if (capped()) return;
    if (S.exp < need()) return notice("尚需积淀", `突破还需 ${Math.ceil(need() - S.exp)} 修为。闭关每月获得 35% 所需修为，战斗和奇遇也能带来感悟。`);
    const major = S.realm === 8 || S.realm === 11, cores = S.realm === 11 ? 2 : 1;
    if (major && (S.cores < cores || S.breakPills < 1)) return notice("破境机缘", `大境界突破必定成功，需要妖丹 ×${cores}、破境丹 ×1。妖丹来自落日谷或玄天秘境；破境丹可从主线、坊市或宗门获取。`);
    if (major) { S.cores -= cores; S.breakPills--; }
    S.exp = 0; S.realm++; S.month++; S.hp = hpMax(); S.mp = 100; S.pendingPerk = major;
    log(`破境成功，踏入${REALM_NAMES[S.realm]}${major ? "，获得一次逆天改命。" : "。"}`); commit();
    if (major) choosePerk(); else notice("破境成功", `你已踏入${REALM_NAMES[S.realm]}。攻击与最大气血提升，气血、灵力已恢复。`);
  }
  function choosePerk() {
    show("逆天改命", "<p>大道五十，天衍四九。选择一项永久天赋，相同天赋可叠加。关闭后可从突破按钮继续选择。</p>", Object.entries(PERKS).map(([key, p]) => ({ label: p.name, desc: p.desc, run() { if (!S.pendingPerk) return; S.perks.push(key); S.pendingPerk = false; S.hp = hpMax(); log(`逆天改命：${p.name}。`); commit(); notice("命数已定", p.desc); } })));
  }
  function rest() { S.month++; S.hp = hpMax(); S.mp = 100; log("返回洞府调息一月，气血与灵力尽复。"); commit(); }
  function character() {
    show("人物 · 功法", `<div class="form-row"><label for="name-input">道号</label><input id="name-input" maxlength="8" value="${esc(S.name)}"><select id="gender-input" aria-label="性别"><option value="m" ${S.gender === "m" ? "selected" : ""}>男修</option><option value="f" ${S.gender === "f" ? "selected" : ""}>女修</option></select><button class="secondary" data-action="identity">保存</button></div><p>${REALM_NAMES[S.realm]} · 攻击 ${attack()} · 气血 ${hpMax()}<br>天赋：${S.perks.length ? S.perks.map(p => PERKS[p].name).join("、") : "尚未逆天改命"}<br>心法等级 ${S.tech} / 5 · 全伤害 +${S.tech * 12}%</p><div class="status-message">可在游历时自由切换流派，三种绝技开局即可使用。</div>`, Object.entries(PATHS).map(([key, p]) => ({ label: `${p.name} · ${p.skill}${S.path === key ? "（已修习）" : ""}`, desc: p.desc, run() { S.path = key; log(`改修${p.name}，悟得${p.skill}。`); commit(); character(); } })));
  }
  function bag() {
    show("行囊 · 法宝", `<p>灵石 ${S.stones} · 灵草 ${S.herbs} · 妖丹 ${S.cores} · 破境丹 ${S.breakPills}</p><div class="item-row"><img src="assets/icon_pill.png" alt=""><div>回春丹 ×${S.pills}<small>恢复 45% 最大气血，战斗可按 H 使用。</small></div><button class="secondary" data-action="pill" ${S.pills && S.hp < hpMax() ? "" : "disabled"}>服用</button></div><p>当前法宝：${equipped() ? esc(equipped().name) : "青锋剑 · 基础武器"}。战斗胜利必得法宝；最多保留 30 件，多余掉落折为灵石。</p>${S.gear.map(g => `<div class="item-row"><img src="assets/icon_sword.png" alt=""><div><span class="quality">${esc(g.name)}</span><small>基础攻击 +${g.atk}${g.id === S.weapon ? " · 已装备" : ""}</small></div><button class="secondary" data-equip="${g.id}" ${g.id === S.weapon ? "disabled" : ""}>装备</button><button class="secondary" data-sell="${g.id}" ${g.id === S.weapon ? "disabled" : ""}>售 ${g.atk * 6}</button></div>`).join("") || '<p class="muted">行囊尚空。去青竹林斩妖，寻第一件法宝。</p>'}`);
  }
  function usePill() {
    const battling = G.state === "play";
    if (battling && (paused || performance.now() < healCd)) return;
    const current = battling ? P.hp : S.hp, max = battling ? P.hpMax : hpMax();
    if (!S.pills || current >= max) { if (battling) toast(S.pills ? "气血充盈" : "回春丹已用尽"); return; }
    S.pills--;
    if (battling) { P.hp = Math.min(max, P.hp + max * .45); healCd = performance.now() + 1500; floater(P.x, P.y - 35, "回春", "#315e53"); $("heal").textContent = `回春丹 H · ${S.pills}`; save(); }
    else { S.hp = Math.min(max, S.hp + max * .45); log("服下回春丹，气血渐复。"); commit(); bag(); }
  }
  function shop() {
    show("河洛镇 · 坊市", `<p>往来皆为机缘，货真自有公道。持有 ${S.stones} 灵石、${S.herbs} 株灵草。</p>`, [
      { label: "回春丹 · 25 灵石", desc: "购买一枚，恢复 45% 气血。", disabled: S.stones < 25, run() { S.stones -= 25; S.pills++; commit(); shop(); } },
      { label: "破境丹 · 180 灵石", desc: "跨越筑基、金丹大境界的必备丹药。", disabled: S.stones < 180, run() { S.stones -= 180; S.breakPills++; commit(); shop(); } },
      { label: "炼制回春丹 · 3 灵草", desc: "消耗一个月，炼成两枚回春丹，必定成功。", disabled: S.herbs < 3, run() { S.herbs -= 3; S.pills += 2; S.month++; log("开炉炼丹，获得回春丹 ×2。"); commit(); shop(); } },
      { label: "出售灵草 · 每株 12 灵石", desc: `出售全部 ${S.herbs} 株，获得 ${S.herbs * 12} 灵石。`, disabled: !S.herbs, run() { S.stones += S.herbs * 12; S.herbs = 0; commit(); shop(); } },
      { label: "免费调息 · 一个月", desc: "在城中休养，恢复全部气血与灵力。", run() { rest(); shop(); } }
    ]);
  }
  function sect() {
    if (!S.sect) return show("青云宗 · 叩问山门", '<img class="event-art" src="assets/event_cave.png" alt="青云宗山门"><p>长老抚须道：“仙途漫漫，不问出身，但问道心。你可愿拜入青云门下，为一方百姓斩妖？”</p>', [{ label: "拜入青云宗", desc: "无须费用，获赠回春丹 ×2；开启斩妖委托与贡献兑换。", run() { S.sect = true; S.pills += 2; log("拜入青云宗，成为外门弟子。"); commit(); sect(); } }, { label: "暂作逍遥散修", run: close }]);
    show("青云宗 · 事务堂", `<p>${S.contribution >= 100 ? "内门" : "外门"}弟子 · 当前贡献 ${S.contribution}<br>加入宗门后每斩十妖可领取 30 贡献与 80 灵石，在主界面领取。功法与装备均对实时战斗生效。</p>`, [
      { label: "兑换破境丹 · 30 贡献", desc: "获得破境丹 ×1。", disabled: S.contribution < 30, run() { S.contribution -= 30; S.breakPills++; commit(); sect(); } },
      { label: `参悟心法 · ${30 + S.tech * 20} 贡献`, desc: `当前 ${S.tech} / 5 级；每级永久增加 12% 全伤害。`, disabled: S.tech >= 5 || S.contribution < 30 + S.tech * 20, run() { S.contribution -= 30 + S.tech * 20; S.tech++; log(`参悟青云心法，提升至 ${S.tech} 级。`); commit(); sect(); } },
      { label: "与长老论道 · 20 灵石", desc: "消耗一个月，获得当前境界 45% 修为。", disabled: S.stones < 20 || S.exp >= need() || capped(), run() { S.stones -= 20; S.month++; addExp(Math.ceil(need() * .45)); log("与长老坐而论道，颇有所悟。"); commit(); sect(); } }
    ]);
  }
  function claim() {
    const q = questData(); if (!q || !q.checks.every(c => c[0])) return;
    const rewards = [80, 150, 300, 500]; S.stones += rewards[S.quest];
    if (S.quest === 0) S.pills += 2;
    if (S.quest === 1 || S.quest === 2) S.breakPills++;
    log(`完成主线「${q.title}」，领取${q.reward}。`); S.quest++; commit();
    if (S.quest === 4) notice("永宁州 · 卷终", "从无名散修到金丹问世，你已走完本卷仙途。仍可在山河间探索、完善流派，或挑战无尽试炼。");
  }
  function commission() { if (!S.sect || S.commission < 10) return; S.commission -= 10; S.stones += 80; S.contribution += 30; log("完成斩妖委托，灵石 +80，宗门贡献 +30。"); commit(); }
  function explore() {
    if (!S.pendingEvent) { S.month++; S.herbs += 2; S.pendingEvent = { kind: ri(0, 2), lucky: rnd() < .65 }; log("踏入灵草谷，采得灵草 ×2，忽遇山中异事。"); commit(); }
    const e = S.pendingEvent;
    const finish = (text, fn) => () => { if (!S.pendingEvent) return; fn(); S.pendingEvent = null; log(text); commit(); notice("奇遇 · 余音", text); };
    const events = [
      { name: "溪畔遇故人", image: "event_elder", text: "溪边老者席地而坐，面色苍白。他愿以一段修行心得，换你手中的一枚回春丹。", options: [
        { label: "赠丹相助", desc: "回春丹 −1；获得 60% 修为与 20 贡献（须入宗）。", disabled: S.pills < 1, run: finish("赠丹济困，老者传授吐纳心得。", () => { S.pills--; addExp(Math.ceil(need() * .6)); if (S.sect) S.contribution += 20; }) },
        { label: "替他采药", desc: "再花一个月，获得灵草 ×4 与回春丹 ×1。", run: finish("寻药归来，老者留下一枚回春丹。", () => { S.month++; S.herbs += 4; S.pills++; }) }
      ] },
      { name: "石碑残卷", image: "event_ruin", text: "藤蔓掩映的残碑上刻着古修剑意。继续参悟也许有所收获，也许会被残留的剑气反噬。", options: [
        { label: "凝神参悟", desc: "65% 获得 70% 修为；否则损失 20% 当前气血，不会致死。", run: finish(e.lucky ? "参透残碑剑意，修为大进。" : "剑意反噬，气血受损，只得暂退。", () => { if (e.lucky) addExp(Math.ceil(need() * .7)); else S.hp = Math.max(1, S.hp * .8); }) },
        { label: "拓印带走", desc: "稳妥售予行商，获得 30 灵石。", run: finish("拓下残碑，换得灵石 ×30。", () => { S.stones += 30; }) }
      ] },
      { name: "月下灵泉", image: "event_herb", text: "山涧的灵泉泛着微光。泉边灵草丰茂，而泉中灵气正适合温养经脉。", options: [
        { label: "引泉入体", desc: "恢复全部气血与灵力，获得 25% 修为。", run: finish("沐浴灵泉，伤势尽去，道心澄明。", () => { S.hp = hpMax(); S.mp = 100; addExp(Math.ceil(need() * .25)); }) },
        { label: "采集灵草", desc: "额外获得 5 株灵草，可炼丹或售卖。", run: finish("循香采药，再得灵草 ×5。", () => { S.herbs += 5; }) }
      ] }
    ];
    const item = events[e.kind];
    show(item.name, `<img class="event-art" src="assets/${item.image}.png" alt="${item.name}"><p>${item.text}</p><p class="muted">奇遇已保存，关闭后再访灵草谷可继续抉择。</p>`, item.options);
  }
  function travel() {
    const p = PLACES.find(p => p.id === S.selected);
    if (S.realm < p.min || G.state === "play") return;
    if (p.id === "town") return shop(); if (p.id === "sect") return sect(); if (p.id === "herb") return explore();
    if (S.pendingPerk) return choosePerk();
    show(`${p.name} · 行前准备`, `<img class="event-art" src="assets/${p.image}.png" alt="${p.name}"><p>${p.desc}</p><div class="status-message">共 ${p.waves} 波 · 当前气血 ${Math.ceil(S.hp)} / ${hpMax()} · 回春丹 ${S.pills}<br>通关：${p.reward} 灵石、随机法宝${p.id !== "forest" ? "、妖丹 ×1" : ""}，另计战场掉落。<br>战败或撤离：损失现有灵石的 10%，保留一半战利品，返回洞府。</div><p>J 连斩，K 闪避预警攻击，L 施放${PATHS[S.path].skill}，H 服丹。每次出行消耗一个月。</p>`, [
      { label: "启程 · 入阵斩妖", desc: "清空所有波次后自动结算，未拾取战利品自动收取。", run() { begin(p); } },
      { label: "先行调息", desc: "花费一个月，恢复全部气血与灵力。", run() { rest(); travel(); } }
    ]);
  }
  function begin(p) {
    if (G.state === "play") return;
    close(); fight = p; S.month++; S.inBattle = true; save();
    startRun(); G.gender = S.gender; P.realm = S.realm; P.exp = 0; P.inherit = 1;
    P.hpMax = hpMax(); P.hp = S.hp; P.mp = S.mp; P.atkBase = attackBase();
    P.speed = 265 * (1 + .2 * S.perks.filter(p => p === "step").length);
    P.damageTaken = (S.path === "wood" ? .85 : 1) * Math.pow(.9, S.perks.filter(p => p === "step").length);
    P.skillCd = 0; healCd = 0;
    for (const k of Object.keys(keys)) keys[k] = false;
    $("battle").classList.remove("hidden"); $("battle-title").textContent = `${p.name} · ${p.waves} 波试炼`;
    document.body.classList.add("fighting");
    $("heal").textContent = `回春丹 H · ${S.pills}`;
    toast(`${PATHS[S.path].skill}已就绪 · 按 L 施放`, "#315e53");
  }
  function loot() {
    const rank = fight.id === "ruin" ? 3 : fight.id === "boss" ? 2 : 1;
    const rare = rnd() < .25;
    const g = { id: S.nextGear++, name: `${rare ? "上品" : "灵品"}·${["", "青锋剑", "赤霄剑", "玄天剑"][rank]}`, atk: rank * 4 + ri(0, 4) + (rare ? 5 : 0) };
    if (S.gear.length >= 30) { S.stones += g.atk * 6; return `${g.name}（行囊已满，折为 ${g.atk * 6} 灵石）`; }
    S.gear.push(g);
    if (!S.weapon) S.weapon = g.id;
    return `${g.name} · 基础攻击 +${g.atk}${S.weapon === g.id ? "（已自动装备）" : "（可在行囊装备）"}`;
  }
  function finish(win, retreat = false) {
    if (!fight || G.state !== "play") return;
    G.state = "world"; paused = false; S.inBattle = false;
    const factor = win ? 1 : .5;
    const xp = P.exp + drops.filter(d => !d.dead && d.kind === "exp").reduce((sum, d) => sum + d.val, 0);
    const stones = G.stones + drops.filter(d => !d.dead && d.kind === "stone").reduce((sum, d) => sum + d.val, 0);
    const expGain = Math.floor(xp * factor), cash = Math.floor(stones * factor) + (win ? fight.reward : 0);
    const penalty = win ? 0 : Math.floor(S.stones * .1);
    addExp(expGain); S.stones += cash - penalty; S.kills += G.kills;
    if (S.sect) S.commission += G.kills;
    S.hp = win ? Math.max(1, P.hp) : Math.ceil(hpMax() * .5); S.mp = win ? P.mp : 100;
    let gear = "";
    if (win) { gear = loot(); if (fight.id === "boss") S.bossWins++; if (fight.id === "ruin") S.ruinWins++; if (fight.id !== "forest") S.cores++; }
    const title = win ? "斩妖归来" : retreat ? "留得青山" : "败而不馁";
    log(`${fight.name}${win ? "历练告捷" : "暂退休整"}，斩妖 ${G.kills}，战利品 ${cash} 灵石${win ? "。" : `，损失 ${penalty} 灵石。`}`);
    $("battle").classList.add("hidden"); $("pause").classList.add("hidden");
    document.body.classList.remove("fighting");
    for (const k of Object.keys(keys)) keys[k] = false;
    const bossReward = win && fight.id !== "forest"; fight = null; commit();
    show(title, `<p>${win ? "妖气散去，山川重归宁静。" : "你返回洞府养伤，恢复至五成气血。调息后可再次出发。"}</p><div class="status-message">斩妖 ${G.kills} · 获得修为 ${expGain}（超出当前上限不累积）<br>战利品灵石 +${cash}${penalty ? ` · 撤退损失 −${penalty}` : ""}${bossReward ? "<br>妖丹 ×1" : ""}${gear ? `<br>${esc(gear)}` : ""}</div>`, [{ label: "返回山河", run: close }, { label: "整理行囊", run: bag }]);
  }
  window.Campaign = {
    finish,
    drawScene(context) {
      const im = scenes[fight?.id]; if (!im) return;
      context.save(); context.globalAlpha = .12; context.drawImage(im, 0, 0, W, H); context.restore();
    },
    aim() {
      if (axis().some(v => v !== 0)) return;
      const target = enemies.filter(e => e.hp > 0).sort((a, b) => dist2(P.x, P.y, a.x, a.y) - dist2(P.x, P.y, b.x, b.y))[0];
      if (!target) return;
      P.facing = angTo(P.x, P.y, target.x, target.y); P.flip = Math.cos(P.facing) < 0;
    },
    waveCount: () => fight?.waves || 2,
    skillName: () => PATHS[S.path].skill,
    spawnWave(n) {
      if (!fight) return;
      if (n === fight.waves && fight.id !== "forest") { spawnEnemy("boss", fight.scale * .7); spawnEnemy("snake", fight.scale); }
      else for (let i = 0; i < 2 + n; i++) spawnEnemy(fight.id === "forest" ? (n === 2 && i === 0 ? "tiger" : "wolf") : i % 3 === 0 ? "snake" : i % 2 ? "wolf" : "tiger", fight.scale);
      toast(`第 ${n} / ${fight.waves} 波${n === fight.waves ? " · 最后一战" : ""}`, "#315e53");
    },
    cast() {
      if (S.path === "thunder") {
        for (const e of enemies) {
          if (e.hp <= 0 || dist2(P.x, P.y, e.x, e.y) > 310 ** 2) continue;
          const dmg = pAtk() * 3.2; e.hp -= dmg; e.flashT = .2;
          inkSplash(e.x, e.y, 18, "#7c719d"); floater(e.x, e.y - 30, Math.floor(dmg), "#7c719d");
          if (e.hp <= 0) killEnemy(e);
        }
        inkSplash(P.x, P.y, 45, "#7c719d", 600); G.shake = 8; sfx("heavy");
      } else {
        if (S.path === "wood") { P.hp = Math.min(P.hpMax, P.hp + P.hpMax * .18); inkSplash(P.x, P.y, 22, "#4f7a55"); }
        for (const a of S.path === "sword" ? [-.23, 0, .23] : [0]) projectiles.push({ kind: "sword", x: P.x, y: P.y, ang: P.facing + a, speed: 520, r: 23, dmg: pAtk() * (S.path === "wood" ? 2.5 : 1.6), life: 1.1, t: 0, hit: new Set() });
        sfx("swing");
      }
    }
  };
  function help() {
    show("修行指引", `<p>① 点击道号，在人物页选择剑修、雷修或木修。<br>② 在青竹林战斗，或灵草谷采药、选择奇遇。<br>③ 用灵石修炼，修为满后点击突破；小境界必成。<br>④ 加入青云宗领取斩妖委托，兑换破境丹与心法。<br>⑤ 击败落日谷妖王获得妖丹，突破筑基并选择天赋。<br>⑥ 通关玄天秘境，收集两枚妖丹，突破金丹完成本卷。</p><p>战斗：WASD / 方向键移动，J 三连斩，K 无敌闪避，L 流派绝技，H 回春丹，P 暂停。可长按攻击。手机可使用屏幕按钮。失去焦点会自动暂停。</p><p>出行、修炼、调息会推进月份；本卷没有寿元惩罚。每次操作自动存档。刷新战斗页面按撤离处理：损失 10% 灵石，保留出发前成长。旧版本使用独立存档。</p>${storageWarning ? `<div class="status-message">${esc(storageWarning)}</div>` : ""}<p class="muted">参考方向：<a href="https://store.steampowered.com/app/1468810/?l=schinese" target="_blank" rel="noopener">《鬼谷八荒》的探索、宗门与流派成长</a>。本作使用自己的场景与数值。</p>`, [{ label: "导出当前存档", desc: "下载 JSON 备份，可在同一页面导入恢复。", run: exportSave }, { label: "导入存档", desc: "先校验，再确认替换当前旅程。", run: importSave }]);
  }
  function exportSave() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = "凡尘仙途-存档.json"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function importSave() {
    const input = document.createElement("input"); input.type = "file"; input.accept = ".json,application/json";
    input.onchange = async () => {
      try {
        if (!input.files[0] || input.files[0].size > 1000000) throw new Error();
        const data = JSON.parse(await input.files[0].text()), base = fresh();
        if (data.version !== 2 || Object.keys(base).some(k => !(k in data))) throw new Error();
        for (const [k, v] of Object.entries(base)) if (typeof v === "number" && (!Number.isFinite(data[k]) || data[k] < 0)) throw new Error();
        if (!Number.isInteger(data.realm) || data.realm > MAX_REALM || !PATHS[data.path] || typeof data.name !== "string" || !["m", "f"].includes(data.gender)) throw new Error();
        if (!Array.isArray(data.gear) || data.gear.length > 30 || data.gear.some(g => !Number.isInteger(g.id) || !Number.isFinite(g.atk) || g.atk < 0 || typeof g.name !== "string")) throw new Error();
        if (!Array.isArray(data.perks) || data.perks.some(p => !PERKS[p]) || !Array.isArray(data.logs) || data.logs.some(l => typeof l.text !== "string" || !Number.isFinite(l.month))) throw new Error();
        if (data.pendingEvent && (![0, 1, 2].includes(data.pendingEvent.kind) || typeof data.pendingEvent.lucky !== "boolean")) throw new Error();
        show("恢复这段仙途？", `<p>道号：${esc(data.name)}<br>境界：${REALM_NAMES[data.realm]}<br>${date(data.month)} · 灵石 ${data.stones}</p>`, [{ label: "确认恢复", desc: "替换当前进度；建议先导出当前存档。", run() { S = data; S.selected = PLACES.some(p => p.id === S.selected) ? S.selected : "forest"; recoverBattle(); commit(); close(); } }, { label: "取消", run: help }]);
      } catch { notice("无法导入", "文件不是有效的凡尘仙途游历存档，当前进度未改变。"); }
    };
    input.click();
  }
  function recoverBattle() {
    if (S.inBattle) { S.inBattle = false; S.stones -= Math.floor(S.stones * .1); S.hp = Math.ceil(hpMax() * .5); S.mp = 100; log("上次历练中断，按撤离结算，损失一成灵石。可在洞府调息后再出发。"); }
    S.hp = clamp(S.hp, 1, hpMax()); S.mp = clamp(S.mp, 0, 100); S.exp = Math.min(S.exp, need());
  }
  const actions = { cultivate, breakthrough, rest, travel, claim, commission, help, pill: usePill, identity() { S.name = $("name-input").value.trim().slice(0, 8) || "无名散修"; S.gender = $("gender-input").value; commit(); close(); } };
  const views = { world: close, character, bag, sect };
  document.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || b.disabled || G.state === "play") return;
    if (b.dataset.choice !== undefined) { const c = choiceHandlers[Number(b.dataset.choice)]; if (c && !c.disabled) c.run(); }
    else if (b.dataset.action) actions[b.dataset.action]?.();
    else if (b.dataset.view) views[b.dataset.view]?.();
    else if (b.dataset.place) { S.selected = b.dataset.place; commit(); }
    else if (b.dataset.equip) { const item = S.gear.find(g => g.id === Number(b.dataset.equip)); if (item) { S.weapon = item.id; log(`装备${item.name}。`); commit(); bag(); } }
    else if (b.dataset.sell) { const id = Number(b.dataset.sell), item = S.gear.find(g => g.id === id); if (item && S.weapon !== id) { S.stones += item.atk * 6; S.gear = S.gear.filter(g => g.id !== id); commit(); bag(); } }
  });
  $("close-modal").onclick = close;
  $("battle-pause").onclick = () => { if (G.state === "play") togglePause(); };
  $("resume").onclick = () => { if (G.state === "play" && paused) togglePause(); };
  $("retreat").onclick = () => finish(false, true);
  $("heal").onclick = usePill;
  window.addEventListener("keydown", e => { if (e.key.toLowerCase() === "h" && !e.repeat && G.state === "play") usePill(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && G.state === "play" && !paused) togglePause(); });
  document.querySelectorAll("[data-key]").forEach(b => {
    b.addEventListener("pointerdown", e => { e.preventDefault(); b.setPointerCapture(e.pointerId); keys[b.dataset.key] = true; });
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(event, () => { keys[b.dataset.key] = false; });
  });
  recoverBattle(); if (storageWarning) log(storageWarning); commit();
})();
