/**
 * 「预计交期」列的日期解析与到期判定（01 案子物件查询）。
 *
 * 独立成一个不依赖 xlsx 的纯函数文件，方便 scripts/verify-case-query-dates.mjs 直接打包测试。
 */

const DAY_MS = 1000 * 60 * 60 * 24;
const HALF_YEAR_MS = DAY_MS * 183;

/** 取当天 00:00（本地时区）。到期判定必须按「天」比，不能拿带时分秒的 now 去比。 */
export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** 构造日期并校验没有溢出（new Date(2026, 1, 30) 会静默滚到 3 月 2 日）。 */
function makeDate(year: number, month: number, day: number): Date | null {
  if (!(month >= 1 && month <= 12 && day >= 1 && day <= 31)) return null;
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

/**
 * 「预计交期」多数只写了月/日，没有年份。以"今天所在年"为准，并做一次跨年修正：
 * 按今年算出来的日期比今天早了半年以上，说明它更可能属于下一年（例如 1 月看到的 12 月交期）。
 */
function inferYearForMonthDay(month: number, day: number, today: Date): number {
  const year = today.getFullYear();
  const candidate = new Date(year, month - 1, day);
  return startOfDay(today).getTime() - candidate.getTime() > HALF_YEAR_MS ? year + 1 : year;
}

/**
 * 支持的写法（按优先级）：
 *   1. 带年份：2026/12/5、2026-12-05、2026.12.5、2026年12月5日 —— 直接用写明的年份
 *   2. 中文月日：12月5日
 *   3. 斜杠月日：12/5（也覆盖 Excel 美式显示 12/5/26 的前半段）
 * 早期实现只认 2、3 两种：Excel 里真正的日期单元格（显示成 2026/12/5）会被
 * `(\d{1,2})\/(\d{1,2})` 先匹配到 "26/12"，月份非法 → 返回 null → 整行被判成「待定」。
 */
export function extractDate(text: string, today: Date = new Date()): Date | null {
  if (!text) return null;

  const full = text.match(/(\d{4})\s*[/\-.年]\s*(\d{1,2})\s*[/\-.月]\s*(\d{1,2})/);
  if (full) {
    const date = makeDate(parseInt(full[1], 10), parseInt(full[2], 10), parseInt(full[3], 10));
    if (date) return date;
  }

  const mdChinese = text.match(/(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
  if (mdChinese) {
    const m = parseInt(mdChinese[1], 10);
    const d = parseInt(mdChinese[2], 10);
    const date = makeDate(inferYearForMonthDay(m, d, today), m, d);
    if (date) return date;
  }

  // (?<!\d) 避免从 "2026/12" 这类带年份的串中间截出 "26/12"
  const mdSlash = text.match(/(?<!\d)(\d{1,2})\/(\d{1,2})(?!\d)/);
  if (mdSlash) {
    const m = parseInt(mdSlash[1], 10);
    const d = parseInt(mdSlash[2], 10);
    const date = makeDate(inferYearForMonthDay(m, d, today), m, d);
    if (date) return date;
  }
  return null;
}

/**
 * 距交期还有几天（今天到期 = 0，昨天到期 = -1）。
 * 按"天"取整：today 带着当前时分秒时，旧实现用 ceil((date - now)/day) 会把今天到期算成 0、
 * 却同时用 `date < now` 把它判成逾期 —— 页面上出现「逾期 · 剩 0 天」的自相矛盾。
 */
export function daysUntil(date: Date, today: Date): number {
  return Math.round((startOfDay(date).getTime() - startOfDay(today).getTime()) / DAY_MS);
}

/** 交期早于今天（不含今天）才算逾期。 */
export function isOverdue(date: Date, today: Date): boolean {
  return daysUntil(date, today) < 0;
}
