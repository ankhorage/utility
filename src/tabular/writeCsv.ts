import { resolveCsvDelimiter } from './resolveCsvDelimiter.js';
import type { TabularData, WriteCsvOptions } from './types.js';

/** Serialize raw tabular cells as correctly escaped delimited text. */
export function writeCsv(data: TabularData, options: WriteCsvOptions = {}): string {
  const delimiter = resolveCsvDelimiter(options.delimiter);
  if (delimiter === undefined) throw new Error('The CSV delimiter must be exactly one character.');

  const newline = options.newline ?? '\r\n';
  return data.rows
    .map((row) => row.map((cell) => escapeCell(cell, delimiter)).join(delimiter))
    .join(newline);
}

/** Quote a cell only when its raw content requires CSV escaping. */
function escapeCell(cell: string | null, delimiter: string): string {
  if (cell === null) return '';
  return cell.length === 0 ||
    cell.includes(delimiter) ||
    cell.includes('"') ||
    cell.includes('\r') ||
    cell.includes('\n')
    ? `"${cell.replaceAll('"', '""')}"`
    : cell;
}
