/**
 * FOV「按目标推荐」与「组合计算」一致性的数值回归测试。
 *
 * 背景：可调焦镜头（magnificationMin/Max 有区间）在推荐时把倍率解成"刚好覆盖目标"的唯一值，
 * FOV 因此只由相机 sensor + 目标决定，与镜头型号无关；而从推荐点「查看」跳回组合计算时
 * 过去用的是标称倍率，于是两个页面给出两个不同的 FOV。这个脚本把两条路径算到底并断言一致，
 * 避免再次只靠肉眼比对。
 *
 * 运行：node scripts/verify-fov-recommend.mjs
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
const scriptsDir = path.join(root, 'scripts');
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

const entry = `
export * from "../src/fov/domain/recommend";
export { calculateFov, effectiveMagnification, magnificationRange, resolveMagnification, checkCoverage } from "../src/fov/domain/fov";
`;
const outfile = path.join(os.tmpdir(), `fov-domain-${process.pid}.mjs`);
await build({
  stdin: { contents: entry, resolveDir: scriptsDir, sourcefile: 'fov-entry.ts', loader: 'ts' },
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  outfile,
  logLevel: 'silent',
});
const domain = await import(pathToFileURL(outfile).href);
fs.rmSync(outfile, { force: true });

const cameras = readJson('src/fov/data/cameras.json');
const lenses = readJson('src/fov/data/lenses.json');
const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

let checked = 0;
// 覆盖用户实际用过的输入：43×10 加 3 mm 余量、默认 90×50 加 8 mm 余量
for (const target of [{ widthMm: 46, heightMm: 13 }, { widthMm: 98, heightMm: 58 }]) {
  const result = domain.recommendCombinations(cameras, lenses, target, { limit: 100, allowRotate: false, includeReview: false });
  assert.ok(result.fixedItems.length > 0, `目标 ${target.widthMm}×${target.heightMm} 应有固定倍率镜头结果`);
  assert.ok(result.adjustableItems.length > 0, `目标 ${target.widthMm}×${target.heightMm} 应有可调焦镜头结果`);
  assert.equal(result.items.length, result.fixedItems.length + result.adjustableItems.length, '两组拼接长度必须自洽');
  assert.equal(result.totalMatches, result.totals.fixed + result.totals.adjustable, 'totalMatches 必须等于两组总数之和');
  assert.equal(result.fixedItems[0].adjustable, false, '固定组首条必须是固定倍率镜头');

  for (const item of result.items) {
    checked += 1;
    const label = `${item.camera.model} + ${item.lens.model} @ ${target.widthMm}×${target.heightMm}`;

    // 1) 从推荐点「查看」后，组合计算用 item.fov.magnification 必须算出同一组数字
    const replay = domain.calculateFov(item.camera, item.lens, item.fov.magnification);
    assert.ok(near(replay.widthMm, item.fov.widthMm), `${label}: 复算 FOV 宽不一致`);
    assert.ok(near(replay.heightMm, item.fov.heightMm), `${label}: 复算 FOV 高不一致`);
    assert.ok(near(replay.umPerPixelX, item.fov.umPerPixelX), `${label}: 复算精度不一致`);

    // 2) 工作倍率必须能覆盖目标（含余量）
    assert.ok(item.fov.widthMm >= target.widthMm - 1e-9, `${label}: 工作倍率下 FOV 宽不足`);
    assert.ok(item.fov.heightMm >= target.heightMm - 1e-9, `${label}: 工作倍率下 FOV 高不足`);

    // 3) 可调焦镜头：倍率必须落在自己的区间内；固定镜头：必须等于标称倍率
    const range = domain.magnificationRange(item.lens);
    if (item.adjustable) {
      assert.ok(range, `${label}: 标记为可调焦但没有倍率区间`);
      assert.ok(
        item.fov.magnification >= range.min - 1e-9 && item.fov.magnification <= range.max + 1e-9,
        `${label}: 工作倍率 ${item.fov.magnification} 越出区间 ${range.min}–${range.max}`,
      );
      assert.notEqual(item.nominalMagnification, item.fov.magnification, `${label}: 可调焦行的标称倍率不应等于工作倍率`);
    } else {
      assert.equal(range, null, `${label}: 固定倍率镜头不应带区间`);
      assert.ok(near(item.fov.magnification, domain.effectiveMagnification(item.lens)), `${label}: 固定镜头倍率不等于标称`);
      assert.ok(near(item.nominalFov.widthMm, item.fov.widthMm), `${label}: 固定镜头原生 FOV 应等于工作 FOV`);
    }

    // 4) 标称视野必须按标称倍率算，且落在区间内
    assert.ok(near(item.nominalFov.magnification, item.nominalMagnification), `${label}: nominalFov 倍率不匹配`);
    if (range) {
      assert.ok(
        item.nominalMagnification >= range.min - 1e-9 && item.nominalMagnification <= range.max + 1e-9,
        `${label}: 标称倍率越出区间`,
      );
    }

    // 5) 排序键必须与展示一致：组内按富余量升序
    assert.ok(Number.isFinite(item.score) && item.score >= 0, `${label}: score 非法`);

    // 6) 可调范围列：wide = 倍率取下限、narrow = 倍率取上限；工作点必须落在范围内
    if (item.adjustable) {
      assert.ok(item.fovRange, `${label}: 可调焦行缺少 FOV 可调范围`);
      assert.ok(near(item.fovRange.wide.widthMm, item.camera.sensorWidthMm / range.min), `${label}: 可调范围宽端宽度不对`);
      assert.ok(near(item.fovRange.wide.heightMm, item.camera.sensorHeightMm / range.min), `${label}: 可调范围宽端高度不对`);
      assert.ok(near(item.fovRange.narrow.widthMm, item.camera.sensorWidthMm / range.max), `${label}: 可调范围窄端宽度不对`);
      assert.ok(near(item.fovRange.narrow.heightMm, item.camera.sensorHeightMm / range.max), `${label}: 可调范围窄端高度不对`);
      assert.ok(item.fovRange.wide.widthMm >= item.fovRange.narrow.widthMm - 1e-9, `${label}: 可调范围宽端必须 ≥ 窄端`);
      assert.ok(
        item.fov.widthMm >= item.fovRange.narrow.widthMm - 1e-6 && item.fov.widthMm <= item.fovRange.wide.widthMm + 1e-6,
        `${label}: 工作 FOV 宽 ${item.fov.widthMm} 未落在可调范围 ${item.fovRange.narrow.widthMm}–${item.fovRange.wide.widthMm} 内`,
      );
      assert.ok(
        item.fov.heightMm >= item.fovRange.narrow.heightMm - 1e-6 && item.fov.heightMm <= item.fovRange.wide.heightMm + 1e-6,
        `${label}: 工作 FOV 高 ${item.fov.heightMm} 未落在可调范围内`,
      );
    } else {
      assert.equal(item.fovRange, null, `${label}: 固定倍率镜头不应带可调范围`);
    }
  }

  for (let i = 1; i < result.fixedItems.length; i += 1) {
    assert.ok(result.fixedItems[i - 1].score <= result.fixedItems[i].score + 1e-12, '固定组必须按富余量升序');
  }
  for (let i = 1; i < result.adjustableItems.length; i += 1) {
    assert.ok(result.adjustableItems[i - 1].score <= result.adjustableItems[i].score + 1e-12, '可调焦组必须按富余量升序');
  }
}

// 同一相机下可调焦镜头的 FOV 必然相同（按需反推倍率），这是设计上的结果而不是 bug；
// 这里固化该事实，避免日后有人"修"成随机值。
const zoom = domain.recommendCombinations(cameras, lenses, { widthMm: 46, heightMm: 13 }, { limit: 100 });
const byCamera = new Map();
for (const item of zoom.adjustableItems) {
  const key = item.camera.id;
  const seen = byCamera.get(key);
  const value = `${item.fov.widthMm.toFixed(6)}x${item.fov.heightMm.toFixed(6)}`;
  if (seen) assert.equal(seen, value, '同一相机下可调焦镜头的工作 FOV 必须一致');
  else byCamera.set(key, value);
}

// —— 公差带口径 ——
// 规则：T 是总带宽（USL−LSL）；≤ T/10 判"理想"、≤ T/8 判"可用"，> T/8 才排除。
// 历史实现只认 T/10 且把"未设 T"也写成 pass（界面显示绿色"达标"），两条都在这里钉死。
{
  const target = { widthMm: 46, heightMm: 13 };
  const offT = domain.recommendCombinations(cameras, lenses, target, { limit: 500 });
  assert.equal(offT.criteria, null, '未设公差带时 criteria 必须是 null');
  assert.ok(
    offT.items.every((item) => item.resolutionStatus === 'unknown'),
    '未设公差带时不允许出现 ideal/usable 判定（否则界面会显示成"达标"）',
  );
  assert.deepEqual(
    { ...offT.resolutionTotals },
    { ideal: 0, usable: 0, fail: 0, unknown: 0 },
    '未设公差带时不该统计任何解析度档位',
  );

  for (const T of [0.15, 0.1, 0.05]) {
    const r = domain.recommendCombinations(cameras, lenses, target, {
      limit: 100000,
      toleranceMm: T,
      includeUnknownResolution: true,
    });
    assert.ok(r.criteria, `T=${T} 应给出 criteria`);
    assert.equal(r.criteria.idealMm, T / 10, `T=${T}: 理想线必须是 T/10`);
    assert.equal(r.criteria.usableMm, T / 8, `T=${T}: 可用线必须是 T/8`);

    const all = [...r.fixedItems, ...r.adjustableItems];
    for (const item of all) {
      const label = `${item.camera.model} + ${item.lens.model} @ T=${T}`;
      if (item.lensResolutionMm === null) {
        assert.equal(item.resolutionStatus, 'unknown', `${label}: 镜头无资料时只能判 unknown`);
        continue;
      }
      assert.ok(
        item.effectiveResolutionMm <= r.criteria.usableMm + 1e-12,
        `${label}: 保留行的解析度 ${item.effectiveResolutionMm} 超过可用线 ${r.criteria.usableMm}`,
      );
      const expect = item.effectiveResolutionMm <= r.criteria.idealMm + 1e-12 ? 'ideal' : 'usable';
      assert.equal(item.resolutionStatus, expect, `${label}: 档位判错（${item.resolutionStatus} ≠ ${expect}）`);
    }

    // 各档计数必须与保留行 + 排除数闭合
    assert.equal(
      r.resolutionTotals.ideal + r.resolutionTotals.usable + r.resolutionTotals.fail + r.resolutionTotals.unknown,
      r.totalMatches + r.exclusions.insufficientResolution + r.exclusions.resolutionUnknown,
      `T=${T}: 分档统计与保留/排除数量对不上`,
    );
    // 公差只筛不改算：同一组合同在设 T 前后 FOV 必须一致
    const spot = r.items[0];
    if (spot) {
      const replay = domain.calculateFov(spot.camera, spot.lens, spot.fov.magnification);
      assert.ok(near(replay.widthMm, spot.fov.widthMm), `T=${T}: 公差筛选改变了 FOV（${replay.widthMm} ≠ ${spot.fov.widthMm}）`);
    }
  }

  // 可用档必须真的比理想档更宽（否则 T/8 这档形同虚设）
  const t15 = domain.recommendCombinations(cameras, lenses, target, { limit: 100000, toleranceMm: 0.15 });
  assert.ok(t15.resolutionTotals.usable > 0, 'T=0.15 时应有落在 T/10~T/8 之间的可用档行（否则两档没区别）');
  assert.ok(
    t15.resolutionTotals.ideal + t15.resolutionTotals.usable > t15.resolutionTotals.ideal,
    '可用档必须带来比只认 T/10 更多的可行组合',
  );
}

console.log(`verify-fov-recommend: PASS (${checked} 推荐行复算一致，${zoom.totals.fixed} 固定 / ${zoom.totals.adjustable} 可调焦可覆盖)`);
