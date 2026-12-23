/* Run: node tools/test-campaign.cjs <path-to-playwright> <chromium-executable>
   Start python -m http.server 18317 first. Browser storage is isolated. */
const { chromium } = require(process.argv[2] || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const KEY = 'xiuxian_campaign_v2';
(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.argv[3] ? { executablePath: process.argv[3] } : {}) });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  const state = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
  const close = async () => { if (await page.locator('#modal').evaluate(e => e.open)) await page.locator('#close-modal').click(); };
  const action = a => page.locator(`[data-action="${a}"]`).first().click();
  const choose = n => page.locator(`[data-choice="${n}"]`).click();
  const visit = async id => { await close(); await page.locator(`[data-place="${id}"]`).click(); await action('travel'); };
  const seed = async changes => { await page.evaluate(({ key, changes }) => { const s = JSON.parse(localStorage.getItem(key)); Object.assign(s, changes); localStorage.setItem(key, JSON.stringify(s)); }, { key: KEY, changes }); await page.reload(); };
  try {
    await page.goto('http://127.0.0.1:18317/legacy/legacy_v1.html');
    await page.waitForFunction(() => document.querySelectorAll('.map-node').length === 6);
    await page.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
    fs.mkdirSync(path.join(__dirname, '../docs/screenshots'), { recursive: true });
    await page.screenshot({ path: path.join(__dirname, '../docs/screenshots/world-desktop.png'), fullPage: true });
    assert.equal((await state()).stones, 160);
    assert.equal(await page.locator('.map-node').count(), 6);
    await page.locator('[data-place="boss"]').click();
    assert(await page.locator('[data-action="travel"]').isDisabled());
    await action('cultivate');
    assert.equal((await state()).exp, 21);
    assert.equal((await state()).stones, 148);
    await page.reload();
    assert.equal((await state()).exp, 21);
    console.log('PASS: new game, location gates, cultivation and save/reload');

    await page.locator('.nav[data-view="character"]').click();
    await page.locator('#name-input').fill('<小青>');
    await page.locator('#gender-input').selectOption('f'); await action('identity');
    assert.equal(await page.locator('#hero-name').textContent(), '<小青>');
    await page.locator('.nav[data-view="character"]').click(); await choose(1); await close();
    assert.equal((await state()).path, 'thunder');
    await visit('sect'); await choose(0); await close();
    assert.equal((await state()).sect, true);
    const beforeEvent = await state();
    await visit('herb');
    const pending = (await state()).pendingEvent;
    await close(); await page.reload(); await visit('herb');
    assert.deepEqual((await state()).pendingEvent, pending);
    await choose(1); await close();
    assert.equal((await state()).pendingEvent, null);
    assert((await state()).herbs >= beforeEvent.herbs + 2);
    console.log('PASS: escaped identity, gender, paths, sect and persisted event choice');

    await visit('forest'); await choose(0);
    assert.equal(await page.evaluate(() => G.state), 'play');
    await page.evaluate(() => { paused = true; startWave(); enemies[0].x = P.x + 80; enemies[0].y = P.y; window.testEnemy = enemies[0]; });
    const initial = await page.evaluate(() => ({ hp: window.testEnemy.hp, mp: P.mp }));
    await page.evaluate(() => castSkill());
    assert((await page.evaluate(() => window.testEnemy.hp)) < initial.hp);
    assert((await page.evaluate(() => P.mp)) < initial.mp);
    const mp = await page.evaluate(() => P.mp); await page.evaluate(() => castSkill());
    assert((await page.evaluate(() => P.mp)) <= mp + 2);
    await page.evaluate(() => { paused = false; });
    await page.locator('#battle-pause').click();
    assert(await page.evaluate(() => paused));
    const timer = await page.evaluate(() => G.time); await page.waitForTimeout(150);
    assert.equal(await page.evaluate(() => G.time), timer);
    await page.locator('#resume').click();
    assert.equal(await page.evaluate(() => paused), false);
    await page.evaluate(() => { P.hp = 20; }); await page.locator('#heal').click();
    assert((await page.evaluate(() => P.hp)) > 20);
    await page.screenshot({ path: path.join(__dirname, '../docs/screenshots/battle-desktop.png'), fullPage: true });
    // Exercise actual wave completion and pickup settlement without an input bot.
    await page.evaluate(() => {
      paused = false; P.invuln = 100;
      for (let step = 0; step < 600 && G.state === 'play'; step++) {
        for (const e of enemies) if (e.hp > 0) { e.hp = 0; killEnemy(e); }
        update(.05);
      }
    });
    assert.equal(await page.evaluate(() => G.state), 'world');
    let s = await state(); assert(s.gear.length >= 1); assert(s.kills >= 7); assert(s.commission >= 7);
    assert.equal(s.inBattle, false);
    assert.equal(s.exp, 60);
    const rewardState = await state(); await page.evaluate(() => Campaign.finish(true));
    assert.deepEqual(await state(), rewardState);
    await close(); await action('claim');
    assert.equal((await state()).quest, 1);
    await action('breakthrough'); await close(); assert.equal((await state()).realm, 1);
    console.log('PASS: real skill damage/cooldown, pause, potion, wave settlement, claim and small breakthrough');

    await seed({ realm: 8, exp: Math.floor(60 * 1.28 ** 8), cores: 0, breakPills: 0, stones: 500 });
    await action('breakthrough'); assert.equal((await state()).realm, 8); await close();
    await visit('boss'); await choose(0);
    const rage = await page.evaluate(() => {
      paused = true; spawnEnemy('boss', 1);
      const e = enemies[0], speed = e.speed; e.hp = e.hpMax * .4;
      update(.05); const first = e.speed; update(.05);
      const hp = P.hp; P.dashT = .15; hurtPlayer(100, 0, 0);
      const result = { enraged: e.enraged, first, second: e.speed, speed, dodgeWorked: hp === P.hp };
      enemies = []; P.dashT = 0; paused = false;
      return result;
    });
    assert.equal(rage.enraged, true); assert.equal(rage.first, rage.speed * 1.2); assert.equal(rage.second, rage.first); assert.equal(rage.dodgeWorked, true);
    await page.evaluate(() => { paused = false; P.invuln = 100; for (let i = 0; i < 1000 && G.state === 'play'; i++) { for (const e of enemies) if (e.hp > 0) { e.hp = 0; killEnemy(e); } update(.05); } });
    assert.equal((await state()).bossWins, 1); assert.equal((await state()).cores, 1);
    await close(); await action('claim'); assert.equal((await state()).breakPills, 1);
    await action('breakthrough'); assert.equal((await state()).realm, 9); assert.equal((await state()).pendingPerk, true);
    await close(); await page.reload(); await action('breakthrough'); await choose(1); await close();
    s = await state(); assert.equal(s.pendingPerk, false); assert(s.perks.includes('body')); assert.equal(s.cores, 0); assert.equal(s.breakPills, 0);
    console.log('PASS: boss reward, major-realm materials, persisted talent and application');

    await seed({ realm: 11, exp: Math.floor(60 * 1.28 ** 11), cores: 1, breakPills: 0 });
    await visit('ruin'); await choose(0);
    await page.evaluate(() => { paused = false; P.invuln = 100; for (let i = 0; i < 1000 && G.state === 'play'; i++) { for (const e of enemies) if (e.hp > 0) { e.hp = 0; killEnemy(e); } update(.05); } });
    await close(); await action('claim');
    assert.equal((await state()).quest, 3);
    await action('breakthrough'); await choose(0); await close();
    assert.equal((await state()).realm, 12); await action('claim'); await close(); assert.equal((await state()).quest, 4);
    assert(await page.locator('#break-button').isDisabled());
    console.log('PASS: ruin rewards, Jindan breakthrough and all four chapters');

    await visit('forest'); await choose(0); const depart = await state(); await page.reload();
    const recovered = await state(); assert.equal(recovered.inBattle, false); assert.equal(recovered.stones, depart.stones - Math.floor(depart.stones * .1));
    assert.equal(recovered.realm, depart.realm); assert.deepEqual(recovered.gear, depart.gear);
    await visit('forest'); await choose(0);
    await page.evaluate(() => { P.hp = 1; P.invuln = 0; P.dashT = 0; hurtPlayer(999999, 0, 0); });
    assert.equal(await page.evaluate(() => G.state), 'world');
    assert((await state()).hp > 0); await close();
    console.log('PASS: interrupted battle and defeat preserve permanent progression');

    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(__dirname, '../docs/screenshots/world-mobile.png'), fullPage: true });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await visit('forest'); await choose(0);
    assert(await page.locator('.touch-controls').isVisible());
    await page.locator('[data-key="j"]').dispatchEvent('pointerdown', { pointerId: 1 });
    await page.locator('[data-key="j"]').dispatchEvent('pointercancel', { pointerId: 1 });
    assert.equal(await page.evaluate(() => keys.j), false);
    await page.locator('#retreat').click(); await close();
    console.log('PASS: 390px mobile layout, touch controls and retreat');

    await page.setViewportSize({ width: 1440, height: 1000 });
    // Run the actual combat rules at an accelerated clock, with starting stats.
    // No enemy removal, damage boosts, invulnerability or reward injection here.
    for (const cultivationPath of ['sword', 'thunder', 'wood']) {
      await seed({ realm: 0, exp: 0, hp: 120, mp: 100, path: cultivationPath, gear: [], weapon: 0, perks: [], tech: 0, pills: 3, stones: 160 });
      await visit('forest'); await choose(0);
      const result = await page.evaluate(() => {
        const sound = sfx; sfx = () => {}; paused = false;
        keys.j = true; keys.l = true;
        let time = 0;
        for (let i = 0; i < 6000 && G.state === 'play'; i++) {
          if (P.hp < P.hpMax * .4) document.getElementById('heal').click();
          update(.05); time += .05;
        }
        sfx = sound;
        return { kills: G.kills, hp: P.hp, state: G.state, time, title: document.getElementById('modal-title')?.textContent };
      });
      assert.equal(result.state, 'world');
      assert.equal(result.title, '斩妖归来', `${cultivationPath}: ${JSON.stringify(result)}`);
      assert.equal(result.kills, 7);
      console.log(`PASS: ${cultivationPath} starting build clears forest using actual attacks in ${Math.round(result.time)} game seconds`);
      await close();
    }
    await page.locator('.nav[data-view="bag"]').click();
    const equippedAtk = await page.evaluate(() => JSON.parse(localStorage.getItem('xiuxian_campaign_v2')).gear[0].atk);
    assert(equippedAtk > 0); await close();
    await seed({ commission: 20, contribution: 0, sect: true, stones: 100, herbs: 6, hp: 50 });
    await action('commission'); await action('commission');
    s = await state(); assert.equal(s.commission, 0); assert.equal(s.contribution, 60); assert.equal(s.stones, 260);
    assert(await page.locator('[data-action="commission"]').isDisabled());
    await visit('sect'); await choose(1); assert.equal((await state()).tech, 1); assert.equal((await state()).contribution, 30);
    await choose(0); assert.equal((await state()).contribution, 0); await close();
    await visit('town'); const pillCount = (await state()).pills;
    await choose(2); assert.equal((await state()).pills, pillCount + 2); assert.equal((await state()).herbs, 3);
    await choose(3); assert.equal((await state()).herbs, 0); assert.equal((await state()).stones, 296);
    await choose(4); assert.equal((await state()).hp, 120); await close();
    console.log('PASS: repeatable commission accounting, techniques, sect exchange, alchemy, herb sale and rest');

    await page.goto('http://127.0.0.1:18317/arena.html'); await page.locator('#btn-start').click();
    await page.waitForFunction(() => G.state === 'play');
    await page.goto('http://127.0.0.1:18317/wenzi.html');
    assert(await page.locator('#creation').isVisible());
    assert.deepEqual(errors, []);
    console.log('PASS: legacy entries and zero browser runtime/network errors');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
