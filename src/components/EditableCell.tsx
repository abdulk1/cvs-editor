import { useState, useRef, useEffect } from 'react';
import type { CellValidation, ColumnConfig } from '../types';

interface EditableCellProps {
  value: string;
  columnName: string;
  config: ColumnConfig;
  validation: CellValidation;
  onChange: (value: string) => void;
}

export function EditableCell({
  value,
  columnName,
  config,
  validation,
  onChange,
}: EditableCellProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditValue(value);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (editValue !== value) {
      onChange(editValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
      if (editValue !== value) {
        onChange(editValue);
      }
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(value);
    }
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    setEditValue(newValue);
    onChange(newValue);
    setIsEditing(false);
  };

  const cellClassName = `editable-cell ${validation.hasError ? 'invalid' : ''}`;

  if (isEditing) {
    if (config.type === 'select' && config.allowedValues) {
      return (
        <td className={cellClassName}>
          <select
            ref={inputRef as React.RefObject<HTMLSelectElement>}
            value={editValue}
            onChange={handleSelectChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="cell-select"
          >
            <option value="">-- Select --</option>
            {config.allowedValues.map(opt => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </td>
      );
    }

    return (
      <td className={cellClassName}>
        <input
          ref={inputRef as React.RefObject<HTMLInputElement>}
          type="text"
          value={editValue}
          onChange={e => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="cell-input"
        />
      </td>
    );
  }

  return (
    <td
      className={cellClassName}
      onDoubleClick={handleDoubleClick}
      title={validation.hasError ? validation.message || '' : `Double-click to edit ${columnName}`}
    >
      <span className="cell-value">{value || '\u00A0'}</span>
      {validation.hasError && (
        <span className="error-indicator" title={validation.message || ''}>
          !
        </span>
      )}
    </td>
  );
}
