export interface DataRecord {
  id: number;
  data: Record<string, string | number>;
  _searchText: string;
}

export interface ParsedData {
  headers: string[];
  records: DataRecord[];
  fileName: string;
  people: string[];
  errors: string[];
}

export type CaseStatus = 'arrived' | 'in_transit' | 'overdue' | 'pending' | 'cancelled';

export interface ItemStatus {
  record: DataRecord;
  status: CaseStatus;
  daysRemaining: number | null;
  estimatedDate: string | null;
}

export interface CaseGroup {
  caseNumber: string;
  caseName: string;
  items: ItemStatus[];
  worstStatus: CaseStatus;
  totalItems: number;
  /** 该案子下出现过的采购单号（去重、按行序），一个请购单可能拆成多张采购单。 */
  purchaseOrders: string[];
}

export interface MeasurementProject {
  name: string;
  pointCount: number;
  color: string;
  tolerance: number;
}

export type ToolId = 'case-query' | 'sheet-generator' | 'fov' | 'repeatability' | 'correlation' | 'lighting-report' | null;
