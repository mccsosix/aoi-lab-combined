import { checkCompatibility } from "./compatibility";
import { calculateFov, checkCoverage, effectiveMagnification, resolveMagnification, type MagnificationRange } from "./fov";
import { lensResolutionMm, type LensResolutionSource } from "./lens-resolution";
import type { Camera, CompatibilityResult, FovResult, Lens, TargetFov } from "./types";

/**
 * 解析度判定结果。
 * - `ideal`  ≤ T/10：十分之一法则的理想档，直接可用
 * - `usable` ≤ T/8 ：六号报告口径承认的可用上限（理想系統解析度 = 1/8~1/10 公差带），保留
 * - `fail`   > T/8 ：连可用线都过不了，排除
 * - `unknown`：没设公差带，或镜头既无 MTF 也无光圈，无法判定（两者必须区分开，
 *              前者是"没要求"，后者是"缺资料"，UI 文案不能混为一谈）
 */
export type ResolutionStatus = "ideal" | "usable" | "fail" | "unknown";

/** 公差带推出的两条解析度门槛（mm） */
export type ResolutionCriteria = {
  /** T/10：理想档上限 */
  idealMm: number;
  /** T/8：可用档上限，超过即判不足 */
  usableMm: number;
};

/** 一组视野尺寸（不含精度等派生量，够用即可） */
export type FovSpan = { widthMm: number; heightMm: number };

export type Recommendation = {
  id: string;
  camera: Camera;
  lens: Lens;
  /** 工作倍率下的 FOV（可调焦镜头 = 刚好覆盖目标时的 FOV） */
  fov: FovResult;
  /** 该镜头是否为可调倍率（有 min/max 区间） */
  adjustable: boolean;
  /** 倍率区间，固定倍率镜头为 null */
  magnificationRange: MagnificationRange | null;
  /** 标称倍率（可调焦镜头夹在区间内取标称值） */
  nominalMagnification: number;
  /** 标称倍率下的原生 FOV；固定倍率镜头与 fov 相同 */
  nominalFov: FovResult;
  /**
   * 倍率区间两端能得到的视野范围（只对可调焦镜头有值）。
   * `wide` = 倍率取 min 时的最大视野，`narrow` = 倍率取 max 时的最小视野。
   * 这是该镜头"本事"的体现：同一台相机下工作 FOV 必然相同，但可调范围各不相同。
   */
  fovRange: { wide: FovSpan; narrow: FovSpan } | null;
  /** 工作倍率在区间内的余量占比 0~1，越大越不"卡极限"；固定倍率镜头为 0 */
  zoomHeadroom: number;
  compatibility: CompatibilityResult;
  rotated: boolean;
  score: number;
  widthOverMm: number;
  heightOverMm: number;
  widthOverRate: number;
  heightOverRate: number;
  pixelMm: number;
  lensResolutionMm: number | null;
  lensResolutionSource: LensResolutionSource;
  effectiveResolutionMm: number | null;
  resolutionStatus: ResolutionStatus;
};

export type Exclusions = {
  disabled: number;
  missingData: number;
  mountOrCircle: number;
  insufficientFov: number;
  /** 有解析度资料且明确不达标（fail） */
  insufficientResolution: number;
  /** 完全没有解析度资料，无法判定（unknown）。与上者是两回事，必须分开计数 */
  resolutionUnknown: number;
};

export type RecommendationResult = {
  /** 固定倍率镜头（原生 FOV 直接覆盖目标） */
  fixedItems: Recommendation[];
  /** 可调倍率镜头（调到所需倍率后覆盖目标） */
  adjustableItems: Recommendation[];
  /** 两组拼接，便于日志/导出等只需要一个扁平列表的地方使用 */
  items: Recommendation[];
  totals: { fixed: number; adjustable: number };
  exclusions: Exclusions;
  totalMatches: number;
  /** 本次使用的解析度门槛；未启用公差带（或 T ≤ 0）时为 null */
  criteria: ResolutionCriteria | null;
  /** 被筛掉的组合之外的分布统计，供界面如实说明「理想/可用/缺资料」各多少 */
  resolutionTotals: { ideal: number; usable: number; fail: number; unknown: number };
};

const nameKey = (item: Recommendation) => `${item.camera.model}|${item.lens.model}`;

export function recommendCombinations(
  cameras: Camera[],
  lenses: Lens[],
  target: TargetFov,
  options: {
    allowRotate?: boolean;
    includeReview?: boolean;
    limit?: number;
    toleranceMm?: number | null;
    /**
     * 是否把"缺少解析度资料、无法判定"的组合也纳入结果。
     * 默认 false，保持原有严格口径；设 true 时这些组合会带着
     * `resolutionStatus: "unknown"` 返回，由 UI 标注为待确认。
     */
    includeUnknownResolution?: boolean;
  } = {},
): RecommendationResult {
  const exclusions: Exclusions = {
    disabled: 0, missingData: 0, mountOrCircle: 0,
    insufficientFov: 0, insufficientResolution: 0, resolutionUnknown: 0,
  };
  // 公差带 T 的两条门槛。T 是**公差带宽度**（USL−LSL），不是 ±值：
  // 理想档 ≤ T/10（十分之一法则），可用档 ≤ T/8（与 06 报告「理想系統解析度 = 1/8~1/10」同口径）。
  // 只认 T/10 会把 1/8~1/10 之间本可用的组合误杀，所以两档都保留、只排除 > T/8。
  const criteria: ResolutionCriteria | null =
    options.toleranceMm && options.toleranceMm > 0
      ? { idealMm: options.toleranceMm / 10, usableMm: options.toleranceMm / 8 }
      : null;
  const resolutionTotals = { ideal: 0, usable: 0, fail: 0, unknown: 0 };
  const items: Recommendation[] = [];
  for (const camera of cameras) {
    for (const lens of lenses) {
      if (!camera.enabled || camera.hidden || !lens.enabled || lens.hidden) { exclusions.disabled++; continue; }
      let resolved: ReturnType<typeof resolveMagnification>;
      try { resolved = resolveMagnification(camera, lens, target); } catch { exclusions.missingData++; continue; }
      if (!resolved) { exclusions.insufficientFov++; continue; }
      const compatibility = checkCompatibility(camera, lens);
      if (compatibility.status === "incompatible" || (compatibility.status === "review" && !options.includeReview)) { exclusions.mountOrCircle++; continue; }
      let fov: FovResult;
      let nominalFov: FovResult;
      let nominalMagnification: number;
      let fovRange: Recommendation["fovRange"] = null;
      try {
        fov = calculateFov(camera, lens, resolved.magnification);
        // 标称倍率可能缺失或落在区间外（资料瑕疵），夹回区间内再算，避免给出越界视野
        const rawNominal = effectiveMagnification(lens);
        nominalMagnification = resolved.range
          ? Math.min(Math.max(rawNominal, resolved.range.min), resolved.range.max)
          : rawNominal;
        nominalFov = calculateFov(camera, lens, nominalMagnification);
        // 区间两端各算一次视野：min 倍率给最宽视野，max 倍率给最窄视野
        if (resolved.range) {
          const atMin = calculateFov(camera, lens, resolved.range.min);
          const atMax = calculateFov(camera, lens, resolved.range.max);
          fovRange = {
            wide: { widthMm: atMin.widthMm, heightMm: atMin.heightMm },
            narrow: { widthMm: atMax.widthMm, heightMm: atMax.heightMm },
          };
        }
      } catch { exclusions.missingData++; continue; }
      const coverage = checkCoverage(fov, target, Boolean(options.allowRotate));
      if (!coverage.covered) { exclusions.insufficientFov++; continue; }

      // 像素尺寸两轴取较大者：少数相机像素不是正方形（最大差 1.25%），只取 X 轴会把
      // 判定放宽一点，宁可保守。FOV 旋转只影响覆盖判定，不改变这个值。
      const pixelMm = Math.max(fov.mmPerPixelX, fov.mmPerPixelY);
      const lensResolution = lensResolutionMm(lens, fov.magnification);
      const lensResolutionMmValue = lensResolution.valueMm;
      const effectiveResolutionMm = lensResolutionMmValue === null ? pixelMm : Math.max(pixelMm, lensResolutionMmValue);
      // unknown 有两种来源，界面文案必须分开：没设公差带 = 没要求；镜头缺资料 = 判不了。
      const resolutionStatus: ResolutionStatus =
        criteria === null || lensResolutionMmValue === null
          ? "unknown"
          : effectiveResolutionMm <= criteria.idealMm
            ? "ideal"
            : effectiveResolutionMm <= criteria.usableMm
              ? "usable"
              : "fail";
      // 「资料缺失」和「明确不达标」是两种不同结论：前者是不能判，后者是判了不通过。
      // 历史实现把两者都塞进 insufficientResolution 一起排除，实测会让 14.8%（63/426）
      // 的镜头被静默踢掉，用户只看到"资料缺失 N"却无法知道是哪些、也无法只看不排除。
      if (resolutionStatus === "fail") {
        resolutionTotals.fail++;
        exclusions.insufficientResolution++;
        continue;
      }
      if (resolutionStatus === "unknown" && criteria !== null) {
        resolutionTotals.unknown++;
        if (!options.includeUnknownResolution) { exclusions.resolutionUnknown++; continue; }
      }
      if (resolutionStatus === "ideal") resolutionTotals.ideal++;
      if (resolutionStatus === "usable") resolutionTotals.usable++;

      const widthOverMm = fov.widthMm - coverage.usedTarget.widthMm;
      const heightOverMm = fov.heightMm - coverage.usedTarget.heightMm;
      const widthOverRate = widthOverMm / coverage.usedTarget.widthMm;
      const heightOverRate = heightOverMm / coverage.usedTarget.heightMm;
      const zoomHeadroom = resolved.range
        ? Math.min(fov.magnification - resolved.range.min, resolved.range.max - fov.magnification) / fov.magnification
        : 0;
      items.push({
        id: `${camera.id}|${lens.id}`,
        camera, lens, fov,
        adjustable: resolved.adjustable,
        magnificationRange: resolved.range,
        nominalMagnification,
        nominalFov,
        fovRange,
        zoomHeadroom,
        compatibility, rotated: coverage.rotated,
        score: Math.hypot(widthOverRate, heightOverRate),
        widthOverMm, heightOverMm, widthOverRate, heightOverRate,
        pixelMm,
        lensResolutionMm: lensResolutionMmValue,
        lensResolutionSource: lensResolution.source,
        effectiveResolutionMm,
        resolutionStatus,
      });
    }
  }

  const byName = (a: Recommendation, b: Recommendation) => nameKey(a).localeCompare(nameKey(b), "zh-CN");
  const limit = options.limit ?? 200;

  // 固定倍率镜头：FOV 是镜头自己的原生视野，按"超出目标的富余量"排序即可。
  const fixedItems = items
    .filter((item) => !item.adjustable)
    .sort((a, b) => a.score - b.score || b.camera.megapixels - a.camera.megapixels || byName(a, b))
    .slice(0, limit);

  // 可调倍率镜头：FOV 是按"刚好覆盖目标"反推出来的，同相机下必然相同（score 的差异
  // 只来自宽高比浪费）。所以并列时优先排序"倍率不卡在区间极限"的镜头。
  const adjustableItems = items
    .filter((item) => item.adjustable)
    .sort((a, b) => a.score - b.score || b.zoomHeadroom - a.zoomHeadroom || b.camera.megapixels - a.camera.megapixels || byName(a, b))
    .slice(0, limit);

  const totals = {
    fixed: items.filter((item) => !item.adjustable).length,
    adjustable: items.filter((item) => item.adjustable).length,
  };
  return {
    fixedItems,
    adjustableItems,
    items: [...fixedItems, ...adjustableItems],
    totals,
    exclusions,
    totalMatches: items.length,
    criteria,
    resolutionTotals,
  };
}
