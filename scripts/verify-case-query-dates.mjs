/**
 * 01 案子物件查询：「预计交期」解析与到期判定的行为测试。
 *
 * 守住 2026-12-12 修掉的三个问题：
 *   1. 今天到期被判成「逾期」（拿带时分秒的 now 去比 00:00 的交期）
 *   2. 带年份的真实日期（2026/12/5、2026-12-05）被误判为「待定」
 *   3. 2 月 30 日这类不存在的日期被 new Date 静默滚到 3 月
 *
 * 运行：node scripts/verify-case-query-dates.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

// 用 fileURLToPath 而不是 URL.pathname：本仓库路径里有中文，
// pathname 会保留 %E6... 这类百分号编码，esbuild / fs 找不到文件。
const root = fileURLToPath(new URL('..', import.meta.url));
const outfile = path.join(os.tmpdir(), `delivery-date-${process.pid}.mjs`);
await build({
  entryPoints: [path.join(root, 'src/lib/delivery-date.ts')],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  outfile,
  logLevel: 'silent',
});
const { extractDate, daysUntil, isOverdue, startOfDay } = await import(pathToFileURL(outfile).href);
fs.rmSync(outfile, { force: true });

const ymd = (d) => (d ? `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` : null);
// 下午 3 点 49 分 —— 故意带时分秒，复现"今天到期被判逾期"
const today = new Date(2026, 11, 12, 15, 49, 0);

// ---- 解析 ----
assert.equal(ymd(extractDate('12月12日', today)), '2026-12-12');
assert.equal(ymd(extractDate('预计 12/20 到', today)), '2026-12-20');
assert.equal(ymd(extractDate('2026/12/5', today)), '2026-12-5', '带年份的斜杠日期必须按写明的年份解析');
assert.equal(ymd(extractDate('2027-01-08', today)), '2027-1-8', 'ISO 日期必须能解析');
assert.equal(ymd(extractDate('2026年12月5日', today)), '2026-12-5');
assert.equal(ymd(extractDate('12/5/26', today)), '2026-12-5', 'Excel 美式显示的前半段按月/日解析');
assert.equal(ymd(extractDate('1月3日', today)), '2027-1-3', '12 月看到的 1 月交期属于下一年');
assert.equal(extractDate('2月30日', today), null, '不存在的日期不能被滚到 3 月');
assert.equal(extractDate('待确认', today), null);
assert.equal(extractDate('', today), null);

// ---- 到期判定 ----
const due = (text) => extractDate(text, today);
assert.equal(daysUntil(due('12月12日'), today), 0, '今天到期 = 剩 0 天');
assert.equal(isOverdue(due('12月12日'), today), false, '今天到期不算逾期');
assert.equal(isOverdue(due('12月11日'), today), true, '昨天到期算逾期');
assert.equal(daysUntil(due('12月11日'), today), -1);
assert.equal(daysUntil(due('12月20日'), today), 8);
assert.equal(startOfDay(today).getHours(), 0);

console.log('verify-case-query-dates: PASS');
