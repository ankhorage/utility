export interface KeyedMultiValueRegistry<TKey, TValue> {
  readonly getValues: () => ReadonlyMap<TKey, ReadonlySet<TValue>>;
  readonly register: (key: TKey, value: TValue) => () => void;
}

export interface KeyedValueStore<TKey, TValue> {
  readonly delete: (key: TKey) => void;
  readonly deleteWhere: (predicate: (value: TValue, key: TKey) => boolean) => readonly TValue[];
  readonly get: (key: TKey) => null | TValue;
  readonly list: () => readonly TValue[];
  readonly set: (value: TValue) => void;
}
