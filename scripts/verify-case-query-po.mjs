/**
 * 01 案子物件查询 —— 「采购单号」列回归验证。
 *
 * 现场给采购截图靠的是明细表里的采购单号，所以这条要真跑一遍浏览器：
 * 造一份含「请购单号 / 采购单号」的周报，注入 file input，展开案件，
 * 读回表头与单元格。
 *
 * 用法：node scripts/verify-case-query-po.mjs [页面地址]
 *   默认测 offline/index.html（需先 npm run build:offline）
 *   找不到 Chromium / Edge 时跳过（退出码 0）。
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import XLSX from 'xlsx';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));

function findBrowser() {
  const found = [];
  if (process.env.AOI_BROWSER) found.push(process.env.AOI_BROWSER);
  found.push(
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  );
  return found.find((p) => { try { return fs.statSync(p).isFile(); } catch { return false; } });
}

// ── 造一份最小周报 ──
const HEADERS = ['请购单号', '采购单号', '采购单原由', '预计交期', '是否已验收', '品名', '规格', '数量', '单位', '收货者', '申请人'];
const ROWS = [
  ['PR-2026-001', 'PO-2026-8801', 'A3莫海凌/陈俊丽 光源采购', '10月5日', 'N', '环形光源', 'RL-120', 2, 'pcs', '宝科A2栋收货中心,莫海凌(IDS3)', '莫海凌'],
  ['PR-2026-001', 'PO-2026-8802', 'A3莫海凌/陈俊丽 光源采购', '11月20日', 'N', '工业相机', 'CAM-500', 1, '台', '宝科A2栋收货中心,莫海凌(IDS3)', '莫海凌'],
  ['PR-2026-002', 'PO-2026-8803', '莫海凌 镜头', '9月1日', 'Y', '工业镜头', 'LENS-35', 4, '个', '宝科A2栋收货中心,莫海凌(IDS3)', '莫海凌'],
  ['PR-2026-003', 'PO-2026-8804', '莫海凌 支架', '12月8日', 'N', '相机支架', 'BRK-01', 3, '个', '宝科A2栋收货中心,莫海凌(IDS3)', '莫海凌'],
  // 取消件：交期早过，状态列不应再出现「已逾期」
  ['PR-2026-004', 'PO-2026-8805', '莫海凌 载具（取消）', '9月3日', '取消', '载具', 'JIG-09', 1, '个', '宝科A2栋收货中心,莫海凌(IDS3)', '莫海凌'],
];

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'aoi-cq-'));
const xlsxPath = path.join(tmpDir, 'weekly-report-test.xlsx');
const wb = XLSX.utils.book_new();
const ws = XLSX.utils.aoa_to_sheet([HEADERS, ...ROWS]);
XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
// xlsx 的 ESM 入口没有绑定 fs，writeFile 会抛 "cannot save file"，走 buffer。
fs.writeFileSync(xlsxPath, Buffer.from(XLSX.write(wb, { type: 'array', bookType: 'xlsx' })));

const pageLog = [];
function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    let nextId = 0;
    const pending = new Map();
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method) {
        if (msg.method === 'Runtime.exceptionThrown') {
          pageLog.push(`[exception] ${msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text}`);
        } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
          pageLog.push(`[console.error] ${(msg.params.args ?? []).map((a) => a.value ?? a.description ?? '').join(' ')}`);
        }
        return;
      }
      const slot = msg.id !== undefined ? pending.get(msg.id) : undefined;
      if (!slot) return;
      pending.delete(msg.id);
      if (msg.error) slot.reject(new Error(msg.error.message));
      else slot.resolve(msg.result);
    });
    ws.addEventListener('error', () => reject(new Error('CDP WebSocket error')));
    ws.addEventListener('open', () => resolve({
      send(method, params = {}, sessionId) {
        return new Promise((res, rej) => {
          const id = ++nextId;
          pending.set(id, { resolve: res, reject: rej });
          ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
        });
      },
      close: () => ws.close(),
    }));
  });
}

async function waitForDevtools(port, timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;
  let lastError;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return await res.json();
    } catch (error) { lastError = error; }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`DevTools 端点未就绪：${lastError?.message ?? 'timeout'}`);
}

const target = process.argv[2] || path.join(repoRoot, 'offline', 'index.html');
const targetUrl = /^https?:/.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const browserExe = findBrowser();
if (!browserExe) {
  console.log('verify-case-query-po: SKIP（没找到 Chromium/Edge）');
  process.exit(0);
}
if (!/^https?:/.test(target) && !fs.existsSync(new URL(targetUrl))) {
  console.log(`verify-case-query-po: SKIP（找不到 ${target}，先跑 npm run build:offline）`);
  process.exit(0);
}

const port = 10100 + Math.floor(Math.random() * 400);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'aoi-cq-profile-'));
const child = spawn(browserExe, [
  '--headless=new',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions',
  '--disable-gpu', '--mute-audio',
  '--host-resolver-rules=MAP fonts.googleapis.com 127.0.0.1:1, MAP fonts.gstatic.com 127.0.0.1:1',
  'about:blank',
], { stdio: 'ignore' });

let cdp;
let failed = false;
try {
  const version = await waitForDevtools(port);
  cdp = await connect(version.webSocketDebuggerUrl);
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => cdp.send(method, params, sessionId);

  await send('Page.enable');
  await send('Runtime.enable');
  await send('DOM.enable');
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) {
      throw new Error(`页面内执行失败：${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}`);
    }
    return r.result.value;
  };

  await send('Page.navigate', { url: targetUrl });
  await evaluate(`new Promise(res => { if (document.readyState === 'complete') return res(true);
    window.addEventListener('load', () => res(true), { once: true }); })`);

  // 打开 01 卡片
  const opened = await evaluate(`(async () => {
    const waitFor = (fn, ms) => new Promise(res => {
      const t = setInterval(() => { const v = fn(); if (v) { clearInterval(t); res(v); } }, 50);
      setTimeout(() => { clearInterval(t); res(null); }, ms);
    });
    const card = document.getElementById('case-query');
    if (!card) return { ok: false, reason: '找不到 #case-query 卡片' };
    card.click();
    const input = await waitFor(() => document.getElementById('cqFileInput'), 15000);
    return input ? { ok: true } : { ok: false, reason: '工具面板没渲染出 #cqFileInput' };
  })()`);
  assert.ok(opened.ok, opened.reason);

  // 注入文件
  const { root } = await send('DOM.getDocument', { depth: -1 });
  const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: '#cqFileInput' });
  assert.ok(nodeId, 'DOM 里找不到 #cqFileInput 节点');
  await send('DOM.setFileInputFiles', { files: [xlsxPath], nodeId });
  await evaluate(`(() => {
    const el = document.getElementById('cqFileInput');
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  })()`);

  // 选人员 → 展开全部案件 → 读回表格
  const result = await evaluate(`(async () => {
    const waitFor = (fn, ms) => new Promise(res => {
      const t = setInterval(() => { const v = fn(); if (v) { clearInterval(t); res(v); } }, 80);
      setTimeout(() => { clearInterval(t); res(null); }, ms);
    });
    const btn = await waitFor(() => [...document.querySelectorAll('.cq-recent button')]
      .find(b => (b.dataset.person || b.textContent).trim() === '莫海凌'), 15000);
    if (!btn) return { ok: false, reason: '人员列表里没有 莫海凌' };
    btn.click();
    const cards = await waitFor(() => {
      const list = document.querySelectorAll('.cq-case-card');
      return list.length ? list : null;
    }, 15000);
    if (!cards) return { ok: false, reason: '没渲染出案件卡片' };
    // 展开所有卡片
    for (const card of cards) {
      if (!card.classList.contains('open')) card.querySelector('.cq-case-top').click();
    }
    await new Promise(r => setTimeout(r, 300));
    const out = [];
    for (const card of document.querySelectorAll('.cq-case-card')) {
      const headers = [...card.querySelectorAll('thead th')].map(th => th.textContent.trim());
      const rows = [...card.querySelectorAll('tbody tr')].map(tr =>
        [...tr.querySelectorAll('td')].map(td => td.textContent.trim()));
      out.push({
        meta: card.querySelector('.cq-case-meta')?.textContent.trim() ?? '',
        title: card.querySelector('.cq-case-title')?.textContent.trim() ?? '',
        headers, rows,
      });
    }
    return { ok: true, cases: out };
  })()`);

  assert.ok(result.ok, result.reason);
  const cases = result.cases;
  console.log(`  案件数：${cases.length}`);
  for (const c of cases) {
    console.log(`  · ${c.title} | ${c.meta}`);
    console.log(`    表头：${c.headers.join(' | ')}`);
    for (const r of c.rows) console.log(`    行：${r.join(' | ')}`);
  }

  // 断言
  assert.equal(cases.length, 4, `应聚合出 4 个案子，实际 ${cases.length}`);
  for (const c of cases) {
    assert.ok(c.headers.includes('采购单号'), `表头缺少「采购单号」：${c.headers.join(' | ')}`);
    assert.equal(c.headers.length, 5, `列数应为 5，实际 ${c.headers.length}`);
  }
  const poIndex = cases[0].headers.indexOf('采购单号');
  const flat = cases.flatMap((c) => c.rows.map((r) => r[poIndex]));
  assert.deepEqual(
    [...new Set(flat)].sort(),
    ['PO-2026-8801', 'PO-2026-8802', 'PO-2026-8803', 'PO-2026-8804', 'PO-2026-8805'],
    `采购单号单元格不对：${flat.join(', ')}`,
  );
  // 状态列的天数只该出现在「还没到」的物件上
  const statusCells = cases.flatMap((c) => c.rows.map((r) => r[r.length - 1]));
  for (const s of statusCells) {
    if (s.startsWith('已到')) assert.equal(s, '已到', `已到的物件不该再带天数：${s}`);
    if (s.startsWith('取消')) assert.equal(s, '取消', `取消的物件不该再带天数：${s}`);
    if (s.startsWith('在途')) assert.match(s, /还有\d+天|今天到期/, `在途物件缺少剩余天数：${s}`);
    if (s.startsWith('逾期')) assert.match(s, /已逾期\d+天|今天到期/, `逾期物件缺少逾期天数：${s}`);
  }
  // 同一请购单的两张采购单必须落在同一张卡里
  const pr001 = cases.find((c) => c.meta.includes('PR-2026-001'));
  assert.ok(pr001, '没找到 PR-2026-001 的卡片');
  assert.deepEqual(
    pr001.rows.map((r) => r[poIndex]).sort(),
    ['PO-2026-8801', 'PO-2026-8802'],
    `PR-2026-001 下的采购单号不对：${pr001.rows.map((r) => r[poIndex]).join(', ')}`,
  );

  // 顺带截图，方便人工确认排版
  const shotDir = path.join(repoRoot, '..', 'outputs');
  if (fs.existsSync(shotDir)) {
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    const shotPath = path.join(shotDir, 'case-query-po-preview.png');
    fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
    console.log(`  截图：${shotPath}`);
  }

  console.log('verify-case-query-po: PASS（采购单号列已渲染，且同一请购单下多张采购单逐行显示）');
} catch (error) {
  failed = true;
  console.error(`verify-case-query-po: FAIL —— ${error.message}`);
  if (pageLog.length) console.error('页面日志：\n  ' + pageLog.slice(-12).join('\n  '));
} finally {
  try { cdp?.close(); } catch { /* ignore */ }
  child.kill();
  try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* ignore */ }
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
}
process.exit(failed ? 1 : 0);
