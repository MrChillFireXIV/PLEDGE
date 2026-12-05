// tools/gpucheck.js FILE [seconds] [js]: load dist/FILE over http in headless Chromium with WebGPU (software adapter, ?webgpu) and print
// console errors/warnings, the renderer state and a screenshot (shots/gpu.png). V540.
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), FILE = process.argv[2] || 'PLEDGE-fast.html', SECS = +(process.argv[3] || 60), JS = process.argv[4] || '';
const srv = http.createServer((q, r) => { const f = path.join(ROOT, 'dist', path.basename(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': 'text/html' }); fs.createReadStream(f).pipe(r); }).listen(8466);
(async () => {
  const b = await chromium.launch({ args: ['--enable-unsafe-webgpu', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 800, height: 450 } }); const seen = new Map();
  const log = (t) => { t = t.slice(0, 400); seen.set(t, (seen.get(t) || 0) + 1); if (seen.get(t) === 1) console.log(t); };
  p.on('pageerror', e => log('PAGEERROR ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' | ')));
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning' || /renderer|WebGPU/.test(m.text())) log(m.type() + ': ' + m.text()); });
  await p.addInitScript(() => { try { const d = GPUDevice.prototype.destroy; GPUDevice.prototype.destroy = function () { console.warn('DEVICE DESTROY ' + new Error().stack.split('\n').slice(1, 7).join(' <- ')); return d.call(this); }; } catch (e) {} });
  await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await p.goto('http://localhost:8466/' + FILE + '?test&seed=1&fast&webgpu', { waitUntil: 'commit', timeout: 0 });
  const t0 = Date.now(); let st = '';
  while (Date.now() - t0 < SECS * 1000) { await p.waitForTimeout(2000); st = await p.evaluate(() => { try { return [typeof mode !== 'undefined' ? mode : '?', 'GPU=' + (typeof GPU !== 'undefined' ? GPU : '?'), 'OK=' + (typeof GPUOK !== 'undefined' ? GPUOK : '?'), 'ready=' + !!window.PLEDGE_READY, R && R.backend ? (R.backend.isWebGPUBackend ? 'webgpu' : 'other') : ''].join(' ') } catch (e) { return 'eval ' + e.message } }).catch(e => 'x ' + e.message); if (/title|play|cine/.test(st) && /ready=true/.test(st)) break; }
  console.log('STATE', st, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  if (JS) console.log('JS', await p.evaluate(JS).catch(e => 'ERR ' + e.message));
  await p.waitForTimeout(1500); await p.screenshot({ path: path.join(ROOT, 'shots', 'gpu.png') }).catch(() => {});
  for (const [t, n] of seen) if (n > 1) console.log('  (x' + n + ') ' + t.slice(0, 120));
  await b.close(); srv.close();
})();
