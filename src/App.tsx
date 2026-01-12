import { useState, useCallback, useMemo } from 'react';
import { FileUpload } from './components/FileUpload';
import { DataTable } from './components/DataTable';
import { Controls } from './components/Controls';
import { parseCSV } from './utils/csvParser';
import { exportToCSV, downloadCSV } from './utils/csvExporter';
import { validateCell, validateAllRows } from './config/columnConfig';
import type { ValidationState } from './types';
import './App.css';

function App() {
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [validation, setValidation] = useState<ValidationState>({});
  const [originalContent, setOriginalContent] = useState<string>('');

  const handleFileLoad = useCallback((content: string) => {
    setOriginalContent(content);
    const parsed = parseCSV(content);
    setHeaders(parsed.headers);
    setRows(parsed.rows);
    const initialValidation = validateAllRows(parsed.headers, parsed.rows);
    setValidation(initialValidation);
  }, []);

  const handleCellChange = useCallback(
    (rowIndex: number, column: string, value: string) => {
      setRows(prevRows => {
        const newRows = [...prevRows];
        newRows[rowIndex] = { ...newRows[rowIndex], [column]: value };

        // Update validation for this cell
        setValidation(prevValidation => {
          const cellValidation = validateCell(column, value, newRows[rowIndex]);
          return {
            ...prevValidation,
            [rowIndex]: {
              ...prevValidation[rowIndex],
              [column]: cellValidation,
            },
          };
        });

        return newRows;
      });
    },
    []
  );

  const handleValidateAll = useCallback(() => {
    const newValidation = validateAllRows(headers, rows);
    setValidation(newValidation);
  }, [headers, rows]);

  const handleDownload = useCallback(() => {
    const csvContent = exportToCSV(headers, rows);
    downloadCSV(csvContent, 'edited-data.csv');
  }, [headers, rows]);

  const handleReset = useCallback(() => {
    if (originalContent) {
      const parsed = parseCSV(originalContent);
      setHeaders(parsed.headers);
      setRows(parsed.rows);
      const initialValidation = validateAllRows(parsed.headers, parsed.rows);
      setValidation(initialValidation);
    } else {
      setHeaders([]);
      setRows([]);
      setValidation({});
    }
  }, [originalContent]);

  const handleAddRow = useCallback(() => {
    const newRow: Record<string, string> = {};
    headers.forEach(header => {
      newRow[header] = '';
    });
    setRows(prevRows => {
      const newRows = [...prevRows, newRow];
      const newRowIndex = newRows.length - 1;
      setValidation(prevValidation => ({
        ...prevValidation,
        [newRowIndex]: validateAllRows(headers, [newRow])[0],
      }));
      return newRows;
    });
  }, [headers]);

  const handleDeleteRow = useCallback((rowIndex: number) => {
    setRows(prevRows => {
      const newRows = prevRows.filter((_, idx) => idx !== rowIndex);
      // Rebuild validation indices
      setValidation(() => validateAllRows(headers, newRows));
      return newRows;
    });
  }, [headers]);

  const handleColumnUpdate = useCallback((column: string, value: string) => {
    setRows(prevRows => {
      const newRows = prevRows.map(row => ({
        ...row,
        [column]: value,
      }));
      // Revalidate all rows for this column
      setValidation(() => validateAllRows(headers, newRows));
      return newRows;
    });
  }, [headers]);

  const invalidCount = useMemo(() => {
    let count = 0;
    Object.values(validation).forEach(rowValidation => {
      Object.values(rowValidation).forEach(cell => {
        if (cell.hasError) count++;
      });
    });
    return count;
  }, [validation]);

  const hasData = headers.length > 0;

  return (
    <div className="app">
      <header className="app-header">
        <h1>CSV Editor POC</h1>
        <p>Upload, edit, validate, and export CSV files</p>
      </header>

      <main className="app-main">
        {!hasData ? (
          <FileUpload onFileLoad={handleFileLoad} />
        ) : (
          <>
            <Controls
              invalidCount={invalidCount}
              rowCount={rows.length}
              onValidate={handleValidateAll}
              onDownload={handleDownload}
              onReset={handleReset}
              onAddRow={handleAddRow}
            />
            <DataTable
              headers={headers}
              rows={rows}
              validation={validation}
              onCellChange={handleCellChange}
              onDeleteRow={handleDeleteRow}
              onColumnUpdate={handleColumnUpdate}
            />
            <div className="upload-new">
              <FileUpload onFileLoad={handleFileLoad} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
