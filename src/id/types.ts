export interface CompactIdOptions {
  readonly randomLength?: number;
  readonly now?: () => number;
  readonly random?: () => number;
}
