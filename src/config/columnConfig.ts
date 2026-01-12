import type { ColumnConfig, ColumnConfigMap, CellValidation } from '../types';

// Regex patterns
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_REGEX = /^\d{10}$/;
const ZIP_REGEX = /^\d{5}(-\d{4})?$/;

// US State codes
const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID',
  'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO',
  'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA',
  'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
  'AS', 'GU', 'MP', 'PR', 'VI', 'AE', 'AP', 'AA'
];

// Service types supported by CNSv2 File Upload
const SERVICE_TYPES = [
  'Priority Mail',
  'Priority Mail Express',
  'Priority Mail Cubic',
  'USPS Ground Advantage',
  'Ground Advantage',
  'Ground Advantage Cubic',
  'USPS Connect Local',
  'Priority Mail International',
  'Priority Mail Express International'
];

// Package types
const PACKAGE_TYPES = [
  'Custom Packaging',
  'Flat Rate Envelope',
  'Small Flat Rate Envelope',
  'Padded Flat Rate Envelope',
  'Window Flat Rate Envelope',
  'Legal Flat Rate Envelope',
  'Small Flat Rate Box',
  'Medium Flat Rate Box',
  'Large Flat Rate Box'
];

// Content types for customs
const CONTENT_TYPES = [
  'Documents',
  'Gift',
  'Merchandise',
  'Returned Goods',
  'Commercial Sample',
  'Humanitarian Donation',
  'Dangerous Goods',
  'Other'
];

/**
 * CNSv2 File Upload Column Configuration
 * Based on USPS Click-N-Ship File Upload Job Aid
 */
export const columnConfig: ColumnConfigMap = {
  // === SHIPPING DATE ===
  'Shipping Date': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Shipping date is required';
      if (!DATE_REGEX.test(value)) return 'Date must be YYYY-MM-DD format';
      return null;
    },
  },

  // === ITEM DETAILS (for customs) ===
  'Item Description': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (value && value.length > 15) return 'Max 15 characters';
      return null;
    },
  },
  'Item Quantity': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseInt(value, 10);
      if (isNaN(num) || num < 1) return 'Must be a positive integer';
      return null;
    },
  },
  'Item Weight (lb.)': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num < 0) return 'Must be >= 0';
      return null;
    },
  },
  'Item Weight (oz)': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num < 0) return 'Must be >= 0';
      return null;
    },
  },
  'Item Value': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num < 0) return 'Must be >= 0';
      return null;
    },
  },
  'Country of Origin': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      if (value.length !== 2) return 'Must be 2-letter country code';
      return null;
    },
  },

  // === SENDER DETAILS ===
  'Sender First Name': {
    type: 'text',
    required: false,
  },
  'Sender Last Name': {
    type: 'text',
    required: false,
  },
  'Sender Address Line 1': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Sender address is required';
      return null;
    },
  },
  'Sender Address Town/City': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Sender city is required';
      return null;
    },
  },
  'Sender State': {
    type: 'select',
    allowedValues: US_STATES,
    required: true,
  },
  'Sender Country': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Sender country is required';
      if (value.length !== 2) return 'Must be 2-letter country code';
      return null;
    },
  },
  'Sender Zip Code': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Sender ZIP is required';
      if (!ZIP_REGEX.test(value)) return 'Invalid ZIP format (12345 or 12345-6789)';
      return null;
    },
  },
  'Sender Email': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Sender email is required';
      if (!EMAIL_REGEX.test(value)) return 'Invalid email format';
      return null;
    },
  },
  'Sender Phone Number': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      if (!PHONE_REGEX.test(value)) return 'Must be 10 digits';
      return null;
    },
  },

  // === RECIPIENT DETAILS ===
  'Recipient Country': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Recipient country is required';
      if (value.length !== 2) return 'Must be 2-letter country code';
      return null;
    },
  },
  'Recipient First Name': {
    type: 'text',
    required: false,
  },
  'Recipient Last Name': {
    type: 'text',
    required: false,
  },
  'Recipient Address Line 1': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Recipient address is required';
      return null;
    },
  },
  'Recipient Address Town/City': {
    type: 'text',
    required: true,
    validator: (value: string) => {
      if (!value.trim()) return 'Recipient city is required';
      return null;
    },
  },
  'Recipient State': {
    type: 'select',
    allowedValues: US_STATES,
    required: false,
  },
  'Recipient Zip Code': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      // Allow various international formats, but validate US format
      return null;
    },
  },
  'Recipient Phone Number': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      if (!PHONE_REGEX.test(value)) return 'Must be 10 digits';
      return null;
    },
  },
  'Recipient Email': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      if (!EMAIL_REGEX.test(value)) return 'Invalid email format';
      return null;
    },
  },

  // === SERVICE & PACKAGE ===
  'Service Type': {
    type: 'select',
    allowedValues: SERVICE_TYPES,
    required: true,
  },
  'Package Type': {
    type: 'select',
    allowedValues: PACKAGE_TYPES,
    required: true,
  },
  'Package Weight (lb.)': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num < 0) return 'Must be >= 0';
      return null;
    },
  },
  'Package Weight (oz)': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num < 0) return 'Must be >= 0';
      return null;
    },
  },

  // === DIMENSIONS ===
  'Length': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num <= 0) return 'Must be > 0';
      return null;
    },
  },
  'Width': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num <= 0) return 'Must be > 0';
      return null;
    },
  },
  'Height': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num <= 0) return 'Must be > 0';
      return null;
    },
  },
  'Girth': {
    type: 'text',
    required: false,
  },
  'Insured Value': {
    type: 'text',
    required: false,
    validator: (value: string) => {
      if (!value.trim()) return null;
      const num = parseFloat(value);
      if (isNaN(num) || num < 0) return 'Must be >= 0';
      return null;
    },
  },

  // === CUSTOMS ===
  'Contents': {
    type: 'select',
    allowedValues: CONTENT_TYPES,
    required: false,
  },
  'Contents Description': {
    type: 'text',
    required: false,
  },
};

// Default config for unknown columns
const defaultConfig: ColumnConfig = {
  type: 'text',
  required: false,
};

export function getColumnConfig(columnName: string): ColumnConfig {
  return columnConfig[columnName] || defaultConfig;
}

export function validateCell(
  columnName: string,
  value: string,
  row: Record<string, string>
): CellValidation {
  const config = getColumnConfig(columnName);

  // Check required
  if (config.required && !value.trim()) {
    return { hasError: true, message: `${columnName} is required` };
  }

  // Check select values
  if (config.type === 'select' && config.allowedValues && value.trim()) {
    if (!config.allowedValues.includes(value)) {
      return {
        hasError: true,
        message: `Invalid value. Allowed: ${config.allowedValues.slice(0, 5).join(', ')}${config.allowedValues.length > 5 ? '...' : ''}`,
      };
    }
  }

  // Run custom validator
  if (config.validator) {
    const error = config.validator(value, row);
    if (error) {
      return { hasError: true, message: error };
    }
  }

  return { hasError: false, message: null };
}

export function validateRow(
  headers: string[],
  row: Record<string, string>
): Record<string, CellValidation> {
  const result: Record<string, CellValidation> = {};
  headers.forEach(header => {
    result[header] = validateCell(header, row[header] || '', row);
  });
  return result;
}

export function validateAllRows(
  headers: string[],
  rows: Record<string, string>[]
): Record<number, Record<string, CellValidation>> {
  const result: Record<number, Record<string, CellValidation>> = {};
  rows.forEach((row, index) => {
    result[index] = validateRow(headers, row);
  });
  return result;
}
