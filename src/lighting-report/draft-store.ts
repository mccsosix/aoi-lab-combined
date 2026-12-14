/**
 * 06 打光报告生成器 —— 草稿自动保存（IndexedDB）。
 *
 * 为什么需要：工作台返回首页时整个工具组件会被卸载，封面 / 工站 / 上传的图片 / 红圈全部清空，
 * 一不小心点了「返回」或刷新页面，半小时的填写就没了。
 *
 * 为什么用 IndexedDB 而不是 localStorage：图片以 dataURL 存在状态里，几张图就会超过
 * localStorage 约 5 MB 的上限；IndexedDB 能直接存结构化对象，且离线版（file://）在 Chromium 下同样可用。
 *
 * 只存一份「当前草稿」。所有读写失败都吞掉并返回 null / false —— 草稿是锦上添花，
 * 不能因为浏览器禁用了存储就让生成器本身打不开。
 */
import type { ConclusionSpec, RequirementSpec, StationSpec } from "./domain/types";

export type ReportDraft = {
  version: 1;
  savedAt: string;
  templateId: string;
  projectTitle: string;
  reportTitle: string;
  requirement: RequirementSpec;
  stations: StationSpec[];
  conclusion: ConclusionSpec;
};

const DB_NAME = "aoi-lab-lighting-report";
const STORE = "drafts";
const KEY = "current";

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB 不可用"));
        return;
      }
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("无法打开草稿库"));
    }).catch((err) => {
      dbPromise = null; // 允许下次重试
      throw err;
    });
  }
  return dbPromise;
}

function run<T>(mode: IDBTransactionMode, op: (store: IDBObjectStore) => IDBRequest<T>): Promise<T | undefined> {
  return openDb().then(
    (db) =>
      new Promise<T | undefined>((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const request = op(tx.objectStore(STORE));
        tx.oncomplete = () => resolve(request.result);
        tx.onerror = () => reject(tx.error ?? new Error("草稿读写失败"));
        tx.onabort = () => reject(tx.error ?? new Error("草稿读写被中止"));
      }),
  );
}

function isDraft(value: unknown): value is ReportDraft {
  if (!value || typeof value !== "object") return false;
  const d = value as Partial<ReportDraft>;
  return (
    d.version === 1 &&
    typeof d.templateId === "string" &&
    typeof d.projectTitle === "string" &&
    typeof d.reportTitle === "string" &&
    Array.isArray(d.stations) &&
    !!d.requirement &&
    Array.isArray(d.requirement.lines) &&
    !!d.conclusion
  );
}

export async function loadDraft(): Promise<ReportDraft | null> {
  try {
    const value = await run<unknown>("readonly", (store) => store.get(KEY));
    return isDraft(value) ? value : null;
  } catch {
    return null;
  }
}

export async function saveDraft(draft: ReportDraft): Promise<boolean> {
  try {
    await run("readwrite", (store) => store.put(draft, KEY));
    return true;
  } catch {
    return false;
  }
}

export async function clearDraft(): Promise<void> {
  try {
    await run("readwrite", (store) => store.delete(KEY));
  } catch {
    /* 忽略：清不掉也只是下次多弹一次恢复提示 */
  }
}

/** 「2026-12-12 15:49」这种给人看的时间 */
export function formatDraftTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
