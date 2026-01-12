# CSV Editor POC

A simple, client-side CSV editor built with React, Vite, and TypeScript. Upload CSV files, edit data inline, validate cells, and export back to CSV.

## Features

- Drag & drop or click to upload CSV files
- Editable table with inline editing (double-click to edit)
- Column-aware editors (dropdowns for select columns, text inputs for text columns)
- Per-cell validation with error highlighting
- Add and delete rows
- Download edited data as CSV
- Reset to original data
- Handles quoted fields, commas, and newlines in CSV

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Usage

1. **Upload a CSV file** - Drag and drop a CSV file onto the upload area, or click to browse
2. **Edit cells** - Double-click any cell to edit. Press Enter to save, Escape to cancel
3. **View validation errors** - Invalid cells are highlighted red with an error indicator
4. **Validate all** - Click "Validate All" to re-run validation on all cells
5. **Add/Delete rows** - Use "Add Row" button or the × button on each row
6. **Download** - Click "Download CSV" to export your edited data
7. **Reset** - Click "Reset" to restore the original uploaded data

## Column Configuration

Validation rules are defined in `src/config/columnConfig.ts`.

### Current Rules

| Column | Type | Validation |
|--------|------|------------|
| `status` | select | Required. Must be: NEW, IN_PROGRESS, DONE |
| `priority` | select | Required. Must be: LOW, MEDIUM, HIGH |
| `email` | text | Required. Must match email format |
| `age` | text | Optional. If provided, must be integer >= 0 |
| (other) | text | No validation |

### Adding Custom Rules

Edit `src/config/columnConfig.ts`:

```typescript
export const columnConfig: ColumnConfigMap = {
  // Add a new select column
  category: {
    type: 'select',
    allowedValues: ['A', 'B', 'C'],
    required: true,
  },

  // Add a text column with custom validation
  phone: {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null; // Optional
      if (!/^\d{10}$/.test(value)) return 'Phone must be 10 digits';
      return null;
    },
  },
};
```

### Validation Options

- `type: 'text' | 'select'` - Editor type
- `allowedValues?: string[]` - Valid options for select columns
- `required?: boolean` - Whether the field must have a value
- `validator?: (value, row) => string | null` - Custom validation function

## Sample Data

A sample CSV file is included at `samples/sample.csv` with intentionally invalid data to demonstrate validation:

- Invalid status values
- Invalid priority values
- Invalid email formats
- Negative age
- Non-integer age
- Missing required fields

## Project Structure

```
src/
├── main.tsx              # Entry point
├── App.tsx               # Main application component
├── App.css               # Application styles
├── index.css             # Global styles
├── types.ts              # TypeScript type definitions
├── config/
│   └── columnConfig.ts   # Column validation rules
├── utils/
│   ├── csvParser.ts      # CSV parsing logic
│   └── csvExporter.ts    # CSV export logic
└── components/
    ├── FileUpload.tsx    # Drag & drop file upload
    ├── DataTable.tsx     # Table component
    ├── EditableCell.tsx  # Editable cell component
    └── Controls.tsx      # Control buttons and badges
```

## Tech Stack

- React 18
- Vite 5
- TypeScript 5
- No external dependencies (pure React)

## License

MIT
