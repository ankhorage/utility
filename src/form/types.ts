export type FormDraftControl = 'json' | 'string-list' | 'text';

export interface FormDraftField {
  readonly control: FormDraftControl;
  readonly key: string;
  readonly label: string;
  readonly required?: boolean;
}

export type FormDraft = Readonly<Record<string, string>>;

export type ParseFormDraftResult =
  | { readonly field: string; readonly message: string; readonly ok: false }
  | { readonly ok: true; readonly values: Record<string, unknown> };
