/** A raw tabular cell. `null` represents a missing cell; all present values remain text. */
export type TabularCell = null | string;

/** A portable rectangular or ragged collection of raw tabular rows. */
export interface TabularData {
  readonly rows: readonly (readonly TabularCell[])[];
}

/** Options shared by CSV parsing and serialization. */
export interface CsvOptions {
  readonly delimiter?: string;
}

/** Options for CSV serialization. */
export interface WriteCsvOptions extends CsvOptions {
  readonly newline?: '\n' | '\r\n';
}

/** A validation error encountered while reading a tabular document. */
export interface TabularReadError {
  readonly code: 'invalid-csv' | 'invalid-xlsx' | 'unsupported-xlsx-cell';
  readonly message: string;
}

/** The explicit result returned by a tabular reader. */
export type TabularReadResult =
  | { readonly data: TabularData; readonly ok: true }
  | { readonly error: TabularReadError; readonly ok: false };

/** A platform-native binary input supported by the XLSX reader. */
export type TabularBinaryInput = ArrayBuffer | ArrayBufferView | Blob;
