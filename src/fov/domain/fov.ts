import type { Camera, FovDimensions, FovResult, Lens, TargetFov } from "./types";

export type MagnificationRange = { min: number; max: number };

export function effectiveMagnification(lens: Lens): number {
  const value = lens.magnification ?? lens.nominalMagnification;
  if (!value || value <= 0) throw new RangeError("镜头倍率必须大于 0");
  return value;
}

/**
 * 可调倍率镜头的倍率区间（资料里 58/426 款"可调焦工业镜头"有此项）。
 * 返回 null 表示该镜头只有一档标称倍率。
 */
export function magnificationRange(lens: Lens): MagnificationRange | null {
  const min = lens.magnificationMin;
  const max = lens.magnificationMax;
  if (min === null || max === null) return null;
  if (!(min > 0) || !(max >= min)) return null;
  return { min, max };
}

export function calculateFov(camera: Camera, lens: Lens, magnification = effectiveMagnification(lens)): FovResult {
  if (magnification <= 0) throw new RangeError("镜头倍率必须大于 0");
  if (camera.sensorWidthMm <= 0 || camera.sensorHeightMm <= 0) throw new RangeError("传感器尺寸必须大于 0");
  if (camera.resolutionWidthPx <= 0 || camera.resolutionHeightPx <= 0) throw new RangeError("相机分辨率必须大于 0");
  const widthMm = camera.sensorWidthMm / magnification;
  const heightMm = camera.sensorHeightMm / magnification;
  const mmPerPixelX = widthMm / camera.resolutionWidthPx;
  const mmPerPixelY = heightMm / camera.resolutionHeightPx;
  return {
    widthMm,
    heightMm,
    diagonalMm: Math.hypot(widthMm, heightMm),
    mmPerPixelX,
    mmPerPixelY,
    umPerPixelX: mmPerPixelX * 1000,
    umPerPixelY: mmPerPixelY * 1000,
    magnification,
  };
}

export function checkCoverage(fov: FovDimensions, target: TargetFov, allowRotate: boolean) {
  if (target.widthMm <= 0 || target.heightMm <= 0) throw new RangeError("目标宽高必须大于 0");
  const direct = fov.widthMm >= target.widthMm && fov.heightMm >= target.heightMm;
  if (direct) return { covered: true, rotated: false, usedTarget: target };
  const rotatedTarget = { widthMm: target.heightMm, heightMm: target.widthMm };
  const rotated = allowRotate && fov.widthMm >= rotatedTarget.widthMm && fov.heightMm >= rotatedTarget.heightMm;
  return { covered: rotated, rotated, usedTarget: rotated ? rotatedTarget : target };
}

export type MagnificationResolution = {
  /** 实际使用的倍率（工作点） */
  magnification: number;
  /** 该镜头是否有倍率可调区间 */
  adjustable: boolean;
  /** 倍率区间，固定倍率镜头为 null */
  range: MagnificationRange | null;
};

/**
 * 解析"要覆盖目标该用多少倍率"。
 *
 * 固定倍率镜头只有标称倍率一档，能否覆盖交给 checkCoverage 判断；
 * 可调倍率镜头取"刚好覆盖目标的最紧倍率"，并夹在 [min, max] 内。
 *
 * 注意：可调倍率镜头的这个倍率**只由相机 sensor 和目标尺寸决定，与镜头型号无关**。
 * 同一台相机下所有可调焦镜头会得到同一个倍率、同一组 FOV，看起来像"算错了"，
 * 所以界面必须把"工作倍率 / 倍率区间 / 标称倍率下的原生 FOV"一起显示出来，
 * 并且从推荐跳回组合计算时要把这个倍率带过去，否则两边数字对不上。
 */
export function resolveMagnification(
  camera: Camera,
  lens: Lens,
  target: TargetFov,
): MagnificationResolution | null {
  const range = magnificationRange(lens);
  if (!range) {
    return { magnification: effectiveMagnification(lens), adjustable: false, range: null };
  }
  // 恰好覆盖目标所需的最紧倍率（两轴取更严的一边）
  const tightestCovering = Math.min(camera.sensorWidthMm / target.widthMm, camera.sensorHeightMm / target.heightMm);
  if (tightestCovering < range.min) return null;
  return { magnification: Math.min(tightestCovering, range.max), adjustable: true, range };
}
