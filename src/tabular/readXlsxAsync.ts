import readXlsxFile from 'read-excel-file/universal';

import type { TabularBinaryInput, TabularCell, TabularReadResult } from './types.js';

/** Read the first XLSX sheet while retaining raw textual numbers and qualifiers. */
export async function readXlsxAsync(input: TabularBinaryInput): Promise<TabularReadResult> {
  try {
    const sheets = await readXlsxFile<string>(input, {
      parseNumber: (value) => value,
      trim: false,
    });
    const [sheet] = sheets;
    if (sheet === undefined) return invalidXlsx('The XLSX input contains no worksheets.');

    const normalizedRows: TabularCell[][] = [];
    for (const row of sheet.data) {
      const normalizedRow: TabularCell[] = [];
      for (const cell of row) {
        const normalized = normalizeCell(cell);
        if (typeof normalized !== 'string' && normalized !== null) return normalized;
        normalizedRow.push(normalized);
      }
      normalizedRows.push(normalizedRow);
    }

    return { ok: true, data: { rows: normalizedRows } };
  } catch {
    return invalidXlsx('The input is not a readable XLSX workbook.');
  }
}

/** Preserve only source values whose raw representation is available without coercion. */
function normalizeCell(cell: string | boolean | Date | null): TabularCell | TabularReadResult {
  if (cell === null || typeof cell === 'string') return cell;
  return {
    ok: false,
    error: {
      code: 'unsupported-xlsx-cell',
      message:
        'XLSX date and boolean cells are rejected because their raw text cannot be preserved.',
    },
  };
}

/** Create an explicit invalid-XLSX result. */
function invalidXlsx(message: string): TabularReadResult {
  return { ok: false, error: { code: 'invalid-xlsx', message } };
}
