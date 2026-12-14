# 优化与功能检查记录（2026-12-12）

范围：`aoi-lab-combined/` 全量源码静态通读（未在本机执行构建 / 自检，需按文末命令验证）。
改动前的原文件已备份到同级目录 `aoi-lab-combined_backup_20261212/`（保持相对路径）。
`src/index.css` 只在文件末尾追加了 `.tool-loading` 一段样式，未备份。

---

## 一、功能问题（已修复）

| # | 工具 | 问题 | 影响 | 修复 | 文件 |
|---|---|---|---|---|---|
| F1 | 01 案子查询 | 到期判定拿「带时分秒的 now」和「交期当天 0 点」比，**今天到期的物件被判成逾期**；旧代码在 `daysHint` 里用"逾期 · 今天到期"打补丁掩盖 | 逾期统计偏多、排序偏前 | 改为按天比较：`isOverdue` / `daysUntil`；今天到期 = 在途 · 今天到期 | `lib/delivery-date.ts`（新）、`lib/parser.ts`、`CaseQueryTool.tsx` |
| F2 | 01 案子查询 | 「预计交期」若是 Excel 真日期（显示 `2026/12/5`、`2026-12-05`），正则先截到 `26/12` → 月份非法 → **整行判成「待定」** | 有年份的交期全部丢失 | 先识别带年份写法，再识别月/日；斜杠月日加数字边界 | `lib/delivery-date.ts` |
| F3 | 01 案子查询 | `2月30日` 被 `new Date` 静默滚成 3 月 2 日 | 错误交期 | 构造后校验年月日未溢出 | `lib/delivery-date.ts` |
| F4 | 01 案子查询 | `getStatus` / `getDaysRemaining` 没把 `today` 传给 `extractDate`，跨年推断用的是另一个"今天" | 测试 / 边界日不一致 | 统一传入 | `lib/parser.ts` |
| F5 | 01 案子查询 | 「是否已验收」只认大写 `Y` | 填 `y` / `是` 的行被当成未到 | 兼容 `Y/y/Ｙ/是` | `lib/parser.ts` |
| F6 | 02 表格生成器 | GAP 上下限用 `parseFloat(x) \|\| 默认值`，**用户填 0 会被换成 ±0.015** | 生成的条件格式与界面不一致 | `Number.isFinite` 判空 | `SheetGeneratorTool.tsx` |
| F7 | 02 表格生成器 | 大表生成超过约 5 秒后，`showSaveFilePicker` 因用户手势过期抛 `SecurityError`，被当成"生成失败" | 大表**生成完却拿不到文件** | `SecurityError/NotAllowedError` 时退回普通下载 | `SheetGeneratorTool.tsx` |
| F8 | 02 表格生成器 | 文件名未过滤 `\ / : * ? " < > \|`，`showSaveFilePicker` 直接抛 TypeError | 生成失败 | `sanitizeFileName` | `SheetGeneratorTool.tsx` |
| F9 | 02 / 03 | 下载后立即 `URL.revokeObjectURL`，部分浏览器会取消下载 | 偶发下载失败 | 延后 10 秒释放 | `SheetGeneratorTool.tsx`、`BackupModal.tsx` |
| F10 | 06 打光报告 | 返回首页 / 刷新页面，**表单、工站、上传图片、红圈全部丢失** | 最容易导致返工的问题 | 草稿防抖自动存 IndexedDB；再次打开时提示「恢复草稿 / 丢弃」，不自动覆盖 | `lighting-report/draft-store.ts`（新）、`LightingReportWorkbench.tsx`、`lighting-report.css` |
| F11 | 02 相关性表 | 图表注入失败时空 `catch` 静默吞掉 | 无从排查"图表没了" | `console.warn` 留痕（行为不变，仍回退无图表） | `lib/correlation.ts` |

## 二、性能 / 工程优化（已完成）

| # | 内容 | 效果 | 文件 |
|---|---|---|---|
| O1 | 6 个工具改为 `React.lazy` + `Suspense` 按需加载 | GH Pages 版首屏不再下载 echarts / exceljs / xlsx / jszip、设备库 JSON、04/05 内嵌 HTML（原单个 JS 4.17 MB）；离线单文件版由 singlefile 内联，行为不变 | `App.tsx`、`index.css` |
| O2 | 生成 Excel 的条件格式由"逐格一条"改为"按区间一条" | 重复性表：规则数 ÷ 点位数；相关性表：规则数 ÷ 测量行数。文件更小、Excel 打开更快 | `lib/repeatability.ts`、`lib/correlation.ts` |
| O3 | 离线构建自动去掉 Google Fonts 外链 | 内网 / 无网电脑不再先等 DNS 超时 | `vite.offline.config.ts` |
| O4 | `vite.offline.config.ts` 纳入 `tsc -b` 类型检查 | 原来这份配置不被检查 | `tsconfig.node.json` |
| O5 | 删除 6 个文件里的 `"use client"`（Next.js 指令，Vite 下无效且构建时报 warning） | 构建日志干净 | `src/fov/**` |
| O6 | 新增 `verify:case-query-dates`（行为测试，非字符串断言），并入 `npm run verify` | 守住 F1–F3 | `scripts/verify-case-query-dates.mjs`、`package.json` |
| O7 | 新增 GitHub Actions：push / PR 自动 `build` + `build:offline` + `verify`，产出离线包 artifact；push 到 `main` 且 CI 通过后**自动发布** `dist/` 到 `gh-pages`（PR 不发布，Pages 源不变） | 不再依赖手动自检与手动发布；**未改动 Pages 源设置** | `.github/workflows/ci.yml` |
| O8 | `verify-case-query-po` 的在途断言放宽为 `还有N天 \| 今天到期` | 配合 F1 | `scripts/verify-case-query-po.mjs` |
| O9 | 补全 `package-lock.json` 里 `@esbuild/linux-x64` 与 `lightningcss-linux-x64-gnu` 的可选依赖条目（2026-12-14 修复 CI 在 Ubuntu 上 `Cannot find module '../lightningcss.linux-x64-gnu.node'`） | Linux 上 `npm ci` 能装到原生模块，CI 不再红 | `package-lock.json` |

## 三、发现但未改动（需要你决定 / 风险较高）

1. **约 30 个文件自 10-16 后未提交**（按修改时间推断，含 06 domain 层、03 推荐、01 采购单号）。请先 `git status` 确认并提交。
2. `dist/` 停在 10-16，GH Pages 线上版可能落后源码 5 周。
3. 06 默认值写死当前案子（「液冷入料密封圈新增AI檢測」「6.7±0.03」），换案子易忘改。e2e 脚本可能依赖默认值，未动。建议改成空值 + placeholder，或「载入示例」按钮。
4. 03「恢复默认资料」会同时清掉用户自建的相机 / 镜头（确认框有写，但建议先自动导出一份备份）。
5. 03 隐藏某条默认设备时会标记 `customized: true`，之后数据集更新不会再刷新这条记录。
6. 03 可调焦镜头 `resolveMagnification` 不考虑旋转 90°，可能漏掉"转过来就能覆盖"的组合（需结合 `recommend.ts` 确认是否已在外层处理）。
7. 04/05 的 `buildDocumentProxy` / `mountLegacyPage` 基本重复；echarts 仍是全量引入。两者都被 `verify-repeatability-integration.mjs` 的字符串断言钉住（如必须包含 `from 'echarts'`），要改需同步改自检脚本。
8. `LightingReportWorkbench.tsx` 约 1300 行、`FovWorkbench.tsx` 约 720 行，建议按表单分段拆组件。
9. 无 ESLint，`noUnusedLocals: false`，死代码无法被发现。

## 四、请在本机验证

```bash
npm run build            # tsc -b + vite build（本次改动全部是 TS，先看类型检查是否通过）
npm run build:offline
npm run verify           # 含新增的 verify:case-query-dates
npm run verify:smoke
npm run verify:fov-e2e
npm run verify:lighting-report-e2e
```

手动回归要点：
- 首页点开每个工具，确认先短暂出现「工具加载中…」再正常显示；离线版双击 `offline/index.html` 同样可用。
- 06：填几项 → 返回首页 → 再进 06，应出现「发现上次未完成的草稿」，点「恢复草稿」内容回来（含图片）。
- 02：GAP 下限填 0 生成，打开 Excel 检查条件格式下限是 0；大表（多产品多乘坐）生成后能正常保存。
- 01：用含今天交期、`2026/12/5` 格式交期的表测试状态与天数。
