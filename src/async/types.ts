export type AsyncLoadable<TValue> =
  | { readonly data: TValue; readonly status: 'ready' }
  | { readonly message: string; readonly status: 'error' };
