/**
 * Output and storage sanitization utilities for user-submitted form fields.
 */

// Matches ASCII control characters except standard newlines (\n) where multi-line text is allowed.
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const FORMULA_PREFIX_REGEX = /^[=+\-@\t\r]/;

/**
 * Removes unsafe control characters and trims outer whitespace.
 */
export function sanitizeText(value: string): string {
  return value.replace(CONTROL_CHARS_REGEX, "").trim();
}

/**
 * Neutralizes spreadsheet formula injection (CSV / Google Sheets / Excel) by
 * prefixing leading `=`, `+`, `-`, `@`, tab, or CR characters with a single quote.
 */
export function sanitizeSpreadsheetCell(value: string): string {
  const clean = sanitizeText(value);
  if (!clean) return "";
  return FORMULA_PREFIX_REGEX.test(clean) ? `'${clean}` : clean;
}

/**
 * Prepares a validated flat/array payload object for Google Sheets / CSV export
 * with every string value stripped of control characters and formula-safe.
 */
export function sanitizeRecordForSheet<T extends Record<string, unknown>>(
  record: T
): Record<string, string | boolean> {
  const sanitized: Record<string, string | boolean> = {};

  for (const [key, rawValue] of Object.entries(record)) {
    if (typeof rawValue === "string") {
      sanitized[key] = sanitizeSpreadsheetCell(rawValue);
    } else if (Array.isArray(rawValue)) {
      const joined = rawValue
        .filter((item): item is string => typeof item === "string")
        .map((item) => sanitizeText(item))
        .join(", ");
      sanitized[key] = sanitizeSpreadsheetCell(joined);
    } else if (typeof rawValue === "boolean") {
      sanitized[key] = rawValue;
    } else if (rawValue !== undefined && rawValue !== null) {
      sanitized[key] = sanitizeSpreadsheetCell(String(rawValue));
    } else {
      sanitized[key] = "";
    }
  }

  return sanitized;
}
