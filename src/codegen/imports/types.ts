export interface GeneratedNamedImport {
  readonly imported: string;
  readonly local?: string;
  readonly typeOnly?: boolean;
}

export interface GeneratedImportRequirement {
  readonly source: string;
  readonly defaultImport?: string;
  readonly namedImports?: readonly GeneratedNamedImport[];
  readonly namespaceImport?: string;
  readonly sideEffectOnly?: boolean;
  readonly typeOnlyDefaultImport?: string;
  readonly typeOnlyNamespaceImport?: string;
}

export type GeneratedImportInput = GeneratedImportRequirement | string;
