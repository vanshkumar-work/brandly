/**
 * Output, display, query, and spreadsheet sanitization utilities.
 */

const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const FORMULA_PREFIX_REGEX = /^[=+\-@\t\r]/;
const SANITIZED_APOSTROPHE_REGEX = /^'(?=[=+\-@\t\r])/;

/**
 * Removes unsafe control characters and trims outer whitespace.
 */
export function sanitizeText(value: string): string {
  return value.replace(CONTROL_CHARS_REGEX, "").trim();
}

/**
 * Neutralizes spreadsheet formula injection (Excel / CSV exports) by
 * prefixing leading `=`, `+`, `-`, `@`, tab, or CR characters with a single quote.
 */
export function sanitizeSpreadsheetCell(value: string): string {
  const clean = sanitizeText(value);
  if (!clean) return "";
  return FORMULA_PREFIX_REGEX.test(clean) ? `'${clean}` : clean;
}

/**
 * Removes ONLY the leading apostrophe prepended by `sanitizeSpreadsheetCell`
 * (when immediately followed by `=`, `+`, `-`, `@`, `\t`, or `\r`) for clean admin UI display.
 */
export function unsanitizeDisplayValue(
  value: string | null | undefined
): string {
  if (!value) return "";
  return value.replace(SANITIZED_APOSTROPHE_REGEX, "");
}

/**
 * Strips whitespace from phone numbers and neutralizes leading `+` against spreadsheet formula injection.
 */
export function normalizeAndSanitizePhone(value: string): string {
  const stripped = sanitizeText(value).replace(/\s+/g, "");
  return sanitizeSpreadsheetCell(stripped);
}

/**
 * Trims, strips control chars, neutralizes spreadsheet formulas, and turns empty optional values into `null`.
 */
export function sanitizeOptionalField(
  value: string | null | undefined
): string | null {
  if (!value) return null;
  const clean = sanitizeText(value);
  if (!clean) return null;
  return sanitizeSpreadsheetCell(clean);
}

/**
 * Normalizes optional URL fields cleanly to https:// when protocol is omitted, returning null if empty.
 */
export function normalizeOptionalHttpUrl(
  value: string | null | undefined
): string | null {
  if (!value) return null;
  const clean = sanitizeText(value);
  if (!clean) return null;
  const withScheme = /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
  return withScheme;
}

/**
 * Extracts raw digits from a potentially sanitizer-prefixed phone number for wa.me links.
 */
export function extractPhoneDigits(value: string | null | undefined): string {
  return unsanitizeDisplayValue(value).replace(/[^0-9]/g, "");
}

/**
 * Strips PostgREST `.or()` / `ilike` special filter syntax tokens from search inputs.
 */
export function sanitizePostgrestSearch(value: string): string {
  return sanitizeText(value).replace(/[,()%_*\\"'`]/g, "").trim();
}

/**
 * Formats any scalar/array value into an RFC-4180 CSV cell with formula-injection protection.
 */
export function toCsvCell(value: unknown): string {
  let raw = "";
  if (Array.isArray(value)) {
    raw = value
      .map((item) => unsanitizeDisplayValue(String(item ?? "")))
      .filter(Boolean)
      .join(", ");
  } else if (value === true) {
    raw = "Yes";
  } else if (value === false) {
    raw = "No";
  } else if (value !== null && value !== undefined) {
    raw = unsanitizeDisplayValue(String(value));
  }

  const formulaSafe = sanitizeSpreadsheetCell(raw);
  return `"${formulaSafe.replace(/"/g, '""')}"`;
}

/**
 * Builds a complete RFC-4180 CSV string prefixed with a UTF-8 BOM (`\uFEFF`)
 * so Excel preserves Hindi/Devanagari and currency symbols correctly.
 */
export function buildCsvDocument(headers: string[], rows: unknown[][]): string {
  const headerLine = headers.map((h) => toCsvCell(h)).join(",");
  const bodyLines = rows.map((row) => row.map((cell) => toCsvCell(cell)).join(","));
  return `\uFEFF${[headerLine, ...bodyLines].join("\r\n")}\r\n`;
}

/**
 * Escapes HTML special characters before rendering plain strings inside notification emails.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
