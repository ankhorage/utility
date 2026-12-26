/*** Canonical reusable SemVer syntax patterns for exact versions and common range forms. */
export const SEMVER_PATTERNS = {
  caret: /^\^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/u,
  exact: /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/u,
  exactWithPrerelease:
    /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/u,
  majorWildcard: /^(?:0|[1-9]\d*)\.x$/u,
  minorWildcard: /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.x$/u,
  tilde: /^~(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/u,
} as const;
