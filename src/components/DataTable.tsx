import { useState } from 'react';
import { EditableCell } from './EditableCell';
import { ColumnEditor } from './ColumnEditor';
import { getColumnConfig } from '../config/columnConfig';
import type { ValidationState } from '../types';

interface DataTableProps {
  headers: string[];
  rows: Record<string, string>[];
  validation: ValidationState;
  onCellChange: (rowIndex: number, column: string, value: string) => void;
  onDeleteRow: (rowIndex: number) => void;
  onColumnUpdate: (column: string, value: string) => void;
}

export function DataTable({
  headers,
  rows,
  validation,
  onCellChange,
  onDeleteRow,
  onColumnUpdate,
}: DataTableProps) {
  const [editingColumn, setEditingColumn] = useState<string | null>(null);

  if (headers.length === 0) {
    return null;
  }

  const handleHeaderClick = (header: string) => {
    setEditingColumn(header);
  };

  const handleColumnApply = (value: string) => {
    if (editingColumn) {
      onColumnUpdate(editingColumn, value);
    }
  };

  const getColumnValues = (column: string): string[] => {
    return rows.map(row => row[column] || '');
  };

  return (
    <>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th className="row-number">#</th>
              {headers.map(header => {
                const config = getColumnConfig(header);
                const isClickable = true;
                return (
                  <th
                    key={header}
                    className={isClickable ? 'clickable-header' : ''}
                    onClick={() => handleHeaderClick(header)}
                    title={`Click to edit all "${header}" cells`}
                  >
                    <span className="header-text">{header}</span>
                    {config.type === 'select' && (
                      <span className="header-badge">dropdown</span>
                    )}
                  </th>
                );
              })}
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="row-number">{rowIndex + 1}</td>
                {headers.map(header => {
                  const config = getColumnConfig(header);
                  const cellValidation = validation[rowIndex]?.[header] || {
                    hasError: false,
                    message: null,
                  };
                  return (
                    <EditableCell
                      key={`${rowIndex}-${header}`}
                      value={row[header] || ''}
                      columnName={header}
                      config={config}
                      validation={cellValidation}
                      onChange={value => onCellChange(rowIndex, header, value)}
                    />
                  );
                })}
                <td className="actions-col">
                  <button
                    className="btn-delete"
                    onClick={() => onDeleteRow(rowIndex)}
                    title="Delete row"
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingColumn && (
        <ColumnEditor
          columnName={editingColumn}
          config={getColumnConfig(editingColumn)}
          currentValues={getColumnValues(editingColumn)}
          onApply={handleColumnApply}
          onClose={() => setEditingColumn(null)}
        />
      )}
    </>
  );
}
