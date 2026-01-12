function escapeField(field: string): string {
  if (field.includes(',') || field.includes('"') || field.includes('\n') || field.includes('\r')) {
    return `"${field.replace(/"/g, '""')}"`;
  }
  return field;
}

export function exportToCSV(headers: string[], rows: Record<string, string>[]): string {
  const headerLine = headers.map(escapeField).join(',');
  const dataLines = rows.map(row =>
    headers.map(header => escapeField(row[header] || '')).join(',')
  );
  return [headerLine, ...dataLines].join('\n');
}

export function downloadCSV(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
