import writeXlsxFile from 'write-excel-file/universal';

import type { TabularData } from './types.js';

/** Write raw tabular cells to an XLSX workbook without numeric or qualifier inference. */
export async function writeXlsxAsync(data: TabularData): Promise<ArrayBuffer> {
  const workbook = writeXlsxFile(data.rows.map((row) => [...row]));
  return workbook.toArrayBuffer();
}
