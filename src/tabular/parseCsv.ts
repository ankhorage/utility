import { resolveCsvDelimiter } from './resolveCsvDelimiter.js';
import type { CsvOptions, TabularCell, TabularReadResult } from './types.js';

/** Parse delimited text without coercing present cell values. */
export function parseCsv(input: string, options: CsvOptions = {}): TabularReadResult {
  const delimiter = resolveCsvDelimiter(options.delimiter);
  if (delimiter === undefined)
    return invalidCsv('The CSV delimiter must be exactly one character.');

  const state = createCsvParsingState();
  for (let index = 0; index < input.length; index += 1) {
    const character = input.charAt(index);
    const error = consumeCsvCharacter(state, character, input.charAt(index + 1), delimiter);
    if (error !== undefined) return invalidCsv(error);
    if (character === '\r' && !state.quoted && input.charAt(index + 1) === '\n') index += 1;
  }

  return completeCsvParsing(state, input.length > 0, input.endsWith('\n') || input.endsWith('\r'));
}

interface CsvParsingState {
  rows: TabularCell[][];
  row: TabularCell[];
  cell: string;
  quoted: boolean;
  skipEscapedQuote: boolean;
  quotedCell: boolean;
  afterQuote: boolean;
  atCellStart: boolean;
}

/** Create the mutable state needed while scanning one CSV input. */
function createCsvParsingState(): CsvParsingState {
  return {
    rows: [],
    row: [],
    cell: '',
    quoted: false,
    skipEscapedQuote: false,
    quotedCell: false,
    afterQuote: false,
    atCellStart: true,
  };
}

/** Consume one CSV character and return an error message when its position is invalid. */
function consumeCsvCharacter(
  state: CsvParsingState,
  character: string,
  nextCharacter: string,
  delimiter: string,
): string | undefined {
  if (state.quoted) return consumeQuotedCharacter(state, character, nextCharacter);
  if (state.afterQuote && character !== delimiter && character !== '\n' && character !== '\r')
    return 'A quoted CSV cell must be followed by a delimiter or newline.';
  if (character === '"') return beginQuotedCell(state);
  if (character === delimiter) return endCsvCell(state);
  if (character === '\n' || character === '\r') return endCsvRow(state);
  state.cell += character;
  state.atCellStart = false;
  return undefined;
}

/** Consume a character that is inside a quoted CSV cell. */
function consumeQuotedCharacter(
  state: CsvParsingState,
  character: string,
  nextCharacter: string,
): undefined {
  if (state.skipEscapedQuote) {
    state.skipEscapedQuote = false;
    return undefined;
  }
  if (character !== '"') {
    state.cell += character;
    return undefined;
  }
  if (nextCharacter === '"') {
    state.cell += '"';
    state.skipEscapedQuote = true;
    return undefined;
  }
  state.quoted = false;
  state.afterQuote = true;
  return undefined;
}

/** Begin a quoted cell or report an illegal quote within an unquoted cell. */
function beginQuotedCell(state: CsvParsingState): string | undefined {
  if (!state.atCellStart) return 'A quote may only begin a CSV cell.';
  state.quoted = true;
  state.quotedCell = true;
  state.atCellStart = false;
  return undefined;
}

/** Commit the current cell and start the next one in the same CSV row. */
function endCsvCell(state: CsvParsingState): undefined {
  state.row.push(toCell(state.cell, state.quotedCell));
  state.cell = '';
  state.quotedCell = false;
  state.afterQuote = false;
  state.atCellStart = true;
  return undefined;
}

/** Commit the current cell and row at a CSV newline. */
function endCsvRow(state: CsvParsingState): undefined {
  endCsvCell(state);
  state.rows.push(state.row);
  state.row = [];
  return undefined;
}

/** Complete parsing without adding an artificial row for a terminal newline. */
function completeCsvParsing(
  state: CsvParsingState,
  hasInput: boolean,
  hasTerminalNewline: boolean,
): TabularReadResult {
  if (state.quoted) return invalidCsv('The CSV input ends inside a quoted cell.');
  if (hasInput && !hasTerminalNewline) endCsvRow(state);
  return { ok: true, data: { rows: state.rows } };
}

/** Create an explicit invalid-CSV result. */
function invalidCsv(message: string): TabularReadResult {
  return { ok: false, error: { code: 'invalid-csv', message } };
}

/** Distinguish an absent CSV field from an explicitly quoted empty string. */
function toCell(value: string, quoted: boolean): TabularCell {
  return value === '' && !quoted ? null : value;
}
