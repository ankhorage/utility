export interface Scheduler<THandle> {
  readonly cancel: (handle: THandle) => void;
  readonly schedule: (callback: () => void, delayMs: number) => THandle;
}

export interface CoalescedTask {
  readonly cancel: () => void;
  readonly hasPending: () => boolean;
  readonly request: () => boolean;
}

export interface DebouncedTask {
  readonly cancel: () => void;
  readonly flush: () => boolean;
  readonly hasPending: () => boolean;
  readonly request: () => void;
}

export interface SettleCoordinator {
  readonly cancel: () => void;
  readonly isActive: () => boolean;
  readonly trigger: () => boolean;
}

export interface SettleCoordinatorOptions<TSnapshot, THandle> {
  readonly intervalMs: number;
  readonly maxSamples: number;
  readonly scheduler: Scheduler<THandle>;
  readonly stableSampleCount: number;
  readonly areEqual: (left: TSnapshot, right: TSnapshot) => boolean;
  readonly sample: () => Promise<null | TSnapshot>;
}

export type LatestAsyncResult<TValue> =
  | { readonly applied: false; readonly error?: unknown }
  | { readonly applied: true; readonly value: TValue };

export interface LatestAsyncCoordinator {
  readonly invalidate: () => void;
  readonly run: <TValue>(args: {
    readonly load: () => Promise<TValue>;
    readonly onError?: (error: unknown) => void;
    readonly onValue?: (value: TValue) => void;
  }) => Promise<LatestAsyncResult<TValue>>;
}
