/**
 * 06 打光报告生成器 —— 工站环境小图（【2.硬體設定】页右侧示意图）的组件编辑器
 *
 * 用户 2026-10-22 定的口径：**组件式自搭** —— 工具给一盘子组件，用户自己摆。
 * 源报告那张固定光路图不再原样带进每一份产物（那是上一个案子的图，会误导人），
 * 改成「默认播种一份可改的版式」：与影像页「默认自动摆放 + 拖拽微调」同一条口径，
 * 用户在其上增删拖改，点「恢复默认版式」随时回到 `seedStationDiagram()`。
 *
 * 界面分三块，各管一件事（与 ImagePageEditor 同构）：
 *   · 组件盘 + 恢复/清空  —— 只管操作；
 *   · 页面画布（4:3，与 pptx 同比例）—— 只管空间：拖动、缩放、选组件；
 *   · 属性面板 + 组件清单 —— 改文字/颜色/口径、以及一条不依赖拖拽的键盘路径。
 *
 * 坐标一律用 pt（720×540 页面），画布上按当前缩放换算成 px 显示 ——
 * 「界面里看到的」与「写进 pptx 的」是同一个数，不存在两套换算。
 * 拖拽允许把组件拖出一部分（不硬拉回页内），出界由 domain 的
 * `stationNodeOutsidePage` 在生成期告警 —— 与影像页手拖出界同一条判据。
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { SLIDE_H_PT, SLIDE_W_PT, stationNodeOutsidePage } from "./domain/canvas";
import { emptyStationNode, emptyUploadedImage, seedStationDiagram } from "./domain/spec";
import type { Box, DimMarkKey, StationDiagram, StationNode, StationNodeKind } from "./domain/types";
import { prepareImageFiles } from "./image-io";

const KIND_LABELS: Record<StationNodeKind, string> = {
  rect: "矩形",
  ellipse: "椭圆",
  line: "直线",
  text: "文本",
  dim: "尺寸标注",
  image: "图片",
};

/** 4 个标注口径的说明（值来自工站 marks；228 = 镜头工作距离，选镜头时自动带入） */
const DIM_MARKS: Array<{ key: DimMarkKey; label: string }> = [
  { key: "mark228", label: "228（工作距离）" },
  { key: "mark100", label: "100" },
  { key: "mark80", label: "80" },
  { key: "mark30_100", label: "30-100" },
];

const PALETTE: StationNodeKind[] = ["rect", "ellipse", "line", "text", "dim", "image"];

const hex6 = (v: string | undefined, fallback: string): string =>
  v && /^[0-9A-Fa-f]{6}$/.test(v) ? `#${v.toUpperCase()}` : fallback;

/** 画布像素宽度 → pt 比例。ResizeObserver 没有的老内核退回 window.resize */
function useCanvasScale(ref: React.RefObject<HTMLDivElement | null>): number {
  const [scale, setScale] = useState(0.5);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / SLIDE_W_PT);
    };
    measure();
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [ref]);
  return scale;
}

/** 拖拽状态放 ref（不放 state）：拖动中每帧都要读，用 state 会掉帧 */
type Drag =
  | { kind: "move"; id: string; grabX: number; grabY: number }
  | { kind: "resize"; id: string }
  | { kind: "end-a"; id: string }
  | { kind: "end-b"; id: string }
  | null;

export default function StationDiagramEditor({
  diagram,
  marks,
  onChange,
}: {
  diagram: StationDiagram;
  marks: Record<DimMarkKey, string | number>;
  onChange: (next: StationDiagram) => void;
}) {
  const nodes = useMemo(() => diagram.nodes ?? [], [diagram]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [addMark, setAddMark] = useState<DimMarkKey>("mark228");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<Drag>(null);
  const scale = useCanvasScale(canvasRef);

  const latest = useRef({ nodes, onChange });
  latest.current = { nodes, onChange };

  const selected = nodes.find((n) => n.id === selectedId) ?? null;
  const outsideCount = nodes.filter((n) => stationNodeOutsidePage(n)).length;

  const patchNode = useCallback((id: string, patch: Partial<StationNode>) => {
    latest.current.onChange({ nodes: latest.current.nodes.map((n) => (n.id === id ? { ...n, ...patch } : n)) });
  }, []);

  const toPagePt = useCallback((clientX: number, clientY: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return { x: 0, y: 0 };
    return {
      x: ((clientX - rect.left) / rect.width) * SLIDE_W_PT,
      y: ((clientY - rect.top) / rect.height) * SLIDE_H_PT,
    };
  }, []);

  /* 拖动/缩放的 window 监听只注册一次，读的都是 ref 里的最新值 */
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const p = toPagePt(e.clientX, e.clientY);
      const node = latest.current.nodes.find((n) => n.id === d.id);
      if (!node) return;

      if (d.kind === "move" && node.box) {
        // 允许拖出一部分（出界由生成期告警），但不许整块丢出可视区外
        const xPt = Math.round(
          Math.min(Math.max(p.x - d.grabX, -node.box.wPt / 2), SLIDE_W_PT - node.box.wPt / 2),
        );
        const yPt = Math.round(
          Math.min(Math.max(p.y - d.grabY, -node.box.hPt / 2), SLIDE_H_PT - node.box.hPt / 2),
        );
        patchNode(d.id, { box: { ...node.box, xPt, yPt } });
        return;
      }
      if (d.kind === "resize" && node.box) {
        const wPt = Math.max(8, Math.round(p.x - node.box.xPt));
        const hPt = Math.max(8, Math.round(p.y - node.box.yPt));
        patchNode(d.id, { box: { ...node.box, wPt, hPt } });
        return;
      }
      if (d.kind === "end-a" && node.a) {
        patchNode(d.id, { a: { x: Math.round(p.x), y: Math.round(p.y) } });
        return;
      }
      if (d.kind === "end-b" && node.b) {
        patchNode(d.id, { b: { x: Math.round(p.x), y: Math.round(p.y) } });
      }
    };
    const up = () => {
      dragRef.current = null;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [patchNode, toPagePt]);

  const addNode = (kind: StationNodeKind) => {
    const node = kind === "dim" ? emptyStationNode(kind, addMark) : emptyStationNode(kind);
    latest.current.onChange({ nodes: [...latest.current.nodes, node] });
    setSelectedId(node.id);
  };

  /** 图片组件：与影像页同一套路（image-io 降采样 → emptyUploadedImage） */
  const addImageNode = async (files: File[]) => {
    if (!files.length) return;
    setBusy(true);
    setError(null);
    try {
      const { prepared, errors } = await prepareImageFiles(files);
      setError(errors.length ? errors.join("；") : null);
      const first = prepared[0];
      if (first) {
        const node: StationNode = { ...emptyStationNode("image"), image: emptyUploadedImage(first) };
        latest.current.onChange({ nodes: [...latest.current.nodes, node] });
        setSelectedId(node.id);
      }
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const removeNode = (id: string) => {
    latest.current.onChange({ nodes: latest.current.nodes.filter((n) => n.id !== id) });
    setSelectedId((cur) => (cur === id ? null : cur));
  };

  /** 层序就是数组序（后画的压上面）—— 与 spTree 的写入顺序一致 */
  const moveLayer = (id: string, delta: number) => {
    const list = [...latest.current.nodes];
    const i = list.findIndex((n) => n.id === id);
    const to = i + delta;
    if (i < 0 || to < 0 || to >= list.length) return;
    [list[i], list[to]] = [list[to], list[i]];
    latest.current.onChange({ nodes: list });
  };

  const nodeBox = (n: StationNode): Box | null =>
    n.kind === "line"
      ? n.a && n.b
        ? {
            xPt: Math.min(n.a.x, n.b.x),
            yPt: Math.min(n.a.y, n.b.y),
            wPt: Math.abs(n.b.x - n.a.x),
            hPt: Math.abs(n.b.y - n.a.y),
          }
        : null
      : (n.box ?? null);

  const nodeSummary = (n: StationNode): string => {
    if (n.kind === "line" && n.a && n.b) {
      return `(${Math.round(n.a.x)},${Math.round(n.a.y)}) → (${Math.round(n.b.x)},${Math.round(n.b.y)})${n.arrow ? " · 箭头" : ""}`;
    }
    if (n.kind === "dim") return `${DIM_MARKS.find((m) => m.key === n.mark)?.label ?? n.mark ?? "未绑定"} → ${String(marks[n.mark ?? "mark228"] ?? "")}`;
    if (n.kind === "image") return n.image ? `${n.image.name} · ${n.image.pxW}×${n.image.pxH}px` : "还没选图";
    if (n.kind === "text" || n.kind === "rect") return n.text ? `「${n.text}」` : "（无文字）";
    const b = n.box;
    return b ? `${Math.round(b.wPt)}×${Math.round(b.hPt)}pt` : "";
  };

  return (
    <div className="lr-sd">
      {/* ── 组件盘 ── */}
      <div className="lr-sd-palette">
        <span className="lr-sd-palette-label">组件盘</span>
        {PALETTE.map((kind) =>
          kind === "image" ? (
            <button
              key={kind}
              type="button"
              disabled={busy}
              onClick={() => fileRef.current?.click()}
              title="上传一张图片当组件（与影像页同一套降采样）"
            >
              ＋ 图片
            </button>
          ) : kind === "dim" ? (
            <span key={kind} className="lr-sd-dim-add">
              <button type="button" onClick={() => addNode("dim")}>
                ＋ 尺寸标注
              </button>
              <select
                aria-label="新尺寸标注绑定的口径"
                value={addMark}
                onChange={(e) => setAddMark(e.target.value as DimMarkKey)}
              >
                {DIM_MARKS.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label}
                  </option>
                ))}
              </select>
            </span>
          ) : (
            <button key={kind} type="button" onClick={() => addNode(kind)} title={`加一个${KIND_LABELS[kind]}组件`}>
              ＋ {KIND_LABELS[kind]}
            </button>
          ),
        )}
        <span className="lr-sd-palette-right">
          <button type="button" className="lr-ghost" onClick={() => onChange({ nodes: seedStationDiagram().nodes })} title="回到源报告光路的几何重建版式">
            恢复默认版式
          </button>
          <button
            type="button"
            className="lr-ghost"
            disabled={!nodes.length}
            onClick={() => {
              onChange({ nodes: [] });
              setSelectedId(null);
            }}
          >
            清空
          </button>
        </span>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => {
            void addImageNode(Array.from(e.target.files ?? []));
          }}
        />
      </div>

      {/* ── 页面画布（与 pptx 同比例） ── */}
      <div className="lr-canvas lr-sd-canvas" ref={canvasRef} onPointerDown={() => setSelectedId(null)}>
        {/* 左侧文字区提示：小图落在右侧，别压了规格与需求推导 */}
        <div className="lr-sd-textzone" style={{ left: 40 * scale, top: 90 * scale, width: 420 * scale, height: 360 * scale }}>
          文字区
        </div>

        {/* 直线层：整张画布一个 SVG，hit 区用透明粗线（细线抓不住） */}
        <svg className="lr-sd-lines" viewBox={`0 0 ${SLIDE_W_PT} ${SLIDE_H_PT}`} aria-hidden="true">
          {nodes.map((n) =>
            n.kind === "line" && n.a && n.b ? (
              <g key={n.id} className={n.id === selectedId ? "is-on" : ""}>
                <line
                  x1={n.a.x}
                  y1={n.a.y}
                  x2={n.b.x}
                  y2={n.b.y}
                  stroke="transparent"
                  strokeWidth={10}
                  style={{ pointerEvents: "stroke", cursor: "move" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setSelectedId(n.id);
                    const p = toPagePt(e.clientX, e.clientY);
                    dragRef.current = { kind: "move", id: n.id, grabX: p.x - Math.min(n.a!.x, n.b!.x), grabY: p.y - Math.min(n.a!.y, n.b!.y) };
                  }}
                />
                <line
                  x1={n.a.x}
                  y1={n.a.y}
                  x2={n.b.x}
                  y2={n.b.y}
                  stroke={n.lineColor && /^[0-9A-Fa-f]{6}$/.test(n.lineColor) ? `#${n.lineColor.toUpperCase()}` : "#FF0000"}
                  strokeWidth={1.5}
                  markerEnd={n.arrow ? "url(#lr-sd-arrow)" : undefined}
                  style={{ pointerEvents: "none" }}
                />
                {n.id === selectedId && (
                  <>
                    <circle
                      cx={n.a.x}
                      cy={n.a.y}
                      r={7}
                      style={{ pointerEvents: "all", cursor: "move" }}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        dragRef.current = { kind: "end-a", id: n.id };
                      }}
                    />
                    <circle
                      cx={n.b.x}
                      cy={n.b.y}
                      r={7}
                      style={{ pointerEvents: "all", cursor: "move" }}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        dragRef.current = { kind: "end-b", id: n.id };
                      }}
                    />
                  </>
                )}
              </g>
            ) : null,
          )}
          <defs>
            <marker id="lr-sd-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="#FF0000" />
            </marker>
          </defs>
        </svg>

        {/* 矩形类组件 */}
        {nodes.map((n) => {
          if (n.kind === "line") return null;
          const b = nodeBox(n);
          if (!b) return null;
          const on = n.id === selectedId;
          const style: React.CSSProperties = {
            left: b.xPt * scale,
            top: b.yPt * scale,
            width: b.wPt * scale,
            height: b.hPt * scale,
          };
          if (n.kind === "image") {
            return (
              <div
                key={n.id}
                className={`lr-sd-node lr-sd-img ${on ? "is-on" : ""}`}
                style={style}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setSelectedId(n.id);
                  const p = toPagePt(e.clientX, e.clientY);
                  dragRef.current = { kind: "move", id: n.id, grabX: p.x - b.xPt, grabY: p.y - b.yPt };
                }}
              >
                {n.image ? <img src={n.image.dataUrl} alt={n.image.name} draggable={false} /> : <span>还没选图</span>}
                {on && (
                  <span
                    className="lr-sd-handle"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      dragRef.current = { kind: "resize", id: n.id };
                    }}
                  />
                )}
              </div>
            );
          }
          const common = {
            className: `lr-sd-node lr-sd-${n.kind} ${on ? "is-on" : ""}`,
            style: {
              ...style,
              ...(n.kind === "rect" || n.kind === "ellipse"
                ? { background: hex6(n.fill, "#D9D9D9"), borderColor: hex6(n.lineColor, "#7F7F7F") }
                : {}),
              ...(n.kind === "text" || n.kind === "dim"
                ? { color: hex6(n.color, n.kind === "dim" ? "#00B0F0" : "#000000"), fontSize: `${(n.fontSizePt ?? 12) * scale}px` }
                : {}),
              ...(n.kind === "rect" && n.text ? { fontSize: `${(n.fontSizePt ?? 12) * scale}px` } : {}),
            },
            onPointerDown: (e: React.PointerEvent) => {
              e.stopPropagation();
              setSelectedId(n.id);
              const p = toPagePt(e.clientX, e.clientY);
              dragRef.current = { kind: "move", id: n.id, grabX: p.x - b.xPt, grabY: p.y - b.yPt };
            },
          };
          if (n.kind === "rect" || n.kind === "ellipse") {
            return (
              <div key={n.id} {...common}>
                {n.text ? <span className="lr-sd-rect-text">{n.text}</span> : null}
                {on && (
                  <span
                    className="lr-sd-handle"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      dragRef.current = { kind: "resize", id: n.id };
                    }}
                  />
                )}
              </div>
            );
          }
          return (
            <div key={n.id} {...common}>
              {n.kind === "dim" ? String(marks[n.mark ?? "mark228"] ?? "") : (n.text ?? "")}
              {on && (
                <span
                  className="lr-sd-handle"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    dragRef.current = { kind: "resize", id: n.id };
                  }}
                />
              )}
            </div>
          );
        })}

        {nodes.length === 0 && (
          <p className="lr-canvas-empty">
            还没有组件。
            <br />
            从上面的组件盘加几个；或点「恢复默认版式」拿一份源报告的几何重建来改。
          </p>
        )}
      </div>

      {outsideCount > 0 && (
        <p className="lr-alert lr-alert-warn">
          有 {outsideCount} 个组件在页面外，导出后会被裁掉 —— 拖回页内，或删掉。
        </p>
      )}

      {/* ── 属性面板 ── */}
      {selected && (
        <div className="lr-sd-prop">
          <div className="lr-sd-prop-head">
            <b>{KIND_LABELS[selected.kind]}</b>
            <span>{nodeSummary(selected)}</span>
          </div>
          <div className="lr-sd-prop-grid">
            {(selected.kind === "text" || selected.kind === "rect") && (
              <label className="lr-field">
                <span className="lr-field-label">文字</span>
                <input
                  value={selected.text ?? ""}
                  onChange={(e) => patchNode(selected.id, { text: e.target.value })}
                  placeholder={selected.kind === "rect" ? "矩形里的居中文字（可留空）" : "文本内容"}
                />
              </label>
            )}
            {selected.kind === "dim" && (
              <label className="lr-field">
                <span className="lr-field-label">绑定口径（值实时取工站标注）</span>
                <select value={selected.mark ?? "mark228"} onChange={(e) => patchNode(selected.id, { mark: e.target.value as DimMarkKey })}>
                  {DIM_MARKS.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {(selected.kind === "rect" || selected.kind === "ellipse") && (
              <>
                <label className="lr-field lr-field-color">
                  <span className="lr-field-label">填充</span>
                  <input type="color" value={hex6(selected.fill, "#D9D9D9")} onChange={(e) => patchNode(selected.id, { fill: e.target.value.slice(1).toUpperCase() })} />
                </label>
                <label className="lr-field lr-field-color">
                  <span className="lr-field-label">描边</span>
                  <input
                    type="color"
                    value={hex6(selected.lineColor, "#7F7F7F")}
                    onChange={(e) => patchNode(selected.id, { lineColor: e.target.value.slice(1).toUpperCase() })}
                  />
                </label>
              </>
            )}
            {(selected.kind === "text" || selected.kind === "dim") && (
              <>
                <label className="lr-field lr-field-color">
                  <span className="lr-field-label">字色</span>
                  <input
                    type="color"
                    value={hex6(selected.color, selected.kind === "dim" ? "#00B0F0" : "#000000")}
                    onChange={(e) => patchNode(selected.id, { color: e.target.value.slice(1).toUpperCase() })}
                  />
                </label>
                <label className="lr-field">
                  <span className="lr-field-label">字号（pt）</span>
                  <input
                    type="number"
                    min={6}
                    max={72}
                    value={String(selected.fontSizePt ?? 12)}
                    onChange={(e) => patchNode(selected.id, { fontSizePt: Math.max(6, Math.min(72, Number(e.target.value) || 12)) })}
                  />
                </label>
              </>
            )}
            {selected.kind === "line" && (
              <>
                <label className="lr-field lr-field-color">
                  <span className="lr-field-label">颜色</span>
                  <input
                    type="color"
                    value={hex6(selected.lineColor, "#FF0000")}
                    onChange={(e) => patchNode(selected.id, { lineColor: e.target.value.slice(1).toUpperCase() })}
                  />
                </label>
                <label className="lr-field lr-field-check">
                  <span className="lr-field-label">B 端箭头</span>
                  <input type="checkbox" checked={Boolean(selected.arrow)} onChange={(e) => patchNode(selected.id, { arrow: e.target.checked })} />
                </label>
              </>
            )}
            {selected.kind === "image" && (
              <div className="lr-sd-prop-image">
                {selected.image ? (
                  <>
                    <img src={selected.image.dataUrl} alt={selected.image.name} />
                    <span>
                      {selected.image.name} · {selected.image.pxW}×{selected.image.pxH}px
                    </span>
                  </>
                ) : (
                  <span>还没选图</span>
                )}
              </div>
            )}
          </div>
          <div className="lr-sd-prop-tools">
            <button type="button" className="lr-ghost" onClick={() => moveLayer(selected.id, -1)}>
              下移一层
            </button>
            <button type="button" className="lr-ghost" onClick={() => moveLayer(selected.id, 1)}>
              上移一层
            </button>
            <button type="button" className="lr-danger" onClick={() => removeNode(selected.id)}>
              删除组件
            </button>
          </div>
        </div>
      )}

      {/* ── 组件清单：不依赖拖拽的键盘路径（画布上的小按钮必然小于 44×44） ── */}
      {nodes.length > 0 && (
        <ul className="lr-sd-list">
          {nodes.map((n, i) => (
            <li key={n.id} className={n.id === selectedId ? "is-on" : ""}>
              <span className="lr-sd-list-no">{i + 1}</span>
              <span className="lr-sd-list-kind">{KIND_LABELS[n.kind]}</span>
              <span className="lr-sd-list-sum">{nodeSummary(n)}</span>
              <div className="lr-sd-list-tools">
                <button type="button" onClick={() => setSelectedId(n.id)}>
                  选中
                </button>
                <button type="button" className="lr-danger" onClick={() => removeNode(n.id)}>
                  删除
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p className="lr-alert lr-alert-error" role="alert">
          {error}
        </p>
      )}
      <p className="lr-images-note">
        画布与产物同比例（720×540pt）。拖动移动、右下角小方块缩放、直线拖两端点；出界的组件生成时会告警。
        尺寸标注的文字实时取工站的「标注口径」，不用在这里打字。
      </p>
    </div>
  );
}
