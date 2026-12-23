/* 自动试玩机器人：在浏览器控制台执行（或 fetch 后 eval），用于平衡与稳定性测试。
   Bot.start(opts) 开局；Bot.sim(秒) 不渲染快进；Bot.play(秒) 带渲染推进；Bot.report() 取数据 */
window.Bot = {
  log: [],
  start({ hero = 'qing', stage = 0, tier = 0, meta = {}, skill = 1, lag = 0 } = {}) {
    this.lag = lag; this.lt = 0; this.li = null;
    const g = __game; g.manual = true; g._persist ||= g.persist; g.persist = () => {}; g.save.hero = hero; g.save.meta = meta; g.save.tier = tier; g.setHero(hero); g.setStage(stage); this.skill = skill; this.log = []; this.nx = 0;
    const ui = g.ui; ui._c ||= ui.choose.bind(ui); ui._h ||= ui.chest.bind(ui); g.onOver = (w) => { this.over = w ? 'WIN' : 'DEAD'; }; this.over = null;
    ui.choose = (k, O, cb) => cb(this.pick(O)); ui.chest = (L, cb) => cb(); g.startRun(); g.intro = 0; return 'ok';
  },
  human() { const ui = __game.ui; if (ui._c) { ui.choose = ui._c; ui.chest = ui._h; } },
  pick(O) { const r = __game.run; const sc = (o) => o.kind === 'evo' ? 100 : o.kind === 'fruit' ? Math.random() : o.kind === 'w' ? (o.isNew ? (r.weapons.length < 4 ? 6 : 3) : 5 + o.lv * 0.3) + (o.up || 0) : o.kind === 'p' ? (r.weapons.some((w) => __game.D.WEAPONS[w.id].pair === o.id) ? 5.5 : 3) + (o.up || 0) : 1; return O.map((o) => [sc(o) + Math.random() * 2 * (2 - this.skill), o]).sort((a, b) => b[0] - a[0])[0][1]; },
  inp() {
    const r = __game.run, h = r.hero; let fx = 0, fz = 0, danger = 0;
    for (const f of r.foes) { if (f.death > 0) continue; const dx = h.x - f.x, dz = h.z - f.z, d = Math.hypot(dx, dz) - f.r; if (d < 6) { const w = 1 / (0.4 + d * d); fx += (dx / (d + f.r + 0.01)) * w * 2; fz += (dz / (d + f.r + 0.01)) * w * 2; if (d < 1.1) danger++; } }
    for (const s of r.shots) { const dx = h.x - s.x, dz = h.z - s.z, d = Math.hypot(dx, dz); if (d < 4) { const l = Math.hypot(s.vx, s.vz) || 1, sd = Math.sign(dx * -s.vz + dz * s.vx) || 1; fx += (-s.vz / l) * sd * 1.6 / (0.5 + d); fz += (s.vx / l) * sd * 1.6 / (0.5 + d); if (d < 1.3) danger++; } }
    const t = r.fx.gt, T = r.fx.scene && __game.pipe && performance; const now = r.fx.P && window.__uT?.() ; const A = t.a[0].array, B = t.a[1].array, C = t.a[2].array, tm = r.tNow ?? 0;
    for (let i = 0; i < t.n; i++) { const b = C[i * 4], l = C[i * 4 + 1], ty = B[i * 4 + 2]; if (l <= 0 || Bot.time() > b + l || Bot.time() < b) continue; if (ty === 2) { const dx = h.x - A[i * 4], dz = h.z - A[i * 4 + 1], d = Math.hypot(dx, dz) || 0.1; if (d < B[i * 4] + 0.6) { fx += (dx / d) * 3; fz += (dz / d) * 3; if (b + l - Bot.time() < 0.25) danger += 2; } } }
    let best = null, bd = 1e9; for (const g of r.gems) { const d = (g.x - h.x) ** 2 + (g.z - h.z) ** 2; if (d < bd && !g.m) { bd = d; best = g; } } for (const e of r.items) { const d = ((e.x - h.x) ** 2 + (e.z - h.z) ** 2) * 0.2; if (d < bd) { bd = d; best = e; } }
    if (best) { const d = Math.hypot(best.x - h.x, best.z - h.z) || 1; fx += ((best.x - h.x) / d) * 0.55; fz += ((best.z - h.z) / d) * 0.55; } const R = Math.hypot(h.x, h.z); if (R > 60) { fx -= (h.x / R) * (R - 60) * 0.08; fz -= (h.z / R) * (R - 60) * 0.08; }
    const l = Math.hypot(fx, fz) || 1; return { mx: fx / l, mz: fz / l, dash: danger > 0 && Math.random() < 0.25 * this.skill, ult: r.foes.length > 40 || !!r.boss, aim: null };
  },
  time() { return __game.fx.P && __gT(); },
  step(dt) { const g = __game, r = g.run; if (this.over) return false; if (g.state !== 'run') g.state = 'run'; if (this.lag) { if ((this.lt -= dt) <= 0) { this.lt = this.lag * (0.5 + Math.random()); this.li = this.inp(); if (Math.random() < 0.12) { const a = Math.random() * 6.28; this.li.mx = Math.cos(a); this.li.mz = Math.sin(a); } } else this.li = { ...this.li, dash: false, ult: false }; } r.update(dt, this.lag ? this.li : this.inp()); g.pump(); if (r.time >= this.nx) { this.nx += 30; this.log.push([Math.round(r.time), r.lv, r.realm, r.kills, r.foes.length, Math.round(r.hero.hp) + '/' + Math.round(r.S.hp), r.weapons.map((w) => w.id[0] + (w.evo ? '*' : w.lv)).join(' '), r.boss ? r.boss.id + Math.round(100 * r.boss.hp / r.boss.max) : '', r.gems.length].join(' | ')); } return true; },
  sim(s, dt = 1 / 45) { const t0 = performance.now(); let n = 0; for (let t = 0; t < s; t += dt) { if (!this.step(dt)) break; n++; } return { ms: Math.round(performance.now() - t0), n, over: this.over, t: __game.run.time.toFixed(1) }; },
  play(s, dt = 1 / 60) { const g = __game; const o = g.readInput; g.readInput = () => { Object.assign(g.inp, this.inp()); }; for (let t = 0; t < s; t += dt) g.frame(dt); g.readInput = o; return g.run.time; },
  /** 批量：n 局，返回每局结果 */
  batch(n, o = {}, T = 760) { const out = []; for (let i = 0; i < n; i++) { this.start(o); this.sim(T); const r = __game.run; out.push(`${this.over || '-'} t=${r.time.toFixed(0)} lv=${r.lv} k=${r.kills} evo=${r.weapons.filter((w) => w.evo).length} boss=${(r.bossLog || []).join(',')} ` + this.log.filter((_, j) => j % 4 === 0 && j).map((x) => { const p = x.split(' | '); return `[${p[0]}:L${p[1]} n${p[4]} hp${p[5]}]`; }).join('') + ' ' + Object.entries(r.dmgBy).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => k + (100 * v / r.total).toFixed(0)).join(' ')); } return out.join('\n'); },
  report() { const r = __game.run; return this.log.join('\n') + `\n${this.over || ''} t=${r.time.toFixed(0)} lv=${r.lv} kills=${r.kills} combo=${r.bestCombo} gold=${Math.round(r.gold + r.kills * 0.07 + r.time * 0.15)} fruits=${r.fruits} \n` + Object.entries(r.dmgBy).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ':' + (100 * v / r.total).toFixed(0) + '%').join(' '); },
};
/* 快进到某首领登场并锁血，便于看招式 */
Bot.toBoss = function (id, sec = 4) { const g = __game, r = g.run; document.getElementById('load')?.remove(); r.god = true; let n = 0; while (!(r.boss && r.boss.id === id) && n++ < 40000) { this.step(1 / 45); if (r.boss && r.boss.id !== id) { r.boss.hp = 1; } } r.boss.hp = r.boss.max = 1e12; this.play(sec); return r.boss.st + ' ' + r.time.toFixed(0); };
