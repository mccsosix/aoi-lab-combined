/**
 * FOV「按目标推荐 → 查看 → 组合计算」端到端一致性验证（真浏览器 + 离线单文件版）。
 *
 * 复现用户报的 bug：按目标推荐里同一相机下所有可调焦镜头的 FOV 都是同一个值，
 * 点「查看」进组合计算后 FOV 又是另一个值。这里把固定倍率、可调焦两条路径都在真实
 * 渲染层点一遍，断言两边数字一致、且界面写清了「工作倍率」。
 *
 * 前置：npm run build:offline
 * 运行：node scripts/verify-fov-e2e.mjs
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repo = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const outDir = path.resolve(repo, '..', 'outputs');
const TARGET = { width: 43, height: 10, margin: 3 };

function findBrowser() {
  const cands = [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ];
  return cands.find((p) => { try { return fs.statSync(p).isFile(); } catch { return false; } });
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    let nextId = 0;
    const pending = new Map();
    const logs = [];
    ws.addEventListener('message', (e) => {
      const msg = JSON.parse(e.data);
      if (msg.method === 'Runtime.exceptionThrown') {
        logs.push('[exception] ' + (msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text));
        return;
      }
      if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        logs.push('[console.error] ' + msg.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
        return;
      }
      const slot = msg.id !== undefined ? pending.get(msg.id) : undefined;
      if (!slot) return;
      pending.delete(msg.id);
      if (msg.error) slot.reject(new Error(msg.error.message));
      else slot.resolve(msg.result);
    });
    ws.addEventListener('error', () => reject(new Error('CDP ws error')));
    ws.addEventListener('open', () => resolve({
      logs,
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
  while (Date.now() < deadline) {
    try { const r = await fetch(`http://127.0.0.1:${port}/json/version`); if (r.ok) return await r.json(); }
    catch { /* retry */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('DevTools 未就绪');
}

const offline = path.join(repo, 'offline', 'index.html');
if (!fs.existsSync(offline)) {
  console.error('FAIL: 缺少 offline/index.html，请先运行 npm run build:offline');
  process.exit(1);
}
const exe = findBrowser();
if (!exe) { console.log('SKIP: 没找到 Edge/Chrome'); process.exit(0); }

const port = 9810 + Math.floor(Math.random() * 150);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'aoi-fov-e2e-'));
const child = spawn(exe, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-gpu',
  '--disable-dev-shm-usage', '--mute-audio', '--window-size=1600,1400',
  '--host-resolver-rules=MAP fonts.googleapis.com 127.0.0.1:1, MAP fonts.gstatic.com 127.0.0.1:1',
  'about:blank',
], { stdio: 'ignore' });

let cdp;
try {
  const version = await waitForDevtools(port);
  cdp = await connect(version.webSocketDebuggerUrl);
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (m, p) => cdp.send(m, p, sessionId);
  await send('Page.enable');
  await send('Runtime.enable');
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error('页面内执行失败：' + (r.exceptionDetails.exception?.description ?? r.exceptionDetails.text));
    return r.result.value;
  };

  await send('Page.navigate', { url: pathToFileURL(offline).href });
  await evaluate(`new Promise(res => { if (document.readyState === 'complete') return res(true);
    window.addEventListener('load', () => res(true), { once: true }); })`);

  const result = await evaluate(`(async () => {
    const waitFor = (fn, ms = 15000) => new Promise(res => {
      const t = setInterval(() => { const v = fn(); if (v) { clearInterval(t); res(v); } }, 60);
      setTimeout(() => { clearInterval(t); res(null); }, ms);
    });
    const setInput = (el, value) => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(el, String(value));
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const flat = (el) => (el ? el.textContent.replace(/\\s+/g, ' ').trim() : '');
    const tabByText = (text) => [...document.querySelectorAll('.mode-tabs button')].find(b => b.textContent.trim() === text);
    const groupsNow = () => {
      const list = [...document.querySelectorAll('.rec-group')];
      return list.length === 2 ? list : null;
    };
    const readRow = (index) => {
      const groups = groupsNow();
      const row = groups?.[index]?.querySelector('tbody tr');
      if (!row) return null;
      const td = row.querySelectorAll('td');
      const m = td[2].textContent.match(/([\\d.]+)\\s*×\\s*([\\d.]+)/);
      return {
        cell: flat(td[0]), mag: flat(td[1]), fovText: flat(td[2]),
        fov: m ? [Number(m[1]), Number(m[2])] : null,
        button: row.querySelector('button'),
      };
    };
    const readManual = async () => {
      const kpis = await waitFor(() => {
        const k = document.querySelectorAll('.result-kpi-grid .result-kpi');
        return k.length >= 3 ? k : null;
      });
      if (!kpis) return null;
      const val = (i) => Number(kpis[i].querySelector('b').textContent.replace(/[^\\d.]/g, ''));
      return {
        width: val(0), height: val(1),
        banner: flat(document.querySelector('.pinned-banner')),
        magNote: flat(document.querySelector('.magnification-note')),
        magShown: flat(document.querySelector('.selection-magnification b')),
        actualMag: [...document.querySelectorAll('.detail-grid > div')].map(flat).find(t => t.includes('实际倍率')) || '',
      };
    };
    const openRecommend = async () => {
      const tab = tabByText('按目标推荐');
      if (!tab) return false;
      if (tab.getAttribute('aria-pressed') !== 'true') tab.click();
      return true;
    };

    // 1) 进入 FOV 工具
    const card = await waitFor(() => document.querySelector('#fov'));
    if (!card) return { fatal: '主页没有 #fov 入口' };
    (card.querySelector('button') || card).click();
    if (!(await waitFor(() => document.querySelector('section.fov-shell')))) return { fatal: 'FOV 工作台没渲染' };

    // 2) 按目标推荐：43 × 10 mm，余量 3 mm
    if (!(await openRecommend())) return { fatal: '找不到"按目标推荐"标签' };
    const dims = await waitFor(() => {
      const list = document.querySelectorAll('.dimension-input > input[type=number]');
      return list.length >= 2 ? list : null;
    });
    if (!dims) return { fatal: '缺少目标尺寸输入' };
    setInput(dims[0], ${TARGET.width});
    setInput(dims[1], ${TARGET.height});
    await new Promise(r => setTimeout(r, 120));
    const margins = document.querySelectorAll('.margin-stepper input');
    if (!margins.length) return { fatal: '缺少余量输入' };
    setInput(margins[0], ${TARGET.margin});
    setInput(margins[margins.length - 1], ${TARGET.margin});

    const runBtn = await waitFor(() => document.querySelector('.recommend-button'));
    runBtn.click();
    if (!(await waitFor(groupsNow, 30000))) return { fatal: '推荐结果没有分成两组' };

    const summary = flat(document.querySelector('.match-summary'));
    const fixedMeta = readRow(0);
    const zoomMeta = readRow(1);
    if (!fixedMeta || !zoomMeta) return { fatal: '推荐分组里没有数据行' };
    const zoomFovValues = [...groupsNow()[1].querySelectorAll('tbody tr')].map(r => {
      const m = r.querySelectorAll('td')[2].textContent.match(/([\\d.]+)\\s*×\\s*([\\d.]+)/);
      return m ? m[1] + 'x' + m[2] : null;
    }).filter(Boolean);
    // 「FOV 可调范围」列：只有可调焦表有，且必须真正随镜头变化，不能一整列同一个数
    const headOf = (i) => [...groupsNow()[i].querySelectorAll('thead th')].map(flat);
    const fixedHeaders = headOf(0);
    const zoomHeaders = headOf(1);
    const rangeCells = [...groupsNow()[1].querySelectorAll('tbody tr')]
      .map(r => flat(r.querySelectorAll('td')[3]))
      .filter(Boolean);

    // 3) 固定倍率路径：查看 → 组合计算
    fixedMeta.button.click();
    const manualFixed = await readManual();
    if (!manualFixed) return { fatal: '固定倍率组合计算没渲染' };

    // 4) 回到推荐，走可调焦路径
    if (!(await openRecommend())) return { fatal: '找不到"按目标推荐"标签' };
    if (!(await waitFor(groupsNow, 20000))) return { fatal: '返回推荐后结果丢失' };
    const zoomMeta2 = readRow(1);
    if (!zoomMeta2) return { fatal: '可调焦组行丢失' };
    zoomMeta2.button.click();
    const manualZoom = await readManual();
    if (!manualZoom) return { fatal: '可调焦组合计算没渲染' };

    return {
      summary,
      zoomRows: zoomFovValues.length,
      zoomFovDistinct: [...new Set(zoomFovValues)].length,
      fixedHeaders,
      zoomHeaders,
      zoomRangeCells: rangeCells,
      fixedMeta: { cell: fixedMeta.cell, mag: fixedMeta.mag, fov: fixedMeta.fov, fovText: fixedMeta.fovText },
      zoomMeta: { cell: zoomMeta.cell, mag: zoomMeta.mag, fov: zoomMeta.fov, fovText: zoomMeta.fovText },
      manualFixed, manualZoom,
    };
  })()`);

  if (result.fatal) throw new Error(result.fatal);
  console.log(JSON.stringify(result, null, 2));

  // —— 断言 ——
  const near = (a, b) => Math.abs(a - b) <= 0.011;
  const magOf = (text) => (text.match(/([\d.]+)×/) || [])[1];

  assert.match(result.summary, /固定倍率 \d+/, '汇总条没标出固定倍率数量');
  assert.match(result.summary, /可调焦 \d+/, '汇总条没标出可调焦数量');
  assert.ok(result.zoomRows > 1, '可调焦组应有不止一行');

  // 固定倍率：查看后的组合计算必须等于列表里的 FOV，且不该出现"工作倍率"说明条
  assert.ok(result.fixedMeta.fov, '固定倍率组首行没读到 FOV');
  assert.ok(near(result.manualFixed.width, result.fixedMeta.fov[0]), `固定组：组合计算水平视野 ${result.manualFixed.width} ≠ 推荐行 ${result.fixedMeta.fov[0]}`);
  assert.ok(near(result.manualFixed.height, result.fixedMeta.fov[1]), `固定组：组合计算垂直视野 ${result.manualFixed.height} ≠ 推荐行 ${result.fixedMeta.fov[1]}`);
  assert.equal(result.manualFixed.banner, '', '固定倍率组合不该出现"按推荐工作倍率计算"说明条');
  assert.ok(result.manualFixed.magShown.includes(magOf(result.fixedMeta.mag)), `固定组倍率不一致：${result.manualFixed.magShown} vs ${result.fixedMeta.mag}`);

  // 可调焦（本次 bug 的核心）：两边 FOV 必须一致，倍率必须带过去并写明出处
  assert.ok(result.zoomMeta.fov, '可调焦组首行没读到 FOV');
  assert.ok(near(result.manualZoom.width, result.zoomMeta.fov[0]), `可调焦组：组合计算水平视野 ${result.manualZoom.width} ≠ 推荐行 ${result.zoomMeta.fov[0]}`);
  assert.ok(near(result.manualZoom.height, result.zoomMeta.fov[1]), `可调焦组：组合计算垂直视野 ${result.manualZoom.height} ≠ 推荐行 ${result.zoomMeta.fov[1]}`);
  assert.match(result.manualZoom.banner, /工作倍率/, '可调焦组合缺少"按推荐工作倍率计算"说明条');
  assert.match(result.manualZoom.magNote, /倍率可调/, '组合计算缺少倍率区间提示');
  assert.ok(result.manualZoom.magShown.includes(magOf(result.zoomMeta.mag)), `可调焦倍率不一致：${result.manualZoom.magShown} vs ${result.zoomMeta.mag}`);
  assert.match(result.manualZoom.actualMag, /实际倍率/, '结果详情里没有实际倍率');
  // 可调焦行的标称倍率必须与工作倍率不同，否则说明没有真正按目标反推
  assert.ok(result.zoomMeta.mag.includes('标称'), '可调焦行没标出标称倍率');

  // FOV 可调范围列（这次新增）：只出现在可调焦表，且必须真的能区分镜头
  assert.ok(result.zoomHeaders.some((t) => t.includes('FOV 可调范围')), `可调焦表缺少「FOV 可调范围」列，实际列头：${result.zoomHeaders.join(' / ')}`);
  assert.ok(!result.fixedHeaders.some((t) => t.includes('可调范围')), '固定倍率表不该出现「可调范围」列');
  assert.ok(result.zoomRangeCells.length > 0, '可调范围列没有内容');
  assert.match(result.zoomRangeCells[0], /\d+\.\d{2}/, `可调范围首格不是数字：${result.zoomRangeCells[0]}`);
  assert.match(result.zoomRangeCells[0], /高\s*\d+\.\d{2}/, `可调范围首格缺少高度一档：${result.zoomRangeCells[0]}`);
  const distinctRanges = new Set(result.zoomRangeCells).size;
  assert.ok(distinctRanges > 1, `可调范围列整列同一个值（${[...new Set(result.zoomRangeCells)][0]}），无法区分镜头`);

  // —— 公差带：勾了但没填 T 不该出现"判定"列，填了 T 才判定且分理想/可用两档 ——
  const tol = await evaluate(`(async () => {
    const waitFor = (fn, ms = 25000) => new Promise(res => {
      const t = setInterval(() => { const v = fn(); if (v) { clearInterval(t); res(v); } }, 80);
      setTimeout(() => { clearInterval(t); res(null); }, ms);
    });
    const flat = (el) => (el ? el.textContent.replace(/\\s+/g, ' ').trim() : '');
    const setInput = (el, value) => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(el, String(value));
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const tab = () => [...document.querySelectorAll('.mode-tabs button')].find(b => b.textContent.trim() === '按目标推荐');
    const checkRow = (text) => [...document.querySelectorAll('.check-row')].find(l => l.textContent.includes(text));
    const headers = () => [...document.querySelectorAll('.recommendation-panel th')].map(flat);
    const badges = () => [...document.querySelectorAll('.resolution-badge')].map(flat);
    const runAndWait = async (token) => {
      document.querySelector('.recommend-button').click();
      return waitFor(() => {
        const s = flat(document.querySelector('.match-summary'));
        if (!s) return false;
        return token ? s.includes(token) : true;
      });
    };

    if (tab() && tab().getAttribute('aria-pressed') !== 'true') tab().click();
    await new Promise(r => setTimeout(r, 300));

    const tolToggle = checkRow('公差带筛选');
    if (!tolToggle) return { fatal: '找不到公差带复选框' };
    const tolInput = () => document.querySelector('.tolerance-field input');

    // 1) 勾上但 T 留空：不应出现「解析度判定」列，也不应报门槛
    tolToggle.querySelector('input').click();
    await new Promise(r => setTimeout(r, 200));
    if (!tolInput()) return { fatal: '勾选后没出现公差带输入框' };
    setInput(tolInput(), '');
    document.querySelector('.recommend-button').click();
    await waitFor(() => [...document.querySelectorAll('.rec-group')].length === 2, 25000);
    await new Promise(r => setTimeout(r, 400));
    const emptyT = { headers: headers(), summary: flat(document.querySelector('.match-summary')), hint: flat(document.querySelector('.tolerance-field small')) };

    // 2) 填 T = 0.15：出现判定列，徽章只能是理想/可用
    setInput(tolInput(), 0.15);
    await new Promise(r => setTimeout(r, 150));
    const wrote = await runAndWait('T/10');
    if (!wrote) return { fatal: '填了 T 之后汇总条没出现 T/10 门槛' };
    const withT = {
      headers: headers(), summary: flat(document.querySelector('.match-summary')),
      badges: [...new Set(badges())],
      groups: document.querySelectorAll('.rec-group').length,
    };

    // 3) 勾「包含缺少解析度资料」：可调焦组应带着"未知"回来
    const unknownToggle = checkRow('缺少解析度资料');
    if (!unknownToggle) return { fatal: '找不到"包含缺少解析度资料"复选框' };
    unknownToggle.querySelector('input').click();
    document.querySelector('.recommend-button').click();
    const resumed = await waitFor(() => [...new Set(badges())].includes('未知'), 25000);
    const withUnknown = {
      badges: [...new Set(badges())],
      groups: document.querySelectorAll('.rec-group').length,
      summary: flat(document.querySelector('.match-summary')),
    };

    // 收尾恢复：取消公差带再查一次，后续截图仍是完整的两组
    tolToggle.querySelector('input').click();
    document.querySelector('.recommend-button').click();
    await waitFor(() => [...document.querySelectorAll('.rec-group')].length === 2, 25000);
    return { emptyT, withT, withUnknown, resumed: Boolean(resumed) };
  })()`);
  if (tol.fatal) throw new Error(tol.fatal);
  console.log('公差带检查：' + JSON.stringify(tol, null, 2));

  assert.ok(!tol.emptyT.headers.some((t) => t.includes('解析度判定')), `勾选公差带但 T 为空时不该出现判定列，实际列头：${tol.emptyT.headers.join(' / ')}`);
  assert.ok(!tol.emptyT.summary.includes('解析度门槛'), 'T 为空时汇总条不该报门槛');
  assert.match(tol.emptyT.hint, /未填写/, 'T 为空时输入框下方应提示"未填写"');
  assert.ok(tol.withT.headers.some((t) => t.includes('解析度判定')), '填了 T 之后必须出现「解析度判定」列');
  assert.match(tol.withT.summary, /T\/10/, '汇总条必须写明 T/10 理想线');
  assert.match(tol.withT.summary, /T\/8/, '汇总条必须写明 T/8 可用线');
  assert.ok(tol.withT.badges.length > 0, '填了 T 之后应该有解析度徽章');
  assert.ok(tol.withT.badges.every((b) => b === '理想' || b === '可用'), `徽章只能是理想/可用，实际：${tol.withT.badges.join('、')}`);
  assert.ok(tol.withUnknown.badges.includes('未知'), `勾选包含缺资料后应有"未知"徽章，实际：${tol.withUnknown.badges.join('、')}`);
  assert.equal(tol.withUnknown.groups, 2, '勾选包含缺资料后两个分组都应存在');
  assert.ok(tol.resumed, '勾选"包含缺少解析度资料"后可调焦组应带着未知徽章回来');

  fs.mkdirSync(outDir, { recursive: true });
  const shot = path.join(outDir, 'fov-recommend-consistency.png');
  const { cssContentSize } = await send('Page.getLayoutMetrics');
  const png = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: Math.min(cssContentSize.width, 1600), height: Math.min(cssContentSize.height, 2000), scale: 1 },
  });
  fs.writeFileSync(shot, Buffer.from(png.data, 'base64'));

  // 再把推荐列表本身截一张，便于人眼核对分组与列头
  const panelRect = await evaluate(`(async () => {
    const tab = [...document.querySelectorAll('.mode-tabs button')].find(b => b.textContent.trim() === '按目标推荐');
    if (tab) tab.click();
    await new Promise(r => setTimeout(r, 800));
    const el = document.querySelector('.recommendation-panel');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + window.scrollX, y: r.y + window.scrollY, width: r.width, height: r.height };
  })()`);
  if (panelRect) {
    const groupsShot = path.join(outDir, 'fov-recommend-groups.png');
    const png2 = await send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      clip: { ...panelRect, scale: 1 },
    });
    fs.writeFileSync(groupsShot, Buffer.from(png2.data, 'base64'));
    console.log('推荐列表截图：' + groupsShot);
  }

  if (cdp.logs.length) console.log('页面错误日志：\n' + cdp.logs.join('\n'));
  console.log(`verify-fov-e2e: PASS（固定 ${result.fixedMeta.fovText} / 可调焦 ${result.manualZoom.width} × ${result.manualZoom.height} 两条路径复算一致；截图 ${shot}）`);
} finally {
  try { cdp?.close(); } catch { /* ignore */ }
  try { child.kill(); } catch { /* ignore */ }
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
}
