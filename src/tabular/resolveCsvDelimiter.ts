/** Resolve a valid single-character CSV delimiter. */
export function resolveCsvDelimiter(delimiter: string | undefined): string | undefined {
  const resolved = delimiter ?? ',';
  return resolved.length === 1 && resolved !== '"' && resolved !== '\r' && resolved !== '\n'
    ? resolved
    : undefined;
}
