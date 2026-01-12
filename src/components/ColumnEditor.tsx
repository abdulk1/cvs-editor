import { useState, useRef, useEffect } from 'react';
import type { ColumnConfig } from '../types';

interface ColumnEditorProps {
  columnName: string;
  config: ColumnConfig;
  currentValues: string[];
  onApply: (value: string) => void;
  onClose: () => void;
}

export function ColumnEditor({
  columnName,
  config,
  currentValues,
  onApply,
  onClose,
}: ColumnEditorProps) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleApply = () => {
    onApply(value);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleApply();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  // Get unique current values for reference
  const uniqueValues = [...new Set(currentValues.filter(v => v.trim()))];

  return (
    <div className="column-editor-overlay" onClick={onClose}>
      <div className="column-editor" onClick={e => e.stopPropagation()}>
        <div className="column-editor-header">
          <h3>Edit All: {columnName}</h3>
          <button className="column-editor-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="column-editor-body">
          <p className="column-editor-info">
            This will update all {currentValues.length} cells in the "{columnName}" column.
          </p>

          {uniqueValues.length > 0 && (
            <div className="column-editor-current">
              <span className="label">Current values:</span>
              <span className="values">{uniqueValues.slice(0, 5).join(', ')}{uniqueValues.length > 5 ? '...' : ''}</span>
            </div>
          )}

          <div className="column-editor-input">
            <label>New value for all cells:</label>
            {config.type === 'select' && config.allowedValues ? (
              <select
                ref={inputRef as React.RefObject<HTMLSelectElement>}
                value={value}
                onChange={e => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="column-editor-select"
              >
                <option value="">-- Select value --</option>
                {config.allowedValues.map(opt => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                type="text"
                value={value}
                onChange={e => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter value..."
                className="column-editor-text"
              />
            )}
          </div>
        </div>

        <div className="column-editor-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleApply}>
            Apply to All
          </button>
        </div>
      </div>
    </div>
  );
}
