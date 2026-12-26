import { describe, expect, it } from 'bun:test';

import { parseCsv, readXlsxAsync, writeCsv, writeXlsxAsync } from './index.js';

describe('CSV tabular interchange', () => {
  const data = {
    rows: [
      ['sample', 'numeric raw value', 'qualifier', 'note'],
      ['S-001', '0', '<0.01', 'contains, comma'],
      ['S-002', null, '', 'quoted "value"'],
    ],
  } as const;

  it('round-trips raw scientific values, qualifiers, missing values, and quoted empty strings', () => {
    const csv = writeCsv(data);

    expect(csv).toBe(
      'sample,numeric raw value,qualifier,note\r\nS-001,0,<0.01,"contains, comma"\r\nS-002,,"","quoted ""value"""',
    );
    expect(parseCsv(csv)).toEqual({ ok: true, data });
  });

  it('reads quoted newlines and alternate delimiters without coercion', () => {
    expect(parseCsv('sample;value\r\nS-003;"001.20\nqualified"', { delimiter: ';' })).toEqual({
      ok: true,
      data: {
        rows: [
          ['sample', 'value'],
          ['S-003', '001.20\nqualified'],
        ],
      },
    });
  });

  it('returns explicit errors for malformed quoted fields', () => {
    expect(parseCsv('sample,value\nS-004,"unterminated')).toMatchObject({
      ok: false,
      error: { code: 'invalid-csv' },
    });
    expect(parseCsv('sample,value\nS-004,"qualified"text')).toMatchObject({
      ok: false,
      error: { code: 'invalid-csv' },
    });
  });
});

describe('XLSX tabular interchange', () => {
  it('round-trips raw scientific values and textual qualifiers without numeric inference', async () => {
    const data = {
      rows: [
        ['sample', 'value', 'qualifier'],
        ['S-001', '0', '<0.01'],
        ['S-002', null, 'not detected'],
        ['S-003', '001.20', 'estimated'],
      ],
    } as const;

    const workbook = await writeXlsxAsync(data);

    expect(await readXlsxAsync(workbook)).toEqual({ ok: true, data });
  });

  it('returns an explicit error for an invalid workbook', async () => {
    expect(await readXlsxAsync(new Uint8Array([1, 2, 3]))).toMatchObject({
      ok: false,
      error: { code: 'invalid-xlsx' },
    });
  });
});
