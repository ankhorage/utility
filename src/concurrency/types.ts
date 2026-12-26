export type ExclusiveKeyedAsyncFailureReason =
  'exclusive_busy' | 'keyed_busy' | 'primary_busy' | 'secondary_busy' | 'secondary_exclusive_busy';

export type ExclusiveKeyedAsyncResult<TValue> =
  | { readonly ok: false; readonly reason: ExclusiveKeyedAsyncFailureReason }
  | { readonly ok: true; readonly value: TValue };

export interface ExclusiveKeyedAsyncCoordinator<TPrimaryKey, TSecondaryKey> {
  readonly getBusyPrimaryKeys: () => ReadonlySet<TPrimaryKey>;
  readonly getBusySecondaryExclusiveKeys: () => ReadonlySet<TSecondaryKey>;
  readonly getBusySecondaryKeys: () => ReadonlySet<TSecondaryKey>;
  readonly hasActiveKeyed: () => boolean;
  readonly isExclusiveActive: () => boolean;
  readonly isPrimaryBusy: (key: TPrimaryKey) => boolean;
  readonly isSecondaryBusy: (key: TSecondaryKey) => boolean;
  readonly runExclusive: <TValue>(
    operation: () => Promise<TValue>,
  ) => Promise<ExclusiveKeyedAsyncResult<TValue>>;
  readonly runKeyed: <TValue>(
    primaryKey: TPrimaryKey,
    secondaryKey: TSecondaryKey,
    operation: () => Promise<TValue>,
  ) => Promise<ExclusiveKeyedAsyncResult<TValue>>;
  readonly runSecondaryExclusive: <TValue>(
    secondaryKey: TSecondaryKey,
    operation: () => Promise<TValue>,
  ) => Promise<ExclusiveKeyedAsyncResult<TValue>>;
}

export interface KeyedAsyncMutexOptions<TKey> {
  readonly createBusyError?: (key: TKey) => Error;
}

export interface KeyedAsyncMutex<TKey> {
  readonly isBusy: (key: TKey) => boolean;
  readonly run: <TValue>(key: TKey, operation: () => Promise<TValue>) => Promise<TValue>;
}
