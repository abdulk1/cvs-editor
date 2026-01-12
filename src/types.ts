export interface CellValidation {
  hasError: boolean;
  message: string | null;
}

export interface ColumnConfig {
  type: 'text' | 'select';
  allowedValues?: string[];
  required?: boolean;
  validator?: (value: string, row: Record<string, string>) => string | null;
}

export type ColumnConfigMap = Record<string, ColumnConfig>;

export interface CsvData {
  headers: string[];
  rows: Record<string, string>[];
}

export type ValidationState = Record<number, Record<string, CellValidation>>;
