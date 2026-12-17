// ストア用のゲーム画面を、各言語で Playwright で撮る（Web 版の確認用の入口 window.__buddha を使う）
//   node scripts/store-shots.js <出力フォルダ> <言語コード,…>   例: node scripts/store-shots.js /tmp/shots ja,en
// 先に `python3 -m http.server 8765` でこのフォルダを配信しておく。撮り終えた言語は飛ばす（途中から再開できる）
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2];
const LANGS = (process.argv[3] || 'ja,en').split(',');
const NAMES = ['1-title', '2-temple', '3-clouds', '4-giant', '5-pureland', '7-templeScr', '8-result'];
(async () => {
  const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  for (const L of LANGS) {
    if (NAMES.every((n) => fs.existsSync(`${OUT}/${L}-${n}.png`))) { console.log(L, 'skip'); continue; }
    const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2 });
    await ctx.addInitScript(() => { try {
      if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1');
      localStorage.clear();
      localStorage.setItem('flyingBuddha3d.best3', JSON.stringify({ score: 0, alt: 4870 }));
      localStorage.setItem('flyingBuddha3d.temple', JSON.stringify({ wallet: 186000, built: ['sanmon', 'lanterns', 'hondo', 'shoro', 'pagoda', 'daibutsuden'] }));
    } catch (e) {} });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => console.log(L, 'PE', e.message));
    await p.goto(`http://localhost:8765/index.html?lang=${L}&shot=1&r=${Math.random()}`);
    await p.waitForFunction(() => !document.querySelector('#startBtn').disabled, null, { timeout: 300000 });
    const shot = (n) => p.screenshot({ path: `${OUT}/${L}-${n}.png`, timeout: 300000 });
    const raf = () => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));
    await p.evaluate(() => { const a = document.getElementById('storeLink'); if (a) a.remove(); }); // Web 版だけの Google Play へのリンクはアプリにないので写さない
    await p.waitForTimeout(10000); await shot('1-title');
    await p.click('#templeBtn', { force: true }); await p.waitForTimeout(15000); await shot('7-templeScr');
    await p.click('#templeClose', { force: true }); await p.waitForTimeout(500);
    await p.click('#startBtn', { force: true }); await p.waitForTimeout(500);
    const scene = async (name, alt, form, opt = {}) => {
      await p.evaluate(({ alt, form, opt }) => {
        const B = __buddha; let G = B.G;
        G.inv = 1e9; G.rocket = 0; G.launch = 0; G.by = alt / 2; G.camY = G.by + 1.4; G.v = 30; G.maxAlt = alt; G.bx = 0;
        G.form = form; G.money = [0, 40000, 95000, 170000, 260000][form]; G.dai = 0;
        B.setModel(form + 1);
        for (let i = 0; i < (opt.steps || 240) && B.state === 'play'; i++) { // 硬貨を追って昇る
          G = B.G; G.inv = 1e9;
          let best = 1e9, tx = G.bx;
          for (const c of G.coins) { const dy = c.y - G.by; if (dy > 1 && dy < 9) { const sc = dy + Math.abs(c.x - G.bx) * 0.5; if (sc < best) { best = sc; tx = c.x; } } }
          B.input.left = tx < G.bx - 0.3; B.input.right = tx > G.bx + 0.3;
          if (G.v < 18) G.v = 18;
          if (opt.dai) { G.dai = 1; G.daiT = 99; }
          B.step(1);
        }
        B.input.left = B.input.right = false;
        G = B.G; for (let i = 0; i < 30; i++) { G.v = 16; B.step(1); }
        if (opt.dai) { G.dai = 1; G.daiT = 99; B.setModel(5); }
        B.calm(); G.camY = G.by + 1.4;
        if (opt.crows) { let k = 0; for (const f of G.foes) if (f.kind === 'crow' && !f.dead && k < 2) { f.waiting = false; f.obj.visible = true; f.y = G.by + (k ? 6.5 : -2.8); f.x = G.bx + (k ? -3 : 3.2); f.vx = k ? 2 : -2; f.obj.rotation.y = f.vx > 0 ? 0 : Math.PI; k++; } }
      }, { alt, form, opt });
      await p.evaluate(() => __buddha.calm()); await raf(); await raf();
      await p.evaluate(() => { __buddha.calm(); const G = __buddha.G; G.camY = G.by + 1.4; G.inv = 0; __buddha.model.visible = true; }); await raf();
      await shot(name);
    };
    await scene('2-temple', 160, 0, { steps: 200 });
    await scene('3-clouds', 3700, 3, { crows: true });
    await scene('4-giant', 5500, 3, { dai: true });
    await scene('5-pureland', 7600, 4);
    await p.evaluate(() => { const G = __buddha.G; G.dai = 0; G.inv = 0; G.charms = 0; G.by = G.camY - 40; });
    await p.waitForFunction(() => __buddha.state === 'result', null, { timeout: 600000 });
    await p.waitForTimeout(6000); await shot('8-result');
    console.log(L, 'done');
    await ctx.close();
  }
  await b.close();
})();
