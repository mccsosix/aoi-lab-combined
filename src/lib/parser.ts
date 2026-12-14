import * as XLSX from 'xlsx';
import type { DataRecord, ParsedData, CaseStatus, ItemStatus, CaseGroup } from '../types';
import { toSimplified, escapeRegex } from './utils';

function parseSheet(ws: XLSX.WorkSheet): { headers: string[]; records: DataRecord[] } {
  const range = XLSX.utils.decode_range(ws['!ref'] || 'A1');
  const data: (string | number | null)[][] = [];

  for (let r = 0; r <= range.e.r; r++) {
    const row: (string | number | null)[] = [];
    for (let c = 0; c <= range.e.c; c++) {
      const cell = ws[XLSX.utils.encode_cell({ r, c })];
      if (cell) {
        row.push(cell.w !== undefined ? String(cell.w) : cell.v);
      } else {
        row.push(null);
      }
    }
    data.push(row);
  }

  const headerRow = data[0];
  const headers = headerRow.map((h) => (h ? toSimplified(String(h).trim()) : '')).filter((h) => h !== '');

  const colMap = new Map<number, string>();
  for (let c = 0; c < headerRow.length; c++) {
    const h = headerRow[c] ? toSimplified(String(headerRow[c]).trim()) : '';
    if (h) colMap.set(c, h);
  }

  const records: DataRecord[] = [];
  let id = 0;

  for (let r = 1; r < data.length; r++) {
    const row = data[r];
    const fields: Record<string, string | number> = {};
    const textParts: string[] = [];

    for (const [c, header] of colMap) {
      const val = row[c];
      if (val === null || val === undefined || val === '') continue;
      if (typeof val === 'number') {
        fields[header] = val;
        textParts.push(String(val));
      } else {
        const str = toSimplified(String(val).trim());
        if (!str) continue;
        fields[header] = str;
        textParts.push(str);
      }
    }

    if (Object.keys(fields).length === 0) continue;
    const raw = textParts.join(' ');
    records.push({ id: id++, data: fields, _searchText: raw.toLowerCase() });
  }

  return { headers, records };
}

// Tokens that appear in the 收货者 column but are locations, not people.
const RECEIVER_LOCATION_TOKENS = new Set([
  '宝科', '寶科', '鸿翼', '鴻翼', '收货', '收貨', '中心', '栋', '棟',
]);

// Extract candidate person names from a 收货者 cell, e.g.
// 「寶科A2棟收貨中心,陳俊麗/張琳馨(IDS3)」→ 陈俊丽、张琳馨.
function extractReceiverNames(receiverText: string): string[] {
  const names: string[] = [];
  const parts = receiverText.split(/[\/,，、;；]|---|\r?\n/);
  for (let part of parts) {
    let t = part.trim();
    if (!t) continue;
    // Strip a leading area/building prefix like 「A3」 or a trailing phone number.
    t = t.replace(/^A\d+/i, '').replace(/^[A-Za-z0-9-]+/, '');
    const m = t.match(/[㐀-鿿]{2,4}/);
    if (m && !RECEIVER_LOCATION_TOKENS.has(m[0])) names.push(m[0]);
  }
  return names;
}

function extractPeople(records: DataRecord[]): string[] {
  // Authoritative people: whoever appears in the 收货者 or 申请人 column.
  // These cells are structured (unlike the free-text 采购单原由), so a name here
  // is reliable even when the person never shows up in a case reason — e.g.
  // 张琳馨 only ever appears as a receiver.
  const authoritative = new Set<string>();
  for (const r of records) {
    const receiver = String(r.data['收货者'] ?? '');
    if (receiver) {
      for (const n of extractReceiverNames(receiver)) authoritative.add(n);
    }
    const applicant = String(r.data['申请人'] ?? '').trim();
    if (applicant) authoritative.add(applicant);
  }

  // Names found in 采购单原由 as slash-pairs, e.g. 「A3刘文武/陈俊丽…」.
  // The pattern also catches non-name pairs (手电筒/工作台), so a pair name is
  // only trusted when it pairs with an authoritative person.
  const pairCount = new Map<string, number>();
  const pairPartners = new Map<string, Set<string>>();
  for (const r of records) {
    const reason = String(r.data['采购单原由'] ?? '');
    if (!reason) continue;
    const pairPattern = /([一-鿿]{2,3})\/([一-鿿]{2,3})/g;
    let match;
    while ((match = pairPattern.exec(reason)) !== null) {
      const a = toSimplified(match[1]);
      const b = toSimplified(match[2]);
      pairCount.set(a, (pairCount.get(a) || 0) + 1);
      pairCount.set(b, (pairCount.get(b) || 0) + 1);
      if (!pairPartners.has(a)) pairPartners.set(a, new Set());
      if (!pairPartners.has(b)) pairPartners.set(b, new Set());
      pairPartners.get(a)!.add(b);
      pairPartners.get(b)!.add(a);
    }
  }

  const denyList = new Set([
    '裁切机', '生产日', '组装标', '型模修', '机设计', '离子风',
    '亚马逊', '消除器', '纤模块', '单元',
  ]);

  const freq = new Map<string, number>();
  const countHits = (name: string) => {
    let n = 0;
    for (const r of records) {
      if (String(r.data['采购单原由'] ?? '').includes(name)) n++;
      else if (String(r.data['收货者'] ?? '').includes(name)) n++;
      else if (String(r.data['申请人'] ?? '').includes(name)) n++;
    }
    return n;
  };

  for (const name of authoritative) freq.set(name, countHits(name));
  for (const [name] of pairCount) {
    if (denyList.has(name) || authoritative.has(name)) continue;
    const partners = pairPartners.get(name)!;
    const hasTrustedPartner = [...partners].some((p) => authoritative.has(p));
    if (!hasTrustedPartner) continue;
    let count = 0;
    for (const r of records) {
      if (String(r.data['采购单原由'] ?? '').includes(name)) count++;
    }
    if (count >= 2) freq.set(name, count);
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name]) => name);
}

const HALF_YEAR_MS = 1000 * 60 * 60 * 24 * 183;

/**
 * 「预计交期」列只写了月/日，没有年份。历史实现把年份硬编码成 2026，
 * 于是 2027-01-01 起所有交期都会被判成逾期（`date < today` 恒真）。
 *
 * 这里改为以"今天所在年"为准，并做一次跨年修正：如果按今年算出来的日期
 * 比今天早了半年以上，说明它更可能属于下一年（例如 1 月看到的 12 月交期）。
 */
function inferYearForMonthDay(month: number, day: number, today: Date): number {
  const year = today.getFullYear();
  const candidate = new Date(year, month - 1, day);
  return today.getTime() - candidate.getTime() > HALF_YEAR_MS ? year + 1 : year;
}

export function extractDate(text: string, today: Date = new Date()): Date | null {
  if (!text) return null;
  const mdChinese = text.match(/(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
  if (mdChinese) {
    const m = parseInt(mdChinese[1], 10);
    const d = parseInt(mdChinese[2], 10);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return new Date(inferYearForMonthDay(m, d, today), m - 1, d);
    }
  }
  const mdSlash = text.match(/(\d{1,2})\/(\d{1,2})/);
  if (mdSlash) {
    const m = parseInt(mdSlash[1], 10);
    const d = parseInt(mdSlash[2], 10);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return new Date(inferYearForMonthDay(m, d, today), m - 1, d);
    }
  }
  return null;
}

function isAccepted(record: DataRecord): boolean {
  return String(record.data['是否已验收'] ?? '') === 'Y';
}

function isCancelled(record: DataRecord): boolean {
  return String(record.data['是否已验收'] ?? '') === '取消';
}

function getStatus(record: DataRecord, today: Date): CaseStatus {
  if (isAccepted(record)) return 'arrived';
  if (isCancelled(record)) return 'cancelled';
  const dateText = String(record.data['预计交期'] ?? '');
  const date = extractDate(dateText);
  if (!date) return 'pending';
  return date < today ? 'overdue' : 'in_transit';
}

function getDaysRemaining(record: DataRecord, today: Date): number | null {
  const dateText = String(record.data['预计交期'] ?? '');
  const date = extractDate(dateText);
  if (!date) return null;
  return Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

const STATUS_PRIORITY: Record<CaseStatus, number> = {
  overdue: 0, in_transit: 1, pending: 2, arrived: 3, cancelled: 4,
};

const STATUS_LABELS: Record<CaseStatus, string> = {
  arrived: '已到', cancelled: '取消', pending: '待定',
  overdue: '逾期', in_transit: '在途',
};

const STATUS_CLASSES: Record<CaseStatus, string> = {
  arrived: 'status-arrived', cancelled: 'status-cancelled', pending: 'status-pending',
  overdue: 'status-overdue', in_transit: 'status-intransit',
};

function worstStatus(statuses: CaseStatus[]): CaseStatus {
  let worst: CaseStatus = 'cancelled';
  let worstPrio = 99;
  for (const s of statuses) {
    const p = STATUS_PRIORITY[s] ?? 99;
    if (p < worstPrio) { worstPrio = p; worst = s; }
  }
  return worst;
}

function extractCaseName(reason: string, personName: string, allPeople: string[]): string {
  let name = reason;
  // personName / allPeople 都来自 Excel 单元格。不转义时，含 `(` `[` `*` `\` 等
  // 正则元字符的人名会让 new RegExp 抛 SyntaxError，冒泡到调用方的 useMemo
  // 后直接白屏（React 渲染期没有错误边界）。历史数据恰好都是中文人名才没暴露。
  name = name.replace(new RegExp(escapeRegex(personName), 'g'), '');
  for (const p of allPeople) {
    if (p !== personName) name = name.replace(new RegExp(escapeRegex(p), 'g'), '');
  }
  name = name
    .replace(/^[A-Za-z0-9]+[-]?/, '')
    .replace(/[/／]+/g, '')
    .replace(/^[\s,，。．、]+/, '')
    .replace(/[\s,，。．、]+$/, '')
    .trim();
  return name || reason;
}

// When a case has no 采购单原由 (so no descriptive name), fall back to the
// distinct item names in that case, e.g. 「光源、工业用镜头」.
function buildCaseFallbackName(items: ItemStatus[]): string {
  const names = [
    ...new Set(
      items
        .map((i) => String(i.record.data['品名'] ?? '').trim())
        .filter(Boolean),
    ),
  ];
  if (names.length === 0) return '';
  const shown = names.slice(0, 3).join('、');
  return names.length > 3 ? shown + ' 等' : shown;
}

export function getPersonCasesGrouped(
  records: DataRecord[], personName: string, allPeople: string[], today: Date,
): CaseGroup[] {
  const caseMap = new Map<string, { items: ItemStatus[]; caseName: string; purchaseOrders: string[] }>();
  for (const r of records) {
    const reason = String(r.data['采购单原由'] ?? '');
    const receiver = String(r.data['收货者'] ?? '');
    const applicant = String(r.data['申请人'] ?? '');
    if (!reason.includes(personName) && !receiver.includes(personName) && !applicant.includes(personName)) continue;
    // 分组键优先用请购单号；该列为空时退回采购单号。这里必须用 `||`：
    // `??` 只在 null/undefined 时回退，空字符串会把请购单号为空的记录
    // 全并进同一个空案号里。
    const caseNumber = String(r.data['请购单号'] || r.data['采购单号'] || '未知');
    const purchaseOrder = String(r.data['采购单号'] ?? '').trim();
    const caseName = extractCaseName(reason, personName, allPeople);
    const status = getStatus(r, today);
    const daysRemaining = getDaysRemaining(r, today);
    const estimatedDate = String(r.data['预计交期'] ?? '');
    const item: ItemStatus = { record: r, status, daysRemaining, estimatedDate: estimatedDate || null };
    if (!caseMap.has(caseNumber)) caseMap.set(caseNumber, { items: [], caseName, purchaseOrders: [] });
    const bucket = caseMap.get(caseNumber)!;
    bucket.items.push(item);
    if (purchaseOrder && !bucket.purchaseOrders.includes(purchaseOrder)) {
      bucket.purchaseOrders.push(purchaseOrder);
    }
  }

  const groups: CaseGroup[] = [];
  for (const [caseNumber, { items, caseName, purchaseOrders }] of caseMap) {
    const name = caseName || buildCaseFallbackName(items);
    groups.push({
      caseNumber,
      caseName: name,
      items,
      worstStatus: worstStatus(items.map((i) => i.status)),
      totalItems: items.length,
      purchaseOrders,
    });
  }

  groups.sort((a, b) => {
    const pa = STATUS_PRIORITY[a.worstStatus] ?? 99;
    const pb = STATUS_PRIORITY[b.worstStatus] ?? 99;
    if (pa !== pb) return pa - pb;
    return b.totalItems - a.totalItems;
  });

  return groups;
}

const REQUIRED_COLUMNS = [
  { keys: ['请购单号', '采购单号'], label: '请购单号/采购单号' },
  { keys: ['采购单原由'], label: '采购单原由' },
  { keys: ['预计交期'], label: '预计交期' },
  { keys: ['是否已验收'], label: '是否已验收' },
  { keys: ['品名'], label: '品名' },
];

export function parseExcelFile(file: File): Promise<ParsedData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const arr = new Uint8Array(e.target!.result as ArrayBuffer);
        const workbook = XLSX.read(arr, { type: 'array' });
        const allRecords: DataRecord[] = [];
        const allHeaders: string[] = [];
        const errors: string[] = [];

        for (const name of workbook.SheetNames) {
          const ws = workbook.Sheets[name];
          const { headers, records } = parseSheet(ws);
          if (workbook.SheetNames.length > 1) {
            for (const r of records) {
              r.data['_来源Sheet'] = toSimplified(name);
              r._searchText += ' ' + toSimplified(name).toLowerCase();
            }
          }
          allHeaders.push(...headers);
          allRecords.push(...records);
        }

        const uniqueHeaders = [...new Set(allHeaders)];
        for (const col of REQUIRED_COLUMNS) {
          const found = col.keys.some((k) => uniqueHeaders.includes(k));
          if (!found) errors.push(`缺少必要列「${col.label}」`);
        }

        const people = extractPeople(allRecords);

        resolve({ headers: uniqueHeaders, records: allRecords, fileName: file.name, people, errors });
      } catch (err) { reject(err); }
    };
    reader.onerror = () => reject(new Error('文件读取失败'));
    reader.readAsArrayBuffer(file);
  });
}

export { STATUS_LABELS, STATUS_CLASSES, STATUS_PRIORITY, getStatus, getDaysRemaining };
