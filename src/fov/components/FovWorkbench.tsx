import { useMemo, useState } from "react";
import "../fov.css";
import cameraDefaultsJson from "../data/cameras.json";
import lensDefaultsJson from "../data/lenses.json";
import { checkCompatibility, isExplicitlyIncompatible } from "../domain/compatibility";
import { calculateFov, effectiveMagnification, magnificationRange, type MagnificationRange } from "../domain/fov";
import { recommendCombinations, type Recommendation, type ResolutionStatus } from "../domain/recommend";
import type { Camera, CompatibilityResult, FovResult, Lens } from "../domain/types";
import { useDeviceLibrary } from "../hooks/useDeviceLibrary";
import { indexedDbDeviceRepository, type DefaultDeviceData, type DeviceRepository } from "../storage/db";
import { BackupModal } from "./BackupModal";
import { DeviceLibraryModal } from "./DeviceLibraryModal";
import { ReportResult } from "./ReportResult";

const bundledDefaults: DefaultDeviceData = {
  cameras: cameraDefaultsJson as Camera[],
  lenses: lensDefaultsJson as Lens[],
};
const number = new Intl.NumberFormat("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const percent = new Intl.NumberFormat("zh-CN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const magnificationNumber = new Intl.NumberFormat("zh-CN", { minimumFractionDigits: 0, maximumFractionDigits: 4 });
const formatMicron = (valueMm: number | null) => valueMm === null ? "—" : (valueMm * 1000).toFixed(1);
/** 两端相等（差值小于显示精度）时只显示一个数，避免出现 "20.44 – 20.44" 这种假区间 */
const formatSpan = (a: number, b: number) => Math.abs(b - a) < 0.005 ? number.format(a) : `${number.format(a)} – ${number.format(b)}`;

export function FovWorkbench({
  onBack,
  repository = indexedDbDeviceRepository,
  defaultData = bundledDefaults,
  showBackAction = true,
}: {
  onBack?: () => void;
  repository?: DeviceRepository;
  showBackAction?: boolean;
  defaultData?: DefaultDeviceData;
}) {
  const library = useDeviceLibrary(repository, defaultData);
  const [mode, setMode] = useState<"manual" | "target">("manual");
  const [cameraId, setCameraId] = useState("");
  const [lensId, setLensId] = useState("");
  const [cameraQuery, setCameraQuery] = useState("");
  const [lensQuery, setLensQuery] = useState("");
  const [cameraBrand, setCameraBrand] = useState("");
  const [lensBrand, setLensBrand] = useState("");
  const [targetWidth, setTargetWidth] = useState("90");
  const [targetHeight, setTargetHeight] = useState("50");
  const [marginMm, setMarginMm] = useState("8");
  const [allowRotate, setAllowRotate] = useState(false);
  const [includeReview, setIncludeReview] = useState(false);
  // 公差筛选默认会把"没有解析度资料"的镜头一并排除（实测 63/426）。给用户一个显式开关，
  // 而不是让它们静默消失。
  const [includeUnknownRes, setIncludeUnknownRes] = useState(false);
  const [toleranceEnabled, setToleranceEnabled] = useState(false);
  const [toleranceMm, setToleranceMm] = useState("");
  const [showIncompatible, setShowIncompatible] = useState(false);
  const [recommendations, setRecommendations] = useState<ReturnType<typeof recommendCombinations> | null>(null);
  // 从"按目标推荐"点进"组合计算"时，可调焦镜头必须沿用推荐算出的工作倍率，
  // 否则组合计算会用标称倍率重算，两边 FOV 对不上（曾经就是这样）。
  const [pinned, setPinned] = useState<{
    cameraId: string;
    lensId: string;
    magnification: number;
    range: MagnificationRange | null;
  } | null>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);

  const visibleCameras = useMemo(
    () => library.cameras.filter((item) => item.enabled && !item.hidden),
    [library.cameras],
  );
  const visibleLenses = useMemo(
    () => library.lenses.filter((item) => item.enabled && !item.hidden),
    [library.lenses],
  );
  const cameraBrands = [...new Set(visibleCameras.map((item) => item.brand))];
  const lensBrands = [...new Set(visibleLenses.map((item) => item.brand))];
  const filteredCameras = visibleCameras.filter(
    (item) =>
      (!cameraBrand || item.brand === cameraBrand) &&
      `${item.brand} ${item.model}`.toLowerCase().includes(cameraQuery.toLowerCase()),
  );
  const effectiveCameraId = filteredCameras.some((item) => item.id === cameraId)
    ? cameraId
    : filteredCameras[0]?.id || "";
  const selectedCamera = library.cameras.find((item) => item.id === effectiveCameraId);
  const filteredLenses = visibleLenses.filter(
    (item) =>
      (!lensBrand || item.brand === lensBrand) &&
      `${item.brand} ${item.model}`.toLowerCase().includes(lensQuery.toLowerCase()) &&
      (showIncompatible || !selectedCamera || !isExplicitlyIncompatible(selectedCamera, item)),
  );
  const effectiveLensId = filteredLenses.some((item) => item.id === lensId)
    ? lensId
    : filteredLenses[0]?.id || "";
  const selectedLens = library.lenses.find((item) => item.id === effectiveLensId);
  const selectedRange = selectedLens ? magnificationRange(selectedLens) : null;
  const selectedNominal = (() => {
    if (!selectedLens) return null;
    try { return effectiveMagnification(selectedLens); } catch { return null; }
  })();
  const activePin =
    pinned && pinned.cameraId === selectedCamera?.id && pinned.lensId === selectedLens?.id ? pinned : null;
  const manual = useMemo<
    { fov: FovResult; compatibility: CompatibilityResult } | { error: string } | null
  >(() => {
    if (!selectedCamera || !selectedLens) return null;
    try {
      return {
        fov: calculateFov(selectedCamera, selectedLens, activePin?.magnification),
        compatibility: checkCompatibility(selectedCamera, selectedLens),
      };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "无法计算" };
    }
  }, [selectedCamera, selectedLens, activePin]);

  const runRecommendations = async () => {
    const widthMm = Number(targetWidth);
    const heightMm = Number(targetHeight);
    if (!(widthMm > 0 && heightMm > 0)) {
      setRecommendations(null);
      return;
    }
    const margin = Number(marginMm) || 0;
    // 勾了但没填 T（或填 0/负数）= 没要求，按未启用处理。必须显式判 >0：
    // 之前 Number("") 得 0 会静默当 null 传下去，界面还照常显示"达标"徽章，误导性很强。
    const toleranceValue = Number(toleranceMm);
    const tolerance = toleranceEnabled && toleranceValue > 0 ? toleranceValue : null;
    const cameras = visibleCameras.filter((item) => !cameraBrand || item.brand === cameraBrand);
    const lenses = visibleLenses.filter((item) => !lensBrand || item.brand === lensBrand);
    // 全品牌时是 1147×426 ≈ 48.8 万组合同的同步枚举（实测简化内层循环就要约 190 ms，
    // 浏览器里加上 toFixed/排序约 0.3–1 s）。先渲染"计算中"，再让出主线程执行，
    // 否则点击后会有一段完全无反馈的卡死。
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    setRecommendations(
      recommendCombinations(
        cameras,
        lenses,
        { widthMm: widthMm + margin, heightMm: heightMm + margin },
        { allowRotate, includeReview, limit: 100, toleranceMm: tolerance, includeUnknownResolution: includeUnknownRes },
      ),
    );
  };

  const inspect = (item: Recommendation) => {
    // 清掉组合计算里的品牌/关键词过滤：否则推荐项可能不在 filteredCameras 里，
    // effectiveCameraId 会回落到列表第一台，看到的根本不是推荐的那台相机。
    setCameraQuery("");
    setLensQuery("");
    setCameraBrand("");
    setLensBrand("");
    setCameraId(item.camera.id);
    setLensId(item.lens.id);
    setPinned(
      item.adjustable
        ? {
            cameraId: item.camera.id,
            lensId: item.lens.id,
            magnification: item.fov.magnification,
            range: item.magnificationRange,
          }
        : null,
    );
    setMode("manual");
  };

  const closeWorkbench = () => {
    if (onBack) onBack();
    else window.history.back();
  };

  return (
    <section className="fov-shell" aria-label="FOV 相机与镜头选型">
      <div className="fov-page">
        <div className="fov-utility-bar">
          <div className="fov-tool-brand">
            <strong>AOI LAB</strong>
            <span aria-hidden="true" />
            <b>OPTICS TOOL</b>
          </div>
          <div className="header-actions">
            <button type="button" onClick={() => setLibraryOpen(true)}>设备资料库</button>
            <button type="button" onClick={() => setBackupOpen(true)}>导入 / 导出</button>
            {showBackAction && <button type="button" className="collapse-tool-button" onClick={closeWorkbench}>收起工具 ×</button>}
          </div>
        </div>

        <header className="fov-header">
          <div className="fov-title-block">
            <p className="fov-eyebrow">// TOOL 03 / OPTICS</p>
            <h1>FOV 相机与镜头选型</h1>
            <p>组合计算视野，或输入目标尺寸后向我推荐覆盖方案。</p>
          </div>
          <div className="data-strip" role="status">
            <span><b>{library.cameras.filter((item) => !item.hidden).length}</b> 台相机</span>
            <span><b>{library.lenses.filter((item) => !item.hidden).length}</b> 款镜头</span>
            <span><i /> 本机自动保存</span>
          </div>
        </header>

        {library.error && (
          <div className="blocking-error" role="alert">本地资料库无法使用：{library.error}</div>
        )}

        <nav className="mode-tabs" aria-label="计算模式">
          <button type="button" aria-pressed={mode === "manual"} onClick={() => setMode("manual")}>组合计算</button>
          <button type="button" aria-pressed={mode === "target"} onClick={() => setMode("target")}>按目标推荐</button>
        </nav>

        {library.loading ? (
          <section className="paper-panel loading-panel">正在装入设备资料…</section>
        ) : mode === "manual" ? (
          <div className="fov-grid">
            <section className="paper-panel input-panel" aria-labelledby="manual-input-title">
              <span className="panel-index">01 / INPUT</span>
              <h2 id="manual-input-title">选择设备组合</h2>

              <DevicePicker
                label="相机"
                brands={cameraBrands}
                brand={cameraBrand}
                onBrand={setCameraBrand}
                query={cameraQuery}
                onQuery={setCameraQuery}
                items={filteredCameras}
                value={effectiveCameraId}
                onChange={(value) => { setPinned(null); setCameraId(value); }}
              />
              <DevicePicker
                label="镜头"
                brands={lensBrands}
                brand={lensBrand}
                onBrand={setLensBrand}
                query={lensQuery}
                onQuery={setLensQuery}
                items={filteredLenses}
                value={effectiveLensId}
                onChange={(value) => { setPinned(null); setLensId(value); }}
              />

              <label className="check-row lens-compat-toggle">
                <input
                  type="checkbox"
                  checked={showIncompatible}
                  onChange={(event) => setShowIncompatible(event.target.checked)}
                />
                显示不兼容镜头
              </label>

              {selectedCamera && (
                <div className="selection-note">
                  <div>
                    <span>传感器尺寸</span>
                    <b>{selectedCamera.sensorWidthMm.toFixed(2)} × {selectedCamera.sensorHeightMm.toFixed(2)} mm</b>
                  </div>
                  <div className="selection-magnification">
                    <span>当前倍率</span>
                    <b>÷ {manual && "fov" in manual ? magnificationNumber.format(manual.fov.magnification) : "—"}×</b>
                  </div>
                </div>
              )}

              {selectedRange && (
                <div className={`magnification-note${activePin ? " magnification-note--pinned" : ""}`}>
                  <p>
                    该镜头倍率可调 <b>{magnificationNumber.format(selectedRange.min)}–{magnificationNumber.format(selectedRange.max)}×</b>
                    {activePin
                      ? `，当前按推荐的工作倍率 ${magnificationNumber.format(activePin.magnification)}× 计算。`
                      : `，当前按标称倍率 ${selectedNominal === null ? "—" : magnificationNumber.format(selectedNominal)}× 计算。`}
                  </p>
                  {activePin && (
                    <button type="button" onClick={() => setPinned(null)}>
                      改用标称倍率 {selectedNominal === null ? "" : `${magnificationNumber.format(selectedNominal)}×`}
                    </button>
                  )}
                </div>
              )}

              <aside className="usage-tips">
                <b><span aria-hidden="true">!</span> 使用提示</b>
                <p>• 左侧选择相机与镜头，右侧将自动计算实际视野与精度。</p>
                <p>• 想按目标尺寸反向推荐？切换到「按目标推荐」标签。</p>
              </aside>
            </section>

            <section className="paper-panel result-panel" aria-labelledby="manual-result-title">
              <span className="panel-index">02 / RESULT</span>
              <h2 id="manual-result-title">实际视野与精度</h2>
              {manual && "fov" in manual && selectedCamera && selectedLens ? (
                <>
                  {activePin && activePin.range && (
                    <p className="pinned-banner">
                      本结果按推荐给出的工作倍率 <b>{magnificationNumber.format(activePin.magnification)}×</b> 计算
                      （该镜头可调 {magnificationNumber.format(activePin.range.min)}–{magnificationNumber.format(activePin.range.max)}×，
                      标称 {selectedNominal === null ? "—" : `${magnificationNumber.format(selectedNominal)}×`}）。
                    </p>
                  )}
                  <ReportResult
                    camera={selectedCamera}
                    lens={selectedLens}
                    fov={manual.fov}
                    compatibility={manual.compatibility}
                  />
                </>
              ) : (
                <p className="empty-state">{manual && "error" in manual ? manual.error : "请选择相机和镜头。"}</p>
              )}
            </section>
          </div>
        ) : (
          <div className="target-layout">
            <section className="paper-panel target-input">
              <span className="panel-index">01 / TARGET</span>
              <h2>设定目标与拍摄余量</h2>
              <div className="dimension-grid">
                <label>
                  目标宽度（mm）
                  <span className="dimension-input">
                    <input
                      type="number"
                      min="0.001"
                      step="any"
                      value={targetWidth}
                      onChange={(event) => setTargetWidth(event.target.value)}
                    />
                    <MarginStepper value={marginMm} onChange={setMarginMm} />
                  </span>
                </label>
                <span className="dimension-times">×</span>
                <label>
                  目标高度（mm）
                  <span className="dimension-input">
                    <input
                      type="number"
                      min="0.001"
                      step="any"
                      value={targetHeight}
                      onChange={(event) => setTargetHeight(event.target.value)}
                    />
                    <MarginStepper value={marginMm} onChange={setMarginMm} />
                  </span>
                </label>
              </div>
              <div className="filter-grid">
                <label>
                  相机品牌
                  <select value={cameraBrand} onChange={(event) => setCameraBrand(event.target.value)}>
                    <option value="">全部品牌</option>
                    {cameraBrands.map((brand) => <option key={brand}>{brand}</option>)}
                  </select>
                </label>
                <label>
                  镜头品牌
                  <select value={lensBrand} onChange={(event) => setLensBrand(event.target.value)}>
                    <option value="">全部品牌</option>
                    {lensBrands.map((brand) => <option key={brand}>{brand}</option>)}
                  </select>
                </label>
              </div>
              <label className="check-row">
                <input type="checkbox" checked={allowRotate} onChange={(event) => setAllowRotate(event.target.checked)} />
                允许目标宽高互换
              </label>
              <label className="check-row">
                <input type="checkbox" checked={includeReview} onChange={(event) => setIncludeReview(event.target.checked)} />
                包含兼容性待确认组合
              </label>
              <label className="check-row">
                <input type="checkbox" checked={toleranceEnabled} onChange={(event) => setToleranceEnabled(event.target.checked)} />
                按公差带筛选解析度（可选）
              </label>
              {toleranceEnabled && (
                <>
                  <label className="check-row">
                    <input type="checkbox" checked={includeUnknownRes} onChange={(event) => setIncludeUnknownRes(event.target.checked)} />
                    包含缺少解析度资料的组合
                  </label>
                  <label className="tolerance-field">
                    <span>公差带 T（mm）</span>
                    <input
                      type="number"
                      min="0.001"
                      step="any"
                      value={toleranceMm}
                      onChange={(event) => setToleranceMm(event.target.value)}
                      placeholder="如 0.15"
                    />
                    <small>
                      T 是<strong>总带宽（USL − LSL）</strong>，不是 ± 值：标注 ±0.075 就填 0.15。
                      判定线：≤ T/10 理想、≤ T/8 可用，超过 T/8 排除。
                      {!(Number(toleranceMm) > 0) && <em>未填写，本次不按公差筛选。</em>}
                    </small>
                  </label>
                </>
              )}
              <button className="primary-button recommend-button" type="button" onClick={runRecommendations}>
                查找完整覆盖组合
              </button>
              <p className="formula-note">
                按「宽 + 余量」×「高 + 余量」搜索覆盖组合，避免画面刚好顶满目标边缘。
                {toleranceEnabled && " 公差带按总带宽 T 判定：理想 ≤ T/10、可用 ≤ T/8。"}
              </p>
            </section>

            <section className="paper-panel recommendation-panel">
              <span className="panel-index">02 / MATCHES</span>
              <h2>完整覆盖组合</h2>
              {!recommendations ? (
                <div className="empty-state target-empty-state">
                  <b>输入目标尺寸后开始查找。</b>
                  <p>默认仅显示接口与像圈资料完整的组合。</p>
                </div>
              ) : recommendations.items.length ? (
                <>
                  <p className="match-summary">
                    共 <b>{recommendations.totalMatches}</b> 个可覆盖组合：固定倍率 <b>{recommendations.totals.fixed}</b>、可调焦 <b>{recommendations.totals.adjustable}</b>。
                    {recommendations.criteria && (
                      <>
                        {" "}解析度门槛 ≤ {formatMicron(recommendations.criteria.idealMm)} μm（T/10 理想）/
                        ≤ {formatMicron(recommendations.criteria.usableMm)} μm（T/8 可用）：
                        理想 <b>{recommendations.resolutionTotals.ideal}</b>、
                        可用 <b>{recommendations.resolutionTotals.usable}</b>、
                        不达标已排除 <b>{recommendations.exclusions.insufficientResolution}</b>
                        {recommendations.exclusions.resolutionUnknown > 0 && (
                          <>、镜头缺解析度资料已排除 <b>{recommendations.exclusions.resolutionUnknown}</b>（勾选下方的
                            “包含缺少解析度资料的组合”可保留并标注为未知）</>
                        )}
                        。
                      </>
                    )}
                  </p>
                  {recommendations.fixedItems.length > 0 && (
                    <RecommendationTable
                      title="固定倍率镜头"
                      note="FOV 是该镜头在标称倍率下的原生视野，直接覆盖目标；「超出目标+余量」即实际富余量（相对目标尺寸加拍摄余量后的画面）。"
                      items={recommendations.fixedItems}
                      total={recommendations.totals.fixed}
                      showResolution={recommendations.criteria !== null}
                      onInspect={inspect}
                    />
                  )}
                  {recommendations.adjustableItems.length > 0 && (
                    <RecommendationTable
                      title="可调焦镜头"
                      note="FOV 按「刚好覆盖目标所需的工作倍率」计算，因此同一台相机下会与目标尺寸一致；差异在可调范围、倍率区间与工作距离。"
                      items={recommendations.adjustableItems}
                      total={recommendations.totals.adjustable}
                      showResolution={recommendations.criteria !== null}
                      showFovRange
                      onInspect={inspect}
                    />
                  )}
                </>
              ) : (
                <div className="empty-state target-empty-state">
                  <b>没有完整覆盖且兼容的组合</b>
                  <p>
                    FOV 不足 {recommendations.exclusions.insufficientFov}；接口/像圈限制 {recommendations.exclusions.mountOrCircle}；资料缺失 {recommendations.exclusions.missingData}。
                    {recommendations.criteria && recommendations.exclusions.insufficientResolution > 0 && (
                      <> 解析度不达标 {recommendations.exclusions.insufficientResolution}；</>
                    )}
                    {recommendations.criteria && recommendations.exclusions.resolutionUnknown > 0 && (
                      <> 镜头缺解析度资料 {recommendations.exclusions.resolutionUnknown}；</>
                    )}
                  </p>
                  <p>
                    可尝试勾选“包含兼容性待确认组合”
                    {recommendations.criteria && recommendations.exclusions.resolutionUnknown > 0 && "、“包含缺少解析度资料的组合”"}
                    ，或调整目标尺寸。
                  </p>
                </div>
              )}
            </section>
          </div>
        )}

        <aside className="fov-safety-note">
          <b>数学结果 ≠ 安装保证</b>
          <span>FOV 按传感器尺寸和倍率计算；接口、像圈及现场工作距离另行判断。</span>
        </aside>
      </div>

      <DeviceLibraryModal
        open={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        cameras={library.cameras}
        lenses={library.lenses}
        onSaveCamera={library.saveCamera}
        onSaveLens={library.saveLens}
        onRemove={library.remove}
        onReset={library.reset}
      />
      <BackupModal
        open={backupOpen}
        onClose={() => setBackupOpen(false)}
        repository={repository}
        onChanged={library.refresh}
      />
    </section>
  );
}

function RecommendationTable({
  title,
  note,
  items,
  total,
  showResolution,
  showFovRange = false,
  onInspect,
}: {
  title: string;
  note: string;
  items: Recommendation[];
  total: number;
  /** 只有真的设了公差带才渲染"解析度判定"列；未设时判"未知"不代表达标 */
  showResolution: boolean;
  showFovRange?: boolean;
  onInspect: (item: Recommendation) => void;
}) {
  return (
    <section className={showFovRange ? "rec-group rec-group--range" : "rec-group"} aria-label={title}>
      <div className="rec-group-head">
        <h3>
          {title}
          <span>{total} 组可覆盖</span>
        </h3>
        <p>{note}</p>
      </div>
      <div className="recommendation-table-wrap">
        <table>
          <thead>
            <tr>
              <th>相机 / 镜头</th>
              <th>
                工作倍率
                <span className="th-sub">计算所用</span>
              </th>
              <th>
                FOV（mm）
                <span className="th-sub">@ 工作倍率</span>
              </th>
              {showFovRange && (
                <th>
                  FOV 可调范围（mm）
                  <span className="th-sub">宽（窄 → 宽）/ 高</span>
                </th>
              )}
              <th>
                超出目标+余量
                <span className="th-sub">相对目标 + 拍摄余量</span>
              </th>
              <th>精度</th>
              {showResolution && <th>解析度判定</th>}
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <b>{item.camera.model}</b>
                  <span className="rec-sub">
                    {item.lens.model}
                    {item.adjustable && item.magnificationRange
                      ? ` · 可调 ${magnificationNumber.format(item.magnificationRange.min)}–${magnificationNumber.format(item.magnificationRange.max)}×`
                      : " · 固定倍率"}
                    {item.lens.workingDistanceMm ? ` · WD ${number.format(item.lens.workingDistanceMm)} mm` : ""}
                  </span>
                </td>
                <td>
                  <b>{magnificationNumber.format(item.fov.magnification)}×</b>
                  {item.adjustable && (
                    <span className="rec-sub">标称 {magnificationNumber.format(item.nominalMagnification)}×</span>
                  )}
                </td>
                <td>
                  {number.format(item.fov.widthMm)} × {number.format(item.fov.heightMm)}
                  {item.adjustable && (
                    <span className="rec-sub">
                      标称时 {number.format(item.nominalFov.widthMm)} × {number.format(item.nominalFov.heightMm)}
                    </span>
                  )}
                </td>
                {showFovRange && (
                  <td>
                    {item.fovRange ? (
                      <>
                        {formatSpan(item.fovRange.narrow.widthMm, item.fovRange.wide.widthMm)}
                        <span className="rec-sub">
                          高 {formatSpan(item.fovRange.narrow.heightMm, item.fovRange.wide.heightMm)}
                        </span>
                      </>
                    ) : "—"}
                  </td>
                )}
                <td>
                  +{number.format(item.widthOverMm)} / +{number.format(item.heightOverMm)}
                  <span className="rec-sub">{percent.format(item.widthOverRate * 100)}% / {percent.format(item.heightOverRate * 100)}%</span>
                </td>
                <td>{number.format(item.pixelMm * 1000)} μm/px</td>
                {showResolution && (
                  <td className="resolution-cell">
                    <div className="resolution-value">
                      <b>{item.lensResolutionMm === null ? "—" : `${formatMicron(item.effectiveResolutionMm)} μm`}</b>
                      <ResolutionBadge status={item.resolutionStatus} />
                    </div>
                    {item.lensResolutionMm === null ? (
                      <span className="rec-sub">镜头无 MTF / 光圈资料，取像元值参考</span>
                    ) : (
                      <span className="rec-sub">像元 {formatMicron(item.pixelMm)} μm · 镜头 {formatMicron(item.lensResolutionMm)} μm</span>
                    )}
                  </td>
                )}
                <td className="status-cell"><StatusBadge status={item.compatibility.status} rotated={item.rotated} /></td>
                <td className="action-cell">
                  <button
                    type="button"
                    aria-label={`查看 ${item.camera.model} 与 ${item.lens.model}`}
                    onClick={() => onInspect(item)}
                  >
                    查看
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DevicePicker<T extends Camera | Lens>({
  label,
  brands,
  brand,
  onBrand,
  query,
  onQuery,
  items,
  value,
  onChange,
}: {
  label: string;
  brands: string[];
  brand: string;
  onBrand: (value: string) => void;
  query: string;
  onQuery: (value: string) => void;
  items: T[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="device-picker">
      <legend>{label}</legend>
      <div className="picker-filters">
        <select aria-label={`${label}品牌`} value={brand} onChange={(event) => onBrand(event.target.value)}>
          <option value="">全部品牌</option>
          {brands.map((item) => <option key={item}>{item}</option>)}
        </select>
        <input
          aria-label={`搜索${label}`}
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="输入型号关键词"
        />
      </div>
      <select aria-label={`选择${label}`} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">请选择</option>
        {items.map((item) => <option key={item.id} value={item.id}>{item.brand} · {item.model}</option>)}
      </select>
    </fieldset>
  );
}

function StatusBadge({
  status,
  rotated,
}: {
  status: "compatible" | "review" | "incompatible";
  rotated?: boolean;
}) {
  return (
    <span className={`status-badge status-badge--${status}`}>
      {status === "compatible" ? "兼容" : status === "review" ? "待确认" : "不兼容"}
      {rotated ? " · 已旋转" : ""}
    </span>
  );
}

function ResolutionBadge({ status }: { status: ResolutionStatus }) {
  const label = status === "ideal" ? "理想" : status === "usable" ? "可用" : status === "fail" ? "不足" : "未知";
  return <span className={`resolution-badge resolution-badge--${status}`}>{label}</span>;
}

function MarginStepper({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const step = (delta: number) => {
    const next = (Number(value) || 0) + delta;
    onChange(String(Math.max(0, next)));
  };
  return (
    <span className="margin-stepper" aria-label="容错余量">
      <button type="button" onClick={() => step(-1)} aria-label="容错余量减 1 mm">−</button>
      <input
        type="number"
        min="0"
        step="any"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="容错余量数值（mm）"
      />
      <button type="button" onClick={() => step(1)} aria-label="容错余量加 1 mm">+</button>
    </span>
  );
}
