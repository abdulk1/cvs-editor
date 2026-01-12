interface ControlsProps {
  invalidCount: number;
  rowCount: number;
  onValidate: () => void;
  onDownload: () => void;
  onReset: () => void;
  onAddRow: () => void;
}

export function Controls({
  invalidCount,
  rowCount,
  onValidate,
  onDownload,
  onReset,
  onAddRow,
}: ControlsProps) {
  return (
    <div className="controls">
      <div className="controls-left">
        <button className="btn btn-primary" onClick={onValidate}>
          Validate All
        </button>
        <button className="btn btn-success" onClick={onDownload}>
          Download CSV
        </button>
        <button className="btn btn-secondary" onClick={onAddRow}>
          Add Row
        </button>
        <button className="btn btn-danger" onClick={onReset}>
          Reset
        </button>
      </div>
      <div className="controls-right">
        <span className="badge badge-info">{rowCount} rows</span>
        <span className={`badge ${invalidCount > 0 ? 'badge-error' : 'badge-success'}`}>
          {invalidCount} invalid cells
        </span>
      </div>
    </div>
  );
}
